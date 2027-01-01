#!/usr/bin/env python3
"""Assign camera positions to map context and build a traceable evidence graph.

python3 scripts/assign_photo_map.py
Uses indexed GPS/uncertainty and existing map geometry. Does not snap pins,
recognise image contents, infer subject coordinates, or modify model geometry.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

def inside(p,ring):
    hit=False
    for a,b in zip(ring,ring[1:]+ring[:1]):
        if (a[1]>p[1])!=(b[1]>p[1]) and p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]:hit=not hit
    return hit

def nearest(p,points):
    best=(math.inf,None)
    for a,b in zip(points,points[1:]):
        dx,dz=b[0]-a[0],b[1]-a[1];den=dx*dx+dz*dz
        t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/den)) if den else 0
        q=[a[0]+dx*t,a[1]+dz*t];d=math.dist(p,q)
        if d<best[0]:best=(d,q)
    return best

def features(s):
    result=[]
    def add(id,name,kind,source,**geometry):result.append(dict(id=id,name=name,kind=kind,source=source,**geometry))
    boundary=json.loads((ROOT/'data/walkable_boundary.json').read_text())
    add('walkable_boundary.json:'+boundary['id'], 'David’s Afterlight walking limit', 'boundary',
        'David’s marked Apple Maps views (#783), provisional fit', ring=boundary['ring'])
    for r in s['boundaryReference']['roads']:add('street:'+r['id'],r['name'],'street','map layout',points=r['points'],width=r['width'])
    for f in json.loads((ROOT/'data/elena_lane_paving.json').read_text())['features']:
        r=next(r for r in s['boundaryReference']['roads'] if r['id']==f['roadId'])
        add('elena_lane_paving.json:'+f['id'],f['name'],'reference feature',f['trust'],points=r['points'],width=r['width'],evidence=f['evidence'])
    for b in s['buildings']:add('building:'+b['id'],b['id'],'building','registry',ring=b['ring'],passage=bool(b.get('passage')),**({'notStanding':True,'evidence':b['notStanding']['evidence']} if b.get('notStanding') else {}))
    # Pool water rings: the registry's, with measured corrections where photos show it wrong (data/pool_ring_corrections.json).
    ring_fixes={q['id']:q for q in json.loads((ROOT/'data/pool_ring_corrections.json').read_text())['pools']}
    for p in s['pools']:
        fix=ring_fixes.get(p['id'])
        if fix:add('pool:'+p['id'],p['id']+' pool','pool','registry ring with measured corrections: '+'; '.join(c['name'] for c in fix['corrections']),ring=p['ring'],evidence=sorted({e for c in fix['corrections'] for e in c['evidence']}))
        else:add('pool:'+p['id'],p['id']+' pool','pool','registry',ring=p['ring'])
    # Trees beyond the resort (data/backdrop.json): picked on rays from the solved north-pool camera, and from the aerial's canopy.
    backdrop=json.loads((ROOT/'data/backdrop.json').read_text())
    add('backdrop.json:photo-trees','Norfolk pines and palms over the north-pool roofs','reference feature','on rays from the solved IMG_2204-2206 camera; distance from each tree\'s usual height',points=[t[1:3] for t in backdrop['trees'] if t[4]=='photo'],evidence=['IMG_2204.jpg','IMG_2205.jpg','IMG_2206.jpg'])
    add('backdrop.json:aerial-trees','Trees beyond the resort where the aerial shows canopy','reference feature','aerial canopy; species drawn from the mix in the photos; heights capped by the photographed skyline',points=[t[1:3] for t in backdrop['trees'] if t[4]=='aerial'],evidence=['IMG_2204.jpg','IMG_2205.jpg','IMG_2206.jpg'])
    # The measured stone decks round the small pools (data/pool_decks.json; outline built into skeleton.json).
    for d in json.loads((ROOT/'data/pool_decks.json').read_text())['pools']:
        p=next(p for p in s['pools'] if p['id']==d['id'])
        add('pool_decks.json:'+d['id']+'-deck',d['name'],'reference feature','measured band from the registry water ring; '+d['measurement']['fittedOn'],ring=p['deck'],evidence=[e for e in d['evidence'] if e!='map:ground'])
    for p in s.get('areas',[]):
        if p.get('kind')=='car_park':add('parking:'+p['name'],p['name'],'parking','map layout',ring=p['ring'])
    sf=s.get('seafront',{})
    if sf:
        add('area:beach',sf['beach']['name'],'area','OSM/map with independent aerial shoreline review',ring=sf['beach']['ring'],evidence=sf['beach'].get('evidence',[]))
        add('area:sea',sf['sea']['name'],'area','OSM/map',ring=sf['sea']['ring'])
        paseo_surface=json.loads((ROOT/'data/paseo_wall.json').read_text())['surface']
        add('area:paseo',sf['paseo']['name'],'area','OSM/map geometry; photo-backed surface material',evidence=paseo_surface['evidence'],points=sf['paseo']['points'],width=sf['paseo']['width'])
        add('area:barraka',sf['restaurant']['name'],'area','map/photo interpretation',ring=sf['restaurant']['ring'])
        # The paseo's sandstone retaining wall and timber edge (data/paseo_wall.json).
        pw=json.loads((ROOT/'data/paseo_wall.json').read_text())
        add('paseo_wall.json:'+pw['wall']['id'],pw['wall']['name'],'reference feature','authored photo/map interpretation',evidence=pw['wall']['evidence'],points=pw['wall']['face'])
        # The timber edge is on the paseo beside the wall: the mapped paseo points along the wall stand in for it.
        add('paseo_wall.json:'+pw['edge']['id'],pw['edge']['name'],'reference feature','authored photo/map interpretation',evidence=pw['edge']['evidence'],points=[q for q in sf['paseo']['points'] if nearest(q,pw['wall']['face'])[0]<8],width=sf['paseo']['width'])
    garden=json.loads((ROOT/'data/south_pool.json').read_text())
    bed=garden['arcadeBed']
    angle=math.radians(26)
    points=[[round(x*math.cos(angle)+z*math.sin(angle),3),round(z*math.cos(angle)-x*math.sin(angle),3)] for x,z in garden['walls'][bed['wall']]]
    add('south_pool.json:'+bed['id'],'South pool arcade flower bed','reference feature',bed['note'],evidence=bed['evidence'],points=points)
    south=garden['seawardLevel']
    add('south_pool.json:'+south['id'],south['name'],'reference feature','authored photo/map interpretation',evidence=south['evidence'],points=s['seaWall']['points'])
    for filename,key in [('cervantes_north_patios.json','walls'),('frontage_divisions.json','regions'),('cervantes_patio_walls.json','walls'),('cervantes_east_hedge.json','walls'),('dali_cervantes_threshold.json','zones'),('passages.json','passages'),('coastal_gate.json','walls')]:
        data=json.loads((ROOT/'data'/filename).read_text())
        for f in data[key]:
            # Passages refer to an existing registry part rather than a second footprint.
            id='building:'+f['id'] if key=='passages' else filename+':'+f['id']
            existing=next((r for r in result if r['id']==id),None)
            evidence=re.findall(r'[A-Za-z0-9][A-Za-z0-9_-]*\.jpg',json.dumps(f.get('evidence',[])))
            if existing:existing.update(name=f['name'],evidence=evidence)
            else:add(id,f['name'],'reference feature','authored photo/map interpretation',evidence=evidence,**{k:f[k] for k in ('ring','points') if k in f})
    def paseo_station(along,inland):
        for a,b in zip(pw['wall']['face'],pw['wall']['face'][1:]):
            length=math.dist(a,b)
            if along<=length:
                t=along/length
                return [a[0]+(b[0]-a[0])*t+(b[1]-a[1])/length*inland,a[1]+(b[1]-a[1])*t-(b[0]-a[0])/length*inland]
            along-=length
        raise ValueError('Paseo detail beyond shared wall')
    for f in json.loads((ROOT/'data/paseo_details.json').read_text())['features']:
        add('paseo_details.json:'+f['id'],f['name'],'reference feature','bounded photo interpretation; wall-relative positions estimated',evidence=f['evidence'],points=[paseo_station(s,f['inland']) for s in f['along']])
    junction=json.loads((ROOT/'data/junction_lawns.json').read_text())
    for tree in junction['trees']:
        add('junction_lawns.json:'+tree['id'],tree['name'],'reference feature','authored photo/map interpretation',evidence=tree['evidence'],points=[tree['point']])
    elena=json.loads((ROOT/'data/elena_north.json').read_text())
    for f in [elena['gateway'],*elena['walls'],*elena['beds'],*elena['planters'],elena['gardenPath'],elena['frontPatioFloor']]:
        add('elena_north.json:'+f['id'],f['name'],'reference feature','authored photo/map interpretation',evidence=f['evidence'],**{k:f[k] for k in ('ring','points') if k in f})
    fittings=json.loads((ROOT/'data/elena_portal_fittings.json').read_text())
    # Locate the wall lamp and bars from the lane axis also used in both renderers.
    def portal_point(station, offset):
        x,z=elena['lane']['from']
        u,v=elena['lane']['to']
        length=math.hypot(u-x,v-z)
        return [x+((u-x)*station-(v-z)*offset)/length, z+((v-z)*station+(u-x)*offset)/length]
    lamp=fittings['lantern']
    anchors=[portal_point(lamp['station'],lamp['offset'])]
    anchors.extend(portal_point(s,1.608) for s in [*fittings['shoulderStations'],fittings['grilleStation']])
    add('elena_portal_fittings.json:'+fittings['id'],fittings['name'],'reference feature',fittings['trust'],
        points=anchors,evidence=fittings['evidence'])
    sw=json.loads((ROOT/'data/middle_pool_sw_gateway.json').read_text())
    fl=json.loads((ROOT/'data/middle_pool_steps.json').read_text());L=math.dist(fl['foot'],fl['toward'])
    gate=[fl['foot'][i]+(fl['toward'][i]-fl['foot'][i])/L*sw['gatewayAlong'] for i in range(2)]
    add('middle_pool_sw_gateway.json:'+sw['id'],sw['name'],'reference feature','authored photo/map interpretation',evidence=sw['evidence'],points=[[round(v,2) for v in gate]])
    tunnel=json.loads((ROOT/'data/silvia_tunnel.json').read_text())
    placement=json.loads((ROOT/'data/silvia_map.json').read_text())
    ax,az=placement['entry'];fx,fz=placement['forward'];h=tunnel['dimensions']['width']/2;length=tunnel['dimensions']['length']
    points=[[ax+fz*x+fx*z,az-fx*x+fz*z] for x,z in [(-h,-3.65),(h,-3.65),(h,length+.35),(-h,length+.35)]]
    add('silvia_tunnel.json:'+tunnel['id'],tunnel['name'],'reference feature','approximate west registry connection; photo direction unresolved',evidence=tunnel['evidence'],points=points)
    ramp=json.loads((ROOT/'data/silvia_ramp_passages.json').read_text()) # photo-relative study: no world transform, so no map geometry
    add('silvia_ramp_passages.json:'+ramp['id'],ramp['name'],'reference feature','photo-relative study; not placed in the map; points are the 2-20 camera pin at the lane mouth and the 22-44 flight about 3 m ahead of IMG_2574 (GPS +-3 m), not measured geometry',evidence=ramp['evidence'],points=ramp['mouthPoints'])
    paving=json.loads((ROOT/'data/seaward_paving.json').read_text())
    for f in paving['features']:
        ring=next((b['ring'] for b in s['buildings'] if b['id']==f.get('building')),None)
        add('seaward_paving.json:'+f['id'],f['id'].replace('-',' '),'reference feature','photo-supported material; estimated extent',evidence=f['evidence'],**({'ring':ring} if ring else {'points':f['points']}))
    entry=json.loads((ROOT/'data/elena_gated_entry.json').read_text())
    add('elena_gated_entry.json:'+entry['id'],entry['name'],'reference feature','authored photo/map interpretation',evidence=entry['evidence'],ring=entry['ring'],points=entry['points'])
    walkway=json.loads((ROOT/'data/elena_walkway.json').read_text()) # covered walkway details: steps, ramp, floor, doors
    wf=walkway['frame'];wl=walkway['level'];hw=wf['halfWidth'];wlen=wf['length']
    wp=lambda a,b:[round(wf['origin'][0]+wf['along'][0]*a+wf['across'][0]*b,2),round(wf['origin'][1]+wf['along'][1]*a+wf['across'][1]*b,2)]
    wm=walkway['measured'];wo=wm['portal'];hw=wm['walls']['halfWidth'] # what the photos show, measured together
    top,ramp,split=wo['risers'][-1],wo['rampLength'],wo['split']
    cited=lambda *nodes:sorted({p for n in nodes for p in n['evidence']})
    add('elena_walkway.json:elena-walkway-floor','Calle Elena covered walkway · patterned floor and pebble mat','reference feature','measured from photos solved together; registry position and overall scale estimated',evidence=cited(wm['floor'],wm['pebbleMat']),ring=[wp(top,-hw),wp(wlen,-hw),wp(wlen,hw),wp(ramp,hw),wp(ramp,split),wp(top,split)])
    add('elena_walkway.json:elena-walkway-steps-ramp','Calle Elena covered walkway · portal steps, ledges and red studded ramp','reference feature','measured from photos solved together; registry position and overall scale estimated',evidence=cited(wo),ring=[wp(0,-hw),wp(top,-hw),wp(top,split),wp(ramp,split),wp(ramp,hw),wp(0,hw)])
    ws=wm['sides'];wd=[(sum(x['along'])/2,s['side'],x) for s in ws for x in [s['doubleDoor'],s['window'],*s['niches']]]+[(sum(wm['streetSign']['along'])/2,wm['streetSign']['side'],wm['streetSign'])]
    add('elena_walkway.json:elena-walkway-wall-details','Calle Elena covered walkway · walls, arches, entrance bays, doors, windows and signs','reference feature','measured from photos solved together; the two east bay doors are inferred; registry position and overall scale estimated',evidence=cited(wm['walls'],wm['arches'],*[x for _,_,x in wd]),points=[wp(a,s*hw) for a,s,_ in wd])
    we=[(s['side'],n) for s in ws for n in s['niches'] if n['door']=='inferred']
    add('elena_walkway.json:elena-walkway-east-bay-doors','Calle Elena covered walkway · doors at the back of the two east bays','reference feature','inferred: bays photographed, doors assumed to match the west ones',evidence=cited(*[n for _,n in we]),points=[wp(sum(n['along'])/2,s*(hw+n['depth'])) for s,n in we])
    wc=wm['courtBeds']
    add('elena_walkway.json:elena-walkway-court-kerbs','Calle Elena covered walkway · kerb corners beside the path beyond the west arch','reference feature','estimated: three path-side kerb corners cast through cameras fitted to the tunnel, on an assumed level floor',evidence=wc['evidence'],points=[wp(*p) for b in wc['beds'] for p in b['measuredCorners']])
    add('elena_walkway.json:elena-walkway-court-beds','Calle Elena covered walkway · hedge beds beyond the west arch','reference feature','photographed hedges and kerbs; corners that plants or the arch hide are estimated',evidence=wc['evidence'],points=[wp(a,c) for b in wc['beds'] for a in b['along'] for c in b['across'] if [a,c] not in b['measuredCorners']])
    east=json.loads((ROOT/'data/elena_east_patios.json').read_text()) # issue #38
    for f in [*east['walls'],east['pergola']]:
        add('elena_east_patios.json:'+f['id'],f['name'],'reference feature','authored photo/map interpretation',evidence=f['evidence'],**{k:f[k] for k in ('ring','points') if k in f})
    south_patios=json.loads((ROOT/'data/cervantes_east_south_patios.json').read_text())
    for f in [*south_patios['walls'],south_patios['door'],south_patios['pergola'],*south_patios['planting']]:
        add('cervantes_east_south_patios.json:'+f['id'],f['name'],'reference feature','bounded photo/aerial interpretation; dimensions estimated',evidence=f['evidence'],**({'points':[f['at']]} if 'at' in f else {k:f[k] for k in ('ring','points') if k in f}))
    south=json.loads((ROOT/'data/middle_pool_south_gate.json').read_text())
    # The gate and its wall bench (local along/across frame), so a photo of the bench links to this feature.
    sx,sz=south['center'];ux,uz=south['forward'];ba=sum(south['bench']['along'])/2;bc=sum(south['bench']['seat']['across'])/2
    add('middle_pool_south_gate.json:'+south['id'],south['name'],'reference feature','authored photo/map interpretation',evidence=south['evidence'],points=[south['center'],[round(sx+ux*ba-uz*bc,2),round(sz+uz*ba+ux*bc,2)]])
    south_at=lambda a,c:[round(sx+ux*a-uz*c,6),round(sz+uz*a+ux*c,6)]
    court=south['forecourt'];a,b=court['along'];c,d=court['across']
    add('middle_pool_south_gate.json:'+court['id'],court['name'],'reference feature','photo-supported paving; bounded estimated outline, unapproved placement',evidence=court['evidence'],ring=[south_at(a,c),south_at(b,c),south_at(b,d),south_at(a,d)])
    hedge=south['hedge']
    add('middle_pool_south_gate.json:'+hedge['id'],hedge['name'],'reference feature','photo-supported east hedge; estimated fragment with unresolved continuation',evidence=hedge['evidence'],points=[south_at(a,hedge['across']) for a in hedge['along']])
    entrance=json.loads((ROOT/'data/entrance_planters.json').read_text())
    def entrance_point(frame,p):
        x,z=p
        if frame=='pool':return south_at(z,x)
        f=placement['forward'];a=placement['entry']
        return [round(a[0]+f[1]*x+f[0]*z,6),round(a[1]-f[0]*x+f[1]*z,6)]
    for fragment in [*entrance['beds'],entrance['path']]:
        add('entrance_planters.json:'+fragment['id'],fragment['name'],'reference feature','bounded source-observed fragment; hidden back/ends and world placement estimated',evidence=fragment['evidence'],ring=[entrance_point(fragment['frame'],p) for p in fragment['ring']])
    frontages=json.loads((ROOT/'data/middle_pool_lane_frontages.json').read_text())
    lx,lz=frontages['origin']['center'];lane_at=lambda a,c:[round(lx+ux*a-uz*c,6),round(lz+uz*a+ux*c,6)]
    paving=frontages['paving'];sections=paving['sections']
    add('middle_pool_lane_frontages.json:'+paving['id'],paving['name'],'reference feature','four observed tile columns; bounded model surface and row pitch estimated',evidence=paving['evidence'],ring=[lane_at(a,left) for a,left,right in sections]+[lane_at(a,right) for a,left,right in reversed(sections)])
    apron=paving['apron'];a,b=apron['along'];c,d=apron['across']
    add('middle_pool_lane_frontages.json:'+apron['id'],apron['name'],'reference feature','photo-supported plain material; estimated existing connection and threshold',evidence=apron['evidence'],ring=[entrance_point('silvia',p) for p in [(c,a),(d,a),(d,b),(c,b)]])
    for bed in frontages['beds']:
        add('middle_pool_lane_frontages.json:'+bed['id'],bed['name'],'reference feature','bounded draft from observed frontage; world placement estimated',evidence=bed['evidence'],ring=[lane_at(*p) for p in bed['outline']])
    for opening in frontages['openings']:
        a,b=opening['facade'];t=opening['at'];length=math.dist(a,b);dx,dz=[(b[i]-a[i])/length for i in range(2)];cx,cz=[a[i]+(b[i]-a[i])*t for i in range(2)]
        ring=[[cx+dx*side*opening['width']/2+dz*front*opening['projection'],cz+dz*side*opening['width']/2-dx*front*opening['projection']] for side,front in [(-1,0),(1,0),(1,1),(-1,1)]]
        add('middle_pool_lane_frontages.json:'+opening['id'],opening['name'],'reference feature','observed grille construction; facade attachment and dimensions estimated',evidence=opening['evidence'],ring=ring)
    middle=json.loads((ROOT/'data/middle_pool.json').read_text())
    for f in [middle['gateway'],middle['planter']]:
        add('middle_pool.json:'+f['id'],f['name'],'reference feature','authored photo/map interpretation',evidence=f['evidence'],**{k:f[k] for k in ('ring','points') if k in f})
    f=json.loads((ROOT/'data/middle_pool_garden.json').read_text())
    add('middle_pool_garden.json:'+f['id'],f['name'],'reference feature',f['trust'],evidence=f['evidence'],points=f['points'])
    for f in middle.get('details',[]):
        add('middle_pool.json:'+f['id'],f['name'],'reference feature','photo-observed fitting; dimensions and ground anchor estimated, placement unverified',evidence=f['evidence'],points=[f['at']])
    picasso=json.loads((ROOT/'data/picasso_service_road.json').read_text())
    for f in picasso['features']:
        add('picasso_service_road.json:'+f['id'],f['name'],'reference feature','bounded single-photo estimate',points=f['points'],evidence=f['evidence'])
    north=json.loads((ROOT/'data/middle_pool_north.json').read_text())
    for f in [north['cap'],north['wall'],north['pergola'],north['steps']]:
        add('middle_pool_north.json:'+f['id'],f['name'],'reference feature','authored photo/map interpretation',evidence=f['evidence'],**{k:f[k] for k in ('ring','points') if k in f})
    result[-1]['points']=[north['steps']['foot'],north['steps']['toward']]
    for table in ('eva_east_fronts.json','eva_bench_fronts.json'):
        for row in json.loads((ROOT/'data'/table).read_text())['rows']:
            ring=next(b['ring'] for b in s['buildings'] if b['id']==row['building'])
            edge_points=[ring[i] for i in row['edges']]+[ring[(row['edges'][-1]+1)%len(ring)]]
            add(table+':'+row['id'],row['name'],'reference feature',row['trust'],
                points=edge_points,evidence=row['evidence'])
    eva=json.loads((ROOT/'data/eva_walled_lawn.json').read_text())
    add('eva_walled_lawn.json:'+eva['id'],eva['name'],'reference feature','authored photo/map interpretation',ring=eva['lawn']['ring'],evidence=eva['evidence']+eva['evaLawn']['evidence'])
    lane=json.loads((ROOT/'data/eva_lane.json').read_text())
    for run in lane['runs']:
        axis=run['axis'];cum=[0.0]
        for a,b in zip(axis,axis[1:]):cum.append(cum[-1]+math.dist(a,b))
        def at(sv,c,axis=axis,cum=cum):
            i=max(0,min(len(axis)-2,next((k for k in range(len(axis)-1) if sv<=cum[k+1]),len(axis)-2)));a,b=axis[i],axis[i+1];l=math.dist(a,b);t=(sv-cum[i])/l
            return [round(a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*c,2),round(a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*c,2)]
        half=lane['bandHalf']+lane['margin'];st=cum
        add('eva_lane.json:'+run['id'],run['name']+' · tiled band and aggregate margins','reference feature','photo-supported material and arrangement; widths read from tile proportions; '+run['axisBasis'],evidence=run['evidence'],ring=[at(v,-half) for v in st]+[at(v,half) for v in reversed(st)])
        edges=run['beds']+run['lawns']+run['spurs']+run['planters']
        add('eva_lane.json:'+run['id']+'-edges',run['name']+' · kerbs, beds and lawn edges','reference feature','photo-supported kerbs and edge types; bed depths and lawn extents estimated',evidence=sorted({e for f in edges for e in f.get('evidence',run['evidence'])}|{e for k in run['kerbs'] for e in k['evidence']}),points=[at((f['s'][0]+f['s'][1])/2,(f['c'][0]+f['c'][1])/2) for f in edges])
    jorge=json.loads((ROOT/'data/south_pool_passage.json').read_text())
    approach=json.loads((ROOT/'data/door_sills.json').read_text())['approach']
    ja,outward=approach['arch'],approach['outward']
    fwd,right=[-outward[0],-outward[1]],[outward[1],-outward[0]]
    def jat(ss,q):
        return [round(ja[0]+fwd[0]*ss+right[0]*q,2), round(ja[1]+fwd[1]*ss+right[1]*q,2)]
    add('south_pool_passage.json:'+jorge['id'],jorge['name'],'reference feature',jorge['trust'],evidence=jorge['evidence'],ring=[jat(0,-jorge['halfWidth']),jat(jorge['length'],-jorge['halfWidth']),jat(jorge['length'],jorge['halfWidth']),jat(0,jorge['halfWidth'])])
    lane=json.loads((ROOT/'data/jorge_lane.json').read_text())
    def jorge_spot(dist, offset, side):
        pts=next(s['points'] for s in s['streets'] if s['id']=='jorge'); left=dist
        for i in range(len(pts)-1):
            a,b=pts[i],pts[i+1]; dx,dz=b[0]-a[0],b[1]-a[1]; length=math.hypot(dx,dz)
            if left<=length or i==len(pts)-2:
                d=(dx/length,dz/length); lawn=(-d[1],d[0]); n=lawn if side=='lawn' else (-lawn[0],-lawn[1])
                t=left; return [round(a[0]+d[0]*t+n[0]*offset,2), round(a[1]+d[1]*t+n[1]*offset,2)]
            left-=length
    add('jorge_lane.json:'+lane['id']+'-bench','Calle Jorge white tiled benches','reference feature',lane['trust'],evidence=[p for p in lane['evidence'] if p!='IMG_2597.jpg'],points=[jorge_spot(dist,lane['benches']['offset'],'lawn') for dist in lane['benches']['along']])
    add('jorge_lane.json:'+lane['id']+'-benches-aerial','Calle Jorge benches placed from the aerial (not photographed)','reference feature',lane['benches']['aerialBasis'],evidence=['IMG_2231.jpg','IMG_2232.jpg'],points=[jorge_spot(b['along'],b['offset'],b['side']) for b in lane['benches']['aerial']])
    add('jorge_lane.json:'+lane['id']+'-verge','Calle Jorge lawns, garden kerb, planter walls with thresholds, hedges and wall planting (photographed east stretch)','reference feature',lane['trust'],evidence=lane['evidence'],points=[jorge_spot(dist,2,'lawn') for dist in (lane['photographed']['from']+4,110,lane['photographed']['to']-4)])
    add('jorge_lane.json:'+lane['id']+'-sign','Calle de Jorge sign and lamp','reference feature',lane['trust'],evidence=['IMG_2597.jpg'],points=[lane['sign']['at'],lane['lamp']['at']])
    def fitting(item):
        return jorge_spot(item['along'], item['offset'], item['side'])
    add('jorge_lane.json:'+lane['id']+'-west','Calle Jorge west entrance: flagged path, white kerbs, lamp, lawns, round trees and shrub border','reference feature',lane['west']['basis'],evidence=lane['west']['evidence'],points=[jorge_spot(lane['west']['from'],0,'lawn'),jorge_spot(lane['west']['to'],0,'lawn')])
    add('jorge_lane.json:'+lane['id']+'-guillermo-planter','Lantana planter wall along Calle Guillermo behind the Calle de Jorge plinth','reference feature',lane['guillermoPlanter']['basis'],evidence=lane['guillermoPlanter']['evidence'],points=[jorge_spot(lane['guillermoPlanter']['along'],lane['guillermoPlanter']['from'],'hedge'),jorge_spot(lane['guillermoPlanter']['along'],lane['guillermoPlanter']['to'],'hedge')])
    add('jorge_lane.json:'+lane['id']+'-lawn-palm','Tall slender palm on the main-pool lawn below Calle Jorge','reference feature',lane['lawnPalm']['basis'],evidence=lane['lawnPalm']['evidence'],points=[lane['lawnPalm']['at']])
    add('jorge_lane.json:'+lane['id']+'-guillermo-paving','Calle Guillermo paving beside the planter: squares at the junction, octagons beyond, covers','reference feature',lane['guillermoPaving']['basis'],evidence=lane['guillermoPaving']['evidence'],points=[jorge_spot(lane['guillermoPaving']['along'],-lane['guillermoPaving']['from'],'hedge'),jorge_spot(lane['guillermoPaving']['along'],lane['guillermoPaving']['to'],'hedge')])
    gw=lane['guillermoWest']
    add('jorge_lane.json:'+lane['id']+'-guillermo-west','West of Calle Guillermo: plain lawn wall, patio wall, hedged planters, lamp posts and brick border','reference feature',gw['basis'],evidence=gw['evidence'],points=[jorge_spot(gw['wall']['from'][0],gw['wall']['from'][1],'hedge'),jorge_spot(gw['planters']['along'],gw['planters']['runs'][0][0],'hedge'),jorge_spot(gw['planters']['along'],gw['planters']['runs'][-1][1],'hedge')])
    pl=lane['planting']
    add('jorge_lane.json:'+lane['id']+'-planting','Calle Jorge garden planting: small trees, bougainvillea in bract, west-entrance shrub border, lawn colour','reference feature',pl['basis'],evidence=pl['evidence'],points=[jorge_spot(t['at'][0],abs(t['at'][1]),'lawn' if t['at'][1]>=0 else 'hedge') for t in pl['trees']+pl['bougainvilleas']])
    add('jorge_lane.json:'+lane['id']+'-gateway','Calle Jorge gateway at the end of the flagged path, with its walls and cross-path','reference feature',lane['gateway']['basis'],evidence=lane['gateway']['evidence'],points=[jorge_spot(lane['gateway']['along'],0,'lawn'),jorge_spot(lane['gateway']['crossFlags']['along'],0,'lawn')])
    add('jorge_lane.json:'+lane['id']+'-middle','Calle Jorge from the gateway to 86 m: path, lawns, tree and second portal (inferred from the aerial)','reference feature',lane['middle']['basis'],evidence=lane['middle']['evidence'],points=[jorge_spot(lane['middle']['from'],0,'lawn'),jorge_spot(lane['middle']['portal']['along'],0,'lawn'),jorge_spot(lane['middle']['to'],0,'lawn')])
    add('jorge_lane.json:'+lane['id']+'-paths','Calle Jorge cross-paths to the house fronts and kerbed beds','reference feature',lane['trust'],evidence=['IMG_2182.jpg','IMG_2229.jpg','IMG_2231.jpg'],points=[jorge_spot(q[0],q[1],'lawn') for l in lane['crossPaths']['lines'] for q in l['points']]+[jorge_spot(sum(b['along'])/2,sum(b['offset'])/2,'lawn') for b in lane['beds']])
    add('jorge_lane.json:'+lane['id']+'-fittings','Calle Jorge tiles, covers, dragon tree, cactus, olive, plaques and lamp','reference feature',lane['trust'],evidence=['IMG_2183.jpg','IMG_2230.jpg','IMG_2231.jpg','IMG_2233.jpg','IMG_2234.jpg','IMG_2596.jpg','IMG_2597.jpg'],points=[fitting(lane['yucca']),fitting(lane['cactus'])]+[fitting(p) for p in lane['plaques']]+[jorge_spot(d,lane['lamps']['offset'],lane['lamps']['side']) for d in lane['lamps']['along']]+[fitting(lane['olive']),fitting(lane['grassCover'])])
    alberto=json.loads((ROOT/'data/alberto_passage.json').read_text());af=alberto['frame']
    aat=lambda a,d:[round(af['origin'][0]+af['along'][0]*a+af['in'][0]*d,2),round(af['origin'][1]+af['along'][1]*a+af['in'][1]*d,2)]
    add('alberto_passage.json:'+alberto['id']+'-porch',alberto['name'],'reference feature','photo-supported porch in the registry recess; sizes and furniture positions estimated',evidence=alberto['evidence'],ring=[aat(0,alberto['platform']['step']['from']),aat(af['width'],alberto['platform']['step']['from']),aat(af['width'],af['depth']),aat(0,af['depth'])])
    add('alberto_passage.json:'+alberto['id']+'-route','Calle Alberto 22-40 · likely passage to the inner courtyard','reference feature','inferred from the registry courtyard and the porch; not seen',evidence=alberto['evidence'],points=alberto['route']['points'])
    barraka=json.loads((ROOT/'data/barraka_boardwalk.json').read_text())
    for key in ('boardwalk','sign','seating','boat'):
        f=barraka[key]
        geom={'ring':f['ring']} if 'ring' in f else {'points':f.get('points') or ([f['point']] if 'point' in f else f['parasols'])}
        add('barraka_boardwalk.json:'+f['id'],f['name'],'reference feature','authored photo/map interpretation',evidence=f['evidence'],**geom)
    verge=json.loads((ROOT/'data/beach_verge.json').read_text())
    add('beach_verge.json:'+verge['grass']['id'],'Grass in front of the beach gateway and railings','reference feature','rough aerial/photo outline; unmeasured',evidence=verge['evidence'],ring=verge['grass']['ring'])
    add('beach_verge.json:'+verge['shrubs']['id'],'Shrubs in front of the beach gateway and railings','reference feature','rough aerial/photo outline; Details only',evidence=verge['evidence'],points=[c[:2] for c in verge['shrubs']['clumps']])
    frontage=json.loads((ROOT/'data/barraka_frontage.json').read_text())
    lounge=frontage['lounge']
    add('barraka_frontage.json:'+lounge['id'],lounge['name'],'reference feature','photo interpretation; seasonal furniture, position about 3 m',evidence=lounge['evidence'],points=[lounge['centre'],*lounge['rope']['posts'],lounge['menuStand'],lounge['easel']])
    crossing=frontage['crossing']
    add('barraka_frontage.json:'+crossing['id'],crossing['name'],'reference feature','photo/aerial interpretation; flush marking, position about 2 m',evidence=crossing['evidence'],points=[crossing['at']])
    barraka_facade=json.loads((ROOT/'data/barraka_facade.json').read_text())
    facade=barraka_facade['facade']
    add('barraka_facade.json:'+facade['id'],facade['name'],'reference feature',facade['trust'],evidence=facade['evidence'],ring=next(b['ring'] for b in s['buildings'] if b['id']==barraka_facade['buildingId']))
    fence=json.loads((ROOT/'data/seafront_fence.json').read_text())
    a=math.radians(26); unturn=lambda p:[round(p[0]*math.cos(a)+p[1]*math.sin(a),2),round(-p[0]*math.sin(a)+p[1]*math.cos(a),2)]
    for key,name in (('gate','Beach gateway from the big-pool lawn'),('rampWall','White wall beside the paseo ramp'),('railing','Green bar railing on a sandstone plinth along the big-pool lawn')):
        f=fence[key]
        add('seafront_fence.json:'+f['id'],name,'reference feature','photo/aerial/survey interpretation; position about 1-2 m',evidence=fence['evidence'],points=[unturn(q) for q in (f['points'] if 'points' in f else [f['at']])])
    lane_walls=json.loads((ROOT/'data/lane_walls.json').read_text()) # garden and patio walls along Calle Elena, Calle Jorge and Calle Cervantes
    for w in lane_walls['walls']:
        add('lane_walls.json:'+w['id'],w['name'],'reference feature','photo/aerial interpretation; about 1 m' if w['evidence'] else 'inferred from the aerial and the registry; about 1 m',evidence=w['evidence'],points=w['points'])
    det=json.loads((ROOT/'data/elena_junction_details.json').read_text()) # Elena junction planting, lamp and sign (Show details)
    loira=json.loads((ROOT/'data/loira_boundary.json').read_text())
    add('loira_boundary.json:'+loira['id'],loira['name'],'reference feature',loira['trust'],evidence=loira['evidence'],points=loira['points'])
    gregorio=json.loads((ROOT/'data/gregorio_restaurant.json').read_text())
    add('gregorio_restaurant.json:'+gregorio['id'],gregorio['name'],'reference feature',gregorio['trust'],evidence=[],ring=gregorio['mainBuilding']['ring'])
    gregorio_surr=json.loads((ROOT/'data/gregorio_surroundings.json').read_text())
    add('gregorio_surroundings.json:'+gregorio_surr['id'],gregorio_surr['name'],'reference feature',gregorio_surr['trust'],evidence=[],ring=gregorio_surr['drivewayForecourt']['ring'])
    loira_north=json.loads((ROOT/'data/loira_north_outlines.json').read_text())
    add('loira_north_outlines.json:'+loira_north['id'],loira_north['name'],'reference feature',loira_north['trust'],evidence=[],ring=loira_north['coverageRing'])
    lisa_ne=json.loads((ROOT/'data/lisa_shop_ne_outlines.json').read_text())
    add('lisa_shop_ne_outlines.json:'+lisa_ne['id'],lisa_ne['name'],'reference feature',lisa_ne['trust'],evidence=[],ring=lisa_ne['coverageRing'])
    lisa_det=json.loads((ROOT/'data/lisa_shop_details.json').read_text())
    add('lisa_shop_details.json:'+lisa_det['id'],lisa_det['name'],'reference feature',lisa_det['trust'],evidence=[e for e in lisa_det.get('evidence',[]) if e.startswith('ref:')],ring=lisa_det['coverageRing'])
    juan_gris=json.loads((ROOT/'data/juan_gris_pergolas.json').read_text())
    for pergola in juan_gris['pergolas']:
        a,b=pergola['wall']
        scale=juan_gris['width']/math.dist(a,b)
        dx,dz=(a[1]-b[1])*scale,(b[0]-a[0])*scale
        ring=[a,b,[b[0]+dx,b[1]+dz],[a[0]+dx,a[1]+dz]]
        add('juan_gris_pergolas.json:'+pergola['id'],pergola['name'],'reference feature',juan_gris['trust'],evidence=pergola['evidence'],ring=ring)
    lanewalls={w['id']:w for w in json.loads((ROOT/'data/lane_walls.json').read_text())['walls']}
    bax=json.loads((ROOT/'data/elena_south_beds.json').read_text())['axis']
    lamp=det['lamp']; lamp_at=[bax['origin'][j]+bax['along'][j]*lamp['s']+bax['right'][j]*lamp['o'] for j in range(2)]
    where={'cypresses':[c['at'] for c in det['cypresses']],
           'climbers':[p for c in det['climbers'] for p in lanewalls[c['wall']]['points'][c['segment']:c['segment']+2]],
           'lamp':[lamp_at,lamp_at],'sign':lanewalls[det['sign']['wall']]['points'][:2],
           'shrubs':lanewalls['elena-south-lawn-west-wall']['points'][:2],'facade':[p for f in det['facade'] for p in f['face']],'windows':[p for w in det['windows'] for p in w['face']]}
    for key,name in (('cypresses','Elena south · cypresses at the far wall'),('climbers','Elena south · bougainvillea and vines on the lawn walls'),('lamp','Elena south · lamp post in the east hedge bed'),('sign','Elena south · CALLE ELENA tile sign'),('shrubs','Elena south · shrubs at the west wall foot'),('facade','Elena south · corner house balcony ledge and piers'),('windows','Elena south · small window on the blank face behind the cypress wall')):
        add('elena_junction_details.json:'+key,name,'reference feature','photo interpretation through the solved Elena 24 roof cameras; detail on reviewed structure',points=where[key],evidence=det['evidence'])
    cd=json.loads((ROOT/'data/elena_north_corner_details.json').read_text()) # Elena north corner: bougainvillea, lantern, tile sign (Show details)
    cw=lanewalls[cd['wall']]['points']
    def on_wall(seg,t):
        a,b=cw[seg],cw[seg+1]; l=math.dist(a,b); return [round(a[0]+(b[0]-a[0])*t/l,3),round(a[1]+(b[1]-a[1])*t/l,3)]
    for key,name,pts in (('climbers','Elena north corner · bougainvillea over the patio wall',[on_wall(c['segment'],t) for c in cd['climbers'] for t in (c['from'],c['to'])]),
                         ('lamp','Elena north corner · lantern on its bracket',[on_wall(cd['lamp']['segment'],cd['lamp']['at'])]),
                         ('sign','Elena north corner · CALLE DE ELENA tiles',[on_wall(cd['sign']['segment'],cd['sign']['centre'])])):
        add('elena_north_corner_details.json:'+key,name,'reference feature','photo interpretation from unsolved ground photos; detail on reviewed structure',points=pts,evidence=cd['evidence'])
    # Elena 25 is a lane-facing reveal only. Never mark the registry part as a passage.
    mouth=json.loads((ROOT/'data/elena_25.json').read_text())
    streets=json.loads((ROOT/'data/street_layout.json').read_text())['streets']
    start,end=next(l['points'][:2] for l in streets if l['id']=='elena-south')
    dx,dz=[(b-a)/math.dist(start,end) for a,b in zip(start,end)]
    jambs=[[start[0]+dx*t+dz*mouth['front'],start[1]+dz*t-dx*mouth['front']]
           for t in (mouth['station']-mouth['opening'],mouth['station']+mouth['opening'])]
    add('elena_25.json:'+mouth['id'],'Elena 25 · inferred street arch','reference feature',
        mouth['basis'],points=jambs,evidence=mouth['evidence'])
    for bed in json.loads((ROOT/'data/elena_south_beds.json').read_text())['planters']: # Elena south hedge beds, same kind as the Cervantes ones
        add('elena_south_beds.json:'+bed['id'],bed['name'],'reference feature','photo interpretation through the solved Elena 24 roof cameras against the lane tiles and house fronts; about 0.5 m along, 0.2 m across',ring=bed['ring'],evidence=bed['evidence'])
    for bed in json.loads((ROOT/'data/cervantes_lane_edges.json').read_text())['planters']: # Cervantes beds and hedge planters
        add('cervantes_lane_edges.json:'+bed['id'],bed['name'],'reference feature','photo interpretation against the registry house fronts and the lane tiles; about 1 m along, 0.2 m across',ring=bed['ring'],evidence=bed['evidence'])
    for bed in json.loads((ROOT/'data/elena_north_corner.json').read_text())['planters']: # the raised bed up the west side of the Elena north mouth
        add('elena_north_corner.json:'+bed['id'],bed['name'],'reference feature','photo interpretation against the registry house front, the mapped lanes and tile counts; about 0.5 m',ring=bed['ring'],evidence=bed['evidence'])
    picasso_wall=json.loads((ROOT/'data/picasso_lawn_wall.json').read_text())
    add('picasso_lawn_wall.json:'+picasso_wall['id'],picasso_wall['name'],'reference feature','photo/aerial interpretation; the lawn edge, about 1 m',evidence=picasso_wall['evidence'],points=picasso_wall['points'])
    car_park=json.loads((ROOT/'data/picasso_car_park.json').read_text()) # main car park: long east wall and round island
    add('picasso_car_park.json:'+car_park['wall']['id'],car_park['wall']['name'],'reference feature','aerial line (about 0.3-1 m) and unsolved photos; height from IMG_3125 vanishing lines',evidence=['IMG_3124.jpg','IMG_3125.jpg','IMG_3129.jpg'],points=car_park['wall']['points'])
    isle=car_park['island']
    add('picasso_car_park.json:'+isle['id'],'Round hedged palm island in the main car park','reference feature','aerial brightness profiles, about 0.5 m; unsolved IMG_3100',evidence=['IMG_3100.jpg','IMG_3189.jpg'],ring=[[round(isle['centre'][0]+isle['radius']*math.cos(i*math.pi/12),2),round(isle['centre'][1]+isle['radius']*math.sin(i*math.pi/12),2)] for i in range(24)])
    gh=car_park['gatehouse'] # the entrance island's gatehouse (not in the registry)
    add('picasso_car_park.json:'+gh['id'],gh['name'],'reference feature','Google 3D top-down screenshot registered to the aerial, about 1.5 m; Street View Oct 2024',evidence=gh['evidence'],ring=gh['ring'])
    ent=json.loads((ROOT/'data/picasso_entrance_details.json').read_text()) # north entrance: wings, plinth, windows, signs, pillar, lantern, planting
    gh_ring=car_park['gatehouse']['ring']
    for key,name,geom in (('wings','North entrance · gatehouse wing walls',dict(points=[p for w in ent['wings'] for p in (w['from'],w['to'])])),
                          ('plinth','North entrance · CALLE DE PICASSO plinth',dict(points=[ent['plinth']['at'],ent['plinth']['at']])),
                          ('windows','North entrance · gatehouse arched grilled windows',dict(ring=gh_ring)),
                          ('signs','North entrance · STOP, beach, no-entry and dead-end signs and the community board',dict(points=[s['at'] for s in ent['signs']])),
                          ('pillar','North entrance · notice pillar at the narrow planter',dict(points=[ent['pillar']['at'],ent['pillar']['at']])),
                          ('lantern','North entrance · lantern by the plinth',dict(points=[ent['lantern']['at'],ent['lantern']['at']])),
                          ('planting','North entrance · island strelitzias, cycads, tree and palm, planter bougainvillea',dict(points=[p['at'] for p in ent['planting']]))):
        add('picasso_entrance_details.json:'+key,name,'reference feature','Street View Oct 2024 and the registered Google 3D top-down view; positions about 1 m',evidence=ent['evidence'],**geom)
    for bar in car_park.get('barriers',[]): # the north-entrance security barrier (boom line, closed)
        add('picasso_car_park.json:'+bar['id'],bar['name'],'reference feature','phone pin (about 5 m) and ground-plane readings in unsolved IMG_3131; pivot end inferred',evidence=bar['evidence'],points=[bar['pivot'],bar['restPost']])
    cp_det=json.loads((ROOT/'data/picasso_car_park_details.json').read_text()) # Show-details trees, island planting, south accessible bays and parked cars
    cp_det_pts=[cp_det['island']['hedgeRing']['centre']]+[p['at'] for p in cp_det['centreRowPalms']['items']]+[p['at'] for p in cp_det['westStripTrees']['items']]+[p['at'] for p in cp_det['southEnd']['plants']]+[p['at'] for p in cp_det['eastRoadTrees']['items']]
    add('picasso_car_park_details.json:picasso-car-park-trees-and-cars',cp_det['name'],'reference feature','Esri aerial and unsolved ground photos (IMG_3097, 3098, 3100, 3125, 3129, 3189, 3194); Show details only',evidence=[e for e in cp_det['evidence'] if e!='map:ground'],points=cp_det_pts)
    dali_det=json.loads((ROOT/'data/dali_car_park_details.json').read_text()) # Show-details parked cars, west eucalyptus screen, lawn bollards, CCTV post and seaward turning area details
    dali_det_pts=list(dali_det['lawnBollards']['items'])+[dali_det['cctvPost']['at'],dali_det['seawardEnd']['seawardLamp']['at'],dali_det['seawardEnd']['gateShrub']['at'],dali_det['seawardEnd']['coastalPalm']['at']]+[s['at'] for s in dali_det['seawardEnd']['noParkingSigns']]
    add('dali_car_park_details.json:dali-car-park-details',dali_det['name'],'reference feature','unsolved ground photos along Pintor Dalí; Show details only',evidence=dali_det['evidence'],points=dali_det_pts)
    ce_str=json.loads((ROOT/'data/cervantes_east_structure.json').read_text()) # Cervantes east: junction & further north lawns, ramped garden wall with arched door, seat pillar and brick steps
    for item in (*ce_str['lawns'], ce_str['gardenWall'], ce_str['seatPillar'], ce_str['brickSteps'], ce_str['octagonPaving']):
        add('cervantes_east_structure.json:'+item['id'],item['name'],'reference feature','unsolved ground photos (IMG_3202, IMG_2442, IMG_2444, IMG_3203, IMG_2446) in Cervantes axis frame',evidence=item['evidence'],ring=item['ring'])
    ce_det=json.loads((ROOT/'data/cervantes_east_details.json').read_text()) # Cervantes east Show-details trees, candelabra cacti, lanterns, paving accents and gable details
    ce_ax=ce_det['axis']; ce_pt=lambda s,o:[round(ce_ax['origin'][0]+ce_ax['along'][0]*s+ce_ax['right'][0]*o,2),round(ce_ax['origin'][1]+ce_ax['along'][1]*s+ce_ax['right'][1]*o,2)]
    ce_det_pts=[ce_det['junctionLantern']['at'],ce_pt(ce_det['furtherNorthLawn']['lantern']['s'],ce_det['furtherNorthLawn']['lantern']['o']),*[ce_pt(c['s'],c['o']) for c in ce_det['candelabraCacti']['items']],ce_pt(ce_det['junctionLawn']['pollardedTree']['s'],ce_det['junctionLawn']['pollardedTree']['o']),ce_pt(ce_det['junctionLawn']['featheryTree']['s'],ce_det['junctionLawn']['featheryTree']['o'])]
    ce_det_ev=sorted({e for k in ('junctionLawn','candelabraCacti','furtherNorthLawn','junctionLantern','pavingAccents','southGableWall') for e in ce_det[k].get('evidence',[])})
    add('cervantes_east_details.json:cervantes-east-details',ce_det['name'],'reference feature','unsolved ground photos (IMG_3202, IMG_2442, IMG_2444, IMG_3203, IMG_2446); Show details only',evidence=ce_det_ev,points=ce_det_pts)
    ewf=json.loads((ROOT/'data/eva_west_frontages.json').read_text()) # Calle Eva west garden walls, doors, plaques, bollard, hatches, CCTV and planting
    eva_w=next(r for r in json.loads((ROOT/'data/eva_lane.json').read_text())['runs'] if r['id']=='eva-lane-west')['axis']
    ewf_pts=[eva_w[0],eva_w[-1]]
    add('eva_west_frontages.json:eva-west-frontages',ewf['name'],'reference feature','unsolved ground photos (IMG_2549, IMG_2551, IMG_2552, IMG_2553, IMG_2555) along eva-lane-west',evidence=ewf['evidence'],points=ewf_pts)
    fg=json.loads((ROOT/'data/picasso_formal_garden.json').read_text()) # formal parterre garden, fountain, directory sign and lower courtyard
    nw=fg['parterre']['nwCorner']
    add('picasso_formal_garden.json:picasso-formal-garden-nw','Formal parterre NW corner: kerb, boxwood hedge, topiary, yucca, directory sign and bench','reference feature','unsolved ground photos (IMG_3184, IMG_3097, IMG_3098) and Esri aerial',evidence=nw['evidence'],points=[nw['topiaryAt'],nw['yuccaAt'],nw['signAt'],nw['benchAt']])
    ct=fg['courtyard']
    add('picasso_formal_garden.json:picasso-formal-garden-interior-and-courtyard','Formal parterre interior, fountain and lower courtyard planting','reference feature','inferred from Esri aerial and Dave recollection (28 Nov 2026); no ground photo yet',evidence=[],ring=fg['parterre']['corners'],points=[fg['parterre']['fountain']['centre'],ct['shadeTree']['at'],ct['officePalm']['at'],*[p['at'] for p in ct['southPalms']]])
    garden=json.loads((ROOT/'data/cervantes_garden_door.json').read_text())
    wall_points=[[garden['origin'][i]+a*garden['along'][i] for i in range(2)] for a in [-garden['wallWidth']/2,garden['wallWidth']/2]]
    add('cervantes_garden_door.json:'+garden['id'],garden['name'],'reference feature','authored photo/levels interpretation',points=wall_points,evidence=garden['evidence'])
    for part in ('patio','bed','eastPlanter'):
        f=garden[part]
        add('cervantes_garden_door.json:'+f['id'],f['id'],'reference feature','authored photo/levels interpretation',ring=f['ring'],evidence=f['evidence'])
    for roof in json.loads((ROOT/'data/north_west_canopies.json').read_text())['canopies']:
        add('north_west_canopies.json:'+roof['id'],roof['name'],'reference feature','individually observed upper balcony roof; aerial trace estimated',ring=roof['ring'],evidence=roof['evidence'])
    for t in json.loads((ROOT/'data/raised_terraces.json').read_text())['terraces']:
        add('raised_terraces.json:'+t['id'],t['name'],'reference feature','authored photo/levels interpretation',ring=t['outline'],evidence=t['evidence'])
    for name in ('cervantes_elena_steps','cervantes_alberto_steps','middle_pool_steps'):
        steps=json.loads((ROOT/f'data/{name}.json').read_text())
        add('steps:'+steps['id'],steps['name'],'reference feature','authored photo/map interpretation',points=[steps['foot'],steps['toward']],evidence=steps['evidence'])
    sf=json.loads((ROOT/'data/picasso_service_frontage.json').read_text()) # south of the car park: hotel lower wing, bin yard, utility row
    w=sf['hotelWing'];add('picasso_service_frontage.json:'+w['id'],w['name'],'reference feature','registry footprint; laser-survey top; unsolved photos',evidence=w['evidence'],ring=w['ring'])
    y=sf['binYard'];add('picasso_service_frontage.json:'+y['id'],y['name'],'reference feature','laser surface model (2 m grid, about 1 m) and unsolved photos',evidence=y['evidence'],points=[y['front'][0],y['front'][1],y['northEnd'][1],y['roadFace'][0]])
    for f in sf['buildings']:
        add('picasso_service_frontage.json:'+f['id'],f['name'],'reference feature','laser surface model (2 m grid, about 1 m) and unsolved photos',evidence=f['evidence'],ring=f['ring'])
    bd=sf['binStoreDetails'];add('picasso_service_frontage.json:'+bd['id'],bd['name'],'reference feature','positions read along each wall at its own scale in unsolved photos, about 0.3 m',evidence=bd['evidence'],points=[y['front'][0],y['front'][1],y['roadFace'][0],y['roadFace'][1]])
    for f in [sf['recess'],sf['slattedGate'],sf['serviceGate']]:
        add('picasso_service_frontage.json:'+f['id'],f['name'],'reference feature','photo order and judged offsets; unsolved photos',evidence=f['evidence'],points=f['points'])
    bl=json.loads((ROOT/'data/picasso_beach_lane.json').read_text()) # the road on to the beach: tower, east terrace, lane mouth
    add('picasso_beach_lane.json:'+bl['tower']['id'],bl['tower']['name'],'reference feature','laser surface model peak (2 m grid, about 1 m) and unsolved photos',evidence=bl['tower']['evidence'],points=[bl['tower']['centre']])
    add('picasso_beach_lane.json:'+bl['eastTerrace']['id'],bl['eastTerrace']['name'],'reference feature','registry strip; unsolved IMG_2613',evidence=bl['eastTerrace']['evidence'],ring=bl['eastTerrace']['ring'])
    add('picasso_beach_lane.json:'+bl['mouth']['id'],bl['mouth']['name'],'reference feature','read from unsolved photos, about 1 m',evidence=bl['mouth']['evidence'],points=[bl['mouth']['bollard'],bl['mouth']['grate']['centre']])
    fc=json.loads((ROOT/'data/picasso_forecourt.json').read_text()) # the forecourt by the pool building: 90 MILES upper block, garden wall, containers
    up=fc['ninetyMiles'];a,b=up['ring'][0],up['ring'][1];l=math.dist(a,b);sg=fc['sign']
    add('picasso_forecourt.json:'+up['id'],up['name'],'reference feature','registry edge, laser surface band (2 m grid, about 1 m) and unsolved IMG_3118',evidence=up['evidence'],ring=up['ring'])
    add('picasso_forecourt.json:'+sg['id'],sg['name'],'reference feature','bearing from unsolved IMG_3118 onto the upper block, about 1 m',evidence=sg['evidence'],points=[[round(a[0]+(b[0]-a[0])*sg['along']/l,2),round(a[1]+(b[1]-a[1])*sg['along']/l,2)]])
    add('picasso_forecourt.json:'+fc['gardenWall']['id'],fc['gardenWall']['name'],'reference feature','bearings and horizon distance in unsolved photos, survey cells and aerial band, 2-3 m',evidence=fc['gardenWall']['evidence'],points=fc['gardenWall']['points'])
    add('picasso_forecourt.json:'+fc['containers']['id'],fc['containers']['name'],'reference feature','bearings and apparent size in unsolved photos, 2-3 m',evidence=fc['containers']['evidence'],points=fc['containers']['centres'])
    lawn=json.loads((ROOT/'data/picasso_west_lawn.json').read_text()) # Calle de Picasso's raised grass strip and retaining wall
    o,w=lawn['frame']['origin'],lawn['frame']['toward'];l=math.dist(o,w);U=[(w[0]-o[0])/l,(w[1]-o[1])/l];at=lambda s,q:[round(o[0]+U[0]*s-U[1]*q,2),round(o[1]+U[1]*s+U[0]*q,2)]
    add('picasso_west_lawn.json:'+lawn['id'],lawn['name'],'reference feature','laser-survey levels; wall line where the survey steps, not photographed',evidence=lawn['evidence'],points=[at(s,lawn['wall']['offset']) for span in lawn['spans'] for s in span])
    fp=json.loads((ROOT/'data/picasso_front_patios.json').read_text()) # Calle de Picasso west-side marked-out front patios (aerial + IMG_3196.jpg style, inferred)
    for pt in fp['patios']:
        add('picasso_front_patios.json:'+pt['id'],pt['name'],'reference feature',pt['trust'],evidence=pt['evidence'],ring=pt['ring'])
    for steps in json.loads((ROOT/'data/picasso_path_steps.json').read_text())['flights']: # Calle de Picasso: drops from the laser survey, form inferred
        add('steps:'+steps['id'],steps['name'],'reference feature','laser-survey drop; steps beside a ramp inferred, not photographed',points=[steps['foot'],steps['toward']],evidence=steps['evidence'])

    dali_street=json.loads((ROOT/'data/dali_street.json').read_text())
    stop_n=dali_street['fence']['stopBeforeLastSegments']
    fence_pts=next(b['points'] for b in s['boundaryReference']['barriers'] if b['id']==dali_street['fence']['barrierId'])
    dressed=fence_pts[:-stop_n] if stop_n else fence_pts
    add('dali_street.json:'+dali_street['fence']['id'],dali_street['fence']['name'],'reference feature',dali_street['fence']['trust'],points=dressed,evidence=dali_street['fence']['evidence'])
    add('dali_street.json:'+dali_street['hedge']['id'],dali_street['hedge']['name'],'reference feature',dali_street['hedge']['trust'],points=dressed,evidence=dali_street['hedge']['evidence'])
    add('dali_street.json:'+dali_street['lanterns']['id'],dali_street['lanterns']['name'],'reference feature',dali_street['lanterns']['trust'],points=dali_street['lanterns']['points'],evidence=dali_street['lanterns']['evidence'])
    for r in s['boundaryReference'].get('ramps',[]):add('ramp:'+r['id'],r['name'],'reference feature','authored photo/map interpretation',points=r['points'],evidence=re.findall(r'[A-Za-z0-9][A-Za-z0-9_-]*\.jpg',json.dumps(r['evidence'])))
    coastal=json.loads((ROOT/'data/coastal_gate.json').read_text())['gate']
    add('gate:'+coastal['id'],coastal['name'],'reference feature','authored photo/map interpretation',points=coastal['points'],evidence=coastal['evidence'])
    dcp=json.loads((ROOT/'data/dali_coastal_patios.json').read_text())
    for pt in dcp['patios']:
        add('dali_coastal_patios.json:'+pt['id'],pt['name'],'reference feature',pt['trust'],evidence=pt['evidence'],ring=pt['ring'])
    for gd in dcp['gardens']:
        add('dali_coastal_patios.json:'+gd['id'],gd['name'],'reference feature',gd['trust'],evidence=gd['evidence'],ring=gd['ring'])
    for wl in dcp['walls']:
        add('dali_coastal_patios.json:'+wl['id'],wl['name'],'reference feature',wl['trust'],evidence=wl['evidence'],points=wl['points'])
    df=json.loads((ROOT/'data/dali_frontages.json').read_text())
    for pl in df['planters']:
        add('dali_frontages.json:'+pl['id'],pl['name'],'reference feature',pl['trust'],evidence=pl['evidence'],ring=pl['ring'])
    for wl in df['walls']:
        add('dali_frontages.json:'+wl['id'],wl['name'],'reference feature',wl['trust'],evidence=wl['evidence'],points=wl['points'])
    # Issue #57: door sills, the kerbed Dalí footpath and the south Dalí approach (data/door_sills.json).
    sills=json.loads((ROOT/'data/door_sills.json').read_text())
    for f in sills['sills']:add('door_sills.json:'+f['id'],f['name'],'reference feature','photo-placed sill; height from the levels survey',evidence=f['evidence'],points=[f['door']])
    k,a=sills['footpathKerb'],sills['approach']
    add('door_sills.json:'+k['id'],k['name'],'reference feature','photo-supported kerb on the mapped car park edge; extent estimated',evidence=k['evidence'],points=[[k['origin'][i]+k['along'][i]*t for i in range(2)] for t in (0,k['length'])])
    add('door_sills.json:'+a['id'],a['name'],'reference feature','photo-supported approach square to the registry arch recess; length estimated',evidence=a['evidence'],points=[[a['arch'][i]+a['outward'][i]*t for i in range(2)] for t in (0,a['foot'])])
    # The Dalí house-side strip at its surveyed levels (data/dali_strip_levels.json, src/dali-strip-levels.ts).
    strip=json.loads((ROOT/'data/dali_strip_levels.json').read_text())
    zones={z['id']:z['ring'] for z in json.loads((ROOT/'data/dali_cervantes_threshold.json').read_text())['zones']}
    zones.update({z['id']:z['ring'] for z in strip['extension']})
    for z in strip['extension']:add('dali_strip_levels.json:'+z['id'],z['name'],'reference feature',strip['extensionTrust'],evidence=z['evidence'],ring=z['ring'])
    for b in strip['beds']:add('dali_strip_levels.json:'+b['id'],b['name'],'reference feature',b['trust'],evidence=b['evidence'],points=[p for i in b['zones'] for p in zones[i]])
    add('dali_strip_levels.json:'+strip['pier']['id'],strip['pier']['name'],'reference feature',strip['pier']['trust'],evidence=strip['pier']['evidence'],points=[strip['pier']['at']])
    lawn=json.loads((ROOT/'data/main_pool_lawn.json').read_text())
    def ribbon(points,half):
        left,right=[],[]
        for i,p in enumerate(points):
            b=points[i-1] if i else p; a=points[i+1] if i<len(points)-1 else p
            dx,dz=a[0]-b[0],a[1]-b[1]; n=math.hypot(dx,dz) or 1
            left.append([round(p[0]+dz/n*half,2),round(p[1]-dx/n*half,2)])
            right.append([round(p[0]-dz/n*half,2),round(p[1]+dx/n*half,2)])
        return left+right[::-1]
    fit=lawn['fittings']
    add('main_pool_lawn.json:'+fit['id'],fit['name'],'reference feature',lawn['trust'],evidence=fit['evidence'],points=fit['bollards']+fit['bins'])
    rooms=lawn['rooms']
    add('main_pool_lawn.json:'+rooms['id'],rooms['name'],'reference feature',lawn['trust'],evidence=rooms['evidence'],points=[p for w in rooms['walls'] for p in w['points']]+[q['at'] for q in rooms['plants']])
    hedge=lawn['hedge']
    add('main_pool_lawn.json:'+hedge['id'],hedge['name'],'reference feature',lawn['trust'],evidence=hedge['evidence'],points=[hedge['shower']])
    deck=lawn['deck']
    add('main_pool_lawn.json:'+deck['id'],deck['name'],'reference feature',lawn['trust'],evidence=deck['evidence'],points=[[-31.0,105.0],[-28.0,102.0]])
    steps=lawn['steps']
    add('main_pool_lawn.json:'+steps['id'],steps['name'],'reference feature',lawn['trust'],evidence=steps['evidence'],points=[[-35.0,97.51],[-31.04,104.82]])
    shop=lawn['shop']
    add('main_pool_lawn.json:'+shop['id'],shop['name'],'reference feature',lawn['trust'],evidence=shop['evidence'],points=[shop['at']])
    club=json.loads((ROOT/'data/main_pool.json').read_text())['clubhouseFront']
    add('main_pool.json:clubhouse-front','Clubhouse upper-storey glazing, blue lettered awnings and dark awnings','reference feature',club['note'],evidence=club['evidence'],points=[[-7.26,64.07],[-17.95,68.51],[-31.43,77.12],[-38.67,94.31]])
    plain=lawn['plainBuildings']
    add('main_pool_lawn.json:'+plain['id'],plain['name'],'reference feature',lawn['trust'],evidence=plain['evidence'],points=[[-11.6,128.9],[-8.7,134.0],[-16.0,131.3]])
    # The ground plan (docs/SMOOTH_PATHS.md): every traced path, patio, apron and green space, one file per area.
    for plan_file in sorted((ROOT/'data').glob('ground_plan_*.json')):
        plan=json.loads(plan_file.read_text())
        for f in plan['surfaces']:
            shape=ribbon(f['lines'][0],f['width']/2) if f['kind']=='path' else f['outline']
            add(plan_file.name+':'+f['id'],f['name'],'reference feature',f.get('note') or plan['trust'],evidence=f['evidence'],ring=shape)
    # Photo-plain fronts, measured parapets and bare garden walls (data/plain_fronts.json, src/plain-fronts.ts, src/station-parapet.ts).
    plain_fronts=json.loads((ROOT/'data/plain_fronts.json').read_text())
    box=lambda b:[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]]
    for f in plain_fronts['fronts']+plain_fronts.get('bareWalls',[]):
        add('plain_fronts.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['trust'],evidence=[e for e in f['evidence'] if e!='map:ground'],ring=box(f['box']))
    for f in plain_fronts.get('parapets',[]):
        add('plain_fronts.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['trust'],evidence=f['evidence'],points=[f['from'],f['to']])
    # The photographed house fronts round the south pool (data/south_pool_fronts.json, src/pilot/areas/L3/fronts.ts).
    south_fronts=json.loads((ROOT/'data/south_pool_fronts.json').read_text())
    rings={b['id']:b['ring'] for b in s['buildings']}
    wall_line=lambda b,i:[rings[b][i],rings[b][(i+1)%len(rings[b])]]
    for f in south_fronts['walls']+south_fronts['planting']:
        add('south_pool_fronts.json:'+f['id'],f['id'].replace('-',' '),'reference feature',south_fronts['accuracy'],evidence=f['evidence'],points=wall_line(f['building'],f['edge']))
    fittings=json.loads((ROOT/'data/south_pool_garden.json').read_text())
    shutters=fittings['shutters']
    add('south_pool_garden.json:'+shutters['id'],'East turret shutters','reference feature',shutters['note'],evidence=shutters['evidence'],points=[south_fronts['turret']['centre']])
    for f in json.loads((ROOT/'data/south_pool_showers.json').read_text())['showers']:
        add('south_pool_showers.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=[f['at']])
    for f in json.loads((ROOT/'data/south_pool_arcade_floor.json').read_text())['panels']:
        s, h = f['station'], f['width'] / 2
        add('south_pool_arcade_floor.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],
            ring=[jat(s-h,-h),jat(s+h,-h),jat(s+h,h),jat(s-h,h)])
    notice=json.loads((ROOT/'data/south_pool_arcade_notice.json').read_text())
    add('south_pool_arcade_notice.json:'+notice['id'],'Arcade bed notice','reference feature',notice['note'],evidence=notice['evidence'],points=[notice['at']])
    for f in fittings['garden']:
        add('south_pool_garden.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=[f['at']])
    north = south_fronts['northTerrace']
    # The terrace note cites the georeferenced aerial. There is no ground photo of this strip.
    add('south_pool_fronts.json:'+north['id'], 'North row paved terrace', 'reference feature',
        north['note'], ring=north['outline'], evidence=[e for e in north['evidence'] if e != 'public/map/ground.jpg'])
    corner=south_fronts['terrace'];add('south_pool_fronts.json:east-corner-terrace','East row corner terrace and outside stair','reference feature',corner['note'],evidence=corner['evidence'],points=wall_line(corner['building'],73))
    turret=south_fronts['turret'];add('south_pool_fronts.json:east-turret','East row round tiled turret','reference feature',south_fronts['accuracy'],evidence=turret['evidence'],points=[turret['centre']])
    cactus=south_fronts['cactus'];add('south_pool_fronts.json:'+cactus['id'],'East corner candelabra cactus','reference feature',cactus['note'],evidence=cactus['evidence'],points=[cactus['at']])
    boxes=south_fronts['planters'];add('south_pool_fronts.json:'+boxes['id'],'East row white planter boxes','reference feature',south_fronts['accuracy'],evidence=boxes['evidence'],points=wall_line(boxes['building'],boxes['edge']))
    # Front gardens and facade details across the north pool (data/north_pool_frontages.json, src/north-pool-frontages.ts).
    fr=json.loads((ROOT/'data/north_pool_frontages.json').read_text())
    for f in fr['furniture']+fr['climbers']+fr['frontDoors']:
        add('north_pool_frontages.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=[f['at']])
    for f in fr['awnings']:
        add('north_pool_frontages.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=f['wall'])
    for f in fr['arches']:
        add('north_pool_frontages.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=[f['from'],f['to']])
    for f in fr.get('gates',[]):
        add('north_pool_frontages.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=[f['at']])
    for key in ('showers','roofFixtures','hatches','covers','bollards','shrubs'):
        for f in fr.get(key,[]):
            add('north_pool_frontages.json:'+f['id'],f['id'].replace('-',' '),'reference feature',f['note'],evidence=f['evidence'],points=[f['at']])
    assert len({f['id'] for f in result})==len(result),'Duplicate map feature IDs'
    return result

def assign(photo,model,bounds):
    result={'file':photo['file'],'status':'unplaced','reasons':[],'nearby':[],'inViewCandidates':[],'citedBy':[],'geometryReview':photo.get('visualReview','No recorded photo-to-model comparison')}
    if not all(isinstance(photo.get(k),(int,float)) and math.isfinite(photo[k]) for k in ('x','z')):
        result['reasons'].append('No usable camera coordinates');return result
    p=[photo['x'],photo['z']];result['camera']={'x':p[0],'z':p[1],'basis':photo['trust']}
    accuracy=photo.get('accuracy');known=isinstance(accuracy,(int,float)) and math.isfinite(accuracy) and accuracy>0
    radius=accuracy if known else 10
    result['camera']['reportedAccuracy']=round(accuracy,1) if known else None
    flags=[]
    if not bounds['minX']<=p[0]<=bounds['maxX'] or not bounds['minZ']<=p[1]<=bounds['maxZ']:flags.append('Camera is outside the mapped bounds')
    if not known:flags.append('GPS uncertainty is unknown; 10 m search radius is a review heuristic')
    elif radius>8:flags.append('GPS uncertainty exceeds 8 m')
    for f in model:
        if f['kind'] not in ('street','area','parking'):continue
        if 'ring' in f:gap=0 if inside(p,f['ring']) else nearest(p,f['ring']+[f['ring'][0]])[0]
        else:gap=max(0,nearest(p,f['points'])[0]-f.get('width',0)/2)
        if gap<=radius+2: # Map axes/widths are estimated to about 1–2 metres.
            result['nearby'].append({'id':f['id'],'name':f['name'],'kind':f['kind'],'gap':round(gap,1)})
    result['nearby'].sort(key=lambda q:(q['gap'],q['id']))
    streets=[q for q in result['nearby'] if q['kind']=='street']
    # Two parts of one named street do not count as two different street names.
    if len({q['name'] for q in streets})>1:flags.append('Uncertainty reaches more than one named street')
    hint=photo.get('streetHint')
    if hint and 'street:'+hint not in {q['id'] for q in streets}:flags.append('Photo/sign interpretation disagrees with the GPS street candidates')
    area_hint=photo.get('areaHint')
    if area_hint and area_hint not in {q['id'] for q in result['nearby']}:flags.append('Observed camera area disagrees with the GPS/map area candidates')
    if not result['nearby']:flags.append('No mapped street/area within the uncertainty range')
    if known and any(f['kind']=='building' and not f.get('passage') and not f.get('notStanding') and inside(p,f['ring']) for f in model):flags.append('Camera overlaps a solid registry footprint; check GPS drift or footprint alignment')
    heading=photo.get('heading')
    if isinstance(heading,(int,float)) and math.isfinite(heading):
        result['camera']['heading']=heading
        result['camera']['headingBasis']=photo.get('headingBasis','Existing recorded heading; calibration unknown')
        for f in model:
            if f['kind']!='building' or f.get('notStanding'):continue
            ring=f['ring'];q=[sum(v[j] for v in ring)/len(ring) for j in (0,1)];distance=math.dist(p,q)
            angle=math.degrees(math.atan2(q[0]-p[0],-(q[1]-p[1])))%360
            delta=abs((angle-heading+180)%360-180)
            if 2<distance<=45 and delta<=35:result['inViewCandidates'].append({'id':f['id'],'distance':round(distance,1),'angleOffset':round(delta,1)})
        result['inViewCandidates'].sort(key=lambda q:q['distance']);result['inViewCandidates']=result['inViewCandidates'][:3]
    result['citedBy']=[f['id'] for f in model if photo['file'] in f.get('evidence',[])]
    result['status']='needs-review' if flags else 'suggested'
    result['reasons']=flags or ['Compatible map context; metadata association remains a suggestion']
    return result

def build(manifest,s,bounds):
    model=features(s);assignments=[assign(p,model,bounds) for p in manifest]
    nodes=[{k:v for k,v in f.items() if k not in ('ring','points','width')} for f in model]
    edges=[]
    for photo,a in zip(manifest,assignments):
        id='photo:'+photo['file'];nodes.append({'id':id,'kind':'photo','name':photo['title'],'file':photo['file'],'status':a['status']})
        for q in a['nearby']:edges.append({'from':id,'to':q['id'],'relation':'camera-nearby','gap':q['gap']})
        for q in a['inViewCandidates']:edges.append({'from':id,'to':q['id'],'relation':'possibly-in-view','distance':q['distance'],'angleOffset':q['angleOffset']})
        for id2 in a['citedBy']:edges.append({'from':id,'to':id2,'relation':'cited-as-source','visualValidation':'not established by citation'})
    # Private indexed references can support a structure without publishing their images
    # or falsely citing a public phone photo that does not show it.
    private_refs=sorted({ref for f in model for ref in f.get('evidence',[]) if ref.startswith('ref:')})
    for ref in private_refs:
        nodes.append({'id':ref,'kind':'reference','name':ref})
        for f in model:
            if ref in f.get('evidence',[]):edges.append({'from':ref,'to':f['id'],'relation':'cited-as-source','visualValidation':'not established by citation'})
    summary=dict(Counter(a['status'] for a in assignments));summary.update(photos=len(manifest),features=len(model),photosCitedByModel=sum(bool(a['citedBy']) for a in assignments),modelFeaturesWithPhotoCitations=sum(bool(f.get('evidence')) for f in model))
    # Digest rather than a runtime timestamp makes repeated builds deterministic.
    digest=hashlib.sha256(json.dumps([manifest,s],sort_keys=True).encode()).hexdigest()
    policy={'version':1,'inputDigest':digest,'summary':summary,'method':'GPS camera position, reported uncertainty + 2 m map tolerance; nearby features and heading cone are suggestions. No image recognition, occlusion check, subject-position inference, survey or automatic geometry editing.'}
    return dict(policy,photos=assignments),dict(policy,nodes=nodes,edges=edges)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--manifest',type=Path,default=ROOT/'public/photos-ref/manifest.json')
    parser.add_argument('--skeleton',type=Path,default=ROOT/'public/map/skeleton.json')
    parser.add_argument('--out',type=Path,default=ROOT/'public/photos-ref')
    args=parser.parse_args()
    s=json.loads(args.skeleton.read_text());bounds=json.loads((ROOT/'public/map/villacana.json').read_text())['bounds']
    assignments,graph=build(json.loads(args.manifest.read_text()),s,bounds)
    args.out.mkdir(parents=True,exist_ok=True)
    for name,data in [('assignments.json',assignments),('evidence-graph.json',graph)]:
        (args.out/name).write_text(json.dumps(data,indent=1,ensure_ascii=False)+'\n')
    print(json.dumps(assignments['summary']))
if __name__=='__main__':main()
