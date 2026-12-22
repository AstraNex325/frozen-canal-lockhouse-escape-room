// bargeHullDamage: the trapped grain barge takes the ice load so the town does not.
export const bargeHullDamage = {
  bargeName: 'GRAIN BARGE WILLOWMERE', startHull: 100,
  crushPerTurnAboveSafe: 4, crackSurgeDamage: 12, slowMeltStrain: 6,
};
export function bargeHullAfterTurn(hull, icePressure) {
  const crush = icePressure > 70 ? bargeHullDamage.crushPerTurnAboveSafe : 0;
  return Math.max(0, hull - crush);
}
export function bargeHullBand(hull) {
  if (hull <= 0) return 'HULL BREACHED, GRAIN IN THE CHAMBER';
  if (hull < 45) return 'TIMBERS SPLITTING AT THE BOW';
  if (hull < 75) return 'HULL CREAKING, STILL SOUND';
  return 'HULL SOUND';
}
export function bargeSurvivesChoice(hull, choice) {
  const damage = choice === 'crack' ? bargeHullDamage.crackSurgeDamage
    : bargeHullDamage.slowMeltStrain;
  return hull - damage > 0;
}
