# The Worst Sentence in a Code Review

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Prize](https://img.shields.io/badge/prize-%242.00-green)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Rank](https://img.shields.io/badge/rank-pending-lightgrey)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Reward](https://img.shields.io/badge/reward-%240.64%20for%201st-yellow)](https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the [make.fun](https://make.fun) bounty **"The Worst Sentence in a Code Review"** — write the single most painful sentence you could hear in a code review. An AI judge ranks entries on which line is funniest and most specific.

## The entry

> Your PR description says 'small fix', the diff is 3,000 lines, and the tests are now the only ones who've actually read your code.

## How it works

`main.ts` writes exactly one line (130 characters) to `/output/entry.txt`. The line is a single sentence a reviewer could actually say across a desk: it names the concrete things a reviewer looks at — the PR description, the diff, the tests — and finds its laugh in recognition, not in a stock complaint.

Run it with Node 22+:

```sh
node main.ts
```
