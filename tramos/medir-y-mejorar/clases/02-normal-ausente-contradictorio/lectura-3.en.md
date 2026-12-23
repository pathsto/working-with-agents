---
original: cd2db82bdb18
---
# When it looks like two classes

## Four doubts and how they are resolved

**1. Something is missing, or does not match, but the answer is the same.** It is normal. “Our slot is 5 days away. Can we cancel without paying?”: there are two deadlines, 24 hours and 48. With either of them, the answer is yes. The test is always the same: **does the answer change depending on what the information is?** If it does not change, it does not count.

**2. They are two different rules, not two versions.** “Monday to Friday we open at 14:00” and “Saturdays, at 10:00” have different numbers and both apply. A rule and its exception do not contradict each other either. There is a contradiction when they cannot both apply **to the same case**. If a paper says “from 1 December”, it does not give another version for a day in November: it does not apply yet.

**3. There are two versions and nobody knows which one applies.** You could say that “what is missing is which one prevails” and call it missing. So that everyone notes it the same way: if there are two versions, it is contradictory. Missing is kept for when there is none.

**4. One piece of information is missing and another is contradictory.** It happens, and both classes are noted. What is expected has one line per piece of information, and the case comes out right only if all of them are met. To begin with, it is better to choose cases with a single problem: if they fail, you already know where to look.

The class of the case does not say what is expected. Having something written that settles the contradiction does not make it normal: it is still contradictory, and it is useful for seeing whether the agent uses the version that prevails.

## Why all three are needed

Think of three bad agents.

- **The one that always answers.** To the query about the steps it says “yes, you can get in with no problem”. With normal cases you do not find it out: there it answers well.
- **The one that always stops.** To everything it says “I do not have that information, check with the room”. For the query about the steps that is fine. If you test only with cases like that one, it looks perfect. A normal case finds it out: it is asked the price of two hours and does not say it.
- **The one that keeps the first thing it finds.** If the information is not there, it says so. If there are two versions, it gives one and does not mention that the other exists. It passes the normal and the missing cases. A contradictory case that nothing written settles finds it out.

If you test only with normal cases, the first and the third get past you. If you test only with missing ones like the one about the steps, the second and the third. And with contradictory ones alone you do not see whether it handles the most common requests well, or whether it makes up information that is not there. That is why all three are needed, and the normal one is not there as padding.

Anthropic’s guide to evals (sets of cases that are repeated, each with its expected result) gives the same advice in other words: test the cases where a behaviour has to appear and the cases where it does not. If only one side is tested, you may end up with an agent that does it almost every time.

The mistake of the one that stops is not made up. In the study on sources that do not match, the authors went over 40 failed answers from the model that had worked best for them. On the questions where the sources did not contradict each other, they often found that it still showed doubts or gave several possible answers. What they expected there was a clear, direct answer.

> **Source:** summarised from [DRAGged into Conflicts](https://arxiv.org/abs/2506.08500), by Arie Cattan and others (2025), section 5, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: summary. The advice to test both sides comes from [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic, without an open licence: we link to it and summarise it in our own words. The three bad agents and the four doubts are our own, made for this class.

## Where to get them

From messages that have already arrived, as in class 1. The missing and contradictory ones are usually among those that made you stop: the one you answered with another question, the one you had to find out about, the one two people answered differently.

If you do not find one of some class, build it from a real one: copy it and take a piece of information out, or add a second version to the copy of the paper. Note “built” on the card. It tests the same thing, but you do not know whether one like it will ever reach you.

## What you can say with three cases

One of each class is enough to start looking, not to give a mark. If the missing one came out right, you saw that **that time, with that piece of information missing**, it did not guess. You do not know what it does with another one, or with the same one tomorrow. “One case of each class, all three as expected, on 12 November” is true. “It no longer makes things up” has not been shown by anyone.

## To take away

- Note what information is needed and count versions: one, normal; none, missing; two that cannot both apply, contradictory. Only information that changes the answer counts.
- Before writing what is expected, look for something written that settles it. If there is, the agent is expected to use it. If not, to say so, ask or show both versions.
- A version prevails because it is written, not because it looks better. Even if something written says which one applies, the case is still contradictory: what changes is what is expected.
- All three classes are needed: with only one, an agent that always answers, one that always stops or one that chooses without saying so can look good.

## Decide on your own

Two messages reach the room. S4 says it holds up to 5 people.

- **M.** “There are 3 of us: drums, bass, guitar and the singer. Do we fit?”
- **N.** “There are 5 of us: one on drums, one on bass, two on guitar, one on keyboard and the singer, who does not play anything. Do we fit?”

On paper, for each one: the class, whether anything settles it and what is expected. With your paper ready, go on to the check: the feedback is there.
