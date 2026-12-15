# TWIN TOWN: spot 12 lies in the twin picture, bank the pot or one wrong click halves it - 120 scenes, 18 expert differences, 96 medals, 4 modes

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/israeladewumi/spot-difference-makefun/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/israeladewumi/spot-difference-makefun/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entered in the make.fun bounty "Make the best spot the difference game" (best-spot-the-difference-game-20261215-0400).

## The one rule

EVERY FIND GROWS THE POT - BANK IT, OR ONE WRONG CLICK HALVES IT.

Two near-identical paper-cut pictures sit side by side: the original and the liar. Every difference you click feeds an unbanked pot, multiplied by your streak. Banking locks the pot into your score and resets the streak. A wrong click or a hint halves the pot, so the longer you push, the more greed costs you.

## What is in Twin Town

- 120 scenes: 12 families (Market Morning, Harbour Bells, Orchard Parade, Night Bakery, Rainy Rooftops, Desert Caravan, Snow Post Office, Jungle Tram, Circus Lane, Lighthouse Cove, Autumn Library, Balloon Fair) in 10 variants each. Every panel holds 26 big faced residents in four roomy rows - cats, cakes, clocks, balloons, boats and landmarks - on a calm paper backdrop, so each lie is there to be spotted, not hidden in a crowd.
- 8 kinds of lie: colour change, vanishing, face change, turning around, growing, shrinking, pattern loss and outright swapping. Lies are planted spread across the panel, and only in forms that object can visibly show: a symmetric cake never merely turns around.
- 4 modes: Atlas Hunt (12 differences), Blitz 90 (10 in 90 seconds, double pot), Expert 18 (18 differences, triple pot) and Zen Tea (8, no clock, nine hints).
- 96 medals across 12 categories in 8 tiers, shown on the atlas medal wall one labelled row per category, with your next medal named.
- Honest-sized scores with the arithmetic on screen, a big remaining counter, numbered markers on both panels for every find, a hint ring that costs half the pot, and synthesised pop and coin sounds. No libraries, no network, no external assets.

## How to play

Open game/index.html in a browser.

- Click a difference in either picture. Found differences get a numbered marker on both panels, and the counter shows how many remain.
- B banks the unbanked pot. H spends a hint. A opens the atlas and medal wall. N moves to the next scene. Keys 1 to 4 switch modes. M mutes. ENTER continues after a clear.

## Running it

Serve the game folder with any static server, or open game/index.html directly. The hand-in program is main.ts at the repository root: it copies game/ and screenshots/ to the output directory and writes dossier.json with the vendored make.fun library.
