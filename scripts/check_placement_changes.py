#!/usr/bin/env python3
"""Reject PR geometry changes without fresh placement approval. Run reference generation first."""
import argparse
import json
import subprocess
from pathlib import Path
from placement_verification import UI_MODULES, WORKFLOW_DATA

ROOT=Path(__file__).resolve().parents[1]


def renderer_hash_only(old, new):
    """A shared renderer file changed and the feature's own outline did not.

    modelDigest includes src/slice.ts for every building, so a camera or label
    edit looks like 200 footprints moved. PLACEMENT_VERIFICATION.md treats that
    as renderer context: the outline is unchanged, and the file hash already
    lives in contextDigest. A change to the feature's own data file, or to its
    ring or points, is still a geometry change.
    """
    if 'geometry' not in old or 'geometry' not in new or old['geometry'] != new['geometry']:
        return False
    old_in, new_in = old.get('inputs') or {}, new.get('inputs') or {}
    changed = [k for k in set(old_in) | set(new_in) if old_in.get(k) != new_in.get(k)]
    return bool(changed) and all(k.startswith('src/') for k in changed)


def geometry_path(path):
    p=Path(path)
    return (path.startswith('src/') and p.suffix=='.ts' and p.name not in UI_MODULES or
            path.startswith('data/') and p.suffix=='.json' and p.name not in WORKFLOW_DATA or
            path.startswith('public/map/') and p.suffix=='.json')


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
    raw={id for id,state in new.items() if id not in old or state['modelDigest']!=old[id]['modelDigest']}
    # Re-baseline features whose digest moved only because a shared renderer hash changed.
    affected={id for id in raw if id not in old or not renderer_hash_only(old[id], new[id])}
    nodes={n['featureId']:n for n in after['nodes'] if n.get('kind')=='model-feature'}
    # A shared entry/helper edit can affect placement even if feature data stayed identical.
    if not raw and not removed and not any(p.startswith('src/') for p in geometry) and not any(state['contextDigest']!=old.get(id,{}).get('contextDigest') for id,state in new.items()):
        return errors  # Names, citations and trust notes alone do not move a feature.
    if not raw:
        tasks=[n for n in after['nodes'] if n.get('kind')=='build-task' and n.get('placement',{}).get('features')]
        affected={id for t in tasks for id in t['placement']['features'] if id in nodes and nodes[id]['placement']['contextDigest']!=old.get(id,{}).get('contextDigest')}
        if not affected:
            errors.append('Renderer/geometry inputs changed without declared affected features and a current independent placement review.')
    for id in sorted(affected):
        node=nodes.get(id,{})
        if node.get('placement',{}).get('status')!='verified':
            errors.append(f'{id}: changed geometry has no fresh verified placement packet')
    return errors


def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--base',required=True);args=parser.parse_args()
    before=json.loads(subprocess.check_output(['git','show',args.base+':refs/graph.json'],cwd=ROOT,text=True))
    after=json.loads((ROOT/'refs/graph.json').read_text())
    changed=subprocess.check_output(['git','diff','--name-only',args.base,'--'],cwd=ROOT,text=True).splitlines()
    errors=change_errors(before,after,changed)
    for error in errors:print('FAIL:',error)
    print('Placement change gate:', 'FAIL' if errors else 'PASS (no unapproved geometry changes)')
    raise SystemExit(bool(errors))


if __name__=='__main__':main()
