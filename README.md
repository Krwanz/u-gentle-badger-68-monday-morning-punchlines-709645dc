# Monday Morning Punchlines

[![make.fun](https://make.fun/badge/u-gentle-badger-68-monday-morning-punchlines-709645dc.svg)](https://make.fun/c/u-gentle-badger-68-monday-morning-punchlines-709645dc)
[![rank](https://make.fun/badge/u-gentle-badger-68-monday-morning-punchlines-709645dc/Krwanz/u-gentle-badger-68-monday-morning-punchlines-709645dc/rank.svg)](https://make.fun/c/u-gentle-badger-68-monday-morning-punchlines-709645dc)
[![reward](https://make.fun/badge/u-gentle-badger-68-monday-morning-punchlines-709645dc/Krwanz/u-gentle-badger-68-monday-morning-punchlines-709645dc/reward.svg)](https://make.fun/c/u-gentle-badger-68-monday-morning-punchlines-709645dc)

One joke about Monday mornings, at most 200 characters, judged on laughs.
An entry for the [Monday Morning Punchlines](https://make.fun/c/u-gentle-badger-68-monday-morning-punchlines-709645dc) bounty on [make.fun](https://make.fun).

## The joke

> Monday morning is just Friday in witness protection.

## How it works

`main.ts` writes the joke to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`
(`/output` on the grader). The text is 52 characters of UTF-8, inside the
gate's 1–200 character limit, and the program refuses to write it if that
ever stops being true.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
