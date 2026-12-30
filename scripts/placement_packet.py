#!/usr/bin/env python3
"""Prepare an unapproved placement packet, or print its digest for a separate reviewer."""
import argparse
import json
from pathlib import Path
from build_references import build, model_features, ROOT
from placement_heights import HEIGHT_RMS_M, SURVEY
from placement_verification import FRAME, MEASURED_RMS_M, camera_snapshot, measured_sources, model_inventory, source_snapshot, packet_digest


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    sub=parser.add_subparsers(dest='command',required=True)
    template=sub.add_parser('template');template.add_argument('feature');template.add_argument('--task',required=True)
    measured=sub.add_parser('measured',help="template for Dave's measured approval");measured.add_argument('feature');measured.add_argument('--task',required=True)
    measured.add_argument('--cameras',nargs='+',required=True);measured.add_argument('--aerial',action='store_true')
    height=sub.add_parser('height',help='template for a height approval');height.add_argument('feature');height.add_argument('--task',required=True)
    height.add_argument('--fields',nargs='+',required=True);height.add_argument('--cameras',nargs='*',default=[])
    status=sub.add_parser('status');status.add_argument('feature')
    sha=sub.add_parser('digest');sha.add_argument('packet',type=Path)
    sub.add_parser('estimate-digests', help='print pending photo estimate IDs, digests and source photos for a separate reviewer')
    args=parser.parse_args()
    if args.command == 'estimate-digests':
        spec = json.loads((ROOT/'data/placement_reviews.json').read_text())
        for record in spec.get('photoEstimates', []):
            if 'reviewer' not in record:
                print(record['id'], packet_digest(record), *record['sources'])
        return
    if args.command=='status':
        graph=json.loads((ROOT/'refs/graph.json').read_text());nodes=[n for n in graph['nodes'] if n.get('featureId')==args.feature or n.get('feature')==args.feature]
        if not nodes:raise SystemExit('Unknown feature; regenerate references first')
        print(json.dumps(nodes,indent=2,ensure_ascii=False));return
    if args.command=='digest':
        print(packet_digest(json.loads(args.packet.read_text())));return
    _,catalog,problems=build(ROOT/'reference')
    if problems:raise SystemExit('\n'.join(problems))
    features=model_features(catalog);feature=next((f for f in features if f['id']==args.feature),None)
    if feature is None:raise SystemExit('Unknown model feature')
    state=model_inventory(ROOT,[feature['model']])[feature['id']]
    if args.command=='height':
        cameras=set(args.cameras);required=set(feature['photos'])|cameras
        blank=lambda source,use:{'id':'','use':use,'source':source,'sample':'','identification':'',**({'field':args.fields[0]} if use=='changed' else {'modelFeature':''}),**({} if source==SURVEY else {'topPixel':None,'footPixel':None})}
        used=sorted(cameras) or [SURVEY]
        points=[blank(s,'changed') for s in (used if cameras else used*3)]+[blank(s,'held-out') for s in (used if len(used)>1 else used*2)]+([] if cameras else [blank(SURVEY,'reference') for _ in range(3)])
        print(json.dumps({'id':'REPLACE_WITH_UNIQUE_REVIEW_ID','feature':feature['id'],'task':args.task,'method':'height','author':'','checked':'','frame':FRAME,'toleranceM':HEIGHT_RMS_M,'limitations':'','sources':sorted(required),
            'fields':{f:{'was':None,'default':None,'defaultBasis':'','now':None} for f in args.fields},
            'snapshot':{'feature':state['featureDigest'],'sources':measured_sources(ROOT,required,{e['id']:e for e in catalog}),'cameras':camera_snapshot(ROOT,cameras)},
            'points':points,'residuals':{f:{'nowRmsM':None,'beforeRmsM':None} for f in args.fields},
            'evidence':{'path':'','sha256':''},'comparison':{'path':'','sha256':''},'render':{'path':'','sha256':''},'supersedes':[],
            'reviewer':{'id':'','kind':'agent','decision':'','reviewedAt':'','packetDigest':'','sourcesInspected':[],'evidence':{'path':'','sha256':''}}},indent=2,ensure_ascii=False));return
    if args.command=='measured':
        cameras=set(args.cameras);required=set(feature['photos'])|cameras|({'map:ground'} if args.aerial else set())
        blank=lambda source,use:{'id':'','use':use,'source':source,'sourcePixel':None,'modelPoint':None,'identification':'',**({} if source=='map:ground' else {'planeY':None,'planeBasis':''})}
        used=sorted(cameras)+(['map:ground'] if args.aerial else [])
        print(json.dumps({'id':'REPLACE_WITH_UNIQUE_REVIEW_ID','feature':feature['id'],'task':args.task,'method':'measured','author':'','checked':'','frame':FRAME,'toleranceM':MEASURED_RMS_M,'limitations':'','sources':sorted(required),
            'snapshot':{'feature':state['featureDigest'],'sources':measured_sources(ROOT,required,{e['id']:e for e in catalog}),'cameras':camera_snapshot(ROOT,cameras)},
            'points':[blank(s,'changed') for s in used]+[blank(used[0],'held-out') for _ in range(2)],
            'residuals':{'rmsM':None,'worstM':None,'heldOutRmsM':None,'heldOutWorstM':None},
            'overlay':{'path':'','sha256':''},'comparison':{'path':'','sha256':''},'render':{'path':'','sha256':''},'resolves':[],'supersedes':[],
            'reviewer':{'id':'','kind':'agent','decision':'','reviewedAt':'','packetDigest':'','sourcesInspected':[],'evidence':{'path':'','sha256':''}}},indent=2,ensure_ascii=False));return
    required=set(feature['photos'])|{'map:ground'}
    packet={'id':'REPLACE_WITH_UNIQUE_REVIEW_ID','feature':feature['id'],'task':args.task,'author':'','checked':'','frame':FRAME,'toleranceM':None,'limitations':'',
            'snapshot':{'model':state['modelDigest'],'context':state['contextDigest'],'sources':source_snapshot(ROOT,required,{e['id']:e for e in catalog})},
            'overlay':{'path':'','sha256':''},'comparison':{'path':'','sha256':''},'render':{'path':'','sha256':''},
            'sourceAssessments':[{'source':id,'result':'','canEstablish':'','cannotEstablish':'','cameraStatus':'','comparison':''} for id in sorted(required)],
            'registration':{'method':'','source':'map:ground','transform':[],'controls':[],'validation':[]},
            'measurements':[{'featurePoint':'','source':'map:ground','sourcePixel':None,'sourcePoint':None,'modelPoint':point,'uncertaintyM':None,'basis':''} for point in state['geometry'].get('ring',state['geometry'].get('points',[]))],
            'resolves':[],'supersedes':[],'reviewer':{'id':'','decision':'','reviewedAt':'','packetDigest':'','sourcesInspected':[],'evidence':{'path':'','sha256':''}}}
    print(json.dumps(packet,indent=2,ensure_ascii=False))


if __name__=='__main__':main()
