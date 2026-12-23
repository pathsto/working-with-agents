---
original: af4e547de4f5
---
# How far a table goes

## Three of three is not always

Imagine an agent that gets a certain row right three out of every four times. It fails quite a lot. If you run it three times, how much can it mislead you?

Getting all three right is 0.75 × 0.75 × 0.75, a little over 0.42. In other words, **about four out of every ten times you do this test you will see three of three** and think that row is solved. The sum assumes that each round is independent of the others and that the agent does not change, and it does not say how much yours fails. It says that three of three does not rule out an agent that fails one time in four.

More rounds help: with ten, that same agent would get ten of ten about six times in every hundred. It never reaches zero.

> **Source:** the example of 75% over three attempts comes from [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic, where it explains the *pass^k* measure, without an open licence: we link to it and summarise it in our own words. The sum with ten rounds is this class’s own.

And that is within one row. Of the requests that are not in the table you saw nothing. The coats row shows what happens when **the time** is missing from **that** message; for one with no place, you do not know. Adding rounds does not fix that: it takes rows.

| If you are asking… | Add |
| --- | --- |
| Does what came out right always come out right? | Rounds |
| What happens with another kind of request? | Rows |
| Was it because of what I changed? | Both versions again, with a single difference |

## The conclusion, in four lines

At the foot of the table goes what can be said. With the radio station’s results:

> **What was run:** three requests, three times with each version, on 2 March, with the same agent.
>
> **What was seen:** version 2 always said that the time of the pruning talk did not match, which version 1 never did. One time in three, version 2 kept quiet about the missing time for the coats. For the dance, no difference is seen.
>
> **What is not known:** whether that failure is because of the new line, and what it does with requests other than these three.
>
> **What is decided:** version 2 is used. Before each announcement is read, a person checks that all four pieces of information are there.

There are no percentages: they are three requests chosen by hand. Nor does it say “it works”. And the decision names who checks what, because the table does not replace the review.

## The table is used again

Keep the table with the whole brief for each version. It is run again when something changes: the brief, the agent or the station’s rules. And it grows with what happens. If an announcement comes out wrong one Tuesday, that request is the next row.

## To take away

- Before judging the agent, test the table: a bad answer that sounds good and a good one put another way, in each row.
- The second attempt changes only one thing, aimed at something you saw, and runs all the rows.
- Do not use a row as an example in the brief: afterwards you do not know whether it understood or copied.
- Three rows show mistakes; they do not prove that the brief always works. The conclusion says what was run, what was seen, what is not known and who reviews.

## Decide it on your own

The following week someone puts together version 3: it is version 2 plus “Before handing it in, check that all four pieces of information are there”. They run the three rows, three times with each version, on the same day. Version 2 repeats its numbers: 3, 2 and 3. Version 3 comes out 3, 3 and 3. At the station someone proposes: “Nine of nine. From tomorrow the announcements are read on air without anyone reviewing them”.

On paper: how many things version 3 changed, what you note in each row, what you answer to the proposal and which row you would add. With your paper ready, go on to the check.
