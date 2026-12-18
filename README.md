# Call the play

A football play-calling game that runs in the browser. Pick a team, choose a level, and call every snap through a 14-team playoff bracket, in 3D stadiums with live commentary.

**Play it:** https://vikramkvivek-lgtm.github.io/psychic-doodle/

## Features

- **Play calling:** call your offense (15 runs, 15 passes) and your defense (12 coverages, blitzes and stunts) against a computer opponent. The game tracks downs, distance, the clock, punts, field goals and overtime.
- **Throw to anyone:** on pass plays the snap runs in slow motion while you read the field. Every receiver is marked open, tight or covered, and you tap the one you want, on the field or from a list, or throw it away. Hold the ball too long and you risk a sack.
- **Scramble any time:** press Scramble (or S) while your QB has the ball. He rolls out away from the pressure, and you can still throw on the run until he crosses the line of scrimmage. Keyboard: S scrambles, 1–9 throw to a receiver, A throws it away.
- **Levels:** Rookie, Pro, All-Pro and Legend. Higher levels bring faster defenders, tighter coverage, and a computer that reads your tendencies.
- **Playoffs:** 14 teams in two conferences of 7 seeds. The top seed in each conference gets a first-round bye, followed by Wild Card, Divisional, Conference and Championship rounds. Team and player names are made up.
- **3D:** players have bending knees and elbows, jersey numbers, helmets with facemasks, and real shadows. Each team has its own stadium, with a crowd in team colors, home end zones, a midfield logo and a live scoreboard. Some games are under a dome or at night, or in snow or rain.
- **Commentary:** a play-by-play announcer and a color commentator call every snap, with an optional spoken voice.
- **Continue game:** games and playoff runs save automatically in your browser.
- **Playbook:** all 42 plays with diagrams you can watch animate.

Plays run through a small simulation. Blockers lock on, defenders rush, cover and pursue, ball carriers dodge and keep running until tackled, and catches can be contested.

## Files

- `index.html`: the whole game in one file. Open it in a browser, or serve the folder.
- `src/`: the readable source. `data.js` holds the plays, `core.js` the simulation, `r3.js` the 3D renderer, and `ui_head.js` and `ui_game.js` the interface and game logic.
- `build.py`: rebuilds `index.html` from `src/`.

The 3D view loads three.js from cdnjs and falls back to a 2D field when WebGL isn't available.
