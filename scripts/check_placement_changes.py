#!/usr/bin/env python3
"""Reject PR geometry changes without fresh placement approval. Run reference generation first."""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path
from street_placements import street_errors
from placement_verification import LOOKS_FIELDS, OUTLINE_FIELDS, OWNER_ESTIMATES, UI_MODULES, WORKFLOW_DATA, file_hash, first_registration

ROOT=Path(__file__).resolve().parents[1]


def geometry_path(path):
    p=Path(path)
    return (path.startswith('src/') and p.suffix=='.ts' and p.name not in UI_MODULES or
            path.startswith('data/') and p.suffix=='.json' and p.name not in WORKFLOW_DATA or
            path.startswith('public/map/') and p.suffix=='.json')


def looks_only(old, new):
    """Only appearance fields of the feature's own record differ; its outline and basis are identical."""
    changed={k for k in set(old['record'])|set(new['record']) if old['record'].get(k)!=new['record'].get(k)}
    return bool(changed) and changed<={'~'+k for k in LOOKS_FIELDS} and old['basis']==new['basis'] and old.get('geometry')==new.get('geometry')


def retired_only(old, new):
    """The feature is marked retired and nothing else about it, its citations or what positions it changed."""
    return fields_changed(old,new)==['retired'] and 'retirement' in new and old.get('retirement')!='reviewed' and 'recordDigest' in old and old['recordDigest']==new.get('recordDigest') and old['basis']==new['basis'] and old.get('geometry')==new.get('geometry')


def looks_accepted(id, graph):
    return any(n.get('kind')=='model-discrepancy' and n.get('discrepancyKind')=='appearance' and n.get('state')=='accepted'
               and id in n.get('features',[]) for n in graph['nodes'])


def outline(state):
    geometry=(state or {}).get('geometry',{})
    beside={}
    for kind in ('ring','points'):  # a gated entry has both: its enclosure and its gate line
        points=[(kind,*p) for p in geometry.get(kind) or []]
        for p in points:beside.setdefault(p,[])
        pairs=list(zip(points,points[1:]))+([(points[-1],points[0])] if kind=='ring' and points else [])
        for a,b in pairs:beside[a].append(b);beside[b].append(a)
    return beside


def unmeasured(old, new, measured):
    """Corners that need a measurement and have none: new or moved ones, and any corner whose own edges were
    re-joined or lost. A corner that stayed put beside a moved one is not re-measured."""
    before,after=outline(old),outline(new);done={tuple(p) for p in measured}
    need=[p for p,near in after.items() if p not in before or len(near)<len(before[p])
          or any(n in before and n not in before[p] for n in near)]
    return [list(p[1:]) for p in need if p[1:] not in done]


def owner_estimated(before, id, new, placement):
    """The owner accepted exactly this change as an estimate: from the base's feature to the one here, nothing else."""
    old = before.get('modelState', {}).get(id)
    estimate=placement.get('ownerEstimate')
    if estimate and estimate['id'] == 'walkable-boundary-791':
        # #783 was an existing workflow overlay, never a model feature.
        # Only its first promotion from the exact approved source qualifies.
        trusted = OWNER_ESTIMATES['walkable-boundary-791']
        pair = trusted['changes'].get(id)
        return (old is None and pair is not None and estimate.get('decision') == trusted['source']
                and (estimate['was'], estimate['now']) == pair
                and (before.get('boundaryOverlaySha256'), new['featureDigest']) == pair)
    if estimate and first_registration(estimate['id'], id):
        # Main must not have the feature, and the digest must be exactly the approved one.
        trusted = OWNER_ESTIMATES[estimate['id']]
        return (old is None and estimate.get('decision') == trusted['source']
                and (estimate['was'], estimate['now']) == trusted['changes'][id]
                and new['featureDigest'] == estimate['now'])
    return bool(old and estimate) and estimate['was']==old['featureDigest'] and estimate['now'] in (new['featureDigest'],new.get('unreviewedDigest'))


def photo_estimated(before, feature, state, placement):
    """The validated estimate must be fresh on this PR and cover this exact transition."""
    estimate = placement.get('photoEstimate')
    if not estimate or not estimate.get('reviewed') or 'retirement' in state:
        return False
    if placement.get('status') not in ('unreviewed', 'disputed') or placement.get('reportIds'):
        return False
    if placement['status'] == 'disputed' and not estimate.get('openFindings'):
        return False
    if any(n['id'] == 'photo-estimate:' + estimate['id'] for n in before.get('nodes', [])):
        return False  # No replay of an older approval, even if the same change recurs.
    old = before['modelState'].get(feature)
    return estimate['was'] == (old['featureDigest'] if old else 'new') and estimate['now'] == state['featureDigest']


def height_errors(id, old, new, placement):
    """Problems with this feature's height approvals, and the changed fields they do not cover. An open or stale
    report blocks them, and they never excuse a new feature, its outline or a shared value."""
    if not placement.get('heights') or old is None or 'record' not in old or 'record' not in new:return [],None
    changed=fields_changed(old,new);approved=placement['heights']
    if placement.get('status') in ('disputed','stale','incomplete'):return [],changed+['blocked']
    covered=[k for k in changed if k in approved and approved[k]['was']==old['record'].get(k) and approved[k]['now']==new['record'].get(k)]
    errors=[f'{id}: the height approval for {k} did not inspect cited photo {p}' for k in covered for p in approved[k]['uninspected']]
    left=[k for k in changed if k not in covered]
    if old['basis']!=new['basis']:left.append('shared values')
    if outline(old)!=outline(new):left.append('outline')
    return errors,left


def fields_changed(old, new):
    return sorted(k.lstrip('~') for k in set(old['record'])|set(new['record']) if old['record'].get(k)!=new['record'].get(k))


def reordered(old, new):
    """Lists some renderers read by position: surviving records must keep their order, with additions at the end."""
    for path in set(old)|set(new):
        was,now=old.get(path,[]),new.get(path,[])
        if now[:len(was)]!=was:return True
    return False


def review_notes(before, after, changed):
    """What the gate does not judge, for the reviewer to look at. Never an approval."""
    old,new=before.get('modelState',{}),after.get('modelState',{})
    placements={n['featureId']:n.get('placement',{}) for n in after.get('nodes',[]) if n.get('kind')=='model-feature'}
    notes_estimate=[f"{id}: OWNER-APPROVED ESTIMATE, not verified; awaiting field correction. Read the decision: {placements[id]['ownerEstimate']['decision']}"
                    for id,s in sorted(new.items()) if id in placements and s!=old.get(id) and owner_estimated(before,id,s,placements[id])]
    renderers=[p for p in changed if p.startswith('src/') and geometry_path(p)]
    notes=[f'{id}: fields changed: '+', '.join(fields_changed(old[id],s) or ['shared values'])
           for id,s in sorted(new.items()) if 'record' in s and 'record' in old.get(id,{}) and s['featureDigest']!=old[id]['featureDigest']]
    notes += [f'{id}: new feature. An approval covers its outline; check its other fields against the photos: '+', '.join(sorted(k.lstrip('~') for k in s['record'] if k not in OUTLINE_FIELDS|{'id'}))
              for id,s in sorted(new.items()) if 'record' in s and id not in old]
    notes += [f'{id}: retired. Check in Inspect that nothing draws it any more, and that no other code or data still relies on it'
              for id,s in sorted(new.items()) if 'retirement' in s and 'retirement' not in old.get(id,{})]
    notes+=notes_estimate
    for id, state in sorted(new.items()):
        info = placements.get(id, {})
        if state.get('featureDigest') != old.get(id, {}).get('featureDigest') and photo_estimated(before, id, state, info):
            notes.append(f"{id}: independently checked PHOTO ESTIMATE, unverified. Correct with {info['photoEstimate']['correctionRequest']}")
    if renderers:notes.append('Renderer code changed; feature data cannot show whether it moved anything. Compare before/after renders: '+', '.join(renderers))
    files=before.get('modelFiles',{}),after.get('modelFiles',{})
    loose=[p for p in sorted(set(files[0])|set(files[1])) if files[0].get(p)!=files[1].get(p)]
    if loose:notes.append('Model inputs changed: '+', '.join(loose))
    if 'data/photo_poses.json' in changed:notes.append('Camera solutions changed in this PR. Check they were not refitted to suit a measurement made here.')
    return notes


def change_errors(before, after, changed):
    errors=[]
    old_nodes={n['id']:n for n in before.get('nodes',[])}
    new_nodes={n['id']:n for n in after.get('nodes',[])}
    for id,node in old_nodes.items():
        kind=node.get('kind');current=new_nodes.get(id)
        if kind=='loop-review':
            if current is None or current!=node:
                errors.append(f'{id}: historical loop review cannot be deleted or rewritten; retain it in reviewHistory')
            continue
        if kind=='model-discrepancy':
            if current is None:
                errors.append(f'{id}: model discrepancy history cannot be deleted')
            else:
                if not set(node.get('sources',[]))<=set(current.get('sources',[])) or not set(node.get('features',[]))<=set(current.get('features',[])):
                    errors.append(f'{id}: original discrepancy sources and feature scope cannot be removed')
                if current.get('area')!=node.get('area') or current.get('discrepancyKind')!=node.get('discrepancyKind'):
                    errors.append(f'{id}: discrepancy area and kind cannot be reassigned')
                old_review=node.get('review')
                if old_review and old_review!=current.get('review') and old_review not in current.get('reviewHistory',[]):
                    errors.append(f'{id}: preserve the previous review in reviewHistory before re-reviewing')
            continue
        if kind=='photo-estimate':
            if current!=node:errors.append(f'{id}: historical photo estimate cannot be deleted or rewritten')
            continue
        if kind=='owner-estimate':
            if current!=node:errors.append(f'{id}: an owner-approved estimate cannot be deleted or rewritten; a correction needs its own approval')
            continue
        if kind not in ('placement-review','placement-discrepancy'):continue
        if current is None:
            errors.append(f'{id}: evidence/discrepancy history cannot be deleted; retain and explicitly supersede or resolve it')
        elif kind=='placement-review' and any(current.get(key)!=value for key,value in node.items()):
            errors.append(f'{id}: historical placement packet cannot be rewritten; record a new independently approved supersession')
        elif kind=='placement-discrepancy':
            if current.get('feature')!=node.get('feature') or current.get('kind')!=kind:
                errors.append(f'{id}: discrepancy cannot be reassigned to another feature')
            previous_sources={e['to'] for e in before.get('edges',[]) if e['from']==id and e['relation']=='discrepancy-source'}
            current_sources={e['to'] for e in after.get('edges',[]) if e['from']==id and e['relation']=='discrepancy-source'}
            if not previous_sources<=current_sources:errors.append(f'{id}: original discrepancy sources cannot be removed')
    geometry=[p for p in changed if geometry_path(p)]
    if not geometry:
        return errors
    if 'modelState' not in before:
        return errors+['Base graph has no placement fingerprints; geometry changes require a separate evidence-policy migration first.']
    old,new=before['modelState'],after['modelState']
    removed=set(old)-set(new)
    errors += [f'{id}: removal requires a reviewed retirement record; keep a graph tombstone until that evidence is recorded' for id in sorted(removed)]
    if not all('featureDigest' in state for state in [*old.values(),*new.values()]) or any(k not in g for k in ('modelFiles','modelOrder') for g in (before,after)):
        return errors+['Graph has no per-feature fingerprints; regenerate references, and merge the policy migration before geometry changes.']
    nodes={n['featureId']:n for n in after['nodes'] if n.get('kind')=='model-feature'}
    affected={id for id,state in new.items() if id not in old or state['featureDigest']!=old[id]['featureDigest']}
    for id in sorted(affected):
        if owner_estimated(before,id,new[id],nodes.get(id,{}).get('placement',{})):
            # An estimate accepts where things stand. That something is not there still needs a second agent's review.
            if new[id].get('retirement','reviewed')!='reviewed':errors += [f'{id}: retirement {e}' for e in new[id]['retirement']]
            continue
        if photo_estimated(before, id, new[id], nodes.get(id, {}).get('placement', {})):
            continue
        if id in old and looks_only(old[id],new[id]):
            if not looks_accepted(id,after):
                errors.append(f'{id}: changed appearance has no accepted independent side-by-side review (data/discrepancies.json, kind appearance)')
            continue
        if id in old and retired_only(old[id],new[id]):
            if new[id]['retirement']!='reviewed':
                errors += [f'{id}: retirement {e}' for e in new[id]['retirement']]
            continue
        placement=nodes.get(id,{}).get('placement',{})
        errors_here,left=height_errors(id,old.get(id),new[id],placement)
        errors+=errors_here
        if left==[]:continue  # every change is an approved height
        if placement.get('photoEstimate') and not placement['photoEstimate']['reviewed']:
            errors.append(f'{id}: awaiting independent photo estimate review')
        elif placement.get('status')!='verified':
            errors.append(f'{id}: changed geometry has no fresh verified placement packet'+(', and its height approval does not cover: '+', '.join(left) if left and placement.get('heights') else ''))
        elif placement.get('method')=='measured':
            errors += [f'{id}: changed corner {p} has no measurement' for p in unmeasured(old.get(id),new[id],placement.get('measuredPoints',[]))]
            errors += [f'{id}: the measured approval did not inspect cited photo {p}' for p in placement.get('uninspected',[])]
            if id in old:
                other=[k for k in fields_changed(old[id],new[id]) if k not in OUTLINE_FIELDS and (left is None or k in left)]
                if old[id]['basis']!=new[id]['basis']:other.append('shared values')
                if other:errors.append(f'{id}: a measured approval covers the outline only, not: '+', '.join(other))
    for name in sorted(set(before['modelOrder'])&set(after['modelOrder'])):
        if reordered(before['modelOrder'][name],after['modelOrder'][name]):
            errors.append(f'{name}: existing records were reordered or moved between lists, which can move them; keep their order and add new ones at the end')
    # Model inputs that no listed feature accounts for (terrain, shared layouts) still need a declared review.
    owners={id.split(':')[0] for id in affected}
    files=set(before['modelFiles'])|set(after['modelFiles'])
    loose=[p for p in sorted(files) if before['modelFiles'].get(p)!=after['modelFiles'].get(p)
           and Path(p).name not in owners
           # A correction belongs to the outline it corrects, which is judged above when it moves with it.
           and not (p.partition('#')[2] in affected&set(old) and outline(old[p.partition('#')[2]])!=outline(new[p.partition('#')[2]]))]
    if loose:
        previous={n['id']:n for n in before.get('nodes',[])}
        declared={id for n in after['nodes'] if n.get('kind')=='build-task' and n!=previous.get(n['id']) for id in n.get('placement',{}).get('features',[]) if id in nodes}
        # A measured approval covers one outline, so it cannot stand for terrain or the rest of the skeleton.
        if not declared or any(nodes[id]['placement'].get('status')!='verified' or nodes[id]['placement'].get('method')=='measured' for id in declared):
            errors.append(', '.join(loose)+': geometry inputs changed without declared affected features and a current independent placement review.')
    return errors


def base_graph(base):
    # A previous merge may still be waiting for its index commit. Use its own generators.
    with tempfile.TemporaryDirectory() as tmp:
        tree = Path(tmp) / 'base'
        subprocess.run(['git', 'worktree', 'add', '--quiet', '--detach', tree, base], cwd=ROOT, check=True)
        try:
            for script in ('assign_photo_map.py', 'build_references.py'):
                subprocess.run([sys.executable, 'scripts/' + script], cwd=tree, check=True)
            graph = json.loads((tree / 'refs/graph.json').read_text())
            overlay = tree / 'data/walkable_boundary.json'
            if overlay.is_file() and 'data/walkable_boundary.json' not in graph.get('modelFiles', {}):
                graph['boundaryOverlaySha256'] = file_hash(overlay)
            return graph
        finally:
            subprocess.run(['git', 'worktree', 'remove', '--force', tree], cwd=ROOT, check=True)


def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--base',required=True);args=parser.parse_args()
    before=base_graph(args.base)
    after=json.loads((ROOT/'refs/graph.json').read_text())
    changed=subprocess.check_output(['git','diff','--name-only',args.base,'--'],cwd=ROOT,text=True).splitlines()
    errors=change_errors(before,after,changed)
    errors += street_errors(ROOT, changed)
    for note in review_notes(before,after,changed):print('NOTE:',note)
    for error in errors:print('FAIL:',error)
    print('Placement change gate:', 'FAIL' if errors else 'PASS (no unapproved geometry changes)')
    raise SystemExit(bool(errors))


if __name__=='__main__':main()
