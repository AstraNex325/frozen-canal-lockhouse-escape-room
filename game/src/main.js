// main: input, keyboard, and the four screenshot presets of the lockhouse.
import { newLockhouseState, lockhouseAction, solutionPathActions } from './puzzleChainLockhouse.js';
import { drawLockhouse, GAME_TITLE } from './renderLockhouse.js';
import { roomsBrackenreach } from './roomsBrackenreach.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = newLockhouseState();
let hotspots = [];

function applyShotPreset(name) {
  const run = (list) => list.forEach(([a, arg]) => lockhouseAction(state, a, arg));
  if (name === 'start' || name === '1') {
    run([['readLog'], ['takeWrench']]);
    state.room = 'control'; state.overlay = null;
    state.message = 'ONE ROOM, ONE BARGE, ONE RISING FLOOD: READ THE LOG, THEN WORK THE FIVE ROOMS.';
  } else if (name === 'locks' || name === '2') {
    run(solutionPathActions().slice(0, 10));
    state.overlay = 'locks';
    state.message = 'PADLOCK, KEYPAD AND ROTARY DIAL: THREE LOCKS, THREE CLUES.';
  } else if (name === 'clue' || name === '3') {
    run([['readLog']]);
    state.room = 'loft'; state.overlay = 'clue';
    state.inventory = ['WRENCH'];
    state.message = 'THE LOG AND CHART IN PLAIN SIGHT NAME EVERY CODE.';
  } else if (name === 'console' || name === '4' || name === 'end') {
    run(solutionPathActions());
    state.room = 'walkway'; state.overlay = 'console';
    state.message = 'KEYPAD AND DIAL DONE. NOW PAY ONE PRICE: FLOOD THE MARKET, OR STRAIN THE DAM.';
  }
}
const params = new URLSearchParams(location.search);
if (params.get('shot')) applyShotPreset(params.get('shot'));

function frame() {
  hotspots = drawLockhouse(ctx, state);
  status.textContent = `${GAME_TITLE}. ${state.message}`;
}
canvas.addEventListener('click', (event) => {
  const r = canvas.getBoundingClientRect();
  const x = (event.clientX - r.left) * 1280 / r.width;
  const y = (event.clientY - r.top) * 720 / r.height;
  const hit = [...hotspots].reverse().find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
  if (hit) { lockhouseAction(state, hit.action, hit.arg); frame(); }
});
addEventListener('keydown', (event) => {
  const k = event.key.toLowerCase();
  if (k >= '1' && k <= '5') lockhouseAction(state, 'room', roomsBrackenreach[Number(k) - 1].id);
  else if (k === 'l') lockhouseAction(state, 'overlay', state.overlay === 'locks' ? null : 'locks');
  else if (k === 'c') lockhouseAction(state, 'overlay', state.overlay === 'console' ? null : 'console');
  else if (/^[0-9]$/.test(k)) lockhouseAction(state, 'keypadDigit', k);
  else if (k === 'r' && state.ending) lockhouseAction(state, 'restart');
  else return;
  frame();
});
frame();
