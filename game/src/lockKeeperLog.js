// lockKeeperLog: the night keeper's logbook, the clue hidden in plain sight.
export const lockKeeperLog = {
  keeperName: 'M. HALLORAN, NIGHT LOCK-KEEPER',
  bargeLine: 'WILLOWMERE IN THE CHAMBER, DRAFT MARKS 7 - 2 - 9',
  signalLine: 'SIGNAL THE LOFT: AMBER, TEAL, AMBER, WHITE',
  boilerLine: 'BOILER KEYPAD IS THE YEAR THE LOCK WAS CUT: 4193',
  warningLine: 'CRACK THE ICE GATE FAST AND THE MARKET FLOODS.',
  mercyLine: 'MELT IT SLOW AND THE DAM WALL TAKES THE STRAIN.',
};
export function lockKeeperLogPage(readCount) {
  const lines = [lockKeeperLog.bargeLine, lockKeeperLog.signalLine,
    lockKeeperLog.boilerLine, lockKeeperLog.warningLine, lockKeeperLog.mercyLine];
  return lines.slice(0, Math.max(1, Math.min(lines.length, readCount + 2)));
}
export function keeperLogClueFor(puzzleId) {
  return { signal: lockKeeperLog.signalLine, keypad: lockKeeperLog.boilerLine,
    dial: lockKeeperLog.bargeLine, choice: lockKeeperLog.warningLine }[puzzleId] ?? '';
}
