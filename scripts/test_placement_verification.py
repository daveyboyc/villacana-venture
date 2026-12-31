#!/usr/bin/env python3
"""Adversarial fixtures for graph promotion; fixture approvals are never real reviews."""
import copy
import json
import math
import struct
import tempfile
import unittest
import zlib
from pathlib import Path
from unittest.mock import patch
import build_references as refs
from placement_verification import (PHOTO_ESTIMATE_DECISION, evaluate, model_inventory, source_snapshot, packet_digest, retirement_snapshot,
                                     file_hash, photo_summary, FRAME, photo_report_id, camera_snapshot, cast_pixel, measured_sources, model_files, model_order)
from check_placement_changes import change_errors, geometry_path, review_notes


class PlacementPolicy(unittest.TestCase):
    def test_inferred_street(self):
        from street_placements import validate_street, street_errors
        root = Path(__file__).resolve().parents[1]
        plan = dict(street='eva', scene='E2', confidence='inferred', basis='fixture',
                    fronts=[], pieces=[dict(kind='bench', x=1, z=3)])
        validate_street(root, 'eva', plan)
        for edit in [dict(scene='NP1'), dict(confidence='verified'), dict(pieces=[]),
                     dict(pieces=[dict(kind='boundary', x=1, z=2)]),
                     dict(fronts=[dict(building='6365101UF1366N_part9', edge=10, bays=['terrace'])])]:
            with self.assertRaises(ValueError):
                validate_street(root, 'eva', {**plan, **edit})
        self.assertTrue(street_errors(root, ['data/streets/a.json', 'data/streets/b.json']))

    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup);self.root=Path(self.temp.name)
        for directory in ['data','src','public/map','public/photos-ref','docs']:(self.root/directory).mkdir(parents=True,exist_ok=True)
        self.write('public/map/skeleton.json',{'origin':{'lat':0,'lon':0}})
        self.write('public/map/ground.json',{'minX':0,'minZ':0,'maxX':100,'maxZ':100})
        # Minimal JPEG SOF header: dimensions only, no photographic content or actual approval.
        (self.root/'public/map/ground.jpg').write_bytes(b'\xff\xd8\xff\xc0'+struct.pack('>HBHH',8,8,100,100)+b'\x00\xff\xd9')
        self.write('data/sample.json',{'id':'object','point':[5,5]})
        (self.root/'src/sample.ts').write_text('import data from "../data/sample.json"; // fixture\n')
        for name in ['P1.jpg','P2.jpg','EXTRA.jpg']:(self.root/'public/photos-ref'/name).write_bytes(b'fixture pixels '+name.encode())
        for name in ['overlay.svg','comparison.md','independent.md']:(self.root/'docs'/name).write_text('Synthetic policy test fixture, not an actual review: '+name)
        def chunk(kind,data):return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
        png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',320,240,8,2,0,0,0))+chunk(b'IDAT',zlib.compress((b'\0'+b'\0'*960)*240))+chunk(b'IEND',b'')
        (self.root/'docs/render.png').write_bytes(png)
        self.catalog=[{'id':name,'path':'public/photos-ref/'+name,'kind':'phone-photo','viewpoint':'ground'} for name in ['P1.jpg','P2.jpg','EXTRA.jpg']]
        self.models=[{'id':'sample.json:object','kind':'reference feature','name':'Fixture object','points':[[5,5]],'evidence':['P1.jpg','P2.jpg']},
                     {'id':'building:control','kind':'building','name':'Control landmark fixture','ring':[[0,0],[10,0],[0,10]]},
                     {'id':'building:validation','kind':'building','name':'Held-out fixture','ring':[[10,10],[5,8],[9,8]]}]
        self.features=[{'id':m['id'],'name':m['name'],'photos':m.get('evidence',[])} for m in self.models]
        self.tasks=[{'id':'fix','kind':'layout','status':'in-progress','features':['sample.json:object'],'photos':['P1.jpg','P2.jpg']},
                    {'id':'follow-up','kind':'layout','status':'open','photos':[]}]
        self.inventory=model_inventory(self.root,self.models)

    def test_roam_locator_only_reads_model(self):
        for name in ('afterlight','roam-navigation','roam-locator','roam-camera','roam-sound','roam-atmosphere'):
            self.assertFalse(geometry_path(f'src/{name}.ts'))
            (self.root/f'src/{name}.ts').write_text('// presentation fixture')
        for path in ('src/slice.ts','src/geom.ts','src/look.ts','src/lane-walls.ts','src/elena-north.ts','src/pilot/scene/world.ts','public/map/skeleton.json','data/lane_walls.json'):
            self.assertTrue(geometry_path(path))
        self.assertEqual(self.inventory, model_inventory(self.root,self.models))

    def test_finishes_only_restyle_model(self):
        finishes=sorted((Path(__file__).resolve().parents[1]/'src/finish').glob('*.ts'))
        self.assertTrue(finishes)
        (self.root/'src/finish').mkdir()
        for path in finishes:
            self.assertFalse(geometry_path(f'src/finish/{path.name}'),path.name)
            (self.root/'src/finish'/path.name).write_text('// presentation fixture')
        self.assertEqual(self.inventory, model_inventory(self.root,self.models))

    def write(self,path,value):
        (self.root/path).write_text(json.dumps(value))

    def artifact(self,name):
        return {'path':'docs/'+name,'sha256':file_hash(self.root/'docs'/name)}

    def review(self,id='review-one'):
        required={'P1.jpg','P2.jpg','map:ground'}
        def anchor(id,point,feature):
            return {'id':id,'source':'map:ground','sourcePixel':point,'sourcePoint':point,'mapPoint':point,
                    'uncertaintyM':.1,'identification':'Fixture named corner '+id,'modelFeature':feature}
        p=self.models[0]['points'][0];source=[p[0]+.1,p[1]+.1]
        r={'id':id,'feature':'sample.json:object','task':'fix','author':'fixture-builder','checked':'2026-10-18','frame':FRAME,
           'toleranceM':.5,'limitations':'Synthetic test only; plan position within declared tolerance, not photographic match.',
           'snapshot':{'model':self.inventory['sample.json:object']['modelDigest'],'context':self.inventory['sample.json:object']['contextDigest'],
                       'sources':source_snapshot(self.root,required,{s['id']:s for s in self.catalog})},
           'overlay':self.artifact('overlay.svg'),'comparison':self.artifact('comparison.md'),'render':self.artifact('render.png'),
           'sourceAssessments':[{'source':id,'result':'supports' if id!='P2.jpg' else 'unusable','canEstablish':'Fixture topology',
                                 'cannotEstablish':'No real pixels or calibrated pose in this synthetic fixture','cameraStatus':'estimated','comparison':'consistent' if id=='P1.jpg' else 'not-comparable'} for id in sorted(required)],
           'registration':{'source':'map:ground','method':'georeferenced','transform':[1,0,0,1,0,0],
                           'controls':[anchor('c1',[0,0],'building:control'),anchor('c2',[10,0],'building:control'),anchor('c3',[0,10],'building:control')],
                           'validation':[anchor('v1',[10,10],'building:validation'),anchor('v2',[5,8],'building:validation')]},
           'measurements':[{'featurePoint':'Fixture centre','source':'map:ground','sourcePixel':source,'sourcePoint':source,'modelPoint':p,
                          'uncertaintyM':.1,'basis':'Synthetic fixture measurement'}],'resolves':[],'supersedes':[]}
        r['reviewer']={'id':'fixture-independent','decision':'approved','reviewedAt':'2026-10-18','sourcesInspected':sorted(required),
                       'packetDigest':packet_digest(r),'evidence':self.artifact('independent.md')}
        return r

    def run_policy(self,reviews=None,reports=None,checks=None):
        self.write('data/placement_reviews.json',{'reviews':reviews or [],'reports':reports or []})
        errors=[];states,_,_=evaluate(self.root,self.features,self.catalog,copy.deepcopy(self.tasks),checks or [],self.inventory,errors)
        return states['sample.json:object'],errors

    def report(self):
        return {'id':'wrong-place','feature':'sample.json:object','status':'open','sources':['P1.jpg'],
                'notes':'Fixture reports the wrong location','reportedBy':'fixture-owner','followUp':'follow-up'}

    def assert_rejected(self,review,needle):
        state,errors=self.run_policy([review]);self.assertNotEqual(state['status'],'verified');self.assertTrue(any(needle in e for e in errors),errors)

    def test_positive_packet_has_scoped_approval(self):
        state,errors=self.run_policy([self.review()]);self.assertEqual(errors,[]);self.assertEqual(state['status'],'verified');self.assertEqual(state['toleranceM'],.5)

    def test_citations_and_software_success_are_not_approval(self):
        state,errors=self.run_policy(checks=[{'feature':'sample.json:object','photo':'P1.jpg','result':'matches'}])
        self.assertEqual(errors,[]);self.assertEqual(state['status'],'unreviewed')

    def test_partial_and_noncomparable_photo_sets_do_not_match(self):
        c=[{'photo':'P1.jpg','result':'matches'}]
        self.assertEqual(photo_summary(['P1.jpg','P2.jpg'],c),'incomplete')
        self.assertEqual(photo_summary(['P1.jpg','P2.jpg'],c+[{'photo':'P2.jpg','result':'not-comparable'}]),'not-comparable')
        self.assertEqual(photo_summary(['P1.jpg','P2.jpg'],c+[{'photo':'P2.jpg','result':'differs'}]),'differs')

    def test_self_review_rejected(self):
        r=self.review();r['reviewer']['id']=' FIXTURE-BUILDER ';self.assert_rejected(r,'different from author')

    def test_reviewer_must_inspect_all_sources(self):
        r=self.review();r['reviewer']['sourcesInspected']=['P1.jpg'];self.assert_rejected(r,'every required source')

    def test_packet_edit_after_approval_rejected(self):
        r=self.review();r['toleranceM']=1;self.assert_rejected(r,'exact packet bytes')

    def test_missing_and_reused_validation_rejected(self):
        for mutation in ('missing','alias'):
            r=self.review()
            if mutation=='missing':r['registration']['validation']=[]
            else:r['registration']['validation'][0]={**r['registration']['controls'][0],'id':'renamed-control'}
            r['reviewer']['packetDigest']=packet_digest(r)
            self.assert_rejected(r,'held-out' if mutation=='missing' else 'reuse a control')

    def test_single_global_transform_cannot_warp_or_fake_pixels(self):
        for mutation in ('warp','pixels'):
            r=self.review()
            if mutation=='warp':r['registration']['method']='local-warp'
            else:r['registration']['validation'][0]['sourcePixel']=[90,90]
            r['reviewer']['packetDigest']=packet_digest(r)
            self.assert_rejected(r,'no local warping' if mutation=='warp' else 'single registered transform')

    def test_feature_outside_source_image_cannot_be_approved(self):
        self.models[0]['points']=[[150,5]];self.inventory=model_inventory(self.root,self.models)
        self.assert_rejected(self.review(),'outside inspected aerial bounds')

    def test_independent_model_landmarks_and_actual_feature_point_required(self):
        r=self.review();r['registration']['validation'][0]['mapPoint']=[10.1,10]
        r['reviewer']['packetDigest']=packet_digest(r);self.assert_rejected(r,'actual vertex')
        r=self.review();r['measurements'][0]['modelPoint']=[5.1,5.1]
        r['reviewer']['packetDigest']=packet_digest(r);self.assert_rejected(r,'actual feature')

    def test_outline_requires_all_vertices_not_one_matching_centre(self):
        self.models[0]['points']=[[5,5],[8,5],[8,8],[5,8]]
        self.inventory=model_inventory(self.root,self.models)
        r=self.review();self.assert_rejected(r,'every represented outline')
        template=r['measurements'][0]
        r['measurements']=[{**template,'featurePoint':'Corner '+str(i),'sourcePixel':[p[0]+.1,p[1]+.1],
                            'sourcePoint':[p[0]+.1,p[1]+.1],'modelPoint':p} for i,p in enumerate(self.models[0]['points'])]
        r['reviewer']['packetDigest']=packet_digest(r)
        state,errors=self.run_policy([r]);self.assertEqual(errors,[]);self.assertEqual(state['status'],'verified')

    def test_malformed_records_report_errors(self):
        self.write('data/placement_reviews.json',{'reviews':[None],'reports':[False]})
        problems=[]
        evaluate(self.root,self.features,self.catalog,self.tasks,[],self.inventory,problems)
        self.assertEqual(len(problems),2)

    def test_cyclic_supersession_rejected(self):
        reviews=[self.review(id) for id in ['a','b','c']]
        for r,old in zip(reviews,['b','c','a']):
            r['supersedes']=[old];r['reviewer']['packetDigest']=packet_digest(r)
        state,errors=self.run_policy(reviews)
        self.assertNotEqual(state['status'],'verified')
        self.assertTrue(any('invalid supersession' in e for e in errors),errors)

    def test_measured_error_and_uncertainty_enforced(self):
        r=self.review();r['registration']['validation'][0]['uncertaintyM']=1
        r['reviewer']['packetDigest']=packet_digest(r);self.assert_rejected(r,'exceeds placement tolerance')
        r=self.review();r['toleranceM']=100
        r['reviewer']['packetDigest']=packet_digest(r);self.assert_rejected(r,'toleranceM')

    def test_stale_geometry_and_renderer_context_rejected(self):
        r=self.review();self.models[0]['points']=[[8,5]];self.inventory=model_inventory(self.root,self.models)
        self.assert_rejected(r,'stale model')
        r=self.review();(self.root/'src/sample.ts').write_text('// changed renderer')
        self.inventory=model_inventory(self.root,self.models);self.assert_rejected(r,'stale model')

    def test_changed_source_pixels_and_overlay_bytes_rejected(self):
        r=self.review();(self.root/'public/photos-ref/P1.jpg').write_bytes(b'replaced source')
        self.assert_rejected(r,'stale model')
        r=self.review();(self.root/'docs/overlay.svg').write_text('changed comparison')
        self.assert_rejected(r,'bytes changed')

    def test_software_text_cannot_stand_in_for_current_render(self):
        r=self.review();r['render']=self.artifact('comparison.md');r['reviewer']['packetDigest']=packet_digest(r)
        self.assert_rejected(r,'PNG/JPEG')

    def test_descriptive_note_alone_does_not_move_geometry(self):
        before=self.inventory['sample.json:object']['modelDigest']
        self.write('data/sample.json',{'id':'object','point':[5,5],'trust':'New candid description, no coordinate change'})
        after=model_inventory(self.root,self.models)
        self.assertEqual(before,after['sample.json:object']['modelDigest'])

    def test_private_sources_require_immutable_version(self):
        self.features[0]['photos'].append('ref:photos/private.png')
        self.catalog.append({'id':'ref:photos/private.png','path':'reference/photos/private.png'})
        self.assert_rejected(self.review(),'immutable sourceRevision')

    def test_open_discrepancy_overrides_positive_packet(self):
        state,errors=self.run_policy([self.review()],[self.report()]);self.assertEqual(errors,[]);self.assertEqual(state['status'],'disputed')

    def test_closing_followup_or_toggling_status_cannot_resolve(self):
        self.tasks[1]['status']='done';state,errors=self.run_policy([self.review()],[self.report()])
        self.assertEqual(state['status'],'disputed');self.assertTrue(any('open follow-up' in e for e in errors))
        report=self.report();report['status']='resolved';report['resolutionReview']='missing'
        state,errors=self.run_policy([self.review()],[report]);self.assertEqual(state['status'],'disputed');self.assertTrue(any('same feature' in e for e in errors))

    def test_same_feature_current_review_can_resolve(self):
        r=self.review();r['resolves']=['wrong-place'];r['reviewer']['packetDigest']=packet_digest(r)
        report=self.report();report.update(status='resolved',resolutionReview=r['id'])
        state,errors=self.run_policy([r],[report]);self.assertEqual(errors,[]);self.assertEqual(state['status'],'verified')

    def test_other_feature_approval_cannot_close_report(self):
        r=self.review();r['resolves']=['wrong-place'];r['reviewer']['packetDigest']=packet_digest(r)
        report={**self.report(),'feature':'building:control','status':'resolved','resolutionReview':r['id']}
        _,errors=self.run_policy([r],[report])
        self.assertTrue(any('same feature' in e for e in errors),errors)

    def test_photo_difference_is_never_erased_by_later_match(self):
        check={'task':'fix','feature':'sample.json:object','photo':'P1.jpg','result':'differs','notes':'Fixture mismatch','by':'fixture-reviewer','followUp':'follow-up'}
        state,errors=self.run_policy([self.review()],checks=[check,{**check,'result':'matches'}])
        self.assertEqual(errors,[]);self.assertEqual(state['status'],'disputed');self.assertIn(photo_report_id(check),state['reportIds'])

    def test_new_done_geometry_task_needs_all_declared_features(self):
        self.tasks[0].update(status='done',features=['sample.json:object','building:control'])
        _,errors=self.run_policy([self.review()]);self.assertTrue(any('done geometry task' in e for e in errors))

    def test_historical_packet_requires_explicit_valid_supersession(self):
        old=self.review('old');self.models[0]['points']=[[6,5]];self.inventory=model_inventory(self.root,self.models)
        new=self.review('new');new['supersedes']=['old'];new['reviewer']['packetDigest']=packet_digest(new)
        state,errors=self.run_policy([old,new]);self.assertEqual(errors,[]);self.assertEqual(state['reviewIds'],['new'])

    def test_wrong_feature_photo_check_is_rejected(self):
        self.write('data/photo_checks.json',{'checks':[{'task':'fix','feature':'sample.json:object','photo':'EXTRA.jpg','result':'not-comparable','notes':'Fixture only'}]})
        errors=[]
        with patch.object(refs,'ROOT',self.root):refs.load_checks(self.catalog,copy.deepcopy(self.tasks),self.features,errors)
        self.assertTrue(any('not cited by this specific feature' in e for e in errors),errors)

    def test_graph_has_no_duplicate_or_dangling_ids(self):
        errors=[];refs.graph_integrity([{'id':'a'},{'id':'a'}],[{'from':'a','to':'missing','relation':'test'}],errors)
        self.assertEqual(len(errors),2)

    def graph(self,record='same',status='unreviewed',basis='b',ring=None,placement=None,files='f',nodes=(),order=('f',)):
        state={'featureDigest':f'{record}{basis}{ring}','record':record if isinstance(record,dict) else {'size':record},'basis':basis,
               'contextDigest':files,'geometry':{'ring':ring} if ring else {}}
        return {'modelFiles':{'data/sample.json':files},'modelOrder':{'sample.json':{'/beds':list(order)}},'modelState':{'sample.json:f':state},
                'nodes':[{'id':'model:f','kind':'model-feature','featureId':'sample.json:f','placement':{'status':status,**(placement or {})}},*nodes]}

    def test_ci_rejects_unapproved_geometry_but_allows_tooling(self):
        before=self.graph('old');after=self.graph('new',files='g',status='disputed')
        self.assertTrue(change_errors(before,after,['data/sample.json']))
        self.assertEqual(change_errors(before,after,['scripts/build_references.py']),[])
        after=self.graph('new',files='g',status='verified');self.assertEqual(change_errors(before,after,['data/sample.json']),[])

    def test_ci_needs_fingerprints_and_rejects_new_or_removed_features(self):
        before=self.graph();old=copy.deepcopy(before);del old['modelFiles']
        self.assertTrue(change_errors(old,before,['data/sample.json']))
        empty={**before,'modelState':{},'modelFiles':{}}
        self.assertTrue(change_errors(empty,before,['data/sample.json']))
        self.assertTrue(change_errors(before,empty,['data/sample.json']))

    def test_ci_renderer_only_edit_is_noted_not_flagged(self):
        before,after=self.graph(),self.graph()
        after['modelState']['sample.json:f']['contextDigest']='new renderer'
        self.assertEqual(change_errors(before,after,['src/helper.ts']),[])
        self.assertIn('src/helper.ts',review_notes(before,after,['src/helper.ts'])[-1])

    def test_ci_unlisted_geometry_input_needs_declared_current_review(self):
        before,after=self.graph(status='verified'),self.graph(files='terrain moved',status='verified')
        self.assertTrue(change_errors(before,after,['data/sample.json']))
        after['nodes'].append({'id':'task:fix','kind':'build-task','placement':{'features':['sample.json:f']}})
        self.assertEqual(change_errors(before,after,['data/sample.json']),[])
        after['nodes'][0]['placement']['method']='measured'
        self.assertTrue(change_errors(before,after,['data/sample.json']))

    def test_ci_looks_change_needs_accepted_appearance_review(self):
        look=lambda state,kind='appearance':{'id':'discrepancy:x','kind':'model-discrepancy','discrepancyKind':kind,'state':state,'features':['sample.json:f']}
        before=self.graph({'~planting':'a','size':'1'})
        change=lambda record,**k:change_errors(before,self.graph(record,files='g',**k),['data/sample.json'])
        planted={'~planting':'b','size':'1'}
        self.assertTrue(change(planted))
        self.assertTrue(change(planted,nodes=[look('awaiting-review')]))
        self.assertTrue(change(planted,nodes=[look('accepted','completeness')]))
        self.assertEqual(change(planted,nodes=[look('accepted')]),[])
        # A planting object also holds heights and runs, so it is not marked as a look.
        self.assertTrue(change({'planting':'b','size':'1'},nodes=[look('accepted')]))
        # A looks review never covers a size, outline or shared-frame change made alongside it.
        self.assertTrue(change({'~planting':'b','size':'2'},nodes=[look('accepted')]))
        self.assertTrue(change(planted,basis='moved',nodes=[look('accepted')]))
        self.assertTrue(change(planted,ring=[[0,0],[1,0],[1,1]],nodes=[look('accepted')]))

    def test_ci_measured_approval_must_cover_each_changed_corner(self):
        square=[[0,0],[4,0],[4,4],[0,4]]
        def missing(ring,points,old=square):
            before=self.graph({'ring':'old'},ring=old)
            after=self.graph({'ring':'new'},files='g',ring=ring,status='verified',placement={'method':'measured','measuredPoints':points})
            return len(change_errors(before,after,['data/sample.json']))
        moved=[[0,0],[5,0],[5,5],[0,4]]
        self.assertEqual(missing(moved,[[5,0],[5,5]]),0)
        self.assertEqual(missing(moved,[[5,0]]),1)
        self.assertEqual(missing(moved,[[0,0],[0,4]]),2)                 # measuring the unmoved corners proves nothing
        self.assertEqual(missing([[0,0],[4,0],[0,4]],[]),2)              # deleting a corner joins two others
        self.assertEqual(missing([[0,0],[4,4],[4,0],[0,4]],[]),4)        # same corners, different shape
        # A feature can have an enclosure and a separate gate line; both count.
        before,after=self.graph({'ring':'a'},ring=square),self.graph({'ring':'b'},files='g',ring=square,status='verified',placement={'method':'measured','measuredPoints':[]})
        before['modelState']['sample.json:f']['geometry']['points']=[[1,1],[2,1]];after['modelState']['sample.json:f']['geometry']['points']=[[1,1],[7,1]]
        self.assertEqual(len(change_errors(before,after,['data/sample.json'])),1)

    def test_ci_measured_approval_covers_the_outline_only(self):
        ring,new=[[0,0],[4,0],[4,4]],[[0,0],[5,0],[4,4]]
        before=self.graph({'ring':'a','height':'1'},ring=ring)
        after=lambda record,basis='b',**k:self.graph(record,files='g',ring=new,basis=basis,status='verified',placement={'method':'measured','measuredPoints':[[5,0]],**k})
        check=lambda g:change_errors(before,g,['data/sample.json'])
        self.assertEqual(check(after({'ring':'b','height':'1'})),[])
        self.assertIn('height',check(after({'ring':'b','height':'9'}))[0])
        self.assertIn('door',check(after({'ring':'b','height':'1','door':'9'}))[0])
        self.assertIn('shared values',check(after({'ring':'b','height':'1'},basis='moved'))[0])
        self.assertIn('P9.jpg',check(after({'ring':'b','height':'1'},uninspected=['P9.jpg']))[0])

    def test_ci_reordering_records_fails_even_beside_an_approval(self):
        before=self.graph('old',order='abc')
        run=lambda order:change_errors(before,self.graph('new',files='g',status='verified',order=order),['data/sample.json'])
        self.assertEqual(run('abc'),[]);self.assertEqual(run('abcd'),[])
        for order in ('acb','dabc','ab'):self.assertTrue(run(order))

    def test_workflow_records_are_not_geometry(self):
        for name in ('photo_requests','photo_coverage','levels_survey','path_network'):self.assertFalse(geometry_path(f'data/{name}.json'))

    def test_walkable_boundary_and_walls_both_require_placement(self):
        overlay = 'data/walkable_boundary.json'
        walls = 'data/lane_walls.json'
        self.write(walls, {'points': [[0, 0], [1, 0]]})

        def snapshot():
            return {'modelFiles': model_files(self.root), 'modelState': model_inventory(self.root, self.models),
                    'modelOrder': model_order(self.root, self.models), 'nodes': [], 'edges': []}

        before = snapshot()
        self.write(overlay, {'ring': [[0, 0], [1, 0], [0, 1]]})
        self.assertTrue(geometry_path(overlay))
        errors = change_errors(before, snapshot(), [overlay])
        self.assertTrue(any(overlay in e and 'geometry inputs changed' in e for e in errors), errors)

        self.write(walls, {'points': [[0, 0], [2, 0]]})
        errors = change_errors(before, snapshot(), [overlay, walls])
        self.assertTrue(any(walls in e and 'geometry inputs changed' in e for e in errors), errors)

    def test_approved_house_does_not_excuse_the_rest_of_the_skeleton(self):
        base={'origin':{'lat':0,'lon':0},'buildings':[{'id':'h','floors':2,'ring':[[0,0],[1,0],[1,1]]}],'gardenWalls':[[0,0]]}
        def remainder(edit):
            value=copy.deepcopy(base);edit(value);self.write('public/map/skeleton.json',value);return model_files(self.root)['public/map/skeleton.json']
        same=remainder(lambda v:None)
        self.assertEqual(remainder(lambda v:v['buildings'][0].update(ring=[[0,0],[2,0],[1,1]])),same)
        self.assertNotEqual(remainder(lambda v:v.update(gardenWalls=[])),same)
        self.assertNotEqual(remainder(lambda v:v['buildings'][0].update(floors=9)),same)
        base['streets']=[{'id':'s','width':2,'points':[[0,0],[1,0]]}];streets=remainder(lambda v:None)
        self.assertNotEqual(remainder(lambda v:v['streets'][0].update(points=[[9,9],[1,0]])),streets)
        base['boundaryReference']={'roads':[copy.deepcopy(base['streets'][0])]};roads=remainder(lambda v:None)
        def move(v,*lists):
            for items in lists:items(v)[0].update(points=[[9,9],[1,0]])
        street,road=lambda v:v['streets'],lambda v:v['boundaryReference']['roads']
        self.assertEqual(remainder(lambda v:move(v,street,road)),roads)  # a listed street, judged as its own feature
        self.assertNotEqual(remainder(lambda v:move(v,street)),roads)
        self.assertNotEqual(remainder(lambda v:move(v,road)),roads)

    def test_correction_counts_only_with_the_outline_it_corrects(self):
        self.write('public/map/skeleton.json',{'buildings':[]})
        def files(points,about='x'):
            self.write('data/pool_ring_corrections.json',{'scale':about,'pools':[{'id':'north','with':points},{'id':'south','with':[[0,0]]}]});return model_files(self.root)
        one,two=files([[0,0]]),files([[1,1]])
        self.assertEqual([k for k in one if one[k]!=two[k]],['data/pool_ring_corrections.json#pool:north'])
        self.assertNotEqual(files([[0,0]],'y')['data/pool_ring_corrections.json'],one['data/pool_ring_corrections.json'])
        def graph(files,moved):
            g=self.graph({'ring':'b' if moved else 'a'},files='g',ring=[[0,0],[4,0],[4,5 if moved else 4],[0,4]],status='verified',placement={'method':'measured','measuredPoints':[[4,5]]})
            g=json.loads(json.dumps(g).replace('sample.json:f','pool:north'));g['modelFiles']=files;return g
        gate=lambda moved:change_errors(graph(one,False),graph(two,moved),['data/pool_ring_corrections.json'])
        self.assertEqual(gate(True),[])
        self.assertTrue(gate(False))

    def test_reviewed_retirement(self):
        wall={'id':'dup','points':[[0,0],[4,0]],'height':1,'evidence':['P1.jpg']}
        def state(value,ids=('dup','real')):
            self.write('data/sample.json',{'walls':[value,{'id':'real','points':[[9,9],[8,9]]}]})
            return model_inventory(self.root,[{'id':'sample.json:'+i,'kind':'reference feature','points':[[0,0],[4,0]]} for i in ids])['sample.json:dup']
        def tomb(edit=lambda r:None,base=wall):
            r={'date':'2026-12-24','author':'builder','why':'Same planter as real.','by':['sample.json:real'],
               'review':{'reviewer':'verifier','decision':'approved','date':'2026-12-24','sourcesInspected':['P1.jpg'],'snapshot':retirement_snapshot(wall),'findings':self.artifact('independent.md')}}
            edit(r);return state({**base,'retired':r})
        def gate(new,old=None):
            graph=lambda s:{'modelFiles':{},'modelOrder':{},'modelState':{'sample.json:dup':s},'nodes':[],'edges':[]}
            return change_errors(graph(old or state(wall)),graph(new),['data/sample.json'])
        self.assertEqual(gate(tomb()),[])
        for needle,edit in (('second agent',lambda r:r.pop('review')),('different from its author',lambda r:r['review'].update(reviewer=' Builder')),
                ('every photo',lambda r:r['review'].update(sourcesInspected=[])),('must name',lambda r:r.update(by=['sample.json:dup'])),
                ('must name',lambda r:r.update(by=['sample.json:ghost'])),('dated approval',lambda r:r['review'].update(decision='rejected')),
                ('findings changed',lambda r:r['review']['findings'].update(sha256='0')),('findings file',lambda r:r['review'].pop('findings')),
                ('a reason',lambda r:r.update(why=' ')),('changed after',lambda r:r['review'].update(snapshot='0'))):
            with self.subTest(needle):self.assertTrue(any(needle in e for e in gate(tomb(edit))),gate(tomb(edit)))
        self.assertTrue(any('no fresh verified' in e for e in gate(tomb(base={**wall,'height':9}))))       # another edit rides along
        self.assertTrue(any('no fresh verified' in e for e in gate(state(wall),tomb())))                    # bringing it back
        self.assertTrue(gate(tomb(base={**wall,'evidence':['P1.jpg','P2.jpg']})))                             # citations edited alongside
        slim={**wall,'evidence':['P1.jpg']};full=state({**wall,'evidence':['P1.jpg','P2.jpg']})
        self.assertTrue(gate(tomb(lambda r:r['review'].update(snapshot=retirement_snapshot(slim)),slim),full))  # a citation dropped first
        self.assertTrue(gate(tomb(lambda r:r.update(why='Another story.')),tomb()))                          # rewriting a reviewed one
        self.assertEqual(gate(tomb(),tomb(lambda r:r.pop('review'))),[])                                     # reviewing an old tombstone
        both={'walls':[{**wall,'retired':{'by':['sample.json:real']}},{'id':'real','points':[[9,9],[8,9]],'retired':{'by':['sample.json:dup']}}]}
        self.write('data/sample.json',both);models=[{'id':'sample.json:'+i,'kind':'reference feature','points':[[0,0],[4,0]]} for i in ('dup','real')]
        both['walls'][0]['retired']={'date':'2026-12-24','author':'b','why':'x','by':['sample.json:real'],'review':{}};self.write('data/sample.json',both)
        self.assertTrue(any('not retired themselves' in e for e in model_inventory(self.root,models)['sample.json:dup']['retirement']))
        self.assertTrue(gate({**state(wall),'featureDigest':'x','record':{**state(wall)['record'],'retired':'y'}}))

    def test_new_feature_lists_what_its_approval_does_not_cover(self):
        after=self.graph({'ring':'a','height':'9'});before={**self.graph(),'modelState':{}}
        self.assertTrue(any('new feature' in n and 'height' in n for n in review_notes(before,after,['data/sample.json'])))

    def test_measured_review_resolves_a_report_only_with_its_own_sources(self):
        report={**self.report(),'status':'resolved','resolutionReview':'measured-one'};r=self.measured();r['resolves']=['wrong-place'];self.sign(r)
        state,errors=self.run_policy([r],[report]);self.assertEqual((state['status'],errors),('verified',[]))
        state,errors=self.run_policy([r],[{**report,'sources':['EXTRA.jpg']}]);self.assertEqual(state['status'],'disputed');self.assertTrue(errors)

    def test_model_order_and_looks_marking(self):
        self.write('data/sample.json',{'beds':[{'id':'b','planting':'ivy'},{'id':'a','planting':{'height':6}}]})
        models=[{'id':'sample.json:a','kind':'x'},{'id':'sample.json:b','kind':'x'}]
        self.assertEqual(model_order(self.root,models),{'sample.json':{'/beds':['b','a']}})
        found=model_inventory(self.root,models)
        self.assertIn('~planting',found['sample.json:b']['record']);self.assertIn('planting',found['sample.json:a']['record'])

    def inventory_for(self,value,ids):
        self.write('data/sample.json',value)
        return model_inventory(self.root,[{'id':'sample.json:'+i,'kind':'reference feature'} for i in ids])

    def test_neighbour_edit_does_not_move_a_feature_but_shared_and_linked_edits_do(self):
        base={'lane':{'from':[0,0]},'beds':[{'id':'a','kerb':1},{'id':'b','kerb':1},{'id':'c','on':'b','parts':[{'id':'d','at':1}]}]}
        ids=['a','b','c','d'];old=self.inventory_for(base,ids)
        def moved(edit):
            value=copy.deepcopy(base);edit(value);new=self.inventory_for(value,ids)
            return ''.join(i for i in ids if new['sample.json:'+i]['featureDigest']!=old['sample.json:'+i]['featureDigest'])
        self.assertEqual(moved(lambda v:v['beds'][0].update(kerb=2)),'a')
        self.assertEqual(moved(lambda v:v['beds'][1].update(kerb=2)),'bcd')      # c stands on b; d is part of c
        self.assertEqual(moved(lambda v:v['beds'][2].update(tilt=2)),'cd')
        self.assertEqual(moved(lambda v:v['lane'].update({'from':[1,0]})),'abcd')
        self.assertEqual(moved(lambda v:v['beds'][0].update(note='words')),'')
        self.assertEqual(moved(lambda v:v['beds'].append({'id':'a','kerb':1})),'abcd')  # ambiguous: whole file

    def cameras(self):
        """Two synthetic solved cameras at (0,-10) and (10,-10), 10 m up, looking down and seaward."""
        pose=lambda x:{'x':x,'y':10,'z':-10,'yaw':180,'pitch':-35,'roll':0,'f':1000}
        self.write('data/photo_poses.json',{'photos':{n:{'image':[1600,1200],'solved':{'pose':pose(x),'rmsCheckM':.2}} for n,x in (('P1.jpg',0),('P2.jpg',10))}})
        return {n:pose(x) for n,x in (('P1.jpg',0),('P2.jpg',10))}

    def pixel(self,pose,target):
        """Invert cast_pixel numerically, so the fixture does not restate the projection."""
        u,v=800.0,600.0
        for _ in range(40):
            p=cast_pixel(pose,[1600,1200],[u,v],0);du=cast_pixel(pose,[1600,1200],[u+1,v],0);dv=cast_pixel(pose,[1600,1200],[u,v+1],0)
            a,b,c,d=du[0]-p[0],dv[0]-p[0],du[1]-p[1],dv[1]-p[1];ex,ez=target[0]-p[0],target[1]-p[1];det=a*d-b*c
            u+=(d*ex-b*ez)/det;v+=(a*ez-c*ex)/det
        return [u,v]

    def measured(self,off=(.1,0),sources=('P1.jpg','P2.jpg')):
        poses=self.cameras();model=[5,5];points=[]
        def add(id,source,use,at,feature):
            found=[at[0]+off[0],at[1]+off[1]]
            points.append({'id':id,'use':use,'source':source,'sourcePixel':found if source=='map:ground' else self.pixel(poses[source],found),
                           'modelPoint':at,'modelFeature':feature,'identification':'Fixture '+id,'planeY':0,'planeBasis':'Fixture deck'})
        for source in sources:add('move-'+source,source,'changed',model,'sample.json:object')
        for i,at in enumerate(([5,8],[9,8])):add(f'held-{i}',sources[0],'held-out',at,'building:validation')
        size=math.hypot(*off);required={'P1.jpg','P2.jpg'}|set(sources)
        r={'id':'measured-one','feature':'sample.json:object','task':'fix','method':'measured','author':'fixture-builder','checked':'2026-12-24','frame':FRAME,
           'toleranceM':.3,'limitations':'Synthetic test only.','sources':sorted(required),'points':points,'residuals':{'rmsM':size,'worstM':size,'heldOutRmsM':size,'heldOutWorstM':size},
           'snapshot':{'feature':self.inventory['sample.json:object']['featureDigest'],'sources':measured_sources(self.root,required,{s['id']:s for s in self.catalog}),
                       'cameras':camera_snapshot(self.root,set(sources)-{'map:ground'})},
           'overlay':self.artifact('overlay.svg'),'comparison':self.artifact('comparison.md'),'render':self.artifact('render.png'),'resolves':[],'supersedes':[],
           'reviewer':{'id':'fixture-independent','kind':'agent','decision':'approved','reviewedAt':'2026-12-24','sourcesInspected':sorted(required),'evidence':self.artifact('independent.md')}}
        return self.sign(r)

    def sign(self,r):
        r['reviewer']['packetDigest']=packet_digest(r);return r

    def test_measured_approval_accepts_two_cameras_or_one_and_the_aerial(self):
        for sources in (('P1.jpg','P2.jpg'),('P1.jpg','map:ground')):
            state,errors=self.run_policy([self.measured(sources=sources)])
            self.assertEqual(errors,[]);self.assertEqual((state['status'],state['method']),('verified','measured'))
            self.assertAlmostEqual(state['maxRegistrationErrorM'],.1,places=6)

    def test_measured_approval_rejections(self):
        def case(needle,edit=lambda r:None,sign=True,**k):
            r=self.measured(**k);edit(r)
            if sign:self.sign(r)
            with self.subTest(needle):self.assert_rejected(r,needle)
        case('different from author',lambda r:r['reviewer'].update(id=' Fixture-BUILDER '))
        case('exact packet bytes',lambda r:r.update(limitations='edited later'),sign=False)
        case('every required source',lambda r:r['reviewer'].update(sourcesInspected=['P1.jpg']))
        case('two solved cameras',sources=('P1.jpg',))
        case('two solved cameras',sources=('map:ground',))
        case('exceed 0.3 m rms',off=(.4,0))
        case('does not match the recomputed',lambda r:r['residuals'].update(rmsM=.01),off=(.4,0))
        case('held-out points required',lambda r:r['points'].pop())
        case('must be independent',lambda r:r['points'][-1].update(sourcePixel=r['points'][0]['sourcePixel']))
        case('not a corner',lambda r:r['points'][0].update(modelPoint=[6,6]))
        case('must be independent',lambda r:r['points'][-1].update(sourcePixel=[r['points'][-2]['sourcePixel'][0]+1e-6,r['points'][-2]['sourcePixel'][1]]))
        case('must be independent',lambda r:r['points'][-1].update(modelPoint=[5,5],modelFeature='sample.json:object'))
        case('different planes',lambda r:r['points'][0].update(planeY=1))
        case('points must be a list',lambda r:r['points'].append('text'))
        case('points must be a list',lambda r:r.update(points='text'))
        case('malformed',lambda r:r['points'][0].update(planeY=10**400))
        case('misses by',lambda r:r['points'][0].update(sourcePixel=[r['points'][0]['sourcePixel'][0]+60,r['points'][0]['sourcePixel'][1]]))
        case('at least 5 px apart',lambda r:r['points'].append({**r['points'][0],'id':'again','sourcePixel':[r['points'][0]['sourcePixel'][0]+1e-6,r['points'][0]['sourcePixel'][1]]}))
        case('its own id',lambda r:[p.update(id='one') for p in r['points']])
        case('four different files',lambda r:r.update(overlay=r['comparison']))
        case('review date',lambda r:r['reviewer'].update(reviewedAt='9999-99-99'))
        case('sources must list',lambda r:r.update(sources=['P1.jpg']))
        case('must lie on the reviewed feature',lambda r:r['points'][0].update(modelFeature='building:validation'))
        case('known plane height',lambda r:r['points'][0].pop('planeY'))
        case('tolerance is 0.3',lambda r:r.update(toleranceM=2))
        case('stale feature',lambda r:r['snapshot'].update(feature='older'))

    def test_measured_approval_needs_checked_cameras_at_different_places(self):
        for change,needle in ((lambda p:p['P2.jpg']['solved'].update(rmsCheckM=None),'held-out check'),
                              (lambda p:p['P2.jpg']['solved'].update(rmsCheckM=25),'held-out check'),
                              (lambda p:p['P2.jpg']['solved'].update(rmsCheckM=-1),'held-out check'),
                              (lambda p:p['P2.jpg'].pop('solved'),'held-out check'),
                              (lambda p:p['P2.jpg']['solved']['pose'].update(x=.5),'at least 1 m apart')):
            r=self.measured();poses=json.loads((self.root/'data/photo_poses.json').read_text());change(poses['photos']);self.write('data/photo_poses.json',poses)
            r['snapshot']['cameras']=camera_snapshot(self.root,{'P1.jpg','P2.jpg'});self.assert_rejected(self.sign(r),needle)

    def test_measured_approval_goes_stale_with_its_feature_not_with_other_renderers(self):
        r=self.measured();(self.root/'src/other.ts').write_text('// unrelated');self.inventory=model_inventory(self.root,self.models)
        self.assertEqual(self.run_policy([r])[0]['status'],'verified')
        # A later note on a cited photo, or a new citation on the feature, leaves the measurement standing.
        self.catalog[0]['note']='added later';self.features[0]['photos']=['EXTRA.jpg','P1.jpg','P2.jpg']
        state,errors=self.run_policy([r]);self.assertEqual((state['status'],state['uninspected'],errors),('verified',['EXTRA.jpg'],[]))
        self.write('data/sample.json',{'id':'object','point':[5,6]});self.inventory=model_inventory(self.root,self.models)
        self.assertEqual(self.run_policy([r])[0]['status'],'stale')

    def height(self, survey=False, edit_samples=lambda s: None, edit_proof=lambda p: None):
        """A height approval of `lift` 0.1 -> 0.3 (survey), or of `raise` 0.5 -> 0.8 seen by two cameras."""
        poses=self.cameras();name='lift' if survey else 'raise';was,now=(.1,.3) if survey else (.5,.8)
        self.models[0]={k:v for k,v in self.models[0].items() if k!='points'}|{'ring':[[4,4],[8,4],[8,8],[4,8]]}
        self.write('data/sample.json',{'id':'object','ring':self.models[0]['ring'],name:now});self.inventory=model_inventory(self.root,self.models)
        def up(pose,at,y):
            from placement_heights import height_on_ray
            u,v=800.0,600.0
            for _ in range(60):
                f=lambda a,b:(lambda h:(h[0]-y,self.side(pose,[a,b],at)))(height_on_ray(pose,[1600,1200],[a,b],at))
                p,du,dv=f(u,v),f(u+1,v),f(u,v+1);A,B,C,D=du[0]-p[0],dv[0]-p[0],du[1]-p[1],dv[1]-p[1];det=A*D-B*C
                u+=(-D*p[0]+B*p[1])/det;v+=(C*p[0]-A*p[1])/det
            return [u,v]
        samples,points=[],[]
        def add(id,use,at,source,before,drawn,true):
            if not any(s['id']==id for s in samples):
                samples.append({'id':id,'at':at,'surface':'x','mesh':'paving','meshBefore':'paving','before':before,'now':drawn,**({'survey':true+100} if survey else {'foot':{'at':at,'surface':'g','mesh':'paving','meshBefore':'paving','before':0,'now':0}})})
            p={'id':id+'-'+source,'sample':id,'use':use,'source':source,'identification':'Fixture '+id,**({'field':name} if use=='changed' else {'modelFeature':'building:validation'})}
            if not survey:p.update(topPixel=up(poses[source],at,true),footPixel=up(poses[source],at,0))
            points.append(p)
        if survey:
            for i,at in enumerate(([4.5,4.5],[7.5,4.5],[6,7])):add(f'c{i}','changed',at,'survey:lidar',.1,.3,.32)
            for i,at in enumerate(([10,10],[5,8.6],[9,8])):add(f'r{i}','reference',at,'survey:lidar',0,0,0)
            for i,at in enumerate(([9.5,9],[8.6,8.6])):add(f'h{i}','held-out',at,'survey:lidar',0,0,.05)
        else:
            for source in ('P1.jpg','P2.jpg'):add('c0','changed',[5,5],source,.5,.8,.82)
            for i,at in enumerate(([10,10],[9,8.5])):add(f'h{i}','held-out',at,f'P{i+1}.jpg',1,1,1.05)
        edit_samples(samples);proof={'feature':'sample.json:object','fields':{name:{'before':was,'now':now}},'base':'a'*40,'head':'b'*40,'edited':False,'samples':samples}
        edit_proof(proof);(self.root/'docs/heights.json').write_text(json.dumps(proof))
        cameras=set() if survey else {'P1.jpg','P2.jpg'};listed={'P1.jpg','P2.jpg'}
        return self.sign({'id':'height-one','feature':'sample.json:object','task':'fix','method':'height','author':'fixture-builder','checked':'2026-12-28','frame':FRAME,'toleranceM':.15,
            'limitations':'Synthetic test only.','sources':sorted(listed),'fields':{name:{'was':was,'now':now}},'points':points,'residuals':{name:{'nowRmsM':.02,'beforeRmsM':.22 if survey else .32}},
            'snapshot':{'feature':self.inventory['sample.json:object']['featureDigest'],'sources':measured_sources(self.root,listed,{s['id']:s for s in self.catalog}),'cameras':camera_snapshot(self.root,cameras)},
            'evidence':self.artifact('heights.json'),'comparison':self.artifact('comparison.md'),'render':self.artifact('render.png'),'supersedes':[],
            'reviewer':{'id':'fixture-independent','kind':'agent','decision':'approved','reviewedAt':'2026-12-28','sourcesInspected':sorted(listed),'evidence':self.artifact('independent.md')}})

    def side(self,pose,pixel,at):
        """Signed distance by which a pixel's ray passes a spot, so the fixture can solve for the pixel."""
        a=cast_pixel(pose,[1600,1200],[pixel[0],1100],0);dx,dz=a[0]-pose['x'],a[1]-pose['z']
        d=self.level(pose,pixel);n=math.hypot(*d)
        return ((at[0]-pose['x'])*d[1]-(at[1]-pose['z'])*d[0])/n

    def level(self,pose,pixel):
        from placement_verification import rotation
        r=rotation(pose['yaw'],pose['pitch'],pose['roll']);c=[(pixel[0]-800)/pose['f'],-(pixel[1]-600)/pose['f'],-1]
        return [sum(r[i][k]*c[k] for k in range(3)) for i in (0,2)]

    def test_height_approval_accepts_the_survey_or_two_cameras_but_not_placement(self):
        for survey,name in ((True,'lift'),(False,'raise')):
            state,errors=self.run_policy([self.height(survey)])
            self.assertEqual(errors,[]);self.assertEqual(state['status'],'unreviewed');self.assertEqual(state['heights'][name]['review'],'height-one')

    def test_height_approval_rejections(self):
        def case(needle,edit=lambda r:None,sign=True,**k):
            r=self.height(**k);edit(r)
            if sign:self.sign(r)
            with self.subTest(needle):self.assert_rejected(r,needle)
        points=lambda use,change:lambda r:[change(p) for p in r['points'] if p['use']==use]
        shift=lambda ids,**v:lambda samples:[s.update(v) for s in samples if s['id'][0] in ids]
        both=dict(survey=True)
        case('different from author',lambda r:r['reviewer'].update(id='FIXTURE-builder'))
        case('exact packet bytes',lambda r:r.update(limitations='later'),sign=False)
        case('every listed source',lambda r:r['reviewer'].update(sourcesInspected=['P1.jpg']))
        case('tolerance is 0.15',lambda r:r.update(toleranceM=.5))
        case('cannot resolve',lambda r:r.update(resolves=['wrong-place']))
        case('stale feature',lambda r:r['snapshot'].update(feature='older'))
        case('evidence bytes changed',lambda r:r['evidence'].update(sha256='0'*64))
        case('four different files',lambda r:r.update(render=r['comparison']))
        case('not a height field',lambda r:r['fields'].update(width={'was':1,'now':2}))
        case('is not the height the feature has',lambda r:r['fields']['raise'].update(now=.9))
        case('old and new height',lambda r:r['fields']['raise'].pop('was'))
        case('do not match the recomputed',lambda r:r['residuals']['raise'].update(nowRmsM=.001))
        case('two solved cameras',lambda r:r['points'].pop(1))
        case('survey cannot show raise',points('changed',lambda p:p.update(source='survey:lidar')))
        case('to the side of the spot',lambda r:r['points'][0]['topPixel'].__setitem__(0,r['points'][0]['topPixel'][0]+80))
        case('two held-out spots',lambda r:r['points'].pop())
        case('did not move',points('held-out',lambda p:p.update(modelFeature='sample.json:object')))
        case('no drawn height',lambda r:r['points'][0].update(sample='absent'))
        case('does not explain',edit_samples=shift('c',before=.8))
        case('does not explain',edit_samples=shift('c',before=-.5))
        case('three reference spots',lambda r:r['points'].__delitem__(slice(3,5)),**both)
        case('at least three changed spots',lambda r:r['points'].pop(0),**both)
        case('disagree about',edit_samples=lambda s:next(p for p in s if p['id']=='r0').update(survey=101),**both)
        case('misses by',edit_samples=shift('c',survey=100.7),**both)
        case('contradicts the measurement',edit_samples=shift('h',survey=100.6),**both)
        case('does not favour the new height',edit_samples=shift('c',survey=100.2),**both)
        case('no survey height',edit_samples=lambda s:s[0].pop('survey'),**both)
        case('is not on',edit_samples=lambda s:s[0].update(at=[30,30]),**both)
        # Attacks found by the independent review of 28 December 2026.
        again=lambda id,n:lambda r:[r['points'].append({**next(p for p in r['points'] if p['sample']==id),'id':f'again{i}'}) for i in range(n)]
        foot=lambda **v:lambda samples:[s['foot'].update(v) for s in samples]
        case('measured with other values',edit_proof=lambda p:p['fields']['lift'].update(now=.2),**both)
        case('another feature',edit_proof=lambda p:p.update(feature='building:control'),**both)
        case('committed change',edit_proof=lambda p:p.update(edited=True),**both)
        case('does not explain',edit_samples=shift('c',before=.25),**both)
        case('needs default',lambda r:r['fields']['lift'].update(was=None),**both)
        case('does not explain',lambda r:r['fields']['lift'].update(was=None,default=-5,defaultBasis='x'),**both)
        case('another field already uses',lambda r:[r['fields'].update(ground={'was':0,'now':.2}),r['points'].append({**r['points'][0],'id':'g','field':'ground'})],**both)
        case('repeats or under',again('r0',3),**both)
        case('repeats or under',again('h0',8),**both)
        case('repeats or under',edit_samples=lambda s:next(p for p in s if p['id']=='h1').update(at=[9.5,9.001]),**both)
        case('different objects',edit_samples=shift('c',mesh='some-wall'),**both)
        case('foot must stand on',edit_samples=foot(mesh='ground sheet'))
        case('the foot moved',edit_samples=foot(before=.5))
        case('at least 0.1 m above its foot',edit_samples=shift('h',now=0,before=0))
        case('top and foot pixels',points('held-out',lambda p:p.update(topPixel=p['footPixel'])))
        case('held-out spot of its own',points('held-out',lambda p:p.update(source='P1.jpg')))
        case('ground sheet beneath',edit_samples=shift('r',mesh='ground sheet'),**both)
        case('10 m from the change',edit_samples=lambda s:next(p for p in s if p['id']=='r0').update(at=[10,18]),**both)
        case('needs a solved camera',lambda r:self.write('data/photo_poses.json',{'photos':{'P1.jpg':{},'P2.jpg':{}}}))

    def test_height_approval_of_a_new_field_states_what_was_drawn_before(self):
        r=self.height(True,edit_proof=lambda p:p['fields']['lift'].update(before=None));r['fields']['lift'].update(was=None,default=.1,defaultBasis='fixture.ts');self.sign(r)
        state,errors=self.run_policy([r]);self.assertEqual(errors,[]);self.assertIsNone(state['heights']['lift']['was'])

    def test_height_approval_cannot_retire_a_placement_approval(self):
        stale=self.measured();stale['snapshot']['feature']='older';self.sign(stale)
        r=self.height(True);r['supersedes']=['measured-one'];self.sign(r)
        state,errors=self.run_policy([stale,r]);self.assertEqual(state['status'],'stale');self.assertNotIn('heights',state);self.assertTrue(any('invalid supersession' in e for e in errors))

    def test_height_approval_goes_stale_with_its_feature(self):
        r=self.height(True);self.write('data/sample.json',{'id':'object','ring':self.models[0]['ring'],'lift':.35});self.inventory=model_inventory(self.root,self.models)
        state,_=self.run_policy([r]);self.assertEqual(state['status'],'stale');self.assertNotIn('heights',state)

    def test_ci_height_approval_covers_only_the_heights_it_names(self):
        def errors(old,new,heights,basis='b',ring=None,**placement):
            before,after=self.graph(old,ring=[[0,0],[1,0],[1,1]]),self.graph(new,basis=basis,ring=ring or [[0,0],[1,0],[1,1]],placement={'status':'unreviewed','heights':heights,**placement})
            return change_errors(before,after,['data/sample.json'])
        ok={'lift':{'was':1,'now':2,'review':'r','uninspected':[]}};old,new={'lift':1,'w':1},{'lift':2,'w':1}
        self.assertEqual(errors(old,new,ok),[])
        self.assertIn('no fresh verified',errors(old,new,{})[0])
        self.assertIn('no fresh verified',errors(old,old,{},ring=[[1,1],[1,0],[0,0]])[0])
        self.assertIn('does not cover: w',errors(old,{'lift':2,'w':2},ok)[0])
        self.assertIn('no fresh verified',errors({'lift':0,'w':1},new,ok)[0])
        self.assertIn('shared values',errors(old,new,ok,basis='c')[0])
        self.assertIn('outline',errors(old,new,ok,ring=[[0,0],[2,0],[1,1]])[0])
        self.assertIn('did not inspect',errors(old,new,{'lift':{**ok['lift'],'uninspected':['P1.jpg']}})[0])
        for status in ('disputed','stale','incomplete'):self.assertTrue(errors(old,new,ok,status=status))
        measured=dict(status='verified',method='measured',measuredPoints=[[2,0],[0,0],[1,1]],uninspected=[])
        self.assertEqual(errors(old,new,ok,ring=[[0,0],[2,0],[1,1]],**measured),[])
        self.assertIn('outline only',errors(old,{'lift':2,'w':2},ok,ring=[[0,0],[2,0],[1,1]],**measured)[0])

    def test_cast_pixel_agrees_with_photo_pose(self):
        try:import photo_pose
        except ImportError:self.skipTest('photo_pose needs numpy')
        pose={'x':-156.4,'y':8.78,'z':51.5,'yaw':173.1,'pitch':-24.3,'roll':1.97,'f':1165.9}
        x,z=cast_pixel(pose,[1200,1600],[430,1310],.4)
        uv,_=photo_pose.project(pose,[1200,1600],[[x,.4,z]])
        self.assertAlmostEqual(uv[0][0],430,places=5);self.assertAlmostEqual(uv[0][1],1310,places=5)

    def photo_packet(self, was='a'*64):
        module = self.root/'src/pilot/areas/fixture/index.ts'
        module.parent.mkdir(parents=True, exist_ok=True)
        module.write_text('import plan from "../../../../data/sample.json";')
        self.inventory = model_inventory(self.root, self.models)
        key = 'sample.json:object'
        self.write('data/photo_requests.json', {'requests':[{'id':'closer','status':'open'}]})
        self.write('data/confidence.json', {'features':{key:{'level':'estimated'}}})
        source = {e['id']:e for e in self.catalog}
        return dict(id='fixture', feature=key, builderSession='fixture-builder',
                    scope='afterlight-detail', decision=PHOTO_ESTIMATE_DECISION,
                    basis='Approximate using the adjacent sill.', comparison='P1 shows a narrower trim than P2.',
                    limitations='Depth obscured by foliage.', correctionRequest='closer',
                    status='awaiting-field-correction', was=was, now=self.inventory[key]['featureDigest'],
                    modelDigest=self.inventory[key]['modelDigest'],
                    sources=measured_sources(self.root, self.features[0]['photos'], source))

    def reviewed_fixture(self, packet):
        return dict(packet, reviewer=dict(session='fixture-verifier', independent=True,
                    decision='accept-estimate', checked='2026-12-30', packetDigest=packet_digest(packet),
                    checks={'P1.jpg':'Sill aligns with the edge.', 'P2.jpg':'Trim is partly hidden.'}))

    def photo_result(self, record):
        errors = []
        self.write('data/placement_reviews.json', {'photoEstimates':[record]})
        placements, _, _ = evaluate(self.root, self.features, self.catalog, self.tasks, [], self.inventory, errors)
        return placements['sample.json:object'], errors

    def estimate_graphs(self, placement, was):
        key = 'sample.json:object'
        before = dict(nodes=[], modelFiles={}, modelOrder={}, modelState={} if was == 'new' else {key:dict(self.inventory[key], featureDigest=was, record={"point":"previous"})})
        after = dict(before, modelState={key:self.inventory[key]}, nodes=[
            dict(id='model:'+key, kind='model-feature', featureId=key, placement=placement)])
        return before, after

    def test_photo_estimate_gate_for_new_and_changed_detail(self):
        for was in ['new', 'a'*64]:
            record = self.photo_packet(was)
            for reviewed in [False, True]:
                placement, errors = self.photo_result(self.reviewed_fixture(record) if reviewed else record)
                self.assertEqual(errors, [])
                self.assertEqual(placement['status'], 'unreviewed')
                self.assertEqual(placement['reviewIds'], [])
                before, after = self.estimate_graphs(placement, was)
                changed = ['data/sample.json']
                self.assertEqual(not change_errors(before, after, changed), reviewed)
                self.assertEqual(any('PHOTO ESTIMATE' in n for n in review_notes(before, after, changed)), reviewed)
                wrong, _ = self.estimate_graphs(placement, 'b'*64)
                self.assertTrue(change_errors(wrong, after, changed))
                self.assertTrue(change_errors(before, dict(after, modelFiles={'data/terrain.json':'new'}), changed))

    def test_photo_estimate_rejects_self_review_and_incomplete_or_edited_evidence(self):
        packet = self.photo_packet()
        signed = self.reviewed_fixture(packet)
        for edit in [dict(session=' Fixture-BUILDER '), dict(independent=False), dict(session=''),
                     dict(checks={'P1.jpg':'yes'}), dict(checks={'P1.jpg':'a','P2.jpg':' '}),
                     dict(checked='invalid'), dict(decision='verified'), dict(packetDigest='0'*64)]:
            state, errors = self.photo_result(dict(signed, reviewer={**signed['reviewer'], **edit}))
            self.assertTrue(errors, edit)
            self.assertNotIn('photoEstimate', state)
        for edit in [dict(scope='registry'), dict(builderSession=''), dict(status='verified'), dict(basis=''),
                     dict(comparison=''), dict(limitations=''), dict(decision='other'), dict(correctionRequest='missing'),
                     dict(now=packet['was']), dict(sources={}), dict(sources={'map:ground':{'pixels':'a'*64}})]:
            state, errors = self.photo_result(self.reviewed_fixture(dict(packet, **edit)))
            self.assertTrue(errors, edit)
            self.assertNotIn('photoEstimate', state)
        self.assertTrue(self.photo_result(dict(signed, comparison='A different observation'))[1])

    def test_photo_estimate_needs_current_sources_feature_and_open_request(self):
        packet = self.photo_packet()
        for edit in [dict(now='b'*64), dict(modelDigest='c'*64), dict(openFindings=['forgotten'])]:
            self.assertNotIn('photoEstimate', self.photo_result(self.reviewed_fixture(dict(packet, **edit)))[0])
        reviewed = self.reviewed_fixture(packet)
        with patch.dict(self.inventory[packet['feature']], inputs={'data/sample.json':'no area renderer'}):
            self.assertNotIn('photoEstimate', self.photo_result(reviewed)[0])
        with patch.dict(self.inventory[packet['feature']], retirement='reviewed'):
            self.assertNotIn('photoEstimate', self.photo_result(reviewed)[0])
        self.write('data/confidence.json', {'features':{packet['feature']:{'level':'photographed'}}})
        self.assertNotIn('photoEstimate', self.photo_result(reviewed)[0])
        self.photo_packet()
        self.write('data/photo_requests.json', {'requests':[{'id':'closer','status':'answered'}]})
        self.assertNotIn('photoEstimate', self.photo_result(reviewed)[0])
        self.photo_packet()
        (self.root/'public/photos-ref/P1.jpg').write_bytes(b'new pixels')
        self.assertNotIn('photoEstimate', self.photo_result(reviewed)[0])

    def test_photo_estimate_rejects_malformed_and_duplicate_records(self):
        packet = self.photo_packet()
        for records in (None, [None], [packet, packet], [packet, dict(packet, id='second')]):
            self.write('data/placement_reviews.json', {'photoEstimates':records})
            errors = []
            evaluate(self.root, self.features, self.catalog, self.tasks, [], self.inventory, errors)
            self.assertTrue(errors, records)

    def test_photo_estimate_preserves_disputes_and_history(self):
        packet = self.photo_packet()
        self.write('data/discrepancies.json', {'discrepancies':[dict(id='gap', status='open', features=[packet['feature']])]})
        self.assertNotIn('photoEstimate', self.photo_result(self.reviewed_fixture(packet))[0])
        state, errors = self.photo_result(self.reviewed_fixture(dict(packet, openFindings=['gap'])))
        self.assertEqual(errors, [])
        before, after = self.estimate_graphs(state, packet['was'])
        state['status'] = 'disputed'  # open model-loop finding, still visible
        self.assertEqual(change_errors(before, after, ['data/sample.json']), [])
        state['reportIds'] = ['formal-placement-report']
        self.assertTrue(change_errors(before, after, ['data/sample.json']))
        state['reportIds'] = []
        node = dict(id='photo-estimate:fixture', kind='photo-estimate', record=packet)
        before['nodes'] = [node]
        self.assertTrue(change_errors(before, after, ['data/placement_reviews.json']))
        after['nodes'].append(dict(node, record={}))
        self.assertTrue(change_errors(before, after, ['data/placement_reviews.json']))
        after['nodes'][-1] = node
        self.assertTrue(change_errors(before, after, ['data/sample.json']))  # historical replay

    def owner_estimate(self,was='a'*64,**edit):
        self.write('data/photo_requests.json',{'requests':[{'id':'gate-photo'}]})
        return {'id':'gate','decision':{'by':'David (project owner)','date':'2026-12-29','statement':'Fixture decision',
                'source':'https://github.com/daveyboyc/villacana-venture/pull/1#issuecomment-1'},'author':'builder','basis':'fixture','limitations':'fixture',
                'status':'awaiting-field-correction','correctionRequest':'gate-photo',
                'features':{'sample.json:object':{'was':was,'now':self.inventory['sample.json:object']['featureDigest']}},**edit}

    def run_estimate(self,record,reports=None,registered=None):
        records=record if isinstance(record,list) else [record]
        self.write('data/placement_reviews.json',{'reviews':[],'reports':reports or [],'ownerEstimates':records})
        good=self.owner_estimate() if registered is None else registered
        trusted={good['id']:{'source':good['decision']['source'],'changes':{f:(c['was'],c['now']) for f,c in good['features'].items()}}} if good else {}
        with patch.dict('placement_verification.OWNER_ESTIMATES',trusted,clear=True):
            errors=[];states,_,_=evaluate(self.root,self.features,self.catalog,copy.deepcopy(self.tasks),[],self.inventory,errors)
        return states,errors

    def test_owner_estimate_must_match_the_registered_decision(self):
        good=self.owner_estimate();id='sample.json:object';now=good['features'][id]['now']
        self.assertEqual(self.run_estimate(good)[1],[])
        # A second record that borrows the same decision and photo request, as the #742 verifier tried on a disputed wall.
        states,errors=self.run_estimate({**good,'id':'wall'})
        self.assertTrue(any('not registered' in e for e in errors));self.assertNotIn('ownerEstimate',states[id])
        other=self.owner_estimate(features={id:{'was':'c'*64,'now':'d'*64}})
        states,errors=self.run_estimate([other,{**good,'id':'wall'}],registered=other)
        self.assertEqual(len(errors),1);self.assertNotIn('ownerEstimate',states[id])
        for edit in ({'features':{id:{'was':'e'*64,'now':now}}},{'decision':{**good['decision'],'source':good['decision']['source']+'2'}}):
            states,errors=self.run_estimate({**good,**edit})
            self.assertTrue(any('OWNER_ESTIMATES' in e for e in errors),edit);self.assertNotIn('ownerEstimate',states[id])
        extra={'id':'sample.json:extra','modelDigest':'m','contextDigest':'c','featureDigest':'f'*64}
        with patch.dict(self.inventory,{'sample.json:extra':extra}):                    # the same record, one feature wider
            states,errors=self.run_estimate({**good,'features':{**good['features'],'sample.json:extra':{'was':'a'*64,'now':'f'*64}}})
        self.assertTrue(any('exactly the changes' in e for e in errors));self.assertNotIn('ownerEstimate',states[id])
        self.assertTrue(self.run_estimate(good,registered={})[1])                       # nothing registered at all

    def test_owner_estimate_does_not_excuse_an_unreviewed_retirement(self):
        wall={'id':'dup','points':[[0,0],[4,0]],'height':1,'evidence':['P1.jpg']}
        def state(record,origin):  # the shared origin changes too, so this is not a retirement alone
            self.write('data/sample.json',{'origin':origin,'walls':[record,{'id':'real','points':[[9,9],[8,9]]}]})
            return model_inventory(self.root,[{'id':'sample.json:'+i,'kind':'reference feature','points':[[0,0],[4,0]]} for i in ('dup','real')])['sample.json:dup']
        retired={'date':'2026-12-24','author':'builder','why':'Not there.','by':['sample.json:real']}
        review={'reviewer':'verifier','decision':'approved','date':'2026-12-24','sourcesInspected':['P1.jpg'],'snapshot':retirement_snapshot(wall),'findings':self.artifact('independent.md')}
        old,bare,done=state(wall,1),state({**wall,'retired':retired},2),state({**wall,'retired':{**retired,'review':review}},2)
        estimate={'id':'e','was':old['featureDigest'],'now':bare['featureDigest'],'decision':'url'}
        def gate(new):
            graph=lambda s:{'modelFiles':{},'modelOrder':{},'modelState':{'sample.json:dup':s},'edges':[],
                            'nodes':[{'id':'m','kind':'model-feature','featureId':'sample.json:dup','placement':{'status':'unreviewed','ownerEstimate':estimate}}]}
            return change_errors(graph(old),graph(new),['data/sample.json'])
        self.assertEqual(gate(bare),['sample.json:dup: retirement needs a review by a second agent'])
        self.assertNotEqual(done['featureDigest'],bare['featureDigest']);self.assertEqual(done['unreviewedDigest'],bare['featureDigest'])
        self.assertEqual(gate(done),[])                                                 # the review itself is not a new change
        self.assertTrue(gate(state({**wall,'retired':{**retired,'review':{**review,'snapshot':'0'}}},2)))
        self.assertTrue(gate(state({**wall,'height':2,'retired':{**retired,'review':review}},2)))

    def test_owner_estimate_never_verifies(self):
        states,errors=self.run_estimate(self.owner_estimate(),[self.report()])
        self.assertEqual(errors,[]);self.assertEqual(states['sample.json:object']['status'],'disputed')
        self.assertEqual(states['sample.json:object']['ownerEstimate']['status'],'awaiting-field-correction')
        self.assertTrue(all('ownerEstimate' not in s for id,s in states.items() if id!='sample.json:object'))
        self.assertEqual(self.run_estimate(self.owner_estimate())[0]['sample.json:object']['status'],'unreviewed')

    def test_owner_estimate_needs_the_owners_decision(self):
        good=self.owner_estimate();decision=good['decision']
        for edit in ({'decision':None},{'decision':{**decision,'by':'builder'}},{'decision':{**decision,'source':'told me in chat'}},
                     {'decision':{**decision,'source':'https://github.com/other/repo/pull/1#issuecomment-1'}},{'decision':{**decision,'date':'soon'}},
                     {'decision':{**decision,'statement':' '}},{'basis':''},{'limitations':None},{'status':'verified'},{'correctionRequest':'none'},
                     {'features':{}},{'features':{'sample.json:other':good['features']['sample.json:object']}},{'features':{'sample.json:object':{'now':'b'*64}}}):
            states,errors=self.run_estimate({**good,**edit})
            self.assertTrue(errors,edit);self.assertNotIn('ownerEstimate',states['sample.json:object'],edit)
        # A feature edited after the decision is no longer what the owner accepted.
        moved=self.owner_estimate(features={"sample.json:object":{"was":"a"*64,"now":"b"*64}});states,errors=self.run_estimate(moved,registered=moved)
        self.assertEqual(errors,[]);self.assertNotIn('ownerEstimate',states['sample.json:object'])

    def test_boundary_estimate_only_promotes_davids_existing_overlay(self):
        from placement_verification import OWNER_ESTIMATES, owner_estimates
        feature = 'walkable_boundary.json:walkable-boundary'
        decision = 'walkable-boundary-791'
        source = 'https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8200810005'
        was = 'f867d160198ab0da65d5adefc8db62d18f1fddae36d0a04a4f089cae00ffba2b'
        now = '06c9fbf1728d151d8cf71188a2f3c5bd7fd77e782b84fed7dbce872071010fb9'
        self.assertEqual(OWNER_ESTIMATES[decision], {'source':source, 'changes':{feature:(was,now)}})
        root = Path(__file__).resolve().parents[1]
        spec = json.loads((root/'data/placement_reviews.json').read_text())
        record = next(r for r in spec['ownerEstimates'] if r['id'] == decision)
        errors = []
        approved = owner_estimates(root, {'ownerEstimates':[record]}, {feature:{'featureDigest':now}}, errors)
        self.assertEqual(errors, [])
        estimate = approved[feature]
        self.assertEqual(estimate['status'], 'awaiting-field-correction')
        before = dict(nodes=[], modelFiles={}, modelOrder={}, modelState={}, boundaryOverlaySha256=was)
        def state(digest):
            return dict(featureDigest=digest, record={'ring':digest}, basis='b', geometry={})
        def gate(base=before, target=feature, digest=now, claim=estimate):
            node = dict(id='model:'+target, kind='model-feature', featureId=target,
                        placement=dict(status='unreviewed', ownerEstimate=claim))
            after = dict(nodes=[node], modelFiles={}, modelOrder={}, modelState={target:state(digest)})
            return change_errors(base, after, ['data/walkable_boundary.json'])
        self.assertEqual(gate(), [])
        self.assertTrue(gate({k:v for k,v in before.items() if k!='boundaryOverlaySha256'}))
        self.assertTrue(gate({**before, 'boundaryOverlaySha256':'0'*64}))
        self.assertTrue(gate({**before, 'modelState':{feature:state(was)}}))
        self.assertTrue(gate(target='sample.json:object'))
        self.assertTrue(gate(digest='0'*64))
        self.assertTrue(gate(claim=None))
        for key in ('id', 'decision', 'was', 'now'):
            self.assertTrue(gate(claim={**estimate, key:'0'*64}), key)

    def test_first_registration_covers_only_the_elena_25_tunnel(self):
        from placement_verification import OWNER_ESTIMATES, owner_estimates
        feature, decision = 'elena_25.json:elena-25-mouth', 'elena-25-mouth-837'
        now = '613cadc409519e0fed44c7d8fe926b5d7c2c406b24916959ceb208cade1ca0b3'
        source = 'https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8239564573'
        self.assertEqual(OWNER_ESTIMATES[decision], {'source':source, 'changes':{feature:('new',now)}})
        self.assertEqual([k for k,v in OWNER_ESTIMATES.items() if any(was=='new' for was,_ in v['changes'].values())], [decision])
        root = Path(__file__).resolve().parents[1]
        spec = json.loads((root/'data/placement_reviews.json').read_text())
        record = next(r for r in spec['ownerEstimates'] if r['id'] == decision)
        inventory = {feature:{'featureDigest':now}, 'sample.json:object':{'featureDigest':now}}
        errors = []
        estimate = owner_estimates(root, {'ownerEstimates':[record]}, inventory, errors)[feature]
        self.assertEqual(errors, [])
        # 'new' is refused in any other record or for any other feature, even if someone registers it.
        for edit in ({'id':'other'}, {'features':{'sample.json:object':{'was':'new','now':now}}}):
            other = {**record, **edit}
            trusted = {other['id']:{'source':source,'changes':{f:(c['was'],c['now']) for f,c in other['features'].items()}}}
            with patch.dict('placement_verification.OWNER_ESTIMATES', trusted):
                errors = []
                self.assertEqual(owner_estimates(root, {'ownerEstimates':[other]}, inventory, errors), {})
                self.assertTrue(any('different digests' in e for e in errors), edit)
        def state(digest):
            return dict(featureDigest=digest, record={'w':digest}, basis='b', geometry={})
        def gate(base=(), target=feature, digest=now, claim=estimate):
            before = dict(nodes=[], modelFiles={}, modelOrder={}, modelState=dict(base))
            node = dict(id='model:'+target, kind='model-feature', featureId=target,
                        placement=dict(status='unreviewed', ownerEstimate=claim))
            after = dict(nodes=[node], modelFiles={}, modelOrder={}, modelState={target:state(digest)})
            return change_errors(before, after, ['data/elena_25.json'])
        self.assertEqual(gate(), [])
        self.assertTrue(gate({feature:state('0'*64)}))        # main already has it, so this is a later change
        self.assertTrue(gate(target='sample.json:object'))    # another new feature
        self.assertTrue(gate(digest='0'*64))                  # different measurements
        self.assertTrue(gate(claim=None))
        for key in ('id', 'decision', 'was', 'now'):
            self.assertTrue(gate(claim={**estimate, key:'0'*64}), key)

    def test_gate_accepts_only_the_change_the_owner_estimated(self):
        def graph(digests,estimate=None):
            state={id:{'featureDigest':d,'record':{'w':d},'basis':'b','geometry':{}} for id,d in digests.items()}
            return {'nodes':[{'id':'model:'+id,'kind':'model-feature','featureId':id,'placement':{'status':'disputed',**({'ownerEstimate':estimate} if estimate and id=='s.json:gate' else {})}} for id in state],
                    'edges':[],'modelState':state,'modelFiles':{},'modelOrder':{}}
        old={'s.json:gate':'1','s.json:wall':'1'};estimate={'id':'gate','was':'1','now':'2','decision':'url'}
        gate=lambda new,e=estimate,before=old:change_errors(graph(before),graph(new,e),['data/s.json'])
        moved={**old,'s.json:gate':'2'}
        self.assertEqual(gate(moved),[])
        self.assertTrue(any('OWNER-APPROVED ESTIMATE' in n for n in review_notes(graph(old),graph(moved,estimate),['data/s.json'])))
        self.assertIn('s.json:gate: changed geometry has no fresh',gate(moved,None)[0])
        self.assertTrue(gate({**old,'s.json:gate':'3'}))                          # moved again after the decision
        self.assertTrue(gate(moved,before={**old,'s.json:gate':'0'}))              # main changed underneath it
        self.assertTrue(gate(moved,before={'s.json:wall':'1'}))                    # a new feature
        errors=gate({'s.json:gate':'2','s.json:wall':'2'});self.assertEqual(len(errors),1);self.assertIn('s.json:wall',errors[0])
        node={'id':'owner-estimate:gate','kind':'owner-estimate','status':'awaiting-field-correction'}
        self.assertTrue(change_errors({'nodes':[node]},{'nodes':[]},[]))
        self.assertTrue(change_errors({'nodes':[node]},{'nodes':[{**node,'status':'x'}]},[]))
        self.assertEqual(change_errors({'nodes':[node]},{'nodes':[node]},[]),[])

    def test_ci_keeps_history_even_without_geometry_edits(self):
        report={'id':'report:r','kind':'placement-discrepancy','feature':'f'}
        review={'id':'review:a','kind':'placement-review','snapshot':{'model':'original'}}
        before={'nodes':[report,review],'edges':[{'from':'report:r','to':'ref:p','relation':'discrepancy-source'}]}
        self.assertTrue(change_errors(before,{'nodes':[]},['data/placement_reviews.json']))
        after=copy.deepcopy(before);after['nodes'][0]['feature']='other'
        self.assertTrue(change_errors(before,after,['data/placement_reviews.json']))
        after=copy.deepcopy(before);after['nodes'][1]['snapshot']['model']='rewritten'
        self.assertTrue(change_errors(before,after,['data/placement_reviews.json']))
        after=copy.deepcopy(before);after['edges']=[]
        self.assertTrue(change_errors(before,after,['data/placement_reviews.json']))
        after=copy.deepcopy(before);after['nodes'][0]['status']='resolved'
        self.assertEqual(change_errors(before,after,['data/placement_reviews.json']),[])


if __name__=='__main__':unittest.main()
