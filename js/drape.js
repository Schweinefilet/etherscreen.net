// The cloth in the header, live. The page shows a path traced picture of it (img/drape.webp). This file lays the same cloth, in the same pose, over
// that picture, lets a hand move it, and traces new light and shade while it moves. At rest the two look alike.
// Without WebGL 2, with reduced motion or with forced colors, the picture stays. When something fails on the way it tries again a few times.
{
const box = document.querySelector('.screen'), calm = matchMedia('(prefers-reduced-motion: reduce)'), forced = matchMedia('(forced-colors: active)'), coarse = matchMedia('(pointer: coarse)'); // a phone gets two pixels to a point, not three, to save graphics memory
const STEP = 6, EDGE = 6, OVER = 90, HANG = 360, TALL = 372, ATLAS = 412; // pixels between points, spare columns at each side, room under the header

/* The pose, from js/drape.json */
const unpack = p => {
  const raw = Uint8Array.from(atob(p.d), c => c.charCodeAt(0)), n = new Int32Array(p.w * p.h);
  for (let i = 0, k = 0; i < n.length; i++) {
    let d = raw[k++] << 24 >> 24; if (d === -128) { d = (raw[k] | raw[k + 1] << 8) << 16 >> 16; k += 2; }
    const x = i % p.w, y = i >= p.w; n[i] = d + (x ? n[i - 1] : 0) + (y ? n[i - p.w] : 0) - (x && y ? n[i - p.w - 1] : 0);
  }
  return (x, y) => { // at a pixel of the page, smooth between points
    x /= p.step; y = Math.min(Math.max(y / p.step / 2, 0), p.h - 1); const i = Math.floor(x), j = Math.min(Math.floor(y), p.h - 2), s = x - i, t = y - j, at = (a, b) => n[((a % p.w) + p.w) % p.w + b * p.w];
    return ((at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t) / p.scale;
  };
};

/* The cloth: points held by threads. It moves away from its pose and gravity brings it back. */
const sheet = (pose, wide) => {
  const nx = Math.ceil(wide / STEP) + 2 * EDGE + 1, ny = Math.ceil(HANG / STEP) + 2, N = nx * ny, home = new Float64Array(N * 3), p = new Float64Array(N * 3), v = new Float64Array(N * 3), old = new Float64Array(N * 3), free = new Float64Array(N), put = new Float32Array(N * 4);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const n = i + j * nx, x = (i - EDGE) * STEP, y = j * STEP; home.set([x, y, pose.depth(x, y)], n * 3); put[n * 4 + 3] = home[n * 3 + 2];
    free[n] = i < 2 || i > nx - 3 ? 0 : j < 2 ? 0 : j < 4 ? .5 : 1; // the bar holds the top edge
  }
  p.set(home);
  // Threads, column by column, so that only the columns in motion need work.
  const A = [], B = [], L = [], K = [], first = [], tie = (a, b, k) => { if (free[a] + free[b]) { A.push(a * 3); B.push(b * 3); L.push(Math.hypot(home[a * 3] - home[b * 3], home[a * 3 + 1] - home[b * 3 + 1], home[a * 3 + 2] - home[b * 3 + 2])); K.push(k); } };
  for (let i = 0; i < nx; i++) {
    first.push(A.length);
    for (let j = 0; j < ny; j++) {
      const n = i + j * nx; if (j < ny - 1) tie(n, n + nx, .95); if (i < nx - 1) tie(n, n + 1, .9);
      if (i < nx - 1 && j < ny - 1) { tie(n, n + nx + 1, .12); tie(n + 1, n + nx, .12); }
      if (i < nx - 2) tie(n, n + 2, .05); if (j < ny - 2) tie(n, n + 2 * nx, .05);
    }
  }
  first.push(A.length);
  const a = Int32Array.from(A), b = Int32Array.from(B), len = Float64Array.from(L), stiff = Float64Array.from(K), DT = 1 / 240, G = 2600, R = nx * 3;
  let held = null, lo = nx, hi = -1, odd = 0;
  const stir = (from, to) => { lo = Math.min(lo, Math.max(2, from)); hi = Math.max(hi, Math.min(nx - 3, to)); };
  const step = () => {
    if (hi < lo) return;
    const c = G / (STEP * STEP) * DT, slow = Math.exp(-DT * 1.9), air = Math.exp(-DT * 3.4), l3 = lo * 3, h3 = hi * 3 + 3;
    for (let j = 1; j < ny; j++) { // weight below each point pulls the sheet straight again
      const up = c * Math.max(8, HANG - (j - .5) * STEP), dn = j < ny - 1 ? c * Math.max(8, HANG - (j + .5) * STEP) : 0;
      for (let q = j * R + l3, k = 0; q < j * R + h3; q++, k = k === 2 ? 0 : k + 1) {
        const f = free[(q - k) / 3]; if (!f) { old[q] = p[q]; continue; }
        const d = p[q] - home[q]; v[q] = (v[q] + (up * (p[q - R] - home[q - R] - d) + (dn ? dn * (p[q + R] - home[q + R] - d) : 0) - 22 * DT * d) * f) * (k === 2 ? air : slow);
      }
    }
    for (let j = 1; j < ny; j++) for (let q = j * R + l3; q < j * R + h3; q++) { old[q] = p[q]; p[q] += v[q] * DT; }
    if (held) for (const [n, w] of held.points) for (let k = 0; k < 3; k++) { const q = n * 3 + k; p[q] += (held.from[q] + held.pull[k] - p[q]) * w; }
    odd ^= 1; const from = first[lo], to = first[hi + 1]; // left to right, then right to left, so that neither side wins
    for (let i = from; i < to; i++) {
      const k = odd ? i : from + to - 1 - i, s = a[k], t = b[k], x = p[s] - p[t], y = p[s + 1] - p[t + 1], z = p[s + 2] - p[t + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, ws = free[s / 3], wt = free[t / 3], g = (l - len[k]) / l * stiff[k] / (ws + wt);
      p[s] -= x * g * ws; p[s + 1] -= y * g * ws; p[s + 2] -= z * g * ws; p[t] += x * g * wt; p[t + 1] += y * g * wt; p[t + 2] += z * g * wt;
    }
    for (let j = 1; j < ny; j++) for (let q = j * R + l3; q < j * R + h3; q++) v[q] = (p[q] - old[q]) / DT;
    // Cloth rubs on itself, so neighbors come to move alike.
    for (let j = 1; j < ny - 1; j++) for (let q = j * R + l3; q < j * R + h3; q++) v[q] += .035 * (v[q - 3] + v[q + 3] + v[q - R] + v[q + R] - 4 * v[q]);
  };
  // Which columns still move. Called once a frame.
  const settle = () => {
    let l = nx, h = -1; const a = Math.max(2, lo - 3), b = Math.min(nx - 3, hi + 3);
    for (let i = a; i <= b; i++) for (let j = 1; j < ny; j++) { const q = (i + j * nx) * 3; if (Math.abs(p[q] - home[q]) + Math.abs(p[q + 1] - home[q + 1]) + Math.abs(p[q + 2] - home[q + 2]) + .05 * (Math.abs(v[q]) + Math.abs(v[q + 1]) + Math.abs(v[q + 2])) > .09) { l = Math.min(l, i); h = i; break; } }
    for (let i = a; i <= b; i++) if (i < l || i > h) for (let j = 1; j < ny; j++) for (let k = 0; k < 3; k++) { const q = (i + j * nx) * 3 + k; p[q] = home[q]; v[q] = 0; }
    lo = nx; hi = -1; if (h >= 0) stir(l - 4, h + 4); return h < 0;
  };
  const near = (x, y, r, fn) => { const m = Math.round(x / STEP) + EDGE, s = Math.ceil((3 * r + 60) / STEP), i0 = Math.max(0, m - s), i1 = Math.min(nx - 1, m + s); stir(m - Math.ceil(3 * r / STEP) - 4, m + Math.ceil(3 * r / STEP) + 4); for (let j = 0; j < ny; j++) for (let i = i0; i <= i1; i++) { const n = i + j * nx, X = p[n * 3] - x, Y = p[n * 3 + 1] - y, d = X * X + Y * Y; if (d < 9 * r * r && free[n]) { stir(i - 2, i + 2); fn(n, Math.exp(-d / (r * r))); } } };
  return {
    nx, ny, put, step, settle,
    delta() { for (let n = 0; n < N; n++) for (let k = 0; k < 3; k++) put[n * 4 + k] = p[n * 3 + k] - home[n * 3 + k]; return put; },
    // A finger passing over: it presses in and drags the cloth along a little.
    brush(x, y, dx, dy) { const s = Math.min(Math.hypot(dx, dy), 60); near(x, y, 24, (n, w) => { const f = w * free[n]; v[n * 3] += dx * 5 * f; v[n * 3 + 1] += dy * 3 * f; v[n * 3 + 2] -= s * 11 * f; }); },
    // Two fingers take hold of a pinch of cloth.
    grab(x, y) { const points = []; near(x, y, 13, (n, w) => { if (w > .02) points.push([n, w * .55]); }); held = { points, from: p.slice(), pull: [0, 0, 0], y }; },
    pull(dx, dy) { if (!held) return; const l = Math.hypot(dx, dy) || 1, most = 16 + held.y * .28, s = most * Math.tanh(l / most) / l; held.pull = [dx * s, dy * s * (dy > 0 ? .6 : 1), 12 + l * s * .3]; },
    drop() { held = null; },
    draft(t) { stir(0, nx); for (let n = 0; n < N; n++) if (free[n]) { const x = home[n * 3], y = home[n * 3 + 1] / HANG; v[n * 3 + 2] += 15 * y * y * Math.exp(-(((t * 1500 - 300 - x % 1500) / 260) ** 2)); } }
  };
};

/* Drawing */
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
const vec3 KEY = normalize(vec3(-.74, -.50, .50));
`;
// Finds a point of the moved cloth and which way it faces, on a smooth surface through the net.
const BODY = HEAD + `
layout(location=0) in vec4 a; uniform sampler2D net; uniform vec2 room; uniform float live; uniform vec2 full;
out vec2 at; out vec2 yarn; out vec3 n; out vec3 side; out vec3 down; out float z;
vec4 w(float t){ float s=1.-t; return vec4(s*s*s, 3.*t*t*t-6.*t*t+4., 3.*s*s*s-6.*s*s+4., t*t*t)/6.; }
vec4 g(float t){ float s=1.-t; return vec4(-s*s, 3.*t*t-4.*t, -3.*s*s+4.*s, t*t)/2.; }
void main(){
  vec2 q = a.xy/${STEP}. + vec2(${EDGE}., 0.); ivec2 i = ivec2(floor(q)); vec2 f = q - vec2(i); ivec2 top = textureSize(net, 0) - 1;
  vec4 wx=w(f.x), wy=w(f.y), gx=g(f.x), gy=g(f.y), P=vec4(0), X=vec4(0), Y=vec4(0);
  for(int y=0;y<4;y++) for(int x=0;x<4;x++){ vec4 t = texelFetch(net, clamp(i+ivec2(x-1,y-1), ivec2(0), top), 0); t.xyz *= live; P+=t*wx[x]*wy[y]; X+=t*gx[x]*wy[y]; Y+=t*wx[x]*gy[y]; }
  X /= ${STEP}.; Y /= ${STEP}.;
  side = vec3(1.+X.x, X.y, X.w+X.z); down = vec3(Y.x, 1.+Y.y, Y.w+Y.z); n = cross(side, down);
  at = a.xy; yarn = a.zw; z = P.w + P.z; vec2 p = a.xy + P.xy;
  gl_Position = vec4(p.x/room.x*2.-1., 1.-p.y/room.y*2., -z/400., 1.);
}`;
const FLAT = HEAD + `out vec2 uv; void main(){ uv = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(uv*2.-1., 0., 1.); }`;
const PICTURE = `uniform sampler2D cloth; vec4 photo(vec2 p){ return texture(cloth, vec2(p.x/1440., clamp(p.y, .5, ${TALL}.-.5)/${ATLAS}.)); }`;
// First pass: depth and direction of what the reader sees.
const DEPTH = HEAD + PICTURE + `in vec2 at; in vec3 n; in float z; out vec4 o; void main(){ if (photo(at).a < .5) discard; vec3 m = normalize(n); if (m.z < 0.) m = -m; o = vec4(m.xy, z, 1.); }`;
// Second pass: from every point, rays toward a broad lamp and rays to the whole room. A ray that meets cloth on the way brings shade.
const TRACE = HEAD + `in vec2 uv; uniform sampler2D scene; uniform vec2 room; out vec4 o;
float hash(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
vec4 look(vec2 p){ return texture(scene, vec2(p.x/room.x, 1.-p.y/room.y)); }
float ray(vec3 p, vec3 d, float far, float jit){
  float open = 1.;
  for(int i=0;i<11;i++){ float t = far*pow((float(i)+jit)/11., 1.7)+1.2; vec3 q = p+d*t; vec4 s = look(q.xy); float over = (s.z-q.z)*s.a; if (over > 0. && over < 60.) open = min(open, 1.-smoothstep(0., .5+t*.05, over)); }
  return open;
}
void main(){
  vec2 p = vec2(uv.x, 1.-uv.y)*room; vec4 s = look(p); if (s.a < .5) { o = vec4(1,1,0,0); return; }
  vec3 n = vec3(s.xy, sqrt(max(0., 1.-dot(s.xy, s.xy)))), P = vec3(p, s.z) + n*1.1; float j = hash(gl_FragCoord.xy), k = hash(gl_FragCoord.yx+17.3);
  vec3 u = normalize(cross(KEY, vec3(0,0,1))), v = cross(KEY, u); float lamp = 0., sky = 0., all = 0.;
  for(int i=0;i<8;i++){ float r = sqrt((float(i)+k)/8.)*.19, a = 2.399963*float(i)+6.2831853*j; lamp += ray(P, normalize(KEY+r*(cos(a)*u+sin(a)*v)), 90., fract(j+float(i)*.618)); }
  vec3 t = normalize(cross(n, vec3(0,1,0))), b = cross(n, t);
  for(int i=0;i<10;i++){ float e = (float(i)+k)/10., a = 2.399963*float(i)+6.2831853*j, r = sqrt(e); vec3 d = r*cos(a)*t+r*sin(a)*b+sqrt(1.-e)*n; float w = .7-.3*d.y; sky += w*ray(P, d, 55., fract(k+float(i)*.618)); all += w; }
  o = vec4(lamp/8., sky/all, s.z, 1.);
}`;
// Last pass: the path traced picture, times how much the light has changed, times the yarn.
const COLOR = HEAD + PICTURE + `
in vec2 at; in vec2 yarn; in vec3 n; in vec3 side; in vec3 down; in float z; out vec4 o;
uniform sampler2D now, before, ink; uniform vec2 room, full; uniform float live, dpr;
float rand(vec2 p){ p = fract(p*vec2(.1031, .1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x); }
float soft(float x, float s){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(rand(vec2(i,s)), rand(vec2(i+1.,s)), f); }
vec3 lin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1./2.4))-.055, step(.0031308, c)); }
vec2 shade(sampler2D s, vec2 c, float zz){ // gather nearby rays that landed on the same fold
  vec2 px = 1./vec2(textureSize(s, 0)), sum = vec2(0); float all = 1e-4;
  for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec4 t = texture(s, c+vec2(x,y)*px); float w = t.a/(1.+.12*abs(t.z-zz))*(3.-length(vec2(x,y))); sum += t.xy*w; all += w; }
  return sum/all;
}
float light(vec3 m, vec2 s){ return 5.9*(max(dot(m, KEY), 0.)*.94+.02)*s.x + (.90-.30*m.y)*s.y + .32; }
vec2 stitch(vec2 p){ return texture(ink, p/full).rg; }
void main(){
  vec4 c = photo(at); if (c.a < .02) discard; vec3 cloth = lin(c.rgb/c.a);
  vec3 m = normalize(n); if (!gl_FrontFacing && m.z < 0.) m = -m;
  // The net's own slopes at rest, for the light that is already in the picture.
  vec4 rest = texture(before, vec2(at.x/room.x, 1.-at.y/room.y)); vec2 px = gl_FragCoord.xy/(room*dpr);
  vec3 m0 = vec3(rest.xy, sqrt(max(.0, 1.-dot(rest.xy, rest.xy))));
  float pool = .95-.25*smoothstep(.05, .75, abs(at.x/room.x-.36)*min(1., room.x/900.)); // the lamp hangs left of the middle
  float e = light(m, shade(now, px, z)), e0 = light(m0, rest.zw);
  float change = mix(1., clamp(e/max(e0, .05), .12, 3.4), live)*pool;
  // Plain weave: yarn over, yarn under, each a little different.
  vec2 q = yarn/vec2(1.62, 1.70); q.x += .10*(soft(yarn.y*.07, floor(q.x))-.5); q.y += .10*(soft(yarn.x*.07, floor(q.y))-.5);
  vec2 cell = floor(q), f = fract(q)-.5; float over = mod(cell.x+cell.y, 2.), fine = 1.-smoothstep(.30, .72, max(length(dFdx(q)), length(dFdy(q))));
  float across = over > .5 ? f.x : f.y, along = over > .5 ? f.y : f.x; vec2 tilt = over > .5 ? vec2(across*1.7, along*.9) : vec2(along*.9, across*1.7);
  float round_ = sqrt(max(0., 1.-3.2*across*across))*(1.-.9*along*along), twist = sin((along*1.1+across*(over>.5?1.:-1.))*13.+rand(cell)*2.);
  vec3 S = normalize(side), D = normalize(down); vec2 lamp = vec2(dot(S, KEY), dot(D, KEY));
  float yarns = (soft(yarn.y*.022, cell.x)-.5)*.16 + (soft(yarn.x*.022, cell.y+90.)-.5)*.16, fuzz = rand(floor(at*dpr)+7.)-.5;
  float weave = 1. + fine*(dot(tilt, lamp)*.50 + (round_-.74)*.26 + twist*.035) + yarns + fuzz*.05;
  // The name is sewn on in satin stitch, the small lines are printed.
  vec2 s = stitch(at); float sewn = 0., damp = 0.; vec2 rise = vec2(0);
  for(int i=0;i<12;i++){ float a = 6.2831853*float(i)/12., r = i%2==0 ? 1.5 : 3.; vec2 d = vec2(cos(a), sin(a)); vec2 t = stitch(at+d*r); damp += t.g; rise -= d*t.r; }
  rise /= 12.; damp = smoothstep(0., .3, damp/12.); // the ink darkens the cotton it soaked into
  float row = at.y*.93+at.x*.36, id = floor(row/1.32), run = at.x*.93-at.y*.36, g = fract(row/1.32)-.5; vec2 dir = vec2(.93, -.36);
  sewn = smoothstep(.32, .68, stitch(at + dir*(rand(vec2(id, 3.))-.5)*.75).r);
  float dusk = stitch(at+vec2(-1.7, -1.5)).r*.6 + stitch(at+vec2(-3.2, -2.6)).r*.4;
  const vec3 DYE = vec3(.0202, .1981, .2230); // dyed cotton can only give back so much light, and out of the shade it shows its own color
  float was = dot(cloth/DYE, vec3(.1, .5, .4)), bright = was*change; if (bright > .95) bright = max(was*pool, .95+.38*(1.-exp(-(bright-.95)/.38)));
  vec3 col = mix(cloth*bright/max(was, .02), DYE*bright, smoothstep(1.1, 2.4, change))*weave*(1.-.42*dusk)*(1.-.26*damp);
  float silk = 1. + dot(rise, lamp)*1.5 + fine*(g*lamp.y*.55 - g*g*.9 + .04) + (rand(vec2(id, 9.))-.5)*.10 + .10*sin(run*.55+rand(vec2(id, 5.))*6.28);
  float fall = mix(1.05, bright, .55);
  col = mix(col, vec3(.90, .915, .90)*fall*silk, sewn);
  col = mix(col, vec3(.90, .92, .91)*mix(1.1, bright, .3)*mix(1., weave, .35), s.g*(.93+.07*round_));
  o = vec4(srgb(clamp(col, 0., 1.))*c.a, c.a);
}`;
// The resting cloth's slopes and shade, kept once.
const KEEP = HEAD + `in vec2 uv; uniform sampler2D scene, now; out vec4 o; void main(){ vec4 s = texture(scene, uv); vec2 px = 1./vec2(textureSize(now, 0)), sum = vec2(0); float all = 1e-4;
  for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec4 t = texture(now, uv+vec2(x,y)*px); float w = t.a/(1.+.12*abs(t.z-s.z))*(3.-length(vec2(x,y))); sum += t.xy*w; all += w; } o = vec4(s.xy, all > .1 ? sum/all : vec2(1)); }`;
// The cloth's shadow on the page behind it.
const SHADOW = HEAD + `in vec2 uv; uniform sampler2D scene; uniform vec2 room; out vec4 o; void main(){ float s = 0.; for(int i=0;i<20;i++){ float r = sqrt((float(i)+.5)/20.)*9., a = 2.399963*float(i); s += texture(scene, uv+vec2(-4.+r*cos(a), 6.+r*sin(a))/room).a; } o = vec4(0, 0, 0, s/20.*.5); }`;

// The picture and the pose, loaded once and kept for a rebuild. A failed load is forgotten, so that the next try asks again.
let loaded = null, greeted = false;
const load = () => loaded ??= (async () => {
  const url = getComputedStyle(box, '::before').backgroundImage.match(/url\("?(.+?)"?\)/)?.[1]; if (!url) throw Error('no picture');
  const picture = new Image(); picture.src = url;
  const [pose] = await Promise.all([fetch('/js/drape.json').then(r => r.json()), picture.decode(), document.fonts.ready]);
  pose.depth = unpack(pose.z); return { picture, pose, offU: unpack(pose.u), offV: unpack(pose.v) };
})().catch(e => { loaded = null; throw e; });

// Builds one live cloth. It lasts until `signal` aborts, which also hands the graphics memory back. `lost` is called when the browser takes the context away.
const start = async (signal, lost) => {
  const { picture, pose, offU, offV } = await load(); if (signal.aborted) return;
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) throw Error('no WebGL 2 context');
  const release = gl.getExtension('WEBGL_lose_context'); signal.addEventListener('abort', () => release?.loseContext());
  canvas.addEventListener('webglcontextlost', lost, { signal });
  if (!gl.getExtension('EXT_color_buffer_float')) throw Error('no float targets');
  canvas.setAttribute('aria-hidden', 'true');

  const program = (vs, fs) => {
    const P = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const S = gl.createShader(t); gl.shaderSource(S, s); gl.compileShader(S); gl.attachShader(P, S); if (!gl.getShaderParameter(S, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(S)); }
    gl.linkProgram(P); const at = {}; return { P, u: k => at[k] ??= gl.getUniformLocation(P, k) };
  };
  const depth = program(BODY, DEPTH), trace = program(FLAT, TRACE), color = program(BODY, COLOR), keep = program(FLAT, KEEP), shadow = program(FLAT, SHADOW);
  const texture = (w, h, inner, format, type, filter, data = null) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (inner) gl.texImage2D(gl.TEXTURE_2D, 0, inner, w, h, 0, format, type, data); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const photo = texture(0, 0, 0, 0, 0, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, picture); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  const target = (w, h, deep) => { const t = texture(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let r; if (deep) { r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r); } return { t, f, w, h, free() { gl.deleteTexture(t); gl.deleteFramebuffer(f); if (r) gl.deleteRenderbuffer(r); } }; };
  const use = (p, textures, values) => { gl.useProgram(p.P); Object.entries(textures).forEach(([k, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u(k), i); }); for (const [k, v] of Object.entries(values)) Array.isArray(v) ? gl.uniform2f(p.u(k), ...v) : gl.uniform1f(p.u(k), v); };

  let wide = 0, cloth, dpr, net, ink, scene, lit, before, count, spare = [];
  const vao = gl.createVertexArray(), none = gl.createVertexArray();
  const room = () => [wide, HANG + OVER];
  const mesh = () => { gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0); }, quad = () => { gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const passes = live => { // depth, then rays
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.f); gl.viewport(0, 0, scene.w, scene.h); gl.clearColor(0, 0, -100, 0); gl.enable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    use(depth, { net, cloth: photo }, { room: room(), live }); mesh(); gl.disable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, lit.f); gl.viewport(0, 0, lit.w, lit.h); use(trace, { scene: scene.t }, { room: room() }); quad();
  };
  const draw = live => {
    gl.bindTexture(gl.TEXTURE_2D, net); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cloth.nx, cloth.ny, gl.RGBA, gl.FLOAT, cloth.delta());
    passes(live);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    use(shadow, { scene: scene.t }, { room: room() }); quad();
    gl.enable(gl.DEPTH_TEST); use(color, { net, cloth: photo, now: lit.t, before: before.t, ink }, { room: room(), full: [wide, HANG], live, dpr }); mesh(); gl.disable(gl.DEPTH_TEST);
  };
  // The words, letter by letter where the page put them: the name in red, the rest in green.
  const write = () => {
    const c = document.createElement('canvas'), k = c.getContext('2d'), top = box.getBoundingClientRect(); c.width = Math.round(wide * dpr); c.height = Math.round(HANG * dpr); k.scale(dpr, dpr); k.fillStyle = '#000'; k.fillRect(0, 0, wide, HANG); k.globalCompositeOperation = 'lighter';
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let t; t = walk.nextNode();) {
      const s = getComputedStyle(t.parentNode), name = t.parentNode.matches('.name b'); if (!t.data.trim()) continue; k.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; k.fillStyle = name ? '#f00' : '#0f0'; const up = k.measureText('x').fontBoundingBoxAscent;
      for (let i = 0; i < t.length; i++) { range.setStart(t, i); range.setEnd(t, i + 1); const r = range.getClientRects()[0]; if (r) k.fillText(t.data[i], r.left - top.left, r.top - top.top + up); }
    }
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.bindTexture(gl.TEXTURE_2D, ink); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); 
  };
  const fit = () => {
    const w = box.clientWidth, d = Math.min(devicePixelRatio || 1, coarse.matches ? 2 : 3, 4096 / w); if (!w || w === wide && d === dpr) return; wide = w; dpr = d;
    canvas.width = Math.round(w * d); canvas.height = Math.round((HANG + OVER) * d); canvas.style.height = HANG + OVER + 'px';
    for (const f of spare) f(); held = null; cloth = sheet(pose, w);
    net = texture(cloth.nx, cloth.ny, gl.RGBA32F, gl.RGBA, gl.FLOAT, gl.NEAREST, cloth.delta()); ink = texture(0, 0, 0, 0, 0, gl.LINEAR);
    const lw = Math.round(w / 1.5), lh = Math.round((HANG + OVER) / 1.5); scene = target(lw, lh, true); lit = target(lw, lh); before = target(lw, lh);
    // The drawn surface is twice as fine as the net. Each corner knows its place on the page and its yarns.
    const nx = Math.ceil((w + 48) / 3) + 1, ny = Math.ceil((HANG + 6) / 3) + 1, v = new Float32Array(nx * ny * 4), f = new Uint32Array((nx - 1) * (ny - 1) * 6);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * 3 - 24, y = j * 3; v.set([x, y, x * pose.grow + offU(x, y), y + offV(x, y)], (i + j * nx) * 4); }
    for (let j = 0, k = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const n = i + j * nx; f.set([n, n + nx, n + 1, n + 1, n + nx, n + nx + 1], k); k += 6; } count = f.length;
    const vb = gl.createBuffer(), fb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, fb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, f, gl.STATIC_DRAW);
    const mine = [net, ink], pools = [scene, lit, before]; spare = [() => { mine.forEach(t => gl.deleteTexture(t)); pools.forEach(p => p.free()); gl.deleteBuffer(vb); gl.deleteBuffer(fb); }];
    write(); passes(0); gl.bindFramebuffer(gl.FRAMEBUFFER, before.f); gl.viewport(0, 0, lw, lh); use(keep, { scene: scene.t, now: lit.t }, {}); quad();
    draw(0);
  };

  /* Hands */
  let held = null, last = null, frame = 0, clock = 0, gust = -1;
  const tick = t => {
    frame = 0; const past = Math.min((t - clock) / 1000, .034); clock = t;
    for (let n = Math.max(1, Math.round(past * 240)); n--;) { if (gust >= 0 && (gust += 1 / 240) > 1.6) gust = -1; if (gust >= 0) cloth.draft(gust); cloth.step(); }
    const still = cloth.settle(); if (!held && gust < 0 && still) draw(0); else { draw(1); frame = requestAnimationFrame(tick); }
  };
  const wake = () => { if (!frame && !document.hidden) { clock = performance.now(); frame = requestAnimationFrame(tick); } };
  const spot = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  box.addEventListener('pointerdown', e => { if (e.button) return; const [x, y] = spot(e); held = { x, y, id: e.pointerId, moved: false }; if (!e.target.closest('a')) { cloth.grab(x, y); cloth.pull(0, 0); held.on = true; box.classList.add('held'); wake(); } }, { signal });
  addEventListener('pointermove', e => {
    if (held && e.pointerId === held.id) {
      const [x, y] = spot(e); if (!held.on && Math.hypot(x - held.x, y - held.y) > 5) { cloth.grab(held.x, held.y); held.on = true; box.classList.add('held'); }
      if (held.on) { if (Math.hypot(x - held.x, y - held.y) > 5) held.moved = true; cloth.pull(x - held.x, y - held.y); wake(); }
    } else if (box.contains(e.target)) { const [x, y] = spot(e); if (last) { const dx = x - last[0], dy = y - last[1]; if (dx || dy) { cloth.brush(x, y, dx, dy); wake(); } } last = [x, y]; } else last = null;
  }, { passive: true, signal });
  let dragged = false; const drop = e => { if (!held || e.pointerId !== held.id) return; dragged = held.moved; setTimeout(() => { dragged = false; }); held = last = null; cloth.drop(); box.classList.remove('held'); wake(); };
  addEventListener('pointerup', drop, { signal }); addEventListener('pointercancel', drop, { signal });
  box.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal }); // a pull on the name is not a click on it
  box.addEventListener('dragstart', e => e.preventDefault(), { signal });

  const seen = new ResizeObserver(() => { fit(); }), words = new MutationObserver(() => { write(); draw(1); });
  signal.addEventListener('abort', () => { cancelAnimationFrame(frame); frame = 0; seen.disconnect(); words.disconnect(); canvas.remove(); box.classList.remove('live', 'held'); });
  fit(); if (!cloth || gl.isContextLost()) throw Error('the context was lost while starting');
  box.prepend(canvas); seen.observe(box); words.observe(box.querySelector('.top'), { childList: true, subtree: true, characterData: true });
  requestAnimationFrame(() => { if (!signal.aborted) box.classList.add('live'); }); if (!greeted) { greeted = true; gust = 0; } wake();
};

/* Keeping it alive. Phones refuse or take back a context when graphics memory is short, and often give one a moment later. */
const WAITS = [300, 1500, 5000]; // milliseconds before each new try, then the picture stays
let life = null, tries = 0, timer = 0, due = false;
const end = () => { clearTimeout(timer); due = false; life?.abort(); life = null; };
const begin = () => {
  end(); if (calm.matches || forced.matches || !window.WebGL2RenderingContext) return;
  const mine = life = new AbortController();
  const again = why => {
    if (mine.signal.aborted) return; end();
    if (tries === WAITS.length) { console.warn('The header stays a picture:', why); return; }
    timer = setTimeout(() => { if (document.hidden) due = true; else begin(); }, WAITS[tries++]);
  };
  start(mine.signal, () => again('the context was lost')).then(() => { if (!mine.signal.aborted) timer = setTimeout(() => { tries = 0; }, 60000); }, e => again(e.message)); // a minute without trouble earns the tries back
};
if (box) {
  begin();
  document.addEventListener('visibilitychange', () => { if (due && !document.hidden) begin(); });
  addEventListener('pagehide', end); // so that the next page does not have to wait for this one's memory
  addEventListener('pageshow', e => { if (e.persisted) { tries = 0; begin(); } });
  calm.addEventListener('change', begin); forced.addEventListener('change', begin);
}
}
