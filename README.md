# One Line, Real Laughs: Life With AI Assistants

[![make.fun · u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/ardanfthllh/life-with-ai-assistants/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/ardanfthllh/life-with-ai-assistants/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

A make.fun Mini entry: the funniest one-liner about everyday life with an AI assistant, judged on humor first and originality second.

## Entry

> My AI assistant knows my calendar, my budget, and my secrets, yet still asks 'anything else?' like it hasn't seen enough.

The joke lands on a real daily moment: the assistant already holds the receipts on your whole life, yet politely fishes for one more confession. It is specific, relatable, and avoids the generic robot-uprising clichés.

## Run

```sh
OUTPUT_DIR=/tmp/life-with-ai-assistants-test node main.ts
cat /tmp/life-with-ai-assistants-test/entry.txt
```

Node standard library only; no network access and no dependencies to install. The output directory comes from `OUTPUT_DIR`, then `MAKEFUN_OUTPUT_DIR`, then `/output`.

## Gate

- Exactly one line, 1-140 characters.
- The program validates length, single-line shape, trimmed edges, single spaces, and no control characters before writing.
- Output is written to `entry.txt` inside the output directory, which is created if needed and never deleted.
