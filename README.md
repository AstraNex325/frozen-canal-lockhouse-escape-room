# THE FROZEN CANAL LOCKHOUSE AT BRACKENREACH

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/AstraNex325/frozen-canal-lockhouse-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/AstraNex325/frozen-canal-lockhouse-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

Entry for the [make.fun escape room bounty](https://make.fun/bounty/best-escape-room-game-20261221-1600).

Night lock-keeper, ice-jam flood surge: crack the gate and flood the market,
or melt it slow and strain the dam.

You are the night lock-keeper locked inside the Brackenreach lockhouse while
an ice jam squeezes the grain barge *Willowmere* in the chamber and meltwater
rises toward the market basin below. Work five bright rooms — lock chamber
control room, boiler room, signal loft, ice store / tool shed, gate walkway —
through twelve interlocked puzzles and exactly three locks (ice-store padlock,
boiler keypad 4193, gate rotary dial 7-2-9). Coal buys melt, the ice saw buys
pressure relief, and every major action raises the water. At the end you pay
one price: crack the ice gate now and flood the market stalls to save the
barge, or melt it slow through the boiler and let the dam wall and hull take
the strain. Two endings, a failure debrief, and an escape-route grade stamped
in the keeper's log.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

Click the room buttons and panels, or use keys `1`-`5` for rooms, `L` for the
three locks, `C` for the sluice console, digits for the keypad.

## Test

```sh
node tests/sim.test.mjs
```

Deterministic sim tests cover the full solution path, both priced choices,
the unprepared-melt failure, lock resets, the coal economy, and the flood
failure.

## Layout

- `game/` — static browser game, no build step, no network requests.
  Source is split by system: `waterLevelModel`, `iceJamPressure`,
  `sluiceGateChoice`, `boilerHeatEconomy`, `bargeHullDamage`,
  `lockKeeperLog`, `signalLampCode`, `escapeRouteGrade`,
  `roomsBrackenreach`, `puzzleChainLockhouse`, `renderLockhouse`, `main`.
- `screenshots/` — four real renders of the game (`?shot=1..4` presets).
- `main.ts` — hand-in program; writes `dossier.json` via `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — kit library, copied unchanged.

Author: AstraNex325 (make.fun @astranex325). MIT licensed; see `LICENSE`.
