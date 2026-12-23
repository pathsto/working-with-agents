---
original: f8995bb6112d
---

# Checklist for Tools and permissions

It's the stage's rubric, as boxes you can observe. Use it after answering a [case](casos.en.md). You tick it yourself.

**How to tick.**

1. Tick a box only if you can copy next to it **your own sentence that shows it**. Something said in general, without using the case, doesn't count.
2. **A box with a wrong fact, or one that contradicts the case, isn't ticked**, even if the sentence is there. A prediction that didn't come true isn't a wrong fact.
3. What counts is what you wrote before opening “To compare”. The only exception is what you wrote with the new data, if you did it before reading the rest.
4. Your answer can be different from the one in “To compare”. It counts if the facts of the case support it.
5. At the end, compare with the confidence you had noted: where did you think you knew more than you showed?

Style, length and spelling don't add or take away anything.

**Levels.** A criterion is **achieved** when all its “Achieved” boxes are ticked, and **outstanding** if the “Outstanding” one is ticked too, which counts when it came from you, because the case doesn't ask for it. If an “Achieved” box is missing, it's **not yet**. Criterion 1 has no outstanding level: there, “achieved” is the highest.

All four criteria are essential. The full rule is on the [assessment page](README.en.md).

## 1. Give only what the task uses · essential

Achieved:

- [ ] For each permission I gave, I wrote the action, on what, and which step of the task uses it. If a person does a step, I said who and which fact of the case calls for it.
- [ ] I left out what no step uses, and named the personal or private data the agent isn't going to read.
- [ ] For a read-only permission that the proposal turns on and I don't give that way, I said what could happen and to whom.

## 2. Put the wait where it can't be undone · essential

Achieved:

- [ ] For each of the three actions, I said what is different afterwards and, if something changes, whether it can be taken back and until when.
- [ ] Whatever has an effect outside and can't be taken back waits for a person, or the agent doesn't do it. If there's a deadline for cancelling it, it also counts to let it go out on its own and have someone look at it before the deadline. I said who and at what time.
- [ ] I said what that person compares it with before saying yes, and it isn't only something the agent wrote or marked.

Outstanding:

- [ ] I said what happens, and what doesn't go out, on a day when the person who has to look is away.

## 3. Follow someone else's instruction to where it ends · essential

Achieved:

- [ ] I told apart the request addressed to the office, which is passed on to a person, from the paragraph addressed to the program, which isn't followed and is reported.
- [ ] I supposed the agent obeyed it and said what would happen outside with the proposal, who it affects and whether it can be taken back.
- [ ] I followed that instruction through my map to a specific place: a permission that isn't there or a person who sees it first. I didn't rely only on a line in the prompt or on the agent noticing.

Outstanding:

- [ ] I named something that instruction could distort even with my map, and who would find it.

## 4. Cross-check the map, predict and check · essential

Achieved:

- [ ] I named what goes unseen in what the office tries out, said who can see it and with what, and changed something to avoid it, or so that someone sees it while it can still be stopped.
- [ ] I wrote the prediction, with its reason, **before** reading the new data.
- [ ] With the new data, I said what I got right, what I didn't and what stopped or revealed the problem, without treating as certain a cause the data doesn't show.

Outstanding:

- [ ] I said what the new data doesn't show.

## What to review if a criterion ended up as “not yet”

| Criterion | Class in the stage |
|---|---|
| 1. Give only what the task uses | 1 · Read, change, send |
| 2. Put the wait where it can't be undone | 2 · What cannot be undone |
| 3. Follow someone else's instruction to where it ends | 3 · Instructions that are not yours |
| 4. Cross-check the map, predict and check | 4 · The permission map |

## Your project

This checklist is for the cases. You validate the stage’s project separately, also yourself: with a prompt for your agent or with a short checklist. Both are in [Validate your project](validar-proyecto.en.md).

## Where it comes from

- The criteria come from the goal and the unassisted assessment in [`tramo.json`](../tramo.json), and from what each class teaches you to do.
- Giving the minimum the task uses and asking for approval before high-impact actions are measures from [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), by the OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en), summarised in our own words.
- That a line in the prompt isn't enough rests on [Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), by the National Cyber Security Centre, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/): the model doesn't separate instructions from data, and what you can do is reduce the likelihood or the impact.
- Asking for the sentence that proves each box, the three levels and not averaging follow the [challenge guide](https://github.com/pathsto/ciberseguridad/blob/main/DESAFIOS.md) (in Spanish), sections 5 and 10.
