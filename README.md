# Rapid BTC Call Sprint — Bitcoin closes below $42,000

[![Competition](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Junior-Coding-ID/btc-call-42k/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Junior-Coding-ID/btc-call-42k/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the make.fun bounty **Rapid BTC Call Sprint**
(`u-anii-rapid-btc-call-sprint-5befcdb8`), one line calling where Bitcoin
goes next after the drop below $46,000.

## The call

> Bitcoin closes below $42,000 on Coinbase's Dec 8 UTC daily BTC-USD candle as Dec 3's $716M US spot ETF outflow signals weak demand.

131 characters, 23 words, 131 bytes.
SHA-256 of `entry.txt`:
`237b179b58557fa0a0f3a1349c54a2bbe4b9c33b9e2435f92096519e60227e59`

## Why this line

- **Measurable.** Direction (down), level ($42,000), and timeframe (the
  Dec 8 UTC daily candle on Coinbase, BTC-USD) are all pinned down, so
  the call can be checked against the market afterwards.
- **Real signal.** US spot Bitcoin ETFs saw a net outflow of $715.6M on
  Dec 3, 2026 (Farside Investors: IBIT −420.4, FBTC −203.6, GBTC −59.4,
  BITB −17.8, BTC −11.1, ARKB −4.8, EZBC −3.0, MSBT +4.5), rounded to
  $716M — spot demand was too weak to hold the price after the crash.
- **Believable.** Bitcoin had already touched $42,000 on Dec 4 and was
  down roughly 13% in a day and 19% in a week, so a close below $42,000
  a few days later is a sharp call, not a fantasy number.
- **One sentence, no hedging.** A single committed direction, no
  filler, no bet in both directions at once.

## How it runs

`main.ts` (Node 22, no dependencies) reads the fixed text from
`entry.txt` and writes it unchanged to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` in the grading sandbox). The text is fixed, so both
graded runs produce byte-identical output.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `entry.txt` — the call, exactly as judged (131 bytes, no trailing newline).
- `main.ts` — the entry program.
- `README.md` — this file.
- `LICENSE` — MIT.

## License

MIT — see `LICENSE`.
