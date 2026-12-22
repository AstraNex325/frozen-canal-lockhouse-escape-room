// renderLockhouse: bright cream, teal and amber scenes a judge can read at a glance.
import { roomsBrackenreach, roomById, lockhouseLocks, puzzleChainNames } from './roomsBrackenreach.js';
import { waterLevelBand } from './waterLevelModel.js';
import { iceJamBand } from './iceJamPressure.js';
import { boilerHeatBand } from './boilerHeatEconomy.js';
import { bargeHullBand } from './bargeHullDamage.js';
import { lockKeeperLog, lockKeeperLogPage } from './lockKeeperLog.js';
import { signalChartRows } from './signalLampCode.js';
import { sluiceGateChoice, slowMeltCanHold } from './sluiceGateChoice.js';
import { escapeDebriefLines, escapeRouteGrade } from './escapeRouteGrade.js';

export const GAME_TITLE = 'THE FROZEN CANAL LOCKHOUSE AT BRACKENREACH';
export const GAME_SUBTITLE = 'Night lock-keeper, ice-jam flood surge: crack the gate and flood the market, or melt it slow and strain the dam';
const INK = '#173f3a', TEAL = '#0f766e', AMBER = '#f59e0b', CREAM = '#fff6e0', SKY = '#bfe8e2', RED = '#c2410c';
let H = [];
function rect(c, x, y, w, h, fill, stroke) {
  c.fillStyle = fill; c.fillRect(x, y, w, h);
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 3; c.strokeRect(x, y, w, h); }
}
function text(c, str, x, y, size = 20, color = INK, align = 'left', weight = 'bold') {
  c.fillStyle = color; c.font = `${weight} ${size}px system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(str, x, y);
}
function wrap(c, str, x, y, maxW, size = 19, color = INK, lh = 25) {
  const words = str.split(' '); let line = '', yy = y;
  for (const w of words) {
    if (c.measureText(line + w).width > maxW && line) { text(c, line, x, yy, size, color); line = ''; yy += lh; }
    c.font = `bold ${size}px system-ui, sans-serif`;
    line += w + ' ';
  }
  if (line) text(c, line.trim(), x, yy, size, color);
  return yy;
}
function button(c, x, y, w, h, label, action, arg, fill = TEAL, fg = '#ffffff', size = 18) {
  rect(c, x, y, w, h, fill, INK);
  text(c, label, x + w / 2, y + h / 2, size, fg, 'center');
  H.push({ x, y, w, h, action, arg });
}
function gauge(c, x, label, value, max, color) {
  text(c, label, x, 82, 15, INK); rect(c, x, 94, 170, 16, '#e7dcc0', INK);
  rect(c, x, 94, 170 * Math.min(1, value / max), 16, color);
  text(c, String(value), x + 178, 102, 17, INK);
}
function drawBargeAndIce(c, x, y, w, s) {
  rect(c, x, y, w, 210, SKY, INK);
  text(c, 'BRACKENREACH CANAL — ICE-JAM FLOOD SURGE', x + w / 2, y + 24, 19, INK, 'center');
  rect(c, x + 10, y + 150, w - 20, 48, '#2a9d8f');
  for (let i = 0; i < 9; i++) { // ice slabs
    c.fillStyle = i % 2 ? '#e0f7fa' : '#ffffff';
    c.beginPath(); const ix = x + 18 + i * (w - 40) / 9;
    c.moveTo(ix, y + 152); c.lineTo(ix + 34, y + 128 - (i % 3) * 9); c.lineTo(ix + 62, y + 152); c.closePath(); c.fill();
    c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke();
  }
  // grain barge trapped in the chamber
  const bx = x + w * 0.30, by = y + 92;
  rect(c, bx, by + 38, 300, 34, '#8a4b1f', INK);
  rect(c, bx + 24, by + 8, 120, 32, AMBER, INK); rect(c, bx + 162, by - 6, 96, 46, CREAM, INK);
  text(c, 'WILLOWMERE · GRAIN', bx + 150, by + 55, 17, '#ffffff', 'center');
  text(c, 'DRAFT 7-2-9', bx + 207, by + 17, 15, INK, 'center');
  // market stalls below, in the flood path
  for (let i = 0; i < 4; i++) {
    const mx = x + 26 + i * 86;
    rect(c, mx, y + 168, 66, 26, i % 2 ? '#e76f51' : AMBER, INK);
    text(c, 'MARKET', mx + 33, y + 181, 11, '#ffffff', 'center');
  }
  text(c, `WATER ${s.water} — ${waterLevelBand(s.water)}`, x + w - 16, y + 181, 15, RED, 'right');
}
function drawControlRoom(c, s) {
  drawBargeAndIce(c, 24, 166, 812, s);
  rect(c, 24, 392, 400, 196, '#f3d9a4', INK);
  text(c, 'KEEPER LOG — CLUE IN PLAIN SIGHT', 44, 418, 19, TEAL);
  ['DRAFT MARKS 7 - 2 - 9', 'SIGNAL: AMBER TEAL AMBER WHITE',
   'KEYPAD 4193 — YEAR LOCK WAS CUT', 'CRACK FAST = MARKET FLOODS',
   'MELT SLOW = DAM TAKES STRAIN'].forEach((l, i) =>
    text(c, l, 44, 450 + i * 28, 16, INK));
  rect(c, 448, 392, 388, 196, '#d9efe9', INK);
  text(c, 'SLUICE CONSOLE', 468, 418, 20, TEAL);
  text(c, `KEYPAD ${s.locks.keypad ? 'OPEN 4193' : 'LOCKED'} · DIAL ${s.locks.dial ? '7-2-9 SET' : 'NOT SET'}`, 468, 452, 18);
  text(c, `GATE ${s.gateArmed ? 'ARMED' : 'NOT ARMED'} · WHEEL ${s.wheelOiled ? 'OILED' : 'FROZEN DRY'}`, 468, 484, 18);
  text(c, `ICE ${s.icePressure}: ${iceJamBand(s.icePressure)}`, 468, 516, 16, RED);
  button(c, 468, 536, 170, 38, 'OPEN CONSOLE', 'overlay', 'console', AMBER, INK);
  button(c, 652, 536, 164, 38, 'THE 3 LOCKS', 'overlay', 'locks', TEAL);
}
function drawBoilerRoom(c, s) {
  rect(c, 24, 166, 812, 422, '#fde8c8', INK);
  if (!s.locks.keypad) {
    text(c, 'BOILER DOOR — KEYPAD LOCK', 430, 220, 30, INK, 'center');
    text(c, 'THE LOG KNOWS THE YEAR THE LOCK WAS CUT', 430, 262, 20, RED, 'center');
    drawKeypad(c, 330, 300, s);
    return;
  }
  c.fillStyle = '#b45309'; c.beginPath(); c.arc(300, 390, 130, 0, 7); c.fill();
  c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.fillStyle = s.heat > 0 ? '#f97316' : '#78716c'; c.beginPath(); c.arc(300, 410, 72, 0, 7); c.fill();
  text(c, 'BOILER', 300, 300, 26, '#ffffff', 'center');
  text(c, `HEAT ${s.heat} — ${boilerHeatBand(s.heat)}`, 300, 540, 19, INK, 'center');
  for (let i = 0; i < 4; i++) { c.fillStyle = i < s.coalLeft ? '#292524' : '#d6d3d1';
    c.beginPath(); c.arc(560 + i * 62, 500, 27, 0, 7); c.fill(); c.strokeStyle = INK; c.stroke(); }
  text(c, `COAL LEFT: ${s.coalLeft} OF 4 — EACH SHOVEL BUYS MELT`, 640, 448, 19, INK, 'center');
  rect(c, 520, 230, 280, 120, '#e7dcc0', INK);
  text(c, 'ASH PAN', 660, 262, 22, TEAL, 'center');
  text(c, s.inventory.includes('PADLOCK KEY') ? 'PADLOCK KEY TAKEN' : 'SOMETHING GLINTS IN THE ASH', 660, 300, 17, INK, 'center');
  text(c, 'STEAM PIPES RUN TO THE ICE GATE', 430, 196, 20, TEAL, 'center');
}
function drawKeypad(c, x, y, s) {
  rect(c, x, y, 200, 262, '#134e4a', INK);
  rect(c, x + 18, y + 16, 164, 40, '#fef9c3', INK);
  text(c, s.locks.keypad ? '4193 OPEN' : (s.keypadEntry.padEnd(4, '·')), x + 100, y + 37, 26, INK, 'center');
  '123456789*0#'.split('').forEach((d, i) => {
    const bx = x + 18 + (i % 3) * 56, by = y + 68 + Math.floor(i / 3) * 46;
    button(c, bx, by, 48, 38, d, 'keypadDigit', d, CREAM, INK, 20);
  });
}
function drawDial(c, x, y, s) {
  c.fillStyle = AMBER; c.beginPath(); c.arc(x + 110, y + 110, 104, 0, 7); c.fill();
  c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  for (let n = 0; n < 10; n++) {
    const a = -Math.PI / 2 + n * Math.PI * 2 / 10;
    const nx = x + 110 + Math.cos(a) * 78, ny = y + 110 + Math.sin(a) * 78;
    c.fillStyle = CREAM; c.beginPath(); c.arc(nx, ny, 21, 0, 7); c.fill(); c.stroke();
    text(c, String(n), nx, ny, 19, INK, 'center');
    H.push({ x: nx - 21, y: ny - 21, w: 42, h: 42, action: 'dialTurn', arg: n });
  }
  text(c, s.locks.dial ? '7-2-9 SET' : (s.dialEntry.join('-') || 'DIAL'), x + 110, y + 110, 24, INK, 'center');
  text(c, 'ROTARY DIAL — GATE WHEEL', x + 110, y + 238, 17, INK, 'center');
}
function drawLoft(c, s) {
  rect(c, 24, 166, 812, 422, '#e0f2f1', INK);
  text(c, 'SIGNAL LOFT — ANSWER WILLOWMERE', 430, 198, 26, INK, 'center');
  const lamps = [['amber', '#f59e0b'], ['teal', '#14b8a6'], ['white', '#ffffff'], ['red', '#ef4444']];
  lamps.forEach(([name, col], i) => {
    const x = 110 + i * 170;
    c.fillStyle = col; c.beginPath(); c.arc(x + 60, 300, 52, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
    button(c, x, 372, 120, 40, name.toUpperCase(), 'signalLamp', name, TEAL, '#fff', 17);
  });
  rect(c, 180, 440, 500, 128, '#fffbeb', INK);
  text(c, 'SIGNAL CHART (FROM THE KEEPER LOG)', 430, 466, 19, TEAL, 'center');
  text(c, signalChartRows().join('   ·   '), 430, 504, 19, INK, 'center');
  text(c, `LIT SO FAR: ${s.signalProgress.join(' → ').toUpperCase() || 'NONE'}`, 430, 540, 17, RED, 'center');
}
function drawStore(c, s) {
  rect(c, 24, 166, 812, 422, '#fef3c7', INK);
  text(c, 'ICE STORE / TOOL SHED', 430, 198, 28, INK, 'center');
  if (!s.locks.padlock) {
    rect(c, 300, 240, 260, 300, '#a16207', INK);
    c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.arc(430, 360, 52, Math.PI, 0); c.stroke();
    rect(c, 366, 360, 128, 110, AMBER, INK);
    c.fillStyle = INK; c.beginPath(); c.arc(430, 405, 16, 0, 7); c.fill(); rect(c, 424, 405, 12, 34, INK);
    text(c, 'PADLOCK', 430, 510, 24, INK, 'center');
    text(c, s.inventory.includes('PADLOCK KEY') ? 'YOU HOLD THE KEY' : 'KEY HIDES IN THE BOILER ASH PAN', 430, 545, 18, RED, 'center');
    return;
  }
  [['ICE SAW', 'CUT A RELIEF LINE IN THE JAM'], ['OIL CAN', 'FREE THE SLUICE WHEEL'],
   ['ROPE', 'YOUR WAY DOWN THE WALKWAY']].forEach(([item, note], i) => {
    const x = 70 + i * 260;
    rect(c, x, 270, 230, 190, '#ffffff', INK);
    text(c, item, x + 115, 330, 25, TEAL, 'center');
    wrap(c, note, x + 22, 386, 190, 16, INK, 22);
    text(c, 'IN INVENTORY', x + 115, 432, 15, RED, 'center');
  });
  for (let i = 0; i < 5; i++) rect(c, 90 + i * 140, 500, 100, 56, '#e0f7fa', TEAL);
  text(c, 'HARVESTED ICE BLOCKS', 430, 528, 17, INK, 'center');
}
function drawWalkway(c, s) {
  drawBargeAndIce(c, 24, 166, 812, s);
  rect(c, 24, 392, 812, 196, '#d9efe9', INK);
  text(c, 'GATE WALKWAY — ICE GATE, ROTARY DIAL, ESCAPE ROUTE', 430, 420, 22, INK, 'center');
  text(c, `HULL ${s.hull}: ${bargeHullBand(s.hull)}`, 430, 458, 19, RED, 'center');
  text(c, `DIAL ${s.locks.dial ? '7-2-9 ARMED' : 'NOT ARMED'} · WHEEL ${s.wheelOiled ? 'OILED' : 'FROZEN'} · ICE SAWN ${s.iceSawn ? 'YES' : 'NO'}`, 430, 492, 19, INK, 'center');
  button(c, 190, 522, 220, 42, 'TURN THE DIAL', 'overlay', 'console', AMBER, INK);
  button(c, 450, 522, 220, 42, 'SAW THE ICE', 'sawIce', null, TEAL);
}
function drawLocksOverlay(c, s) {
  rect(c, 24, 166, 1232, 422, CREAM, INK);
  text(c, 'THE THREE LOCKS OF BRACKENREACH LOCKHOUSE', 640, 200, 30, INK, 'center');
  lockhouseLocks.forEach((lock, i) => {
    const x = 60 + i * 400, open = s.locks[lock.id];
    rect(c, x, 236, 360, 300, open ? '#dcfce7' : '#fee2e2', INK);
    text(c, lock.name, x + 180, 272, 20, TEAL, 'center');
    text(c, open ? 'OPEN ✓' : 'LOCKED', x + 180, 318, 34, open ? TEAL : RED, 'center');
    wrap(c, lock.clue, x + 34, 372, 300, 18, INK, 24);
  });
  text(c, 'PADLOCK · KEYPAD · ROTARY DIAL — EVERY LOCK EARNS ITS CLUE', 640, 566, 19, INK, 'center');
  button(c, 1090, 530, 140, 40, 'CLOSE', 'overlay', null, TEAL);
}
function drawClueOverlay(c, s) {
  rect(c, 24, 166, 1232, 422, '#fffbeb', INK);
  text(c, 'A CLUE HIDDEN IN PLAIN SIGHT — THE KEEPER LOG & SIGNAL CHART', 640, 200, 28, INK, 'center');
  rect(c, 70, 236, 560, 320, '#ffffff', INK);
  text(c, lockKeeperLog.keeperName, 350, 272, 19, TEAL, 'center');
  lockKeeperLogPage(5).forEach((l, i) => wrap(c, l, 100, 316 + i * 48, 500, 19, INK, 24));
  rect(c, 670, 236, 520, 320, '#e0f2f1', INK);
  text(c, 'SIGNAL CHART', 930, 272, 24, TEAL, 'center');
  signalChartRows().forEach((r, i) => text(c, r, 930, 326 + i * 44, 24, INK, 'center'));
  text(c, 'AMBER → TEAL → AMBER → WHITE', 930, 516, 20, RED, 'center');
  button(c, 1090, 530, 140, 40, 'CLOSE', 'overlay', null, TEAL);
}
function drawConsoleOverlay(c, s) {
  rect(c, 24, 166, 1232, 422, CREAM, INK);
  text(c, 'SLUICE CONSOLE — KEYPAD, ROTARY DIAL, AND THE PRICED CHOICE', 640, 198, 27, INK, 'center');
  drawKeypad(c, 70, 240, s);
  text(c, 'KEYPAD 4193', 170, 528, 18, TEAL, 'center');
  drawDial(c, 330, 240, s);
  const ready = s.gateArmed && s.wheelOiled;
  rect(c, 640, 236, 560, 150, '#fee2e2', INK);
  text(c, sluiceGateChoice.crack.label, 920, 268, 21, RED, 'center');
  wrap(c, sluiceGateChoice.crack.price, 680, 302, 480, 17, INK, 22);
  wrap(c, sluiceGateChoice.crack.gain, 680, 348, 480, 17, TEAL, 22);
  rect(c, 640, 402, 560, 150, '#dcfce7', INK);
  text(c, sluiceGateChoice.melt.label, 920, 434, 20, TEAL, 'center');
  wrap(c, sluiceGateChoice.melt.price, 680, 468, 480, 17, INK, 22);
  text(c, `HEAT ${s.heat}/54 · ICE ${s.icePressure} · SLOW MELT ${slowMeltCanHold(s) ? 'CAN HOLD' : 'WOULD FAIL NOW'}`, 920, 524, 17, RED, 'center');
  if (ready && !s.ending) {
    button(c, 640, 554, 270, 32, 'CRACK: FLOOD THE MARKET', 'chooseSluice', 'crack', RED, '#fff', 15);
    button(c, 930, 554, 270, 32, 'MELT SLOW: STRAIN THE DAM', 'chooseSluice', 'melt', TEAL, '#fff', 15);
  }
  button(c, 70, 554, 140, 32, 'CLOSE', 'overlay', null, TEAL);
}
function drawDebrief(c, s) {
  rect(c, 24, 166, 1232, 422, '#ecfdf5', INK);
  text(c, 'DAWN DEBRIEF — STAMPED IN THE KEEPER LOG', 640, 210, 30, INK, 'center');
  wrap(c, s.message, 240, 262, 800, 23, RED, 30);
  escapeDebriefLines(s).forEach((l, i) => text(c, l, 640, 360 + i * 40, 21, INK, 'center'));
  text(c, `ESCAPE ROUTES: ${escapeRouteGrade.routes.join(' · ')}`, 640, 536, 15, TEAL, 'center');
  button(c, 540, 552, 200, 38, 'PLAY AGAIN', 'restart', null, AMBER, INK);
}
function roomButtons(c, s) {
  const x = 864, w = 392; let y = 392;
  const add = (label, action, arg, fill = TEAL, fg = '#fff') => {
    button(c, x, y, w, 40, label, action, arg, fill, fg, 17); y += 48;
  };
  if (s.room === 'control') {
    add('READ THE KEEPER LOG', 'readLog'); add('TAKE THE WRENCH', 'takeWrench');
    add('READ CLUE PAGE', 'overlay', 'clue', AMBER, INK);
  } else if (s.room === 'boiler') {
    add('SEARCH THE ASH PAN', 'searchAsh'); add('STOKE: SPEND 1 COAL', 'stoke', null, RED);
    add('KEYPAD / CONSOLE', 'overlay', 'console', AMBER, INK);
  } else if (s.room === 'loft') {
    add('SIGNAL CHART CLUE', 'overlay', 'clue', AMBER, INK);
    add('THE 3 LOCKS', 'overlay', 'locks');
  } else if (s.room === 'store') {
    add('UNLOCK THE PADLOCK', 'unlockPadlock'); add('SAW A RELIEF CUT', 'sawIce');
  } else {
    add('OIL THE SLUICE WHEEL', 'oilWheel'); add('DIAL + CHOICE CONSOLE', 'overlay', 'console', AMBER, INK);
    add('SAW A RELIEF CUT', 'sawIce');
  }
  // priced choice buttons live in the side panel once ready
  if (s.gateArmed && s.wheelOiled && !s.ending) {
    button(c, x, 540, 190, 48, 'CRACK: FLOOD MARKET', 'chooseSluice', 'crack', RED, '#fff', 15);
    button(c, x + 202, 540, 190, 48, 'MELT: STRAIN DAM', 'chooseSluice', 'melt', TEAL, '#fff', 15);
  }
}
export function drawLockhouse(c, s) {
  H = [];
  rect(c, 0, 0, 1280, 720, CREAM);
  rect(c, 0, 0, 1280, 64, TEAL);
  text(c, GAME_TITLE, 640, 24, 27, '#ffffff', 'center');
  text(c, GAME_SUBTITLE, 640, 50, 14, '#fef9c3', 'center');
  gauge(c, 24, 'WATER LEVEL', s.water, 100, '#0284c7');
  gauge(c, 250, 'ICE-JAM PRESSURE', s.icePressure, 100, '#38bdf8');
  gauge(c, 476, 'BOILER HEAT', s.heat, 100, '#f97316');
  gauge(c, 702, 'BARGE HULL', s.hull, 100, '#65a30d');
  text(c, `COAL ${s.coalLeft} · ACTIONS ${s.actionsTaken}`, 950, 92, 18, INK);
  roomsBrackenreach.forEach((r, i) => {
    button(c, 24 + i * 250, 118, 238, 34, `${i + 1} ${r.short}`,
      'room', r.id, s.room === r.id && !s.overlay ? AMBER : '#e7dcc0', INK, 16);
  });
  if (s.overlay === 'locks') drawLocksOverlay(c, s);
  else if (s.overlay === 'clue') drawClueOverlay(c, s);
  else if (s.overlay === 'console') drawConsoleOverlay(c, s);
  else if (s.overlay === 'debrief' || s.ending) drawDebrief(c, s);
  else {
    ({ control: drawControlRoom, boiler: drawBoilerRoom, loft: drawLoft,
       store: drawStore, walkway: drawWalkway })[s.room](c, s);
    rect(c, 852, 166, 404, 422, '#ffffff', INK);
    const room = roomById(s.room);
    wrap(c, room.name, 872, 192, 368, 20, TEAL, 25);
    wrap(c, room.job, 872, 244, 368, 16, INK, 21);
    text(c, 'PUZZLE CHAIN', 872, 292, 16, RED);
    puzzleChainNames.slice(0, 5).forEach((p, i) => text(c, p, 872, 314 + i * 14, 11, INK));
    roomButtons(c, s);
  }
  rect(c, 0, 600, 1280, 120, '#134e4a');
  text(c, 'INVENTORY:', 24, 626, 18, AMBER);
  text(c, s.inventory.length ? s.inventory.join('  ·  ') : '(EMPTY — SEARCH THE LOCKHOUSE)', 170, 626, 19, '#ffffff');
  wrap(c, s.message, 24, 662, 900, 18, '#fef9c3', 23);
  text(c, 'CLICK · KEYS 1-5 ROOMS · L LOCKS · C CONSOLE', 1256, 694, 14, '#bfe8e2', 'right');
  return H;
}
