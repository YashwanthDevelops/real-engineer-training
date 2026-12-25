# Real Engineer Workflow

## Play the 28-day challenge

Download the [project ZIP](https://github.com/YashwanthDevelops/real-engineer-workflow/archive/refs/heads/main.zip), extract it and open **index.html** beside **cards.js** in Edge. Keep the folder in place. Progress lives in this browser and can disappear if you move files or clear browser data. Copy important notes elsewhere.

Spend 10 minutes predicting, 30–75 minutes experimenting with Codex, 15–25 minutes testing and 5–10 minutes explaining. Use disposable copies for experiments. Bring this prompt to Codex each day.

> Read today's mission in cards.js. Ask me for a prediction in plain English. Wait for my answer. Give me one small experiment at a time and handle the coding. Ask me to trace the result before revealing the answer. Finish with a new example that checks whether I understood it.

| Days | Skill | Boss challenge |
| --- | --- | --- |
| 1–7 | Follow data through the trainer | Diagnose missing progress |
| 8–14 | Grill, specify, delegate and test | Compare two workflows |
| 15–21 | Design and debug a local sync mock | Recover from a lost reply |
| 22–28 | Review architecture and rehearse releases | Lead a feature from idea to rollback |

Stars mark checkpoints. Complete a mission when you can explain evidence without AI. Two optional challenges follow day 28. The trainer presents exercises. You and Codex build the mock and perform the experiments separately.

**Calendar note** — The 90 practice cards were created in December 2026. Their Git author dates were deliberately backdated to May 18–August 15, 2026 for the contribution calendar. The committer dates record actual creation. These dates do not represent study sessions or completed work.

## Starting point

I can already ship apps with AI. My goal is to explain how they work, spot weak design decisions and verify that changes actually solve the problem.

## My baseline

In Codex I use Matt Pocock's skills and PStack. I start with grill-me, write a PRD and spec, create tickets, then let AI implement each ticket. I test the app manually and ask AI to fix bugs.

The first change to try is to predict what could go wrong **before** implementation. That gives me a way to check the result independently.

## How I practice

I spend 1–2 hours per session on small experiments and one evolving app. AI can write the code. I need to follow the data, explain decisions in plain English and show evidence that the feature works.

1. **Learn** — Trace one user action from the screen to storage and back. Predict what happens if a step fails.
2. **Collaborate** — Compare two designs with AI. Pick one and explain the trade-off.
3. **Delegate** — Give Codex a ticket with acceptance tests. Inspect the change and try to break it.

## First experiment — The double click

Imagine clicking Save twice because the app feels slow. How many records should appear? What if the server saved the first request but the response never reached the browser?

Try the same ticket twice from the same starting code. Use my baseline first. On the second run, ask Codex to map the request and discuss failure cases before coding. Keep the model, time budget and final checks the same.

| Check | Expected result |
| --- | --- |
| Save once | One record appears after refresh |
| Send the same save twice simultaneously | Only one record is stored |
| Retry after losing the response | The original record is returned |
| Intentionally save two separate entries with identical text | Both entries survive |

Record time, cost if available, failed checks, manual fixes and whether I can explain why the solution works. A single comparison suggests what to try next. Repeat on other tickets before adopting a workflow.

## Session notes

For each session, record the date, ticket, prediction, evidence, what surprised me and one thing to try next. Use real examples and leave out credentials and private project data.
