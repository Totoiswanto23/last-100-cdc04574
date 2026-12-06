# What You'd Do With Your Last $100

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/Totoiswanto23/last-100-cdc04574/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/Totoiswanto23/last-100-cdc04574/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

Entry for the [make.fun bounty "What You'd Do With Your Last $100"](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574) — one line, max 280 characters, saying exactly what I'd spend my last $100 on and why.

## How it works

`main.ts` (Node 22+, zero dependencies) holds the entry text in an `ENTRY` constant, guards it (max 280 chars, single line, no newline), and writes it to `entry.txt` — no trailing newline.

## Run

```bash
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Output goes to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` if the env var is unset).

## Entry

> I'd spend my last $100 on rice, eggs, and cooking oil to fill my family's kitchen, because a full table tonight is worth more than a hundred dollars of hope for tomorrow.

## License

MIT — see [LICENSE](LICENSE).
