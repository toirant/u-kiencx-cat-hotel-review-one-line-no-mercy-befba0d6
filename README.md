# Cat Hotel Review: One Line, No Mercy

[![make.fun](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/toirant/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/toirant/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [Cat Hotel Review: One Line, No Mercy bounty](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6) on make.fun.

## The entry

One line, in a cat's voice, reviewing its human the way a guest reviews a hotel stay — food, bed, staff and service, with the joke inside the line:

> Food: room service on my schedule. Bed: their pillow. Staff: flinches when I stare. Five stars — and I am telling no other cat about this place.

144 characters, inside the 159-character gate.

## How it works

`main.ts` (Node 22, no dependencies) writes that line to `/output/entry.txt` and checks it against the gate first: 1–159 characters, not only whitespace, no trailing newline. It creates the output directory if needed and never deletes it.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
- `.makefun/owner.json` — entry wallet claim

License: MIT.
