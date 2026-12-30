// Draws the waveforms and writes data/waveforms.js with one ledger each in evidence/. Run it after changing a drawing or a sentence here.
// The shapes follow the descriptions in the sources. They are drawings, not recordings.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, joinRows } from './lib.mjs';

const n = v => +v.toFixed(1), line = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('');
const CHECKED = '2026-12-30';
// One breath, 150 wide: base line, steep rise, plateau, steep fall. o changes the shape
const breath = (x, { base = 130, top = 40, slope = 5, rise = 9, curve = 0, notch = false, tail = 0 } = {}) => {
  const p = [[x, base], [x + 45, base]];
  if (curve) for (let i = 1; i <= 24; i++) { const t = i / 24; p.push([x + 45 + 90 * t, base - (base - top) * (.7 * (1 - (1 - t) ** curve) + .3 * t)]); }
  else {
    p.push([x + 45 + rise * .3, base - 8], [x + 45 + rise * .8, top + slope + 9], [x + 45 + rise + 5, top + slope]);
    if (notch) p.push([x + 92, top + slope * .5], [x + 98, top + 42], [x + 106, top + slope * .4]);
    if (tail) p.push([x + 112, top + 2], [x + 124, top - tail * .4], [x + 135, top - tail]); else p.push([x + 135, top]);
  }
  p.push([x + 141, base], [x + 150, base]); return p;
};
const breaths = (list, from = 20) => line([[0, list[0]?.base ?? 130], ...list.flatMap((o, i) => breath(from + i * 150, o)), [640, list.at(-1)?.base ?? 130]]);
// One heartbeat of arterial pressure, 100 wide. sharp above 1 overshoots, below 1 flattens
const beat = (x, sharp, dip) => Array.from({ length: 67 }, (_, i) => { const t = i / 66, end = Math.exp(-.84 * 2.1), up = t < .16 ? end + (1 - end) * Math.sin(t / .16 * Math.PI / 2) : Math.exp(-(t - .16) * 2.1), over = sharp > 1 ? (sharp - 1) * Math.exp(-(((t - .15) / .035) ** 2)) - (sharp - 1) * .35 * Math.exp(-(((t - .25) / .035) ** 2)) : 0, notch = dip * Math.exp(-(((t - .42) / .035) ** 2)); return [x + 100 * t, 124 - 66 * Math.min(sharp, 1) * (up + over - notch) - (sharp < 1 ? 16 : 0)]; });
const beats = (sharp, dip) => line(Array.from({ length: 7 }, (_, i) => beat(i * 100 - 20, sharp, dip)).flat().filter(p => p[0] >= -2 && p[0] <= 642));
const twitches = sets => 'M0 130H640' + sets.flatMap((s, i) => s.map((h, j) => { const x = 50 + i * 300 + j * 55; return `M${x} 130L${x + 7} ${n(130 - h)}L${x + 16} 130`; })).join('');
const brain = () => line(Array.from({ length: 321 }, (_, i) => { const x = i * 2, on = [[60, 60], [300, 75], [530, 55]].reduce((s, [c, w]) => s + Math.exp(-(((x - c) / w * 1.7) ** 4)), 0); return [x, 80 - on * (26 * Math.sin(x / 5.1) + 17 * Math.sin(x / 2.3 + 1)) - 1.2 * Math.sin(x / 4)]; }));

const c = (source, quote) => ({ source, quote }), WAVES = [
  { id: 'normal-capnogram', name: 'A normal breath', alt: 'Four equal shapes like boxes. Each rises steeply from a flat line, runs almost level, and falls steeply back.', path: breaths([{}, {}, {}, {}]), rows: [
    ['The [[kit-capnograph|capnograph]] draws the carbon dioxide in each breath against time.', c('shankar95', 'The carbon dioxide (CO2) trace versus time (time capnography) is convenient and adequate for clinical use')],
    ['The line lies at zero while the patient breathes in.', c('benumof98', 'phase I (inspiratory baseline, which should be zero)')],
    ['It climbs steeply as gas from the lungs arrives, then runs almost level.', c('benumof98', 'phase III (expiratory or alveolar plateau, which should be a straight, nearly horizontal, line)'), c('shankar95', 'phase II consists of a rapid S-shaped upswing on the tracing due to mixing of dead space gas with alveolar gas')],
    ['It drops steeply with the next breath in.', c('benumof98', 'phase IV (inspiratory downstroke, which should be nearly perpendicular to the inspiratory baseline)')]] },
  { id: 'flat-line', name: 'No breath to be seen', alt: 'Two normal box shapes, then a flat line.', path: breaths([{}, {}]), rows: [
    ['A flat line means that no carbon dioxide is coming back.', c('benumof98', 'the anesthetist must determine whether exhaled CO2 (i.e., a waveform) is present')],
    ['The tube may be in the gullet or out of the windpipe, the circuit may have come apart or be blocked, the patient may not be breathing, or the heart may have stopped.', c('benumof98', 'The differential diagnosis of absent CO2 includes esophageal intubation, accidental tracheal extubation, disconnection of the breathing circuit, complete obstruction'), c('benumof98', 'apnea, and cardiac arrest')],
    ['Guidelines of 2022 say that a tube should come out by default when lasting carbon dioxide cannot be found.', c('pumaGuide', 'Tube removal should be the default response when sustained exhaled carbon dioxide cannot be detected')]] },
  { id: 'narrow-airways', name: 'Narrowed airways', alt: 'Four shapes that rise in a slow curve and keep climbing until they fall, like fins.', path: breaths([0, 0, 0, 0].map(() => ({ curve: 4 }))), rows: [
    ['In an asthma attack the level part of the trace tilts upward.', c('you92', 'The most significant change is a rise in the slope of the "alveolar plateau"')],
    ['In 13 people with asthma, the slope got smaller as an inhaled drug opened the airways.', c('you92', 'Thirteen asthmatic subjects were tested for a second time, immediately after inhalation of a beta 2-mimetic drug'), c('you92', 'a very strong correlation between the rise of FEV 1 and the loss of ETS')]] },
  { id: 'curare-cleft', name: 'The curare cleft', alt: 'Four box shapes. The last three have a notch in the level part.', path: breaths([{}, { notch: true }, { notch: true }, { notch: true }]), rows: [
    ['A notch in the level part shows the diaphragm moving in a patient on a ventilator.', c('bissinger93', 'A deformation of the capnogram was registered in 17/25 patients and in all instances (51/51) was caused by diaphragm activity')],
    ['It was taken as a sign that a muscle relaxant was wearing off.', c('bissinger93', 'has been presumed to be a typical early sign of the fading effect of muscle relaxants on the diaphragm')],
    ['A German study published in 1993 found the notch a poor guide to that, because it could appear at any depth of relaxation.', c('bissinger93', 'Capnography is therefore not a reliable method to indicate the fading effect of muscle relaxants'), c('bissinger93', 'diaphragm activity was present during all degrees of peripheral relaxation')]] },
  { id: 'late-rise', name: 'A rise at the end', alt: 'Four box shapes whose level part turns up sharply just before the fall.', path: breaths([0, 0, 0, 0].map(() => ({ top: 58, tail: 22 }))), rows: [
    ['In some pregnant and some obese patients the trace turns up once more at the end of the breath.', c('shankar95', 'the terminal upswing at the end of phase III'), c('shankar95', 'observed in capnograms recorded under certain circumstances (such as in pregnant subjects and obese subjects)')]] },
  { id: 'heart-restarts', name: 'The heart starts again', alt: 'Two low box shapes, then two tall ones.', path: breaths([{ top: 105, slope: 3 }, { top: 105, slope: 3 }, { top: 48 }, { top: 40 }]), rows: [
    ['During resuscitation a sudden jump in carbon dioxide can mean that the blood is moving again.', c('pokorna10', 'ROSC was associated with a sudden increase in P(ET)CO(2) that remained significantly higher than before ROSC')],
    ['A study of 108 patients outside hospital found the jump in those whose circulation came back, and no rise in the others.', c('pokorna10', 'There were 108 patients, representing two extreme outcomes of ALS'), c('pokorna10', 'did not rise during the entire ALS in the second group of patients without ROSC')]] },
  { id: 'arterial-line', name: 'Pressure in an artery', alt: 'Six heartbeats. Each climbs steeply, falls more slowly and has a small notch on the way down.', path: beats(1, .16), rows: [
    ['A thin tube in an artery shows the pressure of each heartbeat.', c('rinehart22', 'an invasive arterial catheter is often inserted to continuously measure arterial pressure')],
    ['The small notch on the way down goes with the closing of the valve between the heart and the aorta.', c('hoeksel97', 'the characteristic pressure change that is associated with the dicrotic notch. Aortic valves, however, are closed by the backwards motion of aortic blood volume')]] },
  { id: 'damped-line', name: 'A damped arterial line', alt: 'Six low, rounded heartbeats without a notch.', path: beats(.55, 0), rows: [
    ['An air bubble, a kink or a partial blockage can flatten the trace.', c('michard24', 'In case of overdamping, air bubbles, kinking, and partial obstruction of the arterial catheter should be suspected and eliminated')],
    ['The upper pressure then reads too low.', c('michard24', 'responsible for an underestimation of systolic arterial pressure')],
    ['The average pressure is hardly touched.', c('michard24', 'relatively insensitive to damping phenomena')]] },
  { id: 'ringing-line', name: 'A ringing arterial line', alt: 'Six heartbeats with a tall thin spike and a dip after it.', path: beats(1.45, .16), rows: [
    ['The tubing can also swing along with the pulse and draw a spike.', c('michard24', 'the longer the tubing, the higher the likelihood of resonance phenomena'), c('michard24', 'underdamped arterial pressure waveforms and systolic pressure overshoot')],
    ['The upper pressure then reads too high.', c('michard24', 'underdamping is responsible for an overestimation of systolic pressure')],
    ['This ringing is seen in up to a third of critically ill patients.', c('michard24', 'Underdamping is observed in up to one-third of critically ill patients')]] },
  { id: 'train-of-four', name: 'Four twitches that fade', alt: 'On the left four spikes of equal height. On the right four spikes, each lower than the one before.', path: twitches([[80, 80, 80, 80], [70, 54, 40, 28]]), rows: [
    ['A [[kit-nerve-stimulator|nerve stimulator]] gives four small shocks, and the last twitch is compared with the first.', c('bevan99', 'various patterns of stimulation, including train-of-four (TOF) stimulation'), c('bevan99', 'the response to the stimuli in a series fades such that the last response can be expressed as a ratio of the first')],
    ['On the left all four are equal, and on the right they fade, as they do while a drug such as [[drug-rocuronium|rocuronium]] is still at work.', c('woloszczuk07', 'We compared the degree of fade during spontaneous recovery from rocuronium-induced neuromuscular block')],
    ['Doctors who judge the fade by eye or touch often miss it once the last twitch is more than about half as strong as the first.', c('bevan99', 'Clinicians can clinically detect a fade in TOF response when the TOF ratio is <0.5'), c('brull10', 'When qualitative (visual or tactile) neuromuscular monitoring is used'), c('brull10', 'clinicians often are unable to detect fade when TOF ratios are between 0.6 and 1.0')]] },
  { id: 'no-fade', name: 'Four weak twitches without fade', alt: 'On the left four tall spikes of equal height. On the right four low spikes of equal height.', path: twitches([[80, 80, 80, 80], [32, 32, 32, 32]]), rows: [
    ['On the right, after a dose of [[drug-sux|succinylcholine]], the four twitches do not fade.', c('schmartz21', 'depolarizing neuromuscular block cannot be evaluated by train-of-four (TOF) as no fade occurs')],
    ['The height of a single twitch shows the recovery instead.', c('schmartz21', 'Only single twitch (ST) allows to monitor depolarizing block')]] },
  { id: 'burst-suppression', name: 'Burst suppression', alt: 'Three bursts of tall, fast waves with almost flat stretches between them.', path: brain(), rows: [
    ['Under deep anesthesia the electrical waves of the brain can come in bursts, with near silence between them.', c('hartik95', 'burst suppression patterns, defined as alternating high amplitude bursts and periods of suppressed background activity'), c('hartik95', 'moderate and deep levels of isoflurane anesthesia')],
    ['A [[kit-brain-monitor|brain monitor]] watches these waves from the forehead.', c('lichtenfeld24', 'the EEG is recorded from the forehead and available neuromonitoring systems translate the EEG information into an index')]] }
];
const out = WAVES.map(({ rows, ...w }) => {
  const led = rows.map(([text, first, ...also]) => ({ part: 'text', text, type: 'claim', ...first, checked: CHECKED, ...(also.length ? { also: also.map(a => ({ ...a, checked: CHECKED })) } : {}) }));
  writeFileSync(join(ROOT, 'evidence', `waveform-${w.id}.json`), '[\n' + led.map(r => '  ' + JSON.stringify(r)).join(',\n') + '\n]\n');
  return { ...w, text: joinRows(led), sources: [...new Set(rows.flatMap(r => r.slice(1).map(x => x.source)))] };
});
writeFileSync(join(ROOT, 'data/waveforms.js'), '// Written by tools/make-waves.mjs. Change the drawing or the sentence there, not here.\nconst WAVEFORMS = [\n' + out.map(w => '  ' + JSON.stringify(w)).join(',\n') + '\n];\n');
console.log(`${out.length} waveforms`);
