// puzzleChainLockhouse: twelve interlocked puzzles, three locks, one priced choice.
import { waterLevelModel, waterLevelAfterAction } from './waterLevelModel.js';
import { iceJamPressure, iceJamPressureAfter } from './iceJamPressure.js';
import { boilerHeatEconomy, boilerHeatAfterStoke } from './boilerHeatEconomy.js';
import { bargeHullDamage, bargeHullAfterTurn } from './bargeHullDamage.js';
import { signalLampPress } from './signalLampCode.js';
import { sluiceChoiceReady, resolveSluiceGateChoice } from './sluiceGateChoice.js';

export const KEYPAD_CODE = '4193';
export const DIAL_SEQUENCE = [7, 2, 9];

export function newLockhouseState() {
  return {
    room: 'control', overlay: null, message: 'ICE HAS JAMMED THE GATES. YOU ARE LOCKED IN WITH THE WATER RISING.',
    water: waterLevelModel.startLevel, icePressure: iceJamPressure.startPressure,
    heat: 0, coalLeft: boilerHeatEconomy.coalInBoilerRoom, hull: bargeHullDamage.startHull,
    inventory: [], actionsTaken: 0, logReads: 0, signalProgress: [], keypadEntry: '', dialEntry: [],
    locks: { padlock: false, keypad: false, dial: false },
    gateArmed: false, wheelOiled: false, iceSawn: false, ending: null, choiceMade: null,
  };
}
function has(s, item) { return s.inventory.includes(item); }
function give(s, item) { if (!has(s, item)) s.inventory.push(item); }
function majorTurn(s, kind = 'major') {
  s.actionsTaken += 1;
  s.water = waterLevelAfterAction(s.water, kind);
  s.hull = bargeHullAfterTurn(s.hull, s.icePressure);
  if (s.heat > 0) s.heat = Math.max(0, s.heat - boilerHeatEconomy.heatLostPerMajorAction);
  if (s.water >= waterLevelModel.floodLevel && !s.ending) {
    s.ending = 'lockhouse-flooded';
    s.message = 'THE WATER TAKES THE LOCKHOUSE FLOOR. THE LOG ENDS HERE.';
  }
  if (s.hull <= 0 && !s.ending) {
    s.ending = 'dam-wall-failure';
    s.message = 'WILLOWMERE BREAKS UP IN THE CHAMBER. NO WAY OUT NOW.';
  }
}
export function lockhouseAction(state, action, arg) {
  const s = state;
  if (s.ending && action !== 'restart') return s;
  switch (action) {
    case 'restart': Object.assign(s, newLockhouseState()); return s;
    case 'room': s.room = arg; s.overlay = null; return s;
    case 'overlay': s.overlay = arg; return s;
    case 'readLog':
      s.logReads += 1; majorTurn(s);
      s.message = 'LOG: SIGNAL AMBER-TEAL-AMBER-WHITE · KEYPAD 4193 · DRAFT MARKS 7-2-9.';
      return s;
    case 'takeWrench':
      if (!has(s, 'WRENCH')) { give(s, 'WRENCH'); majorTurn(s); s.message = 'WRENCH TAKEN FROM THE CONTROL DRAWER.'; }
      return s;
    case 'signalLamp': {
      if (!s.logReads) { s.message = 'YOU DO NOT KNOW THE LAMP ORDER YET. READ THE LOG.'; return s; }
      const r = signalLampPress(s.signalProgress, arg);
      s.signalProgress = r.progress;
      if (!r.correct) { s.message = 'WRONG LAMP. WILLOWMERE WAITS. START THE CODE AGAIN.'; return s; }
      if (r.complete && !has(s, 'SLUICE CRANK')) {
        give(s, 'SLUICE CRANK'); majorTurn(s);
        s.message = 'WILLOWMERE ANSWERS. THE LOFT CABINET CLICKS OPEN: SLUICE CRANK.';
      } else s.message = `LAMP ${s.signalProgress.length} OF 4 LIT.`;
      return s;
    }
    case 'keypadDigit': {
      if (s.locks.keypad) return s;
      s.keypadEntry = (s.keypadEntry + arg).slice(-4);
      if (s.keypadEntry === KEYPAD_CODE) {
        s.locks.keypad = true; majorTurn(s);
        s.message = 'KEYPAD ACCEPTS 4193. THE BOILER ROOM DOOR SWINGS OPEN.';
      } else if (s.keypadEntry.length === 4) {
        s.keypadEntry = ''; s.message = 'KEYPAD BUZZES. THE LOG KNOWS THE YEAR.';
      } else s.message = `KEYPAD: ${s.keypadEntry.padEnd(4, '·')}`;
      return s;
    }
    case 'searchAsh':
      if (!s.locks.keypad) { s.message = 'THE BOILER DOOR IS KEYPAD-LOCKED.'; return s; }
      if (!has(s, 'PADLOCK KEY')) { give(s, 'PADLOCK KEY'); majorTurn(s);
        s.message = 'IN THE ASH PAN: THE ICE STORE PADLOCK KEY, STILL WARM.'; }
      return s;
    case 'stoke': {
      if (!s.locks.keypad) { s.message = 'THE BOILER DOOR IS KEYPAD-LOCKED.'; return s; }
      const r = boilerHeatAfterStoke(s.heat, s.coalLeft);
      if (!r.stoked) { s.message = 'NO COAL LEFT. THE SLOW MELT IS GONE.'; return s; }
      s.heat = r.heat; s.coalLeft = r.coalLeft;
      s.icePressure = iceJamPressureAfter(s.icePressure, 'stoke');
      majorTurn(s, 'stoke');
      s.message = `COAL SPENT. HEAT ${s.heat}, ICE PRESSURE ${s.icePressure}, COAL LEFT ${s.coalLeft}.`;
      return s;
    }
    case 'unlockPadlock':
      if (!has(s, 'PADLOCK KEY')) { s.message = 'THE ICE STORE PADLOCK NEEDS ITS KEY.'; return s; }
      if (!s.locks.padlock) { s.locks.padlock = true; give(s, 'ICE SAW'); give(s, 'OIL CAN'); give(s, 'ROPE');
        majorTurn(s); s.message = 'PADLOCK OPEN: ICE SAW, OIL CAN, AND ROPE.'; }
      return s;
    case 'sawIce':
      if (!has(s, 'ICE SAW')) { s.message = 'YOU NEED THE ICE SAW FROM THE STORE.'; return s; }
      if (!s.iceSawn) { s.iceSawn = true; s.icePressure = iceJamPressureAfter(s.icePressure, 'saw');
        majorTurn(s); s.message = `RELIEF CUT SAWN. ICE PRESSURE NOW ${s.icePressure}.`; }
      return s;
    case 'dialTurn': {
      if (!has(s, 'SLUICE CRANK')) { s.message = 'THE GATE WHEEL NEEDS THE SLUICE CRANK.'; return s; }
      if (s.locks.dial) return s;
      const expected = DIAL_SEQUENCE[s.dialEntry.length];
      if (arg !== expected) { s.dialEntry = []; s.message = 'THE DIAL CLUNKS BACK. DRAFT MARKS: 7 - 2 - 9.'; return s; }
      s.dialEntry.push(arg);
      if (s.dialEntry.length === 3) { s.locks.dial = true; s.gateArmed = true; majorTurn(s);
        s.message = 'DIAL 7-2-9 SET. THE ICE GATE IS ARMED.'; }
      else s.message = `DIAL SET TO ${s.dialEntry.join(' - ')} …`;
      return s;
    }
    case 'oilWheel':
      if (!has(s, 'OIL CAN')) { s.message = 'THE SLUICE WHEEL IS FROZEN DRY. FIND OIL.'; return s; }
      if (!s.wheelOiled) { s.wheelOiled = true; majorTurn(s);
        s.message = 'WHEEL OILED. IT WILL TURN WHEN YOU CHOOSE.'; }
      return s;
    case 'chooseSluice': {
      if (!sluiceChoiceReady(s)) { s.message = 'ARM THE DIAL AND OIL THE WHEEL BEFORE YOU CHOOSE.'; return s; }
      const r = resolveSluiceGateChoice(s, arg);
      s.choiceMade = arg; s.ending = r.ending; s.message = r.headline;
      if (arg === 'crack') { s.icePressure = iceJamPressureAfter(s.icePressure, 'crack');
        s.hull = Math.max(0, s.hull - bargeHullDamage.crackSurgeDamage); s.water = 96; }
      if (arg === 'melt' && r.ending === 'market-saved') { s.icePressure = 12; s.water = 44; }
      s.overlay = 'debrief';
      return s;
    }
    default: return s;
  }
}
export function solutionPathActions() {
  return [['readLog'], ['takeWrench'],
    ['signalLamp', 'amber'], ['signalLamp', 'teal'], ['signalLamp', 'amber'], ['signalLamp', 'white'],
    ['keypadDigit', '4'], ['keypadDigit', '1'], ['keypadDigit', '9'], ['keypadDigit', '3'],
    ['searchAsh'], ['stoke'], ['stoke'], ['stoke'], ['unlockPadlock'], ['sawIce'],
    ['dialTurn', 7], ['dialTurn', 2], ['dialTurn', 9], ['oilWheel']];
}
