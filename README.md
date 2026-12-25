# Agent Memory Lab

![A long chat is cut, summarised or searched, and the agent knows only what fits](docs/cover.jpg)

**[Open the lab](https://chhavi-gg.github.io/agent-memory-lab/)**

An AI model remembers nothing by itself. Each time, it reads only what fits in its context window. Make the window smaller here and watch what the agent forgets.

![The page, with the memory slider, three methods and four questions](docs/page.jpg)

## Things to try

1. Choose **Drop the oldest** and shrink the memory. It forgets the peanut allergy, then still sounds confident about the train.
2. Switch to **Keep a summary**. The allergy is back, but the door code is gone. Summaries lose exact details.
3. Switch to **Look it up**. The door code is back, but it misses the allergy, because "satay" and "peanut" are different words.

None of the three is best. Real agents often mix them: keep recent messages, summarise older ones, and store must-know facts separately.

## How it works

[memory.js](memory.js) is the whole idea in one short file. There is no AI on the page: simple rules show what would fit, and the summaries were written in advance. Token counts are estimates, at about four letters each.

## Run it yourself

```bash
python -m http.server
```

Open http://localhost:8000. To check your changes, run `node --test`.

[MIT licence](LICENSE)
