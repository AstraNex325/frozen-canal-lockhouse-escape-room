// sluiceGateChoice: the priced choice the whole lockhouse has been building toward.
import { boilerHeatEconomy } from './boilerHeatEconomy.js';
import { iceJamPressure } from './iceJamPressure.js';

export const sluiceGateChoice = {
  crack: { id: 'crack', label: 'CRACK THE ICE GATE NOW',
    price: 'PRICE: THE MARKET BASIN FLOODS, STALLS AND STORES LOST',
    gain: 'SAVES: THE BARGE, THE DAM WALL, AND YOU' },
  melt: { id: 'melt', label: 'MELT IT SLOW THROUGH THE BOILER',
    price: 'PRICE: THE DAM WALL AND HULL TAKE HOURS OF STRAIN',
    gain: 'SAVES: THE MARKET, IF THE HEAT AND ICE ALLOW IT' },
};
export function sluiceChoiceReady(state) {
  return Boolean(state.gateArmed && state.wheelOiled && !state.ending);
}
export function slowMeltCanHold(state) {
  return state.heat >= boilerHeatEconomy.heatNeededForSlowMelt
    && state.icePressure <= iceJamPressure.safePressure + 18
    && state.hull >= 45;
}
export function resolveSluiceGateChoice(state, choice) {
  if (choice === 'crack') return { ending: 'barge-saved-market-flooded',
    headline: 'THE ICE GATE CRACKS. WILLOWMERE RIDES OUT. THE MARKET DROWNS.' };
  if (slowMeltCanHold(state)) return { ending: 'market-saved',
    headline: 'THE ICE SAGS, MELTS, AND LETS GO. MARKET AND BARGE BOTH LIVE.' };
  return { ending: 'dam-wall-failure',
    headline: 'THE SLOW MELT ASKS TOO MUCH. THE DAM WALL GIVES FIRST.' };
}
