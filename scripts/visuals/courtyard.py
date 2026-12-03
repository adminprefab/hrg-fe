"""Render the original HRG Courtyard One concept. Run from repository root with Blender 4.3+."""
import math
import os
import random
import bpy
import bmesh
from mathutils import Vector
random.seed(61)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.samples = 40
sc.cycles.use_denoising = False
sc.render.threads_mode = 'FIXED'
sc.render.threads = int(os.environ.get("HRG_RENDER_THREADS", "8"))
sc.render.resolution_x = 1120
sc.render.resolution_y = 700
sc.render.resolution_percentage = int(os.environ.get("HRG_RENDER_SCALE", "100"))
sc.render.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'AgX'
sc.world = bpy.data.worlds.new('Bright backyard')
sc.world.use_nodes = True
sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.64,.77,1,1)
sc.world.node_tree.nodes['Background'].inputs[1].default_value = .48

def material(label, rgb, rough=.55, scale=0, strength=.15):
    m=bpy.data.materials.new(label); m.diffuse_color=(*rgb,1); m.use_nodes=True
    ns=m.node_tree.nodes; ls=m.node_tree.links; p=ns.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*rgb,1); p.inputs['Roughness'].default_value=rough
    if scale:
        n=ns.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=3
        coords=ns.new('ShaderNodeTexCoord'); vec=ns.new('ShaderNodeVectorMath'); vec.operation='MULTIPLY'
        vec.inputs[1].default_value=(1,15,5) if 'Oak' in label or 'Cedar' in label else (1,1,1)
        ls.new(coords.outputs['Object'],vec.inputs[0]); ls.new(vec.outputs[0],n.inputs['Vector'])
        ramp=ns.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position=.18; ramp.color_ramp.elements[1].position=.88
        ramp.color_ramp.elements[0].color=tuple(x*.62 for x in rgb)+(1,)
        ramp.color_ramp.elements[1].color=tuple(min(1,x*1.23) for x in rgb)+(1,)
        ls.new(n.outputs['Fac'],ramp.inputs[0]); ls.new(ramp.outputs[0],p.inputs['Base Color'])
        b=ns.new('ShaderNodeBump'); b.inputs['Strength'].default_value=strength; b.inputs['Distance'].default_value=.025
        ls.new(n.outputs['Fac'],b.inputs['Height']); ls.new(b.outputs[0],p.inputs['Normal'])
    return m

ivory=material('Warm plaster',(.83,.73,.62),.82,45,.12)
ceil=material('Cream ceiling',(.91,.84,.72))
oak=material('White Oak',(.45,.25,.116),.48,7,.17)
oak2=material('Matte Oak',(.55,.33,.16),.48,8,.14)
cedar=material('Cedar siding',(.33,.15,.064),.66,7)
green=material('Moss cabinets',(.155,.225,.136),.65,25)
linen=material('Oat Linen',(.66,.51,.36),.96,225,.27)
wool=material('Natural wool',(.62,.46,.31),.99,180,.55)
cream=material('Cream linen',(.85,.77,.63),1,115,.19)
rust=material('Terracotta linen',(.48,.17,.087),.95,125,.26)
olive=material('Olive linen',(.23,.29,.12),.96,160,.2)
black=material('Blackened bronze',(.035,.036,.030),.36)
steel=material('Stainless',(.29,.31,.30),.27)
steel.node_tree.nodes.get('Principled BSDF').inputs['Metallic'].default_value=.78
stone=material('Honed limestone',(.69,.57,.43),.62,16,.17)
white=material('Counter quartz',(.88,.83,.72),.35,36)
brick=material('Fluted ceramic',(.51,.24,.11),.66,33)
leaf=[material('Leaf '+str(i),c,.85) for i,c in enumerate([(.14,.23,.055),(.25,.32,.065),(.30,.37,.090),(.15,.29,.11),(.32,.37,.16)])]
dirt=material('Dry ground',(.25,.20,.11),1,9)
grass=material('Garden floor',(.20,.26,.085),.96,22)
porch=material('Concrete pavers',(.48,.45,.38),.8,36)
clay=material('Study warm white',(.72,.73,.66),.76)
clay_floor=material('Study soft grey',(.43,.49,.43),.7)
clay_accent=material('Study dark gray',(.16,.24,.20),.68)
clay_map={black:clay_accent, grass:clay_floor,dirt:clay_floor,oak:clay_floor,oak2:clay_floor,cedar:clay_accent,porch:clay_floor}
for l in leaf: clay_map[l]=clay_floor

def named_object(name, xyz, mesh, mat, share=False):
    o=bpy.data.objects.new(name,mesh); sc.collection.objects.link(o); o.location=xyz
    if share:
        o.material_slots[0].link='OBJECT'; o.material_slots[0].material=mat
    else:
        mesh.materials.append(mat)
    return o

def box(name, xyz, d, m, b=.009):
    verts=[(d[0]*x/2,d[1]*y/2,d[2]*z/2) for x,y,z in
           [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]]
    mesh=bpy.data.meshes.new('Box')
    mesh.from_pydata(verts,[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    mesh.update()
    o=named_object(name,xyz,mesh,m)
    if b:
        mod=o.modifiers.new('Edge radius','BEVEL'); mod.width=b; mod.segments=3
        o.modifiers.new('Normal weighting','WEIGHTED_NORMAL')
    return o

def cyl(name, xyz, r, dep, m, v=36, top=None):
    mesh=bpy.data.meshes.new('Cylinder')
    bm=bmesh.new()
    bmesh.ops.create_cone(bm,cap_ends=True,cap_tris=False,segments=v,radius1=r,radius2=(r if top is None else top),depth=dep)
    bm.to_mesh(mesh); bm.free()
    for p in mesh.polygons:
        p.use_smooth=len(p.vertices)==4
    return named_object(name,xyz,mesh,m)

plant_mesh=bpy.data.meshes.new('Landscape leaf')
bm=bmesh.new()
bmesh.ops.create_icosphere(bm,subdivisions=2,radius=1)
bm.to_mesh(plant_mesh); bm.free()
plant_mesh.materials.append(leaf[0])
for p in plant_mesh.polygons:p.use_smooth=True
def ball(name, xyz, d, m, wind=0):
    o=named_object(name,xyz,plant_mesh,m,True)
    o.scale=d; o.rotation_euler=(0,wind,wind*.7)
    return o

def light(name, kind, xyz, watts, target, color=(1,.88,.72), size=4):
    data=bpy.data.lights.new(name,kind); data.energy=watts; data.color=color
    if kind=='AREA':data.shape='DISK'; data.size=size
    else:data.angle=math.radians(16)
    o=bpy.data.objects.new(name,data);sc.collection.objects.link(o);o.location=xyz
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()

# Layout, metres: six by ten. Living and kitchen are one open space.
# Bedroom and bath share the rear, entered from the short central hall.
box('Garden grade',(0,0,-.31),(32,37,.24),grass,.03)
box('Slab',(0,0,-.105),(6.16,10.16,.17),porch,.01)
for i in range(28):
    x=(i+.5)*6/28-3
    for j in range(5):
        box('Oak flooring',(x,-4+(2*j)+((i%3)-1)*.12,-.008),(6/28-.002,1.997,.02),oak if (i+j)%5!=0 else oak2,.001)
box('Ceiling',(0,0,2.76),(6.25,10.25,.24),ceil,.015)
box('Roof and deep entry eave',(0,-.40,2.94),(6.61,11.34,.18),black,.018)
box('Cedar entry soffit',(0,-5.46,2.73),(6.32,1.16,.075),cedar,.008)

def wallx(n,x,a,b,bot=0,top=2.65,m=ivory):
    box(n,(x,(a+b)/2,(bot+top)/2),(.15,b-a,top-bot),m)
def wally(n,y,a,b,bot=0,top=2.65,m=ivory):
    box(n,((a+b)/2,y,(bot+top)/2),(b-a,.15,top-bot),m)
def window_x(x,a,b,bot,top):
    for y in (a,b,(a+b)/2):box('Bronze jamb',(x,y,(bot+top)/2),(.13,.045,top-bot),black)
    for z in (bot,top):box('Bronze rail',(x,(a+b)/2,z),(.13,b-a,.048),black)
def window_y(y,a,b,bot,top,mid=True):
    for x in ((a,b,(a+b)/2) if mid else (a,b)):box('Bronze jamb',(x,y,(bot+top)/2),(.045,.13,top-bot),black)
    for z in (bot,top):box('Bronze rail',((a+b)/2,y,z),(b-a,.13,.048),black)

wallx('West wall',-3,-5,5)
for a,b in [(-5,-3.38),(-.5,3.05),(4.47,5)]:wallx('East plaster pier',3,a,b)
for a,b,bot in [(-3.38,-.5,.30),(3.05,4.47,.89)]:
    wallx('East sill',3,a,b,0,bot);wallx('East lintel',3,a,b,2.33,2.65);window_x(3,a,b,bot,2.33)
wally('Front cedar',-5,-3,-.8,m=cedar)
wally('Entry pier',-5,2.36,3,m=cedar)
wally('Entry beam',-5,-.8,2.36,2.34,2.65,cedar)
window_y(-5,-.8,2.36,.018,2.34)
for x in [i*.10-2.94 for i in range(22)]+[2.41+i*.10 for i in range(6)]:
    box('Cedar rainscreen',(x,-5.083,1.31),(.08,.055,2.59),cedar,.003)
wally('North wall',5,-3,-1.56)
wally('North wall',5,1.95,3)
wally('North wall sill',5,-1.56,1.95,0,.78)
wally('North wall header',5,-1.56,1.95,2.30,2.65)
window_y(5,-1.56,1.95,.78,2.30)
wally('Bath west jamb',1.92,-3,-2.64)
wally('Bath door header',1.92,-2.64,-1.80,2.16,2.65)
wally('Bedroom wall',1.92,-1.80,-.68)
box('Bath closed door',(-2.22,1.94,1.075),(.82,.055,2.15),oak2,.014)
wally('Bedroom wall',1.92,.42,3)
wally('Bedroom header',1.92,-.68,.42,2.19,2.65)
wallx('Bath divider',-1.36,1.92,5)
box('Bedroom door trim',(-.66,1.90,1.10),(.061,.24,2.20),oak2)
box('Bedroom door trim',(.42,1.90,1.10),(.061,.24,2.20),oak2)
for j in range(6):
    box('Entry patio paver',(-.4+j*.67,-6.05,-.115),(.64,1.95,.15),porch,.026)
for i in range(7):
    box('Garden path paver',(1.28,-8.45-i*.78,-.14),(1.18,.56,.095),porch,.035)
for i in range(19):
    box('Perimeter garden screen',(5.4,-5+i*.57,.50),(.07,.55,1.40),cedar,.009)
for i in range(24):
    box('Back garden screen',(-5.8+i*.53,7.3,.50),(.51,.08,1.40),cedar,.008)

def plant(x,y,z,size,pot=True, pmat=brick):
    if pot:cyl('Planter',(x,y,z+.15*size),.15*size,.3*size,pmat,top=.21*size)
    for i in range(15):
        a=i*2.399;rr=(i%5+.5)*.055*size;h=(.26+random.random()*.40)*size
        ball('Plant leaf',(x+math.cos(a)*rr,y+math.sin(a)*rr,z+h),(.055*size,.092*size,.18*size),random.choice(leaf),math.cos(a)*.72)
def tree(x,y,h):
    cyl('Garden tree trunk',(x,y,h*.40-.2),.085,h*.8,oak,14,.045)
    for j in range(23):
        a=j*2.399;r=.25+random.random()*h*.30
        ball('Soft garden canopy',(x+math.cos(a)*r,y+math.sin(a)*r,.55*h+random.random()*.49*h),(.37+random.random()*.47,.39+random.random()*.37,.43+random.random()*.51),random.choice(leaf),a)
for x,y,h in [(5.9,-3.7,3.1),(6.1,-.1,3.8),(6,4.4,3.5),(-1.6,8.35,3.4),(2.6,8.35,3.9),(5.1,-7.7,3.0),(-4.1,-6.6,3.8),(-6,-2,3.0)]:tree(x,y,h)
for i in range(26):
    plant(random.choice([-1,1])*(2.5+random.random()*2.5),random.uniform(-9,-5.4),-.19,random.uniform(.5,1.2),False)
plant(2.54,-5.81,-.04,1.12)
plant(2.48,-.59,0,1.18,True,stone)

# Open living area
box('Living woven rug',(.53,-2.18,.024),(3.24,2.39,.024),wool,.024)
box('Living sofa base',(-.86,-2.69,.24),(.98,2.18,.28),linen,.10)
box('Living back',(-1.25,-2.69,.59),(.23,2.17,.62),linen,.115)
for y in (-3.70,-1.68):box('Sofa arm',(-.84,y,.49),(.98,.20,.48),linen,.10)
for y in (-3.31,-2.69,-2.07):
    box('Seat cushion',(-.74,y,.435),(.72,.603,.18),cream,.085)
    o=box('Back cushion',(-1.08,y,.68),(.19,.58,.48),linen,.085);o.rotation_euler.y=-.15
for y,ma in [(-3.38,olive),(-2.10,rust)]:
    o=box('Throw cushion',(-.93,y,.64),(.16,.46,.42),ma,.077);o.rotation_euler.x=.29
cyl('Low round white oak table',(0.59,-2.7,.33),.44,.075,oak2)
cyl('Table pedestal',(.59,-2.7,.17),.25,.24,oak)
cyl('Bowl',(.69,-2.79,.39),.126,.043,brick,32,.152)
o=box('Book',(.44,-2.54,.385),(.24,.16,.025),cream);o.rotation_euler.z=.30
cyl('Reading lamp base',(-1.62,-3.44,.035),.20,.055,black)
cyl('Reading lamp post',(-1.62,-3.44,.72),.017,1.4,black)
cyl('Reading lamp shade',(-1.62,-3.44,1.48),.19,.23,cream,48,.14)
box('Low shelf',(2.69,-1.73,.31),(.45,1.78,.52),oak,.066)
for i in range(9):
    box('Shelf books',(2.66,-2.32+i*.07,.65),(.20,.053,.17+(i%3)*.035),[olive,ivory,rust,stone,green][i%5],.005)
cyl('Living vase',(2.65,-1.14,.67),.10,.22,brick,36,.065)

# Open kitchen run and compact dining nook
for i in range(5):
    y=-.30+i*.43
    box('Kitchen cabinet',(-2.60,y,.46),(.67,.43,.77),green,.008)
    box('Kitchen door',(-2.247,y,.47),(.039,.41,.684),green,.009)
    box('Bronze pull',(-2.214,y,.72),(.053,.17,.012),black,.005)
box('Stone worktop',(-2.58,.56,.884),(.77,2.20,.087),white,.022)
box('Kitchen backsplash',(-2.904,.56,1.18),(.022,2.19,.49),stone,.008)
for i in range(28):
    box('Tile joint',(-2.887,-.50+i*.078,1.17),(.007,.004,.46),white,.001)
for z in (1.41,1.77):
    box('Oak wall shelf',(-2.754,.54,z),(.31,2.16,.048),oak2,.007)
for i in range(6):
    cyl('Stoneware',(-2.70,.28+.17*i,1.86),.065,.14,[cream,brick,olive][i%3],24,.082)
box('Cooktop',(-2.54,.85,.936),(.497,.49,.018),black,.012)
for x in [-2.65,-2.43]:
    for y in [.74,.96]:cyl('Burner',(x,y,.949),.087,.006,steel)
box('Sink outline',(-2.53,-.17,.942),(.43,.41,.018),steel,.035)
box('Sink basin',(-2.53,-.17,.954),(.35,.33,.015),black,.04)
cyl('Faucet',(-2.80,-.17,1.06),.019,.25,steel)
o=cyl('Faucet spout',(-2.733,-.17,1.19),.018,.145,steel);o.rotation_euler.y=math.pi/2
box('Tall pantry',(-2.58,1.62,1.06),(.715,.47,2.10),oak2,.018)
cyl('Small dining table',(.93,.76,.74),.53,.07,oak2)
cyl('Dining base',(.93,.76,.35),.15,.66,oak)
for x,y in [(1.62,.65),(.16,.83),(.91,-.04)]:
    a=math.atan2(.76-y,.93-x)
    seat=box('Dining chair',(x,y,.43),(.40,.42,.067),linen,.06);seat.rotation_euler.z=a
    back=box('Dining chair back',(x-.18*math.cos(a),y-.18*math.sin(a),.66),(.060,.40,.40),oak2,.028);back.rotation_euler.z=a
    for u in (-.13,.13):
        for v in (-.13,.13):
            cyl('Chair leg',(x+u,y+v,.213),.018,.42,oak,18,.027)
cyl('Dining pendant wire',(.93,.76,2.46),.012,.52,black)
cyl('Dining pendant',(.93,.76,2.14),.245,.23,brick,48,.076)
cyl('Dining table vase',(.94,.75,.845),.060,.13,stone,24,.036)

# Bedroom with oak joinery and layered fabrics
box('Bedroom textile',(.66,3.62,.028),(2.83,2.25,.033),wool,.018)
box('Bed oak platform',(.80,3.65,.195),(1.66,2.01,.26),oak,.045)
box('Mattress',(.80,3.65,.40),(1.57,1.96,.31),cream,.125)
box('Fluted oak headboard',(.80,4.63,.53),(1.76,.13,1.07),oak2,.034)
for i in range(28):box('Headboard slat',(-.04+i*.062,4.55,.64),(.043,.055,.69),oak,.01)
box('Linen duvet',(.80,3.38,.575),(1.62,1.45,.18),linen,.086)
box('Folded terracotta blanket',(.79,2.88,.679),(1.63,.46,.047),rust,.02)
for x in (.39,1.19):
    box('Bedroom pillow',(x,4.18,.629),(.67,.43,.17),cream,.079)
for x in (-.34,1.93):
    box('Bedside table',(x,4.55,.41),(.43,.42,.13),oak2,.024)
    cyl('Bedside leg',(x,4.55,.20),.089,.36,oak)
    cyl('Bedside lamp stem',(x,4.55,.57),.041,.19,brick)
    cyl('Bedside lamp shade',(x,4.55,.71),.13,.17,cream,32,.084)
plant(2.52,2.32,0,.85,True,stone)
box('Bedroom art back',(2.05,4.90,1.79),(.55,.043,.62),oak)
box('Bedroom art print',(2.05,4.871,1.79),(.49,.014,.54),cream)
box('Bedroom art shape',(2.05,4.859,1.78),(.24,.008,.32),olive,.10)
box('Bedroom storage',(-1.03,3.74,1.03),(.50,1.37,2.06),oak2,.02)

light('Late afternoon sun','SUN',(8,-8,12),2.55,(0,1,0), (1,.81,.62))
light('South window bounce','AREA',(1.0,-4.83,1.9),235,(.0,-.9,.8),(1,.91,.73),1.8)
light('East window bounce','AREA',(2.92,-1.92,1.75),255,(-1.4,-1.07,.90),(1,.95,.81),2.0)
light('Bedroom garden bounce','AREA',(.76,4.91,1.9),130,(1.13,2,.85),(1,.93,.81),1.7)
light('Kitchen fill','AREA',(.15,1.31,2.58),72,(-2.5,.6,.88),(1,.82,.64),1.8)

camera_data=bpy.data.cameras.new('Room camera')
cam=bpy.data.objects.new('Room camera',camera_data)
sc.collection.objects.link(cam); sc.camera=cam
views={
 'entry':((2.7,-9.5,1.79),(.0,-4.5,1.30),28),
 'living':((-1.83,-4.35,1.58),(1.63,-1.69,1.08),21.5),
 'kitchen':((1.62,-1.23,1.67),(-1.98,.91,1.31),23),
 'bedroom':((.04,2.25,1.55),(.96,4.40,1.17),20),
}

output=os.environ.get('HRG_RENDER_OUT','/tmp/hrg-courtyard')
os.makedirs(output,exist_ok=True)
def render_set(kind):
    for name,(loc,target,lens) in views.items():
        if name not in os.environ.get('HRG_RENDER_ROOMS', ','.join(views)).split(','):
            continue
        cam.location=loc
        cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
        cam.data.lens=lens
        sc.render.filepath=os.path.join(output,f'{name}-{kind}.png')
        bpy.ops.render.render(write_still=True)

modes = os.environ.get("HRG_RENDER_MODES", "finished,model").split(",")
if "finished" in modes:
    render_set("finished")
if "model" in modes:
    for o in sc.objects:
        if o.type == "MESH":
            for slot in o.material_slots:
                slot.material = clay_map.get(slot.material, clay)
    sc.cycles.samples = 18
    render_set("model")
