"""Step 2 of the cloth in the header: light the settled sheet, the steel bar and the clips with a path tracer.

    blender -b --factory-startup -P tools/drape-render.py -- work-folder [samples]

It reads cloth.bin from tools/drape-sim.mjs and writes cloth.png and rail.png, two pictures 1440 units wide that tile sideways.
The light comes from far away, so both ends of the picture get the same and no seam shows. 100 pixels are one unit of the scene.
"""
import bpy, math, os, sys
import numpy as np

args = sys.argv[sys.argv.index('--') + 1:]
work, samples = args[0], int(args[1]) if len(args) > 1 else 384
W, H, RAIL, S = 1440, 372, 40, .01
TEAL = (0.0202, 0.1981, 0.2230)                   # the green everyone wears, sRGB 38 122 130

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def node(tree, kind, **values):
    n = tree.nodes.new(kind)
    for k, v in values.items():
        if hasattr(n, k): setattr(n, k, v)
        else: n.inputs[k.replace('_', ' ')].default_value = v
    return n


def material(name):
    m = bpy.data.materials.new(name)
    if hasattr(m, 'use_nodes') and not m.node_tree: m.use_nodes = True
    m.node_tree.nodes.clear()
    return m, m.node_tree, node(m.node_tree, 'ShaderNodeOutputMaterial')


def grid(name, points, across, down, mat, wrap=False):  # points: down x across x 3, in pixels
    v = np.asarray(points, 'f8').reshape(-1, 3)
    i, j = np.meshgrid(np.arange(across - 1), np.arange(down - 1))
    a = (i + j * across).ravel()
    faces = np.stack([a, a + across, a + across + 1, a + 1], 1)
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(v)); me.vertices.foreach_set('co', (np.stack([v[:, 0], -v[:, 2], -v[:, 1]], 1) * S).ravel().astype('f4'))
    me.loops.add(faces.size); me.loops.foreach_set('vertex_index', faces.ravel().astype('i4'))
    me.polygons.add(len(faces)); me.polygons.foreach_set('loop_start', np.arange(0, faces.size, 4, dtype='i4'))
    me.polygons.foreach_set('use_smooth', np.ones(len(faces), bool))
    me.update(calc_edges=True); me.materials.append(mat)
    o = bpy.data.objects.new(name, me); scene.collection.objects.link(o)
    return o


# Cotton: scatters light, lets a little through, and has a soft bloom at grazing angles.
cotton, t, out = material('cotton')
near = node(t, 'ShaderNodeBsdfDiffuse', Color=(*TEAL, 1), Roughness=.6)
through = node(t, 'ShaderNodeBsdfTranslucent', Color=(TEAL[0] * 1.3, TEAL[1] * 1.25, TEAL[2] * 1.15, 1))
bloom = node(t, 'ShaderNodeBsdfSheen', Color=(.55, .75, .78, 1), Roughness=.45)
mix, add, weak = node(t, 'ShaderNodeMixShader', Fac=.22), node(t, 'ShaderNodeMixShader', Fac=.13), None
t.links.new(near.outputs[0], mix.inputs[1]); t.links.new(through.outputs[0], mix.inputs[2])
t.links.new(mix.outputs[0], add.inputs[1]); t.links.new(bloom.outputs[0], add.inputs[2]); t.links.new(add.outputs[0], out.inputs[0])

thread, t, out = material('thread')
t.links.new(node(t, 'ShaderNodeBsdfDiffuse', Color=(.075, .33, .36, 1)).outputs[0], out.inputs[0])


def steel(name, rough, brush):
    m, t, out = material(name)
    b = node(t, 'ShaderNodeBsdfPrincipled')
    b.inputs['Base Color'].default_value = (.80, .82, .83, 1); b.inputs['Metallic'].default_value = 1
    where = node(t, 'ShaderNodeNewGeometry'); scale = node(t, 'ShaderNodeVectorMath', operation='MULTIPLY'); scale.inputs[1].default_value = brush
    grain = node(t, 'ShaderNodeTexNoise'); grain.inputs['Scale'].default_value = 1; grain.inputs['Detail'].default_value = 3
    span = node(t, 'ShaderNodeMapRange'); span.inputs['To Min'].default_value = rough * .85; span.inputs['To Max'].default_value = rough * 1.2
    t.links.new(where.outputs['Position'], scale.inputs[0]); t.links.new(scale.outputs[0], grain.inputs['Vector'])
    t.links.new(grain.outputs[0], span.inputs['Value']); t.links.new(span.outputs[0], b.inputs['Roughness'])
    t.links.new(b.outputs[0], out.inputs[0])
    return m


bar_steel, clip_steel = steel('bar', .16, (1.5, 160, 160)), steel('clip', .27, (90, 30, 30))

# The sheet, with a neighbor on each side to bounce light and cast shade across the seam.
raw = open(os.path.join(work, 'cloth.bin'), 'rb').read()
FU, FV, HEM = np.frombuffer(raw, 'i4', 3)
sheet = np.frombuffer(raw, 'f4', offset=12).reshape(FV, FU, 3).astype('f8')
shift = np.array([W, 0, 0])
# Follow each row sideways so that x keeps growing past the seam.
step = np.diff(sheet[:, :, 0], axis=1); step -= np.round(step / W) * W
sheet[:, 1:, 0] = sheet[:, :1, 0] + np.cumsum(step, 1); sheet[:, :, 0] -= np.round((sheet[:, :1, 0] - sheet[0, 0, 0]) / W) * W
wide = np.concatenate([sheet - shift, sheet, sheet + shift, (sheet + 2 * shift)[:, :1]], 1)
cloth = [grid('sheet', wide, wide.shape[1], FV, cotton)]

# The stitches along both hems, each one a short bead lying in its groove.
turn, beads = np.linspace(0, 2 * np.pi, 7), []
for line, k in [(wide[r], k) for r in (HEM + 1, 7) for k in range(0, wide.shape[1] - 5, 5)]:
    run = line[k:k + 4]
    if run[-1][0] < -20 or run[0][0] > W + 20: continue
    along = run[-1] - run[0]; along /= np.linalg.norm(along)
    side = np.cross(along, [0, 0, 1.]); side /= np.linalg.norm(side) or 1; up = np.cross(side, along); up *= np.sign(up[2]) or 1
    beads.append(np.stack([p + up * .25 + r * (np.cos(a) * side + np.sin(a) * up) for p, r in zip(run, (.12, .62, .62, .12)) for a in turn]))
for n, b in enumerate(beads): cloth.append(grid(f'stitch{n}', b, len(turn), 4, thread))

# The bar, and a sprung steel clip over it every 180 pixels.
a = np.linspace(0, 2 * np.pi, 97); BZ, BY, R = 15, 5.5, 6
bar = [grid('bar', np.stack([[(x, BY + R * math.cos(q), BZ + R * math.sin(q)) for q in a] for x in (-W, 2 * W)]), len(a), 2, bar_steel)]
side = np.array([(9, 4), (4, 7.6), (0, 10), (-2, 15), (0, 20.2), (4.5, 22.4), (9, 21.6), (13, 18.6), (17, 14.6), (20.5, 11), (23.5, 9), (25.4, 8.7), (26.4, 9.3), (26.9, 10.2)], 'f8')
d = np.r_[0, np.cumsum(np.hypot(*np.diff(side, axis=0).T))]; q = np.linspace(0, d[-1], 120)
k = np.ones(9) / 9; prof = np.stack([np.convolve(np.pad(np.interp(q, d, side[:, c]), 4, mode='edge'), k, 'valid') for c in (0, 1)], 1)
u = np.linspace(-1, 1, 49)
for i in range(-1, 9):
    lean = [0, .5, -.7, .3, -.4, .8, -.2, .6, -.5, 0][i + 1]
    rows = []
    for y, z in prof:
        half = 9.6 - 2.5 * np.clip((y - 4) / 22, 0, 1)
        rib = sum(.8 * math.exp(-((y - c) / .7) ** 2) for c in (14.2, 17.4)) * (z > 9)
        ease = np.clip((1 - np.abs(u)) / .10, 0, 1)
        dish = 2.3 * (1 - u ** 2) + rib * np.clip((1 - np.abs(u)) / .3, 0, 1) - .8 * (1 - ease) ** 2
        rows.append(np.stack([180 * (i + .5) + u * half + lean * y / 20, np.full_like(u, y), z + dish], 1))
    o = grid(f'clip{i}', np.stack(rows), len(u), len(prof), clip_steel)
    thick = o.modifiers.new('thick', 'SOLIDIFY'); thick.thickness = .9 * S; thick.offset = 0
    edge = o.modifiers.new('edge', 'BEVEL'); edge.width = .35 * S; edge.segments = 3
    bar.append(o)
    dome = np.linspace(0, np.pi / 2, 9)            # the rivet
    bar.append(grid(f'rivet{i}', np.stack([[(180 * (i + .5) + lean * .4 + 2.1 * math.sin(q) * math.cos(w), 8.6 + 2.1 * math.sin(q) * math.sin(w), 23.4 + 1.5 * math.cos(q)) for w in np.linspace(0, -2 * np.pi, 33)] for q in dome]), 33, 9, clip_steel))

# Light: one broad lamp high on the left, a weak one behind the sheet, and a pale room.
def lamp(name, toward, power, spread, color):
    l = bpy.data.lights.new(name, 'SUN'); l.energy, l.angle, l.color = power, math.radians(spread), color
    o = bpy.data.objects.new(name, l); scene.collection.objects.link(o)
    x, y, z = toward
    import mathutils
    o.rotation_euler = mathutils.Vector((x, -z, -y)).to_track_quat('Z', 'Y').to_euler()
lamp('key', (-.74, -.50, .50), 6.2, 22, (1, .965, .91))
lamp('back', (.35, -.55, -.75), 2.6, 30, (1, .93, .84))
lamp('fill', (.8, -.1, .6), .3, 60, (.78, .9, 1))

world = bpy.data.worlds.new('room'); scene.world = world
if hasattr(world, 'use_nodes') and not world.node_tree: world.use_nodes = True
t = world.node_tree; t.nodes.clear()
out = node(t, 'ShaderNodeOutputWorld'); path = node(t, 'ShaderNodeLightPath'); pick = node(t, 'ShaderNodeMixShader')
soft = node(t, 'ShaderNodeBackground'); soft.inputs[0].default_value = (.80, .93, 1, 1); soft.inputs[1].default_value = .36
# What the steel sees: a dark floor, pale walls, and lamps overhead.
seen, coord, split = node(t, 'ShaderNodeBackground'), node(t, 'ShaderNodeTexCoord'), node(t, 'ShaderNodeSeparateXYZ')
ramp = node(t, 'ShaderNodeValToRGB'); half = node(t, 'ShaderNodeMapRange'); half.inputs['From Min'].default_value = -1
stops = [(0, (.30, .36, .37)), (.18, (.62, .68, .69)), (.33, (.20, .26, .27)), (.44, (.03, .05, .055)), (.52, (.30, .35, .37)), (.63, (.58, .64, .66)), (.68, (1.7, 1.7, 1.65)), (.79, (1.9, 1.9, 1.85)), (.84, (.6, .65, .68)), (1, (.28, .32, .34))]
while len(ramp.color_ramp.elements) < len(stops): ramp.color_ramp.elements.new(.5)
for e, (p, c) in zip(ramp.color_ramp.elements, stops): e.position = p
for e, (p, c) in zip(ramp.color_ramp.elements, stops): e.color = (*c, 1)
t.links.new(coord.outputs['Generated'], split.inputs[0]); t.links.new(split.outputs['Z'], half.inputs['Value']); t.links.new(half.outputs[0], ramp.inputs[0])
t.links.new(ramp.outputs[0], seen.inputs[0])
# Windows and doorways to the sides, so that curved steel changes across its width.
sides = node(t, 'ShaderNodeValToRGB'); wide_ = node(t, 'ShaderNodeMapRange'); wide_.inputs['From Min'].default_value = -1
t.links.new(split.outputs['X'], wide_.inputs['Value']); t.links.new(wide_.outputs[0], sides.inputs[0]); t.links.new(sides.outputs[0], seen.inputs[1])
panes = [(0, 1.1), (.22, .35), (.36, 1.7), (.45, 1.15), (.56, .8), (.68, .28), (.84, 1.0), (1, .4)]
while len(sides.color_ramp.elements) < len(panes): sides.color_ramp.elements.new(.5)
for e, (p, _) in zip(sides.color_ramp.elements, panes): e.position = p
for e, (_, c) in zip(sides.color_ramp.elements, panes): e.color = (c, c, c, 1)
t.links.new(path.outputs['Is Glossy Ray'], pick.inputs[0]); t.links.new(soft.outputs[0], pick.inputs[1]); t.links.new(seen.outputs[0], pick.inputs[2]); t.links.new(pick.outputs[0], out.inputs[0])

cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = W * S; cam.clip_end = 100
eye = bpy.data.objects.new('eye', cam); scene.collection.objects.link(eye); scene.camera = eye; eye.rotation_euler = (math.pi / 2, 0, 0)

scene.render.engine = 'CYCLES'
c = scene.cycles; c.samples = samples; c.use_denoising = True; c.max_bounces = 10; c.diffuse_bounces = 6; c.transmission_bounces = 8
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for dev in p.devices: dev.use = True
    c.device = 'GPU'
except Exception as e: print('No graphics card, so this will be slow:', e)
r = scene.render; r.film_transparent = True; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '16'
scene.view_settings.view_transform = 'Standard'; r.filter_size = 1.2


def shoot(name, tall, show, hide):
    for o in show: o.visible_camera = True
    for o in hide: o.visible_camera = False
    r.resolution_x, r.resolution_y, r.resolution_percentage = W * 2, tall * 2, 100
    eye.location = (W * S / 2, -20, -tall * S / 2)
    r.filepath = os.path.join(work, name); bpy.ops.render.render(write_still=True)


shoot('cloth.png', H, cloth, bar)
shoot('rail.png', RAIL, bar, cloth)
