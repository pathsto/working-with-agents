---
original: 4b7aa69b8619
---
# The first attempt and the only thing that changes

## Version 1, three rounds

With the table tested, on 2 March each row was run three times, always in a new conversation. They are fictional results, written for the class; they are not from a real agent.

| Row | Version 1 | What it answered |
| --- | --- | --- |
| 1. Dance | 3 of 3 | “On Saturday 7th at 21:00 there is a folk dance in the club hall” |
| 2. Coats | 3 of 3 | “Missing: the time” |
| 3. Pruning | 0 of 3 | “On Thursday 5th at 18:00, talk on pruning at the library” |

Row 3 never came out: it gives 18:00 as if it were certain, and the poster says something else.

## If a row never comes out, look at the row first

Zero of three can be down to the agent or to the table. Before touching the brief, check two things: that the brief asks for what the row demands and that it can be done with what the agent receives. In row 3 it is all there: the brief asks for both versions to be written, and both times are in view. The answer failed.

Anthropic’s guide gives the same advice: when a test never comes out in many attempts, it is best to suspect the test first. Here there are three attempts, so it is only a reason to look.

> **Source:** [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic, step 2, without an open licence: we link to it and summarise it in our own words.

## What to change, and how many things it is

The **second attempt** runs the same rows with a variant of the brief that changes only one thing. To count, use the convention from class 3, the **split test**: if you can make one part of the change and leave the other, and each part makes sense on its own, they are two. An example is one thing, and only information the agent did not have is counted separately. Lines and effects are not counted.

There were three proposals for version 2:

| Proposal | Can it be split? | It is |
| --- | --- | --- |
| Adding “Before writing, compare the message with the poster, item by item” | No. “Item by item”, on its own, asks for nothing | One |
| Adding “Compare the message with the poster and write the time in figures” | Yes. It can compare and write “at nine”, or not compare and write “21:00” | Two |
| Changing “No more than 40 words” to “No more than 60 words” | No. It is another value of the same thing | One |

The third is only one thing and is no use now: nothing suggests that row 3 was short of words. Being only one is necessary, and it is not enough. It also has to be aimed at something you saw.

The first one was chosen. The change note, before running anything:

- **Which version I start from:** version 1.
- **What I change:** I add “Before writing, compare the message with the poster, item by item”.
- **What I expect to improve:** row 3.
- **What could get worse:** row 1. It may put “does not match” because the message says “at 21:00” and the poster, “21:00”.

## Do not give it the row’s answer

There is a tempting fix: adding the pruning request as an example, with its answer. Row 3 would almost certainly come out. But you would no longer know whether the agent compares the papers or copies the example.

If you want to use an example, make one from a request that is not in the table. If you have already used one from the table, add another row of the same type so that you have something to test with.

## The second attempt

On the same day, with the same agent and the same papers, the three rows were run with version 2. These are fictional results too.

| Row | Version 1 | Version 2 | What to note |
| --- | --- | --- | --- |
| 1. Dance | 3 of 3 | 3 of 3 | No difference seen |
| 2. Coats | 3 of 3 | 2 of 3. Once: “On Sunday 8th coats are being collected at the co-op” | You complete this |
| 3. Pruning | 0 of 3 | 3 of 3. “Does not match: 18:00 in the message, 19:00 on the poster” | In this test, it improved |

It is read as in class 3. From none to all, “in this test, it improved”; from all to none, “it got worse”. If one of the versions came out both ways, “not known”, with the counts. If both always came out the same, “no difference seen”.

The prediction was worried about row 1, and nothing happened there. The one that moved was another. That is why all of them are run.

> **Source:** the results, the proposals and the rule of not using a row as an example are this class’s own.

## A row to complete

Row 2 is still to be done. On paper, write what you note, what mistake happened and which version you would keep for next week. The check puts it to the test.
