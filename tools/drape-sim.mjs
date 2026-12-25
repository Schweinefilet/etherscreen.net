// Step 1 of the cloth in the header: hang a sheet from the bar and let it fall. Nothing to install.
//   node tools/drape-sim.mjs work-folder
// The sheet is a net of threads that can bend and shear but barely stretch. It is wider than the bar, so it has to fold.
// Units are CSS pixels, y points down and z toward the reader. Everything repeats every 1440 pixels, so the picture tiles without a seam.
// It writes cloth.bin (the settled sheet, one point per pixel of cloth, for tools/drape-render.py) and pose.json (for tools/drape-pack.mjs).
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

export const W = 1440, TIES = 8, GAP = W / TIES;
const out = process.argv[2]; if (!out) throw Error('Name a work folder.'); mkdirSync(out, { recursive: true });
let seed = 29; const rnd = (a = 0, b = 1) => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return a + (b - a) * ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* The sheet. It is tied to the bar at eight points that do not show, and each stretch between two ties gets its own share of spare cloth. */
const H = 3, LONG = 339, TOP = 2;
const bays = Array.from({ length: TIES }, () => Math.round(GAP * rnd(1.13, 1.31) / H) * H), NU = bays.reduce((a, b) => a + b) / H, NV = LONG / H + 1, N = NU * NV;
const tieU = []; { let u = bays[0] / 2; for (let i = 0; i < TIES; i++) { tieU.push(Math.round(u / H)); u += (bays[i] + bays[(i + 1) % TIES]) / 2; } }
const tieX = tieU.map((_, i) => (i + .5) * GAP);
const at = (i, j) => (i + NU) % NU + j * NU;
const X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), VX = new Float64Array(N), VY = new Float64Array(N), VZ = new Float64Array(N), PX = new Float64Array(N), PY = new Float64Array(N), PZ = new Float64Array(N), M = new Float64Array(N).fill(1);
// Column to place across the page. The sheet was thrown over the bar by hand: flat here, bunched there.
const bunch = Array.from({ length: TIES }, () => { const n = 3 + Math.floor(rnd(0, 3)), k = Array.from({ length: n }, () => [rnd(.08, .92), rnd(.035, .10), rnd(.4, 1)]), S = 60, f = [0]; for (let i = 1; i <= S; i++) f.push(f[i - 1] + 1 / (1 + 1.5 * k.reduce((s, [c, w, a]) => s + a * Math.exp(-((((i - .5) / S - c) / w) ** 2)), 0))); return t => { const i = Math.min(S - 1, Math.floor(t * S)); return (f[i] + (f[i + 1] - f[i]) * (t * S - i)) / f[S]; }; });
const place = i => { for (let k = 0; k < TIES; k++) { const a = tieU[k], b = k + 1 < TIES ? tieU[k + 1] : tieU[0] + NU, q = i < tieU[0] ? i + NU : i; if (q >= a && q <= b) return (tieX[k] + bunch[k]((q - a) / (b - a)) * GAP) % W; } };
const waves = []; for (let u = 0; u < NU * H - 20;) { const s = rnd(22, 70); waves.push([u + s / 2, s, rnd(.5, 1.2), rnd(-34, 34)]); u += s; }
for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
  const n = at(i, j), v = j / (NV - 1); X[n] = place(i); Y[n] = TOP + j * H;
  for (const [c, s, a, lean] of waves) { let d = i * H - c - lean * v; d -= Math.round(d / (NU * H)) * NU * H; Z[n] += 7 * a * Math.exp(-((d / s) ** 2) * 9); }
  Z[n] += rnd(-.4, .4);
  if (j * H > LONG - 14) M[n] = 1 / 2.2; // the hem is folded double
}
const grip = new Int8Array(N); const turn = tieU.map(() => rnd(-.75, .75)); for (let k = 0; k < TIES; k++) for (let d = -2; d <= 2; d++) for (let j = 0; j < 6; j++) { const n = at(tieU[k] + d, j); grip[n] = 1; X[n] = tieX[k] + d * H * Math.cos(turn[k] * j / 5); Y[n] = TOP + j * H; Z[n] = 1.5 + d * H * Math.sin(turn[k] * j / 5); M[n] = 0; }

const laid = X.slice(0, NU); // where the top edge lies on the bar

/* The threads: pairs of points, a length to keep, and how much they give */
const A = [], B = [], L = [], C = []; const tie = (a, b, l, c) => { if (M[a] + M[b] === 0) return; A.push(a); B.push(b); L.push(l); C.push(c); };
for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
  const n = at(i, j), hem = j * H > LONG - 14 ? .25 : 1;
  tie(n, at(i + 1, j), H, 1e-8); if (j < NV - 1) { tie(n, at(i, j + 1), H, 1e-8); tie(n, at(i + 1, j + 1), H * Math.SQRT2, 6e-6); tie(at(i + 1, j), at(i, j + 1), H * Math.SQRT2, 6e-6); }
  tie(n, at(i + 2, j), 2 * H, 9e-5 * hem); if (j < NV - 2) tie(n, at(i, j + 2), 2 * H, 9e-5);
  tie(n, at(i + 5, j), 5 * H, 7e-4 * hem); if (j < NV - 5) tie(n, at(i, j + 5), 5 * H, 2e-3);
}
// Mix the order so that no direction wins.
for (let i = A.length - 1; i > 0; i--) { const k = Math.floor(rnd(0, i + 1)); for (const l of [A, B, L, C]) { const t = l[i]; l[i] = l[k]; l[k] = t; } }
const a = Int32Array.from(A), b = Int32Array.from(B), len = Float64Array.from(L), give = Float64Array.from(C);

// Hands pull the sheet about while it falls, and then let go.
const tugs = Array.from({ length: 60 }, () => ({ n: at(Math.floor(rnd(0, NU)), Math.floor(rnd(NV * .35, NV))), from: rnd(0, .42), x: rnd(-2600, 2600), y: rnd(-1500, 500), z: rnd(-2600, 2600) }));
const G = 3900, SUB = 32, dt = 1 / 60 / SUB, FRAMES = +process.env.FRAMES || 520, t0 = Date.now();
for (let f = 0; f < FRAMES; f++) {
  const damp = Math.exp(-dt * (f < FRAMES * .55 ? 1.6 : 7)), draft = f < FRAMES * .3 ? 500 : 0;
  const pulls = tugs.filter(t => f / FRAMES > t.from && f / FRAMES < t.from + .07);
  for (let s = 0; s < SUB; s++) {
    for (const t of pulls) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const J = Math.floor(t.n / NU) + j; if (J < 0 || J >= NV) continue; const n = at(t.n % NU + i, J); if (M[n]) { const w = Math.exp(-(i * i + j * j) / 7) * dt * 5; VX[n] += t.x * w; VY[n] += t.y * w; VZ[n] += t.z * w; } }
    for (let n = 0; n < N; n++) {
      PX[n] = X[n]; PY[n] = Y[n]; PZ[n] = Z[n]; if (!M[n]) continue;
      VY[n] += G * dt; VZ[n] += draft * Math.sin(X[n] * 2 * Math.PI * 5 / W + f * .07) * dt;
      VX[n] *= damp; VY[n] *= damp; VZ[n] *= damp; X[n] += VX[n] * dt; Y[n] += VY[n] * dt; Z[n] += VZ[n] * dt;
    }
    for (let k = 0; k < a.length; k++) {
      const p = a[k], q = b[k]; let dx = X[p] - X[q]; if (dx > W / 2) dx -= W; else if (dx < -W / 2) dx += W;
      const dy = Y[p] - Y[q], dz = Z[p] - Z[q], l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-9, m = M[p] + M[q], g = (l - len[k]) / (m + give[k] / (dt * dt)) / l;
      const wp = g * M[p], wq = g * M[q]; X[p] -= dx * wp; Y[p] -= dy * wp; Z[p] -= dz * wp; X[q] += dx * wq; Y[q] += dy * wq; Z[q] += dz * wq;
    }
    // Between the ties the sheet lies over the bar. It slips a little under its own weight.
    for (let i = 0; i < NU; i++) if (M[i]) { const l = TOP + 5; if (Y[i] > l) Y[i] += (l - Y[i]) * .02; if (Z[i] < -3) Z[i] = -3; let d = laid[i] - X[i]; d -= Math.round(d / W) * W; X[i] += d * .006; }
    for (let n = 0; n < NU * 9; n++) if (M[n]) { const l = 8.4 + Math.max(0, Y[n] - 11) * 1.1; if (Z[n] > l) Z[n] = l; } // the bar is in front
    for (let n = 0; n < N; n++) if (M[n]) { VX[n] = (X[n] - PX[n]) / dt; VY[n] = (Y[n] - PY[n]) / dt; VZ[n] = (Z[n] - PZ[n]) / dt; }
  }
}
let speed = 0; for (let n = 0; n < N; n++) speed = Math.max(speed, Math.hypot(VX[n], VY[n], VZ[n]));

/* One point per pixel of cloth, on a smooth curve through the net, with the sewing added */
const bell = x => Math.exp(-x * x);
const F = 3, FU = NU * F, FV = (NV - 1) * F + 1, fine = new Float32Array(FU * FV * 3);
const curve = (p, t) => { const [w, x, y, z] = p; return x + .5 * t * (y - w + t * (2 * w - 5 * x + 4 * y - z + t * (3 * (x - y) + z - w))); };
const wrapTo = (x, r) => x - Math.round((x - r) / W) * W;
for (let J = 0; J < FV; J++) for (let I = 0; I < FU; I++) {
  const i = Math.floor(I / F), j = Math.min(Math.floor(J / F), NV - 2), s = I / F - i, t = J / F - j, home = X[at(i, j)], P = [0, 0, 0];
  for (let c = 0; c < 3; c++) P[c] = curve([-1, 0, 1, 2].map(dj => { const jj = Math.min(Math.max(j + dj, 0), NV - 1); return curve([-1, 0, 1, 2].map(di => { const n = at(i + di, jj); return c === 0 ? wrapTo(X[n], home) : c === 1 ? Y[n] : Z[n]; }), s); }), t);
  fine.set(P, (I + J * FU) * 3);
}
const bumps = Array.from({ length: 160 }, () => [rnd(0, FU), rnd(3, 8), rnd(-1, 1)]);
const pucker = I => { let z = 0; for (const [c, s, a] of bumps) { let d = I - c; d -= Math.round(d / FU) * FU; if (Math.abs(d) < 3 * s) z += a * bell(d / s); } return z; }, puck = Array.from({ length: FU }, (_, I) => pucker(I));
// Small creases that a used cotton sheet keeps, and the sharp lines from lying folded in its pack.
const FLAT = new Float32Array(FU * FV), wrapU = d => d - Math.round(d / FU) * FU;
for (let k = 0; k < 1050; k++) {
  const cu = rnd(0, FU), cv = rnd(0, FV), t = rnd(0, Math.PI), len = rnd(8, 46), w = rnd(1.6, 6), a = rnd(.25, 1.2) * (rnd() < .5 ? -1 : 1), bend = rnd(-.012, .012), R = Math.ceil(len * 1.6);
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const J = Math.round(cv + j); if (J < 0 || J >= FV) continue; const p = i * Math.cos(t) + j * Math.sin(t), q = -i * Math.sin(t) + j * Math.cos(t) + bend * p * p; FLAT[(Math.round(cu + i) + FU) % FU + J * FU] += a * bell(p / len * 1.5) * Math.exp(-(Math.sqrt(q * q + .6) - .77) / w); }
}
for (let J = 0; J < FV; J++) for (let I = 0; I < FU; I++) {
  for (let k = 0; k < 6; k++) FLAT[I + J * FU] += (k % 2 ? -1.0 : 1.3) * Math.exp(-(Math.hypot(wrapU(I - (k + .37) * FU / 6), .7) - .7) / 3.2);
  for (const [y, a] of [[112, 1.1], [226, -1]]) FLAT[I + J * FU] += a * Math.exp(-(Math.hypot(J - y, .7) - .7) / 3.2);
}
const hemAt = FV - 1 - 13, sewn = new Float32Array(fine);
for (let J = 0; J < FV; J++) for (let I = 0; I < FU; I++) {
  const g = (i, j) => { const n = ((i + FU) % FU + Math.min(Math.max(j, 0), FV - 1) * FU) * 3; return [wrapTo(fine[n], fine[(I + J * FU) * 3]), fine[n + 1], fine[n + 2]]; };
  const l = g(I - 1, J), r = g(I + 1, J), u = g(I, J - 1), d = g(I, J + 1), p = [r[0] - l[0], r[1] - l[1], r[2] - l[2]], q = [d[0] - u[0], d[1] - u[1], d[2] - u[2]];
  const nx = p[1] * q[2] - p[2] * q[1], ny = p[2] * q[0] - p[0] * q[2], nz = p[0] * q[1] - p[1] * q[0], m = Math.hypot(nx, ny, nz) || 1, y = J - hemAt;
  let up = FLAT[I + J * FU];
  up += .9 / (1 + Math.exp(-(y + 1.5) * 1.6));                          // two more layers of cloth
  up -= .9 * bell((y - 1.5) / 1.2);                        // the stitch line pulls in
  up += .5 * bell((FV - 2 - J) / 1.8);               // the rolled edge
  up += puck[I] * 1.3 * bell(y / (y < 0 ? 7 : 9));          // puckers where the thread is tight
  const n = (I + J * FU) * 3; sewn[n] += up * nx / m; sewn[n + 1] += up * ny / m; sewn[n + 2] += up * nz / m;
}
writeFileSync(join(out, 'cloth.bin'), Buffer.concat([Buffer.from(Int32Array.of(FU, FV, hemAt).buffer), Buffer.from(sewn.buffer)]));

/* The same sheet seen from the front: for every pixel its depth and which thread is there */
const PW = W, PH = 372, z = new Float32Array(PW * PH).fill(-1e9), U = new Float32Array(PW * PH), V = new Float32Array(PW * PH), hits = new Uint8Array(PW * PH);
const tri = (p, q, r) => {
  const D = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]); if (!D) return; if (D < 0) flipped++;
  for (let y = Math.max(0, Math.ceil(Math.min(p[1], q[1], r[1]) - .5)); y < PH && y + .5 <= Math.max(p[1], q[1], r[1]); y++) for (let x = Math.ceil(Math.min(p[0], q[0], r[0]) - .5); x + .5 <= Math.max(p[0], q[0], r[0]); x++) {
    const s = ((x + .5 - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (y + .5 - p[1])) / D, t = ((q[0] - p[0]) * (y + .5 - p[1]) - (x + .5 - p[0]) * (q[1] - p[1])) / D; if (s < 0 || t < 0 || s + t > 1) continue;
    const n = (x + PW) % PW + y * PW, d = p[2] + s * (q[2] - p[2]) + t * (r[2] - p[2]); if (d > z[n]) { z[n] = d; U[n] = p[3] + s * (q[3] - p[3]) + t * (r[3] - p[3]); V[n] = p[4] + s * (q[4] - p[4]) + t * (r[4] - p[4]); }
  }
};
let flipped = 0;
for (let J = 0; J < FV - 1; J++) for (let I = 0; I < FU; I++) {
  const home = fine[(I + J * FU) * 3], g = (i, j) => { const n = ((i % FU) + j * FU) * 3; return [wrapTo(fine[n], home), fine[n + 1], fine[n + 2], i, j]; };
  const p = g(I, J), q = g(I + 1, J), r = g(I, J + 1), s = g(I + 1, J + 1); tri(p, q, r); tri(q, s, r);
}
let lo = 1e9, hi = -1e9, low = 1e9, deep = 0; for (const v of z) if (v > -1e8) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
for (let I = 0; I < FU; I++) { const y = fine[(I + (FV - 1) * FU) * 3 + 1]; low = Math.min(low, y); deep = Math.max(deep, y); }
writeFileSync(join(out, 'pose.json'), JSON.stringify({ W: PW, H: PH, FU, FV, tieU: tieU.map(u => u * F), z: [...z].map(v => +v.toFixed(3)), u: [...U].map(v => +v.toFixed(2)), v: [...V].map(v => +v.toFixed(2)) }));
let sag = 0; for (let i = 0; i < NU; i++) sag = Math.max(sag, Y[i]);
console.log(`${NU} by ${NV} points, ${a.length} threads, ${((Date.now() - t0) / 1000).toFixed(0)} s. Fastest point ${speed.toFixed(1)} px/s. Depth ${lo.toFixed(1)} to ${hi.toFixed(1)}. Hem ${low.toFixed(1)} to ${deep.toFixed(1)}. Top edge down to ${sag.toFixed(1)}. Folded over itself in ${(flipped / (FU * FV * 2) * 100).toFixed(2)}%.`);
