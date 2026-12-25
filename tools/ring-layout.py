# Lays a cyclodextrin such as sugammadex out as an open ring. PubChem's own 2D picture of it folds over itself.
# Any other molecule with a large ring, such as vasopressin, is laid out by RDKit's CoordGen, which keeps large rings open.
#   ~/.etherscreen-tools/py/bin/python tools/ring-layout.py 6918585      (needs: pip install rdkit)
# The atoms, bonds and stereochemistry are PubChem's. Only the positions on the page are worked out here, by one rule for every sugar.
# RDKit sets the wedges, and the result is refused unless it reads back as the same isomer as the record. Prints JSON for tools/structure.mjs.
import sys, json, math, urllib.request
from rdkit import Chem
from rdkit.Geometry import Point3D
cid = int(sys.argv[1])
smiles = json.load(urllib.request.urlopen(f'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/property/SMILES/JSON'))['PropertyTable']['Properties'][0]['SMILES']
m = Chem.MolFromSmiles(smiles)
unit = Chem.MolFromSmarts('[CX4;R]1([O;R])O[CX4;R]([CH2]S[CH2][CH2]C(=O)[OH])[CX4;R][CX4;R]([OH])[CX4;R]1[OH]')
hits = m.GetSubstructMatches(unit)
if not hits:
    from rdkit.Chem import rdCoordGen
    rdCoordGen.AddCoords(m); conf = m.GetConformer()
else:
    # C1, link O, O5, C5, C6, S, Ca, Cb, Cc, =O, OH, C4, C3, O3, C2, O2
    c4 = {h[11]: h for h in hits}
    order, h = [], hits[0]
    for _ in hits:  # follow the link oxygen of each sugar to the next one
        order.append(h)
        h = c4[next(a.GetIdx() for a in m.GetAtomWithIdx(h[1]).GetNeighbors() if a.GetIdx() != h[0])]
    n = len(order); assert h == order[0] and n == len(hits)
    R, d = 4.6 * n / 8, lambda a: (math.cos(math.radians(a)), math.sin(math.radians(a)))
    conf = Chem.Conformer(m.GetNumAtoms())
    for i, h in enumerate(order):
        turn = math.radians(90 - 360 / n * i)
        def put(k, p):  # x runs along the ring, clockwise, and y points outward
            x, y = p; y += R; a = turn - math.pi / 2
            conf.SetAtomPosition(h[k], Point3D(x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a), 0))
        for k, a in ((0, 0), (2, 60), (3, 120), (11, 180), (12, 240), (14, 300)): put(k, d(a))
        step = lambda p, a: (p[0] + d(a)[0], p[1] + d(a)[1])
        put(13, step(d(240), 270)); put(15, step(d(300), 270))
        p = d(120)
        for k, a in ((4, 120), (5, 60), (6, 120), (7, 60), (8, 120)): p = step(p, a); put(k, p)
        put(9, step(p, 180)); put(10, step(p, 60))
        half = math.radians(180 / n); r = math.hypot(1, R) * math.cos(half - math.atan(1 / R)) + .55
        put(1, (r * math.sin(half), r * math.cos(half) - R))
    m.RemoveAllConformers(); m.AddConformer(conf)
block = Chem.MolToMolBlock(m)
back = Chem.MolFromMolBlock(block)
assert Chem.MolToSmiles(back) == Chem.MolToSmiles(m), 'the drawing is not the same isomer as the record'
l = block.split('\n'); na = m.GetNumAtoms(); nb = m.GetNumBonds()
atoms = [[a.GetSymbol(), round(conf.GetAtomPosition(a.GetIdx()).x, 4), round(conf.GetAtomPosition(a.GetIdx()).y, 4), a.GetTotalNumHs(), a.GetFormalCharge()] for a in m.GetAtoms()]
bonds = [[int(s[0:3]) - 1, int(s[3:6]) - 1, int(s[6:9]), int(s[9:12] or 0)] for s in l[4 + na:4 + na + nb]]
print(json.dumps({'atoms': atoms, 'bonds': bonds}))
