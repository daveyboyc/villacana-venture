#!/usr/bin/env python3
"""Reject PR geometry changes without fresh placement approval. Run reference generation first."""
import argparse
import json
import subprocess
from pathlib import Path
from placement_verification import LOOKS_FIELDS, UI_MODULES, WORKFLOW_DATA, edges, off_edge

ROOT=Path(__file__).resolve().parents[1]


def geometry_path(path):
    p=Path(path)
    return (path.startswith('src/') and p.suffix=='.ts' and p.name not in UI_MODULES or
            path.startswith('data/') and p.suffix=='.json' and p.name not in WORKFLOW_DATA or
            path.startswith('public/map/') and p.suffix=='.json')


def looks_only(old, new):
    """Only appearance fields of the feature's own record differ; its outline and basis are identical."""
    changed={k for k in set(old['record'])|set(new['record']) if old['record'].get(k)!=new['record'].get(k)}
    return bool(changed) and changed<=LOOKS_FIELDS and old['basis']==new['basis'] and old.get('geometry')==new.get('geometry')


def looks_accepted(id, graph):
    return any(n.get('kind')=='model-discrepancy' and n.get('discrepancyKind')=='appearance' and n.get('state')=='accepted'
               and id in n.get('features',[]) for n in graph['nodes'])


def unmeasured(old, new, measured):
    """Outline points that moved or are new, with no measured point on them or on an edge that meets them."""
    outline=lambda state:(state or {}).get('geometry',{}).get('ring') or (state or {}).get('geometry',{}).get('points') or []
    kept={tuple(p) for p in outline(old)}
    return [p for p in outline(new) if tuple(p) not in kept
            and not any(off_edge(m,a,b)<.002 for a,b in edges(new['geometry']) if p in (a,b) for m in measured)]


def review_notes(before, after, changed):
    """What the gate does not judge, for the reviewer to look at. Never an approval."""
    old,new=before.get('modelState',{}),after.get('modelState',{})
    renderers=[p for p in changed if p.startswith('src/') and geometry_path(p)]
    notes=[f'{id}: fields changed: '+', '.join(sorted(k for k in set(old[id]["record"])|set(s["record"]) if old[id]["record"].get(k)!=s["record"].get(k)) or ['shared values'])
           for id,s in sorted(new.items()) if 'record' in s and 'record' in old.get(id,{}) and s['featureDigest']!=old[id]['featureDigest']]
    if renderers:notes.append('Renderer code changed; feature data cannot show whether it moved anything. Compare before/after renders: '+', '.join(renderers))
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
    if not all('featureDigest' in state for state in [*old.values(),*new.values()]) or 'modelFiles' not in before or 'modelFiles' not in after:
        return errors+['Graph has no per-feature fingerprints; regenerate references, and merge the policy migration before geometry changes.']
    nodes={n['featureId']:n for n in after['nodes'] if n.get('kind')=='model-feature'}
    affected={id for id,state in new.items() if id not in old or state['featureDigest']!=old[id]['featureDigest']}
    for id in sorted(affected):
        if id in old and looks_only(old[id],new[id]):
            if not looks_accepted(id,after):
                errors.append(f'{id}: changed appearance has no accepted independent side-by-side review (data/discrepancies.json, kind appearance)')
            continue
        placement=nodes.get(id,{}).get('placement',{})
        if placement.get('status')!='verified':
            errors.append(f'{id}: changed geometry has no fresh verified placement packet')
        elif placement.get('method')=='measured':
            errors += [f'{id}: changed outline point {p} has no measurement on it or its edges' for p in unmeasured(old.get(id),new[id],placement.get('measuredPoints',[]))]
    # Model inputs that no listed feature accounts for (terrain, shared layouts) still need a declared review.
    owners={id.split(':')[0] for id in affected}
    registry=any(not name.endswith('.json') for name in owners)
    files=set(before['modelFiles'])|set(after['modelFiles'])
    loose=[p for p in sorted(files) if before['modelFiles'].get(p)!=after['modelFiles'].get(p)
           and Path(p).name not in owners and not (p.startswith('public/map/') and registry)]
    if loose:
        declared={id for n in after['nodes'] if n.get('kind')=='build-task' for id in n.get('placement',{}).get('features',[])
                  if id in nodes and new.get(id,{}).get('contextDigest')!=old.get(id,{}).get('contextDigest')}
        if not declared or any(nodes[id]['placement'].get('status')!='verified' for id in declared):
            errors.append(', '.join(loose)+': geometry inputs changed without declared affected features and a current independent placement review.')
    return errors


def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--base',required=True);args=parser.parse_args()
    before=json.loads(subprocess.check_output(['git','show',args.base+':refs/graph.json'],cwd=ROOT,text=True))
    after=json.loads((ROOT/'refs/graph.json').read_text())
    changed=subprocess.check_output(['git','diff','--name-only',args.base,'--'],cwd=ROOT,text=True).splitlines()
    errors=change_errors(before,after,changed)
    for note in review_notes(before,after,changed):print('NOTE:',note)
    for error in errors:print('FAIL:',error)
    print('Placement change gate:', 'FAIL' if errors else 'PASS (no unapproved geometry changes)')
    raise SystemExit(bool(errors))


if __name__=='__main__':main()
