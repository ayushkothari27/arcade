# Design pillars

Each game has two or three pillars: the feelings and core elements it exists to deliver
(after [A Short Guide to Game Design](https://ch0m5.github.io/Game-Design-Pillars/)).
They are a filter. A new idea that serves the pillars can go in; one that works against
them stays out, however good it sounds on its own.

## Rules every game follows

- **The core action is fun by itself.** One verb (swipe, steer, jump, fill a cell) is
  polished before anything is added around it.
- **Same input, same result.** Rules behave the same every time, so players can learn and
  plan. No hidden dice on things the player controls.
- **Teach by showing.** Use a one-line goal on the menu, visual cues in the game (rings,
  ghost swipes, key guides, color-coded hazards) and feedback on every action (sound,
  flash, particles, popups). Avoid walls of text.
- **Fair difficulty.** Ramp up gradually, punish mistakes in proportion, and make rewards
  match the risk. A CPU opponent can be beaten by playing well, not by luck.
- **The player stays in control.** Pause with P/Esc, pause automatically when the tab or
  window loses focus, restart quickly, and never trap the player in long unskippable moments.
- **Play anywhere.** Mouse, touch and keyboard all work, and the layout works on a phone.

## Per game

| Game | Pillars | Out of scope |
|------|---------|--------------|
| **Shatter** | Smashing pictures apart into satisfying dots · Swarms of balls that snowball into chaos · Short levels you can retry instantly | Story, upgrade shops |
| **Snake** | Tension that rises as you grow and speed up · Split-second risk vs reward (gold gems fade) · One-key restart | Levels, power-up clutter |
| **Trail** | Outsmarting riders by stealing their space · One clear rule: touch a wall and you're out · Boost as a risky sprint you have to manage | Power-ups, weapons, unlocks |
| **Bounce** | A springy, weighty ball that feels good to roll and bounce · Every level teaches one new thing, then combines it with earlier ones · Generous checkpoints and instant respawn | Enemies you fight, timers that fail you |
| **Sudoku** | Pure logic: every puzzle has exactly one solution · A calm pace with no pressure (the timer is only a record) · Tools that help without solving it for you (notes, 3 hints, undo) | Lives, timed modes, ads for hints |
| **Spot Kick** | Mind games: read the lean, sell the dummy · Skill expressed in one swipe (placement, power, curl) · Five-kick drama, then sudden death | Full football matches, player stats |
| **Ping** | Rallies that build in speed and tension · Curving the ball as the skill that beats the CPU · A fair CPU that misjudges good shots | Doubles, tournament ladders |
| **Corral** | Carving up space under pressure · Risk of a fence snapping while it grows · Big payoffs for trapping sparks in tight pens | Shooting, free-roaming avatar |
| **Forehead** | Laughter with friends in the room · Zero setup: open, tilt, play · Short rounds | Accounts, online play |
| **Flaggle** | A daily ritual that's the same puzzle for everyone · Deduction from partial information (blur, color) · Shareable results | Unlimited replays of the daily |
| **Asteroids** | Momentum: drift, thrust and inertia · Clearing waves under rising pressure · Arcade-pure scoring | Upgrades, bosses |
| **Stack** | Timing a single tap · A tower that narrows with every mistake · Perfect streaks that win width back | Power-ups, currencies, unlockable skins |
| **Lumen** | Pure logic: every level has exactly one answer and needs every piece · The beam reacts the instant you place or turn a piece · Each level adds one idea (walls, fixed mirrors, fuses, splitters) | Timers, move limits, hints that solve it |
| **Putt** | One pull carries all the skill (aim and power) · Every hole teaches one new thing, the last one mixes them · Par as a personal challenge with instant hole retries | Trajectory previews, club upgrades |
| **Tether** | One hold carries all the skill (when to grab, when to let go) · A swing that feels good to master · Rising tension as anchors spread out, move and crumble | Power-ups, unlockable characters, trajectory previews |
| **Sonar** | Deduction from partial readings · Every board has exactly one answer, checked by a solver · A tight ping budget makes each ping count | Torpedoes, an opponent, random sonar errors, hints that solve it |
| **Shift** | Reading the gap: you always see far enough ahead to plan, and every pattern is checked to be passable · Snappy 0.1 s floor changes with buffered presses · A rising pace with close calls as the risk-reward | Jump or slide buttons, power-ups, coins, unlockable characters |
| **Swish** | One swipe carries all the skill: length sets the distance, direction sets the aim · A shot clock that keeps running, with swishes as the reward that buys time · The hoop backs away, then slides, as you score | Dribbling, full matches, player stats, trajectory previews |
| **Pipeline** | A daily ritual that's the same board for everyone · Pure logic: every board has exactly one answer, checked by a solver · Par as the personal challenge (fewest taps), the timer is only a record | Unlimited replays of the daily, move limits, hints that solve it |
| **Blackjack** | Every decision is yours against an honest shoe (rules printed, fair shuffle, reshuffle at the cut card) · Quick hands: bet, deal, decide, next · Learn by feedback: an optional coach names the book play after you act, never before | Side bets, insurance, a rigged or "streaky" deck, buying chips |
| **Poker** | Reading opponents: five CPU styles you can learn and exploit · CPUs judge only what they can see (simulated deals, never your cards) · A tournament arc of rising blinds, built for a big screen with a full hand history | Online play, buying chips, CPUs that peek or cheat |
| **Drift** | One input (steer) carries all the skill: holding a turn throws the slide · Risk vs reward: longer slides score more, leaving the tarmac loses the drift · Short three-lap runs you can restart instantly | Brakes, upgrades, opponents to crash into |
| **Kite** | A string that feels physical: you steer the kite by running, not directly · Wind that is always visible, never random · Two moods: a scored climb through storms, and a calm mode with no fail state | Power-ups, coins, unlockable kites |
| **Jigsaw** | Real photos of famous places, cut into classic tab-and-blank pieces · Pieces click together and lock into the frame, so progress always feels solid · Your own pace: progress saves itself and the timer is only a record | Rotated pieces, hints that place pieces, timed modes, made-up photos |
| **Flash Path** | Pure memory: watch once, trace from recall · Each round adds one thing (a turn, a decoy, a bigger grid) · 30-second runs and one-key restart | Hints, replaying the route on demand, power-ups |
| **Ricochet** | A daily ritual that's the same board for everyone · Pure logic: one verb (slide) and one rule (stop on the ring), with a solver-checked par that only one route reaches · Honest scoring: every slide counts, undo included | Unlimited replays of the daily, hints that solve it, move-preview lines |
| **Beacons** | Pure deduction with one answer, checked by a solver · Region colours carry the puzzle, so it reads at a glance · Taps mark cells ruled out, so the notes you'd jot on paper live on the board | Hints, auto-filled marks, a timer that pressures you |
| **Halves** | Three small rules that build long chains of logic · Amber disc against indigo ring: told apart by shape as well as colour · Live tallies of what each line still needs | Hints, auto-checking against the answer, symbols other than the two pieces |
| **Alibi** | Every clue visible from the start: the whole puzzle is on the table · One rule (innocent tells the truth, guilty lies) and a known guilty count · Hover a suspect to see who their statement is about | Hidden clues revealed over time, hints, multiple culprits per crime story |
| **Mosaic** | Pure deduction with one answer, checked by a line-propagation solver · Drag-to-fill and drag-to-cross with live row/column crosshair tracking · Curated pixel pictures and spoiler-free daily share grids | Auto-fill mistakes, lives that fail you, hints that reveal cells |
| **Flip** | One crisp rule: sandwich opponent discs to flip them · Three honest minimax CPU styles you can read and outplay (plus pass-and-play) · Amber disc vs indigo ring, with hover flip previews | Cheating or rubber-banding AI, power-ups, move-score cheats |
| **Dial** | Reading a friend's mind on a debate-sparking spectrum · Tactile semicircular dial with a dramatic shutter reveal · Zero setup: peek, hide, turn, reveal | Accounts, online rooms, countdown timers that rush the table |
