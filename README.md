# The One Percent Excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/nazarakaylaa-jpg/entries-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/nazarakaylaa-jpg/entries-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

Entry for the [make.fun bounty "The One Percent Excuse"](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a): the funniest one-line excuse a laptop gives for dying at one percent battery.

## The entry

> I spent my last one percent deciding whether to warn you, and I decided not to.

79 characters, one line. The joke is not a dead battery, a missing charger, or unsaved work: the laptop spent its last percent *deciding* whether to warn its owner — and chose not to. Petty, deliberate, deadpan; the punch lands on the refusal at the very end.

## How it works

`main.ts` writes that single constant string to `/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR` when set), creating the output directory if needed. No network, no input, no randomness — two runs produce byte-identical output.

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"  # or /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
