# Agent Memory Lab

![Four ways to help an AI remember: send everything, keep the recent part, write a summary, save key facts](docs/cover.jpg)

**[Open the lab](https://chhavi-gg.github.io/agent-memory-lab/)**

You gave a shop's AI your order number. Five minutes later it asks for it again. Why?

An AI model starts from zero for every reply. It only knows what the app sends it. This lab shows that in four small steps.

![The lab: four methods, what the AI is sent and what it can still answer](docs/page.jpg)

## The four steps

1. **The problem.** Read the chat and guess what went wrong.
2. **What the AI saw.** Move a slider to send more of the chat, until it finds the number.
3. **Four ways to fix it.** Compare what each one remembers and how much the AI has to read.
4. **Which one to use.** One chart for planning your own.

| Method | Order number | What went wrong | Colour | Delivery day | Long chats |
| --- | --- | --- | --- | --- | --- |
| Send everything | Yes | Yes | Yes | Yes | Slow and expensive |
| Keep the last few | No | No | No | Yes | Cheap |
| Write a summary | No | Yes | No | Yes | Cheap |
| Save key facts | Yes | Yes | No | Yes | Cheap |

No single one is best, so good helpers mix them.

## How it works

This is a simulation. The shop is made up and no AI runs on the page. [memory.js](memory.js) decides what is sent, and an answer counts only if its detail was in there. The summary and the key facts were written by hand. For a long chat, the word count assumes messages as long as these ones.

## Run it yourself

```bash
python -m http.server
```

Open http://localhost:8000. To check your changes, run `node --test`.

The icons are from Microsoft's Fluent set. See [img/LICENSE.txt](img/LICENSE.txt).

[MIT licence](LICENSE)
