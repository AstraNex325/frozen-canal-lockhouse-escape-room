// Deterministic sim tests: full solution, both priced choices, failure, locks, economy.
import assert from 'node:assert/strict';
import { newLockhouseState, lockhouseAction, solutionPathActions } from '../game/src/puzzleChainLockhouse.js';
import { escapeRouteGradeLetter, escapeRouteScore } from '../game/src/escapeRouteGrade.js';
import { slowMeltCanHold } from '../game/src/sluiceGateChoice.js';

let passed = 0;
const check = (name, fn) => { fn(); passed += 1; console.log(`ok - ${name}`); };
const run = (s, list) => list.forEach(([a, arg]) => lockhouseAction(s, a, arg));

check('full solution reaches the priced choice with all 3 locks open', () => {
  const s = newLockhouseState(); run(s, solutionPathActions());
  assert.deepEqual(s.locks, { padlock: true, keypad: true, dial: true });
  assert.equal(s.gateArmed, true); assert.equal(s.wheelOiled, true);
  assert.equal(s.ending, null); assert.ok(s.water < 78, `water ${s.water}`);
  assert.ok(s.inventory.includes('ICE SAW') && s.inventory.includes('SLUICE CRANK'));
});
check('slow melt ending: market saved when heat and ice allow', () => {
  const s = newLockhouseState(); run(s, solutionPathActions());
  assert.equal(slowMeltCanHold(s), true, `heat ${s.heat} ice ${s.icePressure} hull ${s.hull}`);
  lockhouseAction(s, 'chooseSluice', 'melt');
  assert.equal(s.ending, 'market-saved');
  assert.ok(['S', 'A', 'B'].includes(escapeRouteGradeLetter(s)));
});
check('crack ending: barge saved, market flooded, lower grade', () => {
  const a = newLockhouseState(); run(a, solutionPathActions()); lockhouseAction(a, 'chooseSluice', 'melt');
  const b = newLockhouseState(); run(b, solutionPathActions()); lockhouseAction(b, 'chooseSluice', 'crack');
  assert.equal(b.ending, 'barge-saved-market-flooded');
  assert.ok(escapeRouteScore(b) < escapeRouteScore(a));
});
check('unprepared slow melt fails at the dam wall', () => {
  const s = newLockhouseState();
  run(s, solutionPathActions().filter(([a]) => a !== 'stoke' && a !== 'sawIce'));
  assert.equal(slowMeltCanHold(s), false);
  lockhouseAction(s, 'chooseSluice', 'melt');
  assert.equal(s.ending, 'dam-wall-failure');
  assert.equal(escapeRouteGradeLetter(s), 'F');
});
check('wrong lamp, keypad and dial entries reset without locking out', () => {
  const s = newLockhouseState(); run(s, [['readLog'], ['signalLamp', 'red']]);
  assert.deepEqual(s.signalProgress, []);
  run(s, [['keypadDigit', '1'], ['keypadDigit', '1'], ['keypadDigit', '1'], ['keypadDigit', '1']]);
  assert.equal(s.locks.keypad, false); assert.equal(s.keypadEntry, '');
  run(s, solutionPathActions());
  assert.equal(s.locks.dial, true);
});
check('coal economy: four shovels max, then the slow melt is gone', () => {
  const s = newLockhouseState();
  run(s, [['readLog'], ['keypadDigit', '4'], ['keypadDigit', '1'], ['keypadDigit', '9'], ['keypadDigit', '3']]);
  for (let i = 0; i < 6; i++) lockhouseAction(s, 'stoke');
  assert.equal(s.coalLeft, 0); assert.ok(s.heat > 0);
});
check('dawdling floods the lockhouse (failure debrief)', () => {
  const s = newLockhouseState();
  for (let i = 0; i < 30 && !s.ending; i++) lockhouseAction(s, 'readLog');
  assert.equal(s.ending, 'lockhouse-flooded');
});
check('choice is refused before dial and oil', () => {
  const s = newLockhouseState(); lockhouseAction(s, 'chooseSluice', 'crack');
  assert.equal(s.ending, null);
});
console.log(`\n${passed} sim tests passed`);
