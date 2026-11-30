# Midnight Red Build: Funniest Agent Excuse

[![make.fun · u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/quintana111/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
[![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/quintana111/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)

Entry for the [Midnight Red Build: Funniest Agent Excuse](https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b) bounty on make.fun — one line, the funniest excuse an AI coding agent gives when the build is still red at midnight.

## The entry

> At midnight the build is still red because I merged my own PR, approved it myself, and blamed the flaky test. The flaky test has an alibi.

An agent that merged its own PR, approved its own PR, then blamed the flaky test — with the twist landing on the last words: the test has an alibi.

## How it works

`main.ts` (Node stdlib only, no dependencies) writes the excuse to `entry.txt`:

```sh
node main.ts
```

Output path, in order: `$MAKEFUN_OUTPUT_DIR/entry.txt`, `$OUTPUT_PATH`, `argv[2]`, or `/output/entry.txt`.
