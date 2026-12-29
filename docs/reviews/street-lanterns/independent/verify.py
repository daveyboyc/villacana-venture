from pathlib import Path
import math,json
root=Path(__file__).resolve().parent
def read(path):
    return json.loads((root/path).read_text())
raw=read('../../../../data/dali_street.json')['lanterns']['points']
x0,z0=read('../../../../data/cervantes_lane_edges.json')['axis']['origin']
ax,az=[v/math.hypot(22.77,45.73) for v in (22.77,45.73)]
def project(x,z):
    return ((x-x0)*ax+(z-z0)*az,(x-x0)*az-(z-z0)*ax)
def check_route(probe):
    assert len(probe['route'])==2 and all(t['error']<=.10 for t in probe['route'])
    assert len(probe['protected'])==3 and not any(r['walkable'] for r in probe['protected'])
for region in ['E2','J2']:
    old=read('performance/baseline/'+region+'.json')
    new=read('performance/candidate/'+region+'.json')
    assert len(old['frames'])==len(new['frames'])>0
    assert old['errors']==new['errors']==[]
    for a,b in zip(old['frames'],new['frames']):
        assert not a.get('skip') and {k:v for k,v in a.items() if k!='totals'}=={k:v for k,v in b.items() if k!='totals'}
        print(a['id'],a['time'],a['totals']['calls'],b['totals']['calls'],a['totals']['triangles'],b['totals']['triangles'])
for preset in ['balanced','phone']:
    doc=read(preset+'/candidate/E2.json')
    check_route(doc['probe'])
    assert len(doc['probe']['records'])==4 and not any(r['walkable'] for r in doc['probe']['records'])
    assert not doc['errors'] and len(doc['frames'])==3 and all('skip' not in r for r in doc['frames'])
    print(preset,'Eva approach both lights and low check, 25 m return passed.')
before=read('D2/baseline/view.json')
for label in ['baseline','candidate','revised']:
    v=read('D2/'+label+'/view.json')
    assert v['frames']==before['frames'] and len(v['frames'])==4 and not v['errors']
    p=read('D2/'+label+'/probe.json')
    check_route(p)
    print(label, 'route m errors', [round(leg['error'],3) for leg in p['route']])
    if label=='baseline':continue
    assert len(p['records'])==18 and len(set(r['id'] for r in p['records']))==18
    assert all(len(set(r['parts']))==5 and r['confidence']=='estimated' for r in p['records'])
    d2=[r for r in p['records'] if r['id'].startswith('dali-house-lanterns-')]
    assert len(d2)==len(raw)==12
    for r in d2:
        i=int(r['id'].split('-')[-1].split(':')[0])
        s,offset=project(*raw[i])
        a,b=project(r['x'],r['z'])
        assert abs(s-a)<.0001 and not r['walkable']
        if i not in (5,6,7):
            assert abs(offset-b)<.0001
            continue
        assert 2.12<offset<6.4
        gaps=[h['gap'] for h in r['hits']]
        assert len(gaps)==5 and all(gap is not None for gap in gaps)
        assert (b-.14>6.58)==(label=='revised')
        if label=='revised':
            assert abs(b-6.78)<.0001 and max(map(abs,gaps))<.001
        print(label,i,'s',round(s,4),'r',round(b,4),'max absolute gap m',round(max(map(abs,gaps)),6))
print('PASS. Failed bay control reproduced on candidate. Three restored pads verified on revised.')
