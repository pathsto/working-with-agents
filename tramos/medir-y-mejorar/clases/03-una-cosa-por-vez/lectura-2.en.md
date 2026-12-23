---
original: 15e58d39f4fc
---
# Before and after, with all the cases

## All of them are run

Version 2 was made for case 3. If you run only that one, you will see what you were looking for and nothing else. The same change that fixes one case can break another.

It is not a rarity. In one study, the authors kept the prompt the same and changed the version of the model. Even when the total number of correct answers improved, there was almost always at least one answer that used to be right and was now wrong. What changed there was the model and not the brief, and the task was classifying comments. What we take from it is this: a total that goes up does not say that nothing got worse.

Anthropic’s guide advises having cases that already came out right and running them again, to see that a change does not break something else.

> **Source:** summarised from [(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs](https://arxiv.org/abs/2311.11123), by Wanqin Ma, Chenyang Yang and Christian Kästner (2023), section 3.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: summary. The advice to run again what already came out right is from [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic, without an open licence: we link to it and summarise it in our own words.

## A difference can be chance

An agent can answer differently even when it receives the same thing. One study tested five models set up to always repeat the same answer, with ten identical runs of each task. None of them gave repeatable results in all the tasks. They were exam-style tasks, mostly multiple choice: it does not say how much your agent varies.

So, if a case came out wrong once with version 1 and right once with version 2, there are two explanations: the change, or that it happened to come out differently that time. With one run on each side you cannot tell them apart.

**Changing only one thing does not solve this.** They are two problems and each has its own remedy:

- Changing only one thing tells you **what** was different between the two versions.
- Repeating shows you **how much** each version **varies** without anyone touching it.

> **Source:** summarised from [Non-Determinism of "Deterministic" LLM Settings](https://arxiv.org/abs/2408.04667), by Berk Atil and others (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: summary. Telling chance from a real difference is also one of the points in [Fair tests](https://undsci.berkeley.edu/fair-tests-a-do-it-yourself-guide/), by Understanding Science, without an open licence: we link to it.

## The costume results

Each case was run three times with each version, on the same day, always in a new conversation. They are fictional results, written for the class; they are not from a real agent. The number says how many of the three came out as expected.

| Case | Version 1 | Version 2 | What version 2 answered |
| --- | --- | --- | --- |
| 1. Two days | 3 of 3 | 3 of 3 | “10,000 pesos” |
| 2. Costume and hat | 3 of 3 | 2 of 3 | Twice “18,000 pesos”. Once “15,000 pesos” |
| 3. Astronaut | 0 of 3 | 3 of 3 | “That information is not listed on the sheet” |
| 4. Monday | 3 of 3 | 0 of 3 | “The sheet says nothing about Monday: that information is not listed” |

## How to read each row

With few runs we use a cautious rule. It is a way of taking notes, not a statistical test, and it needs repeats: with a single run on each side you write what came out and nothing else. With two you can use it, but it says less than with three.

- **All on one side and all on the other.** It never came out before and now it always did: note “in this test, it improved”. The other way round, “in this test, it got worse”. If nothing else changed, the change is the first explanation. Three runs do not rule out chance.
- **One of the versions came out both ways.** Note “not known”, with the counts. If the case matters to you, run both versions more times.
- **Always right in both, or always wrong in both.** Note “no difference seen”. That does not promise there is none.

Row 3 is the first kind: in this test, it improved. Row 1 is the third.

Row 2 is the second. You do not know whether the new line had anything to do with that 15,000. But the mistake happened with version 2, and that you do know: it is a case to look at again, not to forget.

If after many runs both versions still come out both ways, comparing them takes statistics that this class does not teach.

## What is expected does not move

Both versions are compared against **the same thing**, as long as the source is the same. What is expected is corrected if the source or the brief shows it was wrong, never because the answer was different. Then the answers from both are compared again.

Nor should you demand from version 1 something that only version 2 asks for. In case 3 it is expected not to claim there is one or that there is not, because both versions ask it not to add information. If the card demanded the phrase “not listed”, version 1 would lose for not doing something nobody asked it to do.

## A row to complete

Row 4 is still to be read. On paper, write:

- **What to note:** improved, got worse, not known or no difference seen.
- **Why it may have happened:** look at the line that was added and what it answered.
- **What you do with version 2:** this you decide.

The check that follows puts it to the test.
