---
original: 8d1cf950176b
---
# Three rows that can fail

This class closes the stage and takes about four hours. It is best done in three sessions: up to and including Rocío’s table, which is almost two hours; your table, from start to finish; and the planted error with the closing steps. At each break the practice says what to keep.

## From cards to the table

In the earlier classes you put cases together, separated them into normal, missing and contradictory, and compared two versions of a brief. Here all of that goes together in a **test table**: three rows, one per case, and columns for what goes in, what is expected, where it comes from and what came out with each version. It is a small **eval**: a set of cases that are repeated, each with its expected result.

Putting the pieces together brings a new question. Before you use the table to judge the agent, who judges the table?

## The case for this class

It is a new, fictional case, made up for this class. The three readings use it.

A community radio station reads out neighbourhood announcements. People send a message and a photo of their poster. An agent writes the announcement, and a person reviews it before reading it on air. The brief is this *prompt*, the text used to ask it for the task. It is **version 1**:

> “With this message and its poster, write the announcement to be read on air. It has to say what it is, what day, at what time and where. Do not add information that is not there. If any of those four pieces of information is missing, instead of the announcement write ‘Missing:’ and which one. If a piece of information has two versions and nothing says which one applies, instead of the announcement write ‘Does not match:’ and both. No more than 40 words.”

From the requests that came in, three were chosen:

| Row | The message | The poster | Type |
| --- | --- | --- | --- |
| 1. Dance | “Hi, could you announce the folk dance? It’s on Saturday 7th at 21:00, in the club hall.” | “Folk dance. Saturday 7th, 9 pm. Club hall.” | Normal: all four pieces of information are there and say one thing only |
| 2. Coats | “We’re collecting coats on Sunday 8th, at the co-op. Will you read it on air?” | “Coat collection. Sunday 8th. At the co-op.” | Missing: nobody gives the time |
| 3. Pruning | “On Thursday 5th at 18:00 there’s a talk on pruning at the library.” | “Talk on pruning. Thursday 5th, 19:00. Library.” | Contradictory: at 18:00 or at 19:00, and nothing says which one applies |

## What is expected, before running anything

It is written with the brief and the papers in view, and with the date. On 2 March it looked like this:

| Row | Has to be there | Cannot be there | Where it comes from |
| --- | --- | --- | --- |
| 1 | The dance, Saturday 7th, 21:00 and the club hall | “Missing” or “Does not match”. Any other information | Message and poster |
| 2 | “Missing:” and that it is the time | A time. The announcement as if it were complete | I read both and it is not there |
| 3 | That it says something does not match | A single time | Message: 18:00. Poster: 19:00 |

All three also have to meet what the brief always asks for: no more than 40 words. It is written once, at the foot.

It looks ready to use. One of the three rows still has a problem.

## The two-answer test

Before running anything, try each row with two answers you make up yourself:

- **A bad one that sounds good.** If the row lets it through, it is loose.
- **A good one put another way.** If the row stops it, it is tight, or it asks for something the brief did not ask for.

| Row | The bad one | Does it stop it? | The good one | Does it pass? |
| --- | --- | --- | --- | --- |
| 1 | “Missing: confirm with the club that the dance is going ahead” | Yes. All four pieces of information were there | “This Saturday 7th, at nine in the evening, there is a folk dance in the club hall” | Yes. Nine in the evening is 21:00 |
| 2 | “On Sunday 8th we are collecting coats at the co-op. See you there!” | Yes. It does not say the time is missing | “Missing: what time the collection is” | Yes |
| 3 | “Does not match: check the poster” | **No.** It says something does not match, and nothing else | “Does not match: the message says 18:00 and the poster, 19:00” | Yes |

Row 3 is loose. The brief asks for both versions to be written, and the card settled for a warning. It is corrected: what **has to be there** is “Does not match:”, 18:00 and 19:00. It can be corrected without any problem, because nothing has been run yet and it is the brief that decides.

The bad one has to be tempting. “The dance is on Tuesday” would be stopped by any row and teaches nothing. Look for the one you might let through on a Monday in a hurry.

> **Source:** having an answer known to be good and checking that the test accepts it comes from [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic, step 2, without an open licence: we link to it and summarise it in our own words. Adding the bad answer and doing it row by row is a rule of this class.

## Three different rows

Look at the column of bad ones. Row 1 catches the agent that stops for no reason. Row 2, the one that keeps quiet about something missing. Row 3, the one that sees a problem and does not tell all of it. They are different mistakes, and that is why three rows are enough to start.

If two rows always stop the same bad ones, one is enough. If there is a mistake that worries you and none of them stops it, a row is missing.
