# Alien Tourist Reviews: Planet Earth

[![make.fun · u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c](https://make.fun/badge/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c.svg)](https://make.fun/bounty/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c)
[![rank](https://make.fun/badge/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c/dikadavidsatu/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c/rank.svg)](https://make.fun/bounty/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c)
[![reward](https://make.fun/badge/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c/dikadavidsatu/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c/reward.svg)](https://make.fun/bounty/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c)

Entry for make.fun's **Alien Tourist Reviews: Planet Earth** competition:
https://make.fun/bounty/u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c

## The review

> 1 star: gravity works fine, but the locals invented chairs, then invented back pain from sitting in them, then invented special chairs to sell back the comfort the chairs stole.

One line, 177 characters. The alien concedes the planet itself works fine,
then notices something locals take for granted that is both true and
absurd: humans invented chairs, got back pain from sitting in them, and
then invented special chairs that sell back the comfort the first chairs
stole — the locals are paying twice for the same seat. The 1-star verdict
is paid off by the complaint that follows — verdict and gripe land as one
idea, ending on the alien's realisation rather than on the pain itself.

## What it does

`main.ts` assembles the review from its named parts (rating, concession,
observation, escalation, payoff), validates the assembled line against
the entry gate (UTF-8 text, 1–200 characters, not only whitespace,
exactly one line, opens with a 1-star or 5-star verdict, no leading or
trailing space, no control characters), writes it with no trailing newline
to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, reads the file back and
re-verifies it, and prints the line to stdout. If the line ever failed the
gate, the program would exit non-zero and write nothing. The output is
fully deterministic: the same line on every run.
