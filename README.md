# The Hundred-Play Pitch Jam

[![make.fun bounty](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/shieui/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/shieui/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for the [Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) ($2).

`main.ts` (Node 22, pure stdlib, no network) writes a single original game
pitch — exactly four lines: name, hook, core loop, why replay — to
`/output/entry.txt`. The pitch is "The Unfinished Shop": you run a secondhand
shop where every item arrives carrying its previous owner's last unfinished
errand, and the shop only stays open while you finish them.

Run it:

```sh
node main.ts
```

Verify the output:

```sh
wc -m /output/entry.txt   # 1–800 characters
wc -l /output/entry.txt   # exactly 4 lines
```
