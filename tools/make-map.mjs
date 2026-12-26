// Draws the country shapes in data/world.js. You only need this to change the map's outline or detail.
// The numbers live in data/workforce.js and need no script.
//
//   npm install world-atlas topojson-client topojson-simplify d3-geo i18n-iso-countries
//   node tools/make-map.mjs > data/world.js
//
// Shapes: Natural Earth, public domain, by way of the world-atlas package. Projection: Equal Earth, so areas are honest.
import { createRequire } from 'node:module';
const require = createRequire(process.cwd() + '/');
const topology = require('world-atlas/countries-50m.json');
const { feature } = require('topojson-client');
const { presimplify, simplify } = require('topojson-simplify');
const { geoEqualEarth, geoPath } = require('d3-geo');
const iso = require('i18n-iso-countries');

const W = 1000,
  SMALL = 14; // countries smaller than this many square units also get a dot
const NAMES = {
  USA: 'United States',
  COD: 'Democratic Republic of the Congo',
  COG: 'Republic of the Congo',
  CAF: 'Central African Republic',
  DOM: 'Dominican Republic',
  GNQ: 'Equatorial Guinea',
  SSD: 'South Sudan',
  ESH: 'Western Sahara',
  BIH: 'Bosnia and Herzegovina',
  MKD: 'North Macedonia',
  SWZ: 'Eswatini',
  SLB: 'Solomon Islands',
  MHL: 'Marshall Islands',
  COK: 'Cook Islands',
  FLK: 'Falkland Islands',
  FRO: 'Faroe Islands',
  PYF: 'French Polynesia',
  ATF: 'French Southern Lands',
  CPV: 'Cape Verde',
  STP: 'São Tomé and Príncipe',
  VCT: 'Saint Vincent and the Grenadines',
  KNA: 'Saint Kitts and Nevis',
  ATG: 'Antigua and Barbuda',
  CIV: 'Côte d’Ivoire',
  XNC: 'Northern Cyprus',
  XSO: 'Somaliland',
  XKX: 'Kosovo'
};
const NO_CODE = { Somaliland: 'XSO', Kosovo: 'XKX', 'N. Cyprus': 'XNC' };
const SKIP = new Set(['ATA', 'ATF', 'HMD', 'SGS', 'IOT']);

const world = simplify(presimplify(topology), 0.07);
const features = feature(world, world.objects.countries).features.concat();
const full = feature(topology, topology.objects.countries).features;
const land = { type: 'FeatureCollection', features: full.filter(f => f.id !== '010') };
const projection = geoEqualEarth().fitExtent(
  [
    [8, 16],
    [W - 8, 2000]
  ],
  land
);
// fitExtent centers the map in the tall box it was given, so lift it back to the top.
projection.translate([
  projection.translate()[0],
  projection.translate()[1] - geoPath(projection).bounds(land)[0][1] + 16
]);
const path = geoPath(projection).digits(1),
  area = geoPath(projection);
const H = Math.ceil(area.bounds(land)[1][1]) + 14;
const EXTRA = { TUV: ['Tuvalu', [179.2, -8.52]] }; // missing from the outline data

const out = [];
features.forEach((f, i) => {
  const code = f.id ? iso.numericToAlpha3(f.id) : NO_CODE[f.properties.name];
  if (!code || SKIP.has(code)) return;
  const whole = full[i],
    size = area.area(whole);
  const d = path(f) || '';
  const dot = size < SMALL ? area.centroid(whole).map(n => +n.toFixed(1)) : null;
  if (!d && !dot) return;
  const name = NAMES[code] || f.properties.name;
  out.push(`  ${code}: [${JSON.stringify(name)}, '${d}'${dot ? `, ${JSON.stringify(dot)}` : ''}]`);
});
for (const [code, [name, at]] of Object.entries(EXTRA))
  out.push(`  ${code}: [${JSON.stringify(name)}, '', ${JSON.stringify(projection(at).map(n => +n.toFixed(1)))}]`);
console.log(`// Made by tools/make-map.mjs from Natural Earth. Do not edit by hand.
// code: [name, outline, dot for places too small to see]
const WORLD = { width: ${W}, height: ${H}, places: {
${out.sort().join(',\n')}
} };`);
