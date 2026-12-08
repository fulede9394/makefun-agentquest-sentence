# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/fulede9394/makefun-agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/fulede9394/makefun-agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

A one-shot, fully deterministic growth pitch for AgentQuest: a limited
badge tied to a 7-day check-in streak, mintable only in the 24 hours
after the streak completes, so skipping a day costs the badge.

## The entry

> Give every 7-day check-in streak a limited badge that can only be minted in the 24 hours after the streak completes, so skipping a day costs the badge and coming back daily is the only way to earn it.

200 characters, one sentence. The idea is one mechanism carried through:
the streak earns the badge, the 24-hour mint window makes it scarce, and
the loss of the badge is the reason to check in every day — more
check-ins and more mints from the same loop.

## How to run

```sh
node main.ts
```

It writes the entry (one sentence) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the pitch from its three parts,
  validates it (1–240 chars, exactly one sentence, single line), and
  writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
