// roomsBrackenreach: the five bright rooms of the frozen canal lockhouse.
export const roomsBrackenreach = [
  { id: 'control', name: 'LOCK CHAMBER CONTROL ROOM', short: 'CONTROL',
    job: 'WATCH THE CHAMBER, THE BARGE, AND THE WATER GAUGE' },
  { id: 'boiler', name: 'BOILER ROOM', short: 'BOILER',
    job: 'BUY MELT WITH COAL, ONE SHOVEL AT A TIME' },
  { id: 'loft', name: 'SIGNAL LOFT', short: 'LOFT',
    job: 'ANSWER WILLOWMERE WITH THE LAMP CODE' },
  { id: 'store', name: 'ICE STORE / TOOL SHED', short: 'ICE STORE',
    job: 'ICE SAW, OIL CAN, AND ROPE BEHIND THE PADLOCK' },
  { id: 'walkway', name: 'GATE WALKWAY', short: 'WALKWAY',
    job: 'THE ROTARY DIAL, THE ICE GATE, AND THE WAY OUT' },
];
export function roomById(id) { return roomsBrackenreach.find((r) => r.id === id); }
export const lockhouseLocks = [
  { id: 'padlock', name: 'PADLOCK — ICE STORE', clue: 'KEY IN THE BOILER ASH PAN' },
  { id: 'keypad', name: 'KEYPAD — BOILER DOOR', clue: 'CODE 4193, THE YEAR THE LOCK WAS CUT' },
  { id: 'dial', name: 'ROTARY DIAL — GATE WHEEL', clue: 'DRAFT MARKS 7 - 2 - 9' },
];
export const puzzleChainNames = [
  '1 READ THE KEEPER LOG', '2 TAKE THE WRENCH', '3 SIGNAL LAMP CODE',
  '4 KEYPAD 4193 OPENS THE BOILER', '5 SEARCH THE ASH PAN FOR THE PADLOCK KEY',
  '6 STOKE THE BOILER, SPEND COAL', '7 PADLOCK OPENS THE ICE STORE',
  '8 SAW A RELIEF CUT IN THE ICE', '9 ROTARY DIAL 7-2-9 ARMS THE GATE',
  '10 OIL THE SLUICE WHEEL', '11 THE PRICED SLUICE CHOICE', '12 ESCAPE AND BE GRADED',
];
