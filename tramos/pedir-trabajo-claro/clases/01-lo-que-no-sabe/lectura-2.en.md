---
original: 8a9fae482314
---
# The colleague test and the why

## Reading your request through someone else’s eyes

The problem from the previous block is that you cannot see it from your side: when you reread your request, your head fills in what is missing. You need someone who does not know what you know.

Anthropic’s guide suggests testing the request with a colleague who does not know the task: if, with what is written, that person cannot do it without getting confused, the model will have the same trouble. In the previous stage you did something similar with the sheet: the reader test. Here the test is on the request, and what you are looking for is what the person receiving it would have to guess.

How it is done:

1. You give them the request exactly as you would send it, with what you would attach, and nothing else. You do not tell them what it is about.
2. You ask them not to do the task, but to say what they would do: what they understand they have to achieve, for whom and with what data.
3. You also ask them to say what they would have to assume because the request does not say it.
4. You note every question and every assumption. Each one is a gap in the request, even if they assumed correctly.
5. You complete the request in writing. If you explained it out loud, whoever receives the real request will not have your explanation.

If you have nobody to give it to, you can do the test yourself the next day, reading only what is written. It is weaker, for the same reason as in the previous stage: you know what you meant.

> **Source:** the test of showing the request to a colleague with little context comes from [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), by Anthropic, which has no open licence: we link to it and summarise it in our own words. The steps of the test are our own.

## The why behind each instruction

There is a gap the test often finds: instructions without a reason. The same Anthropic guide advises explaining why you ask for something, because with the reason the person receiving it understands your goal better and can apply it in cases you did not foresee. Its example, told in other words: “do not use ellipses” works worse than “this is going to be read aloud by a program, and it does not know how to pronounce ellipses”.

At the market:

| Without the why | With the why |
| --- | --- |
| “No emojis.” | “It goes printed on the noticeboard in the square, in black and white: no emojis.” |

With the reason, the person receiving it can work out what you did not write: on a sheet of paper stuck up in the square, “tap the link” or “message us privately” are no use either. Without the reason, they follow the rule and nothing more.

The why is not a label. “Because it is important” says nothing; “because it goes printed” says what changes.

> **Source:** the advice to explain the reason for an instruction and the read-aloud example come from [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), by Anthropic, summarised in our own words. The noticeboard example is our own.

## A case to complete

The second part of the market work: **the summary of the rules for the new stallholders.** Remember the data: the rules are 8 pages long and the stallholders’ assembly approved them. Besides, the committee decided two things for this summary: it is handed out printed to each new stallholder when they sign up, and it has to fit on one side of a single sheet.

Your first request, with the rules attached, was: “Summarise the market rules in one page.”

You gave it to a neighbour who has never been to a market meeting, with the colleague test. This is what she answered:

- “Who is it for: the stallholders who are already there or the new ones? I will assume everyone.”
- “The rules talk about the assembly, how the committee is elected, penalties, setting up the stalls… Which parts matter? I will put a bit of each.”
- “Why one page? Can it be one and a half if it does not fit?”

Two gaps are already solved:

- **Who it is for:** “It is for the 6 new food stallholders, who get it printed when they sign up; they do not know the market.” It was the second of the four: who it is for.
- **Which parts matter:** “What they need to know for their first Saturday: what to bring, when and where to pay the stall fee, what is required to sell food and that there is no reselling.” It was the first: what it is for.

You complete the third. Write the why behind “one page” so that the neighbour can decide on her own what to leave out and whether one and a half will do. Think about what changes for someone who is going to receive it printed, and which parts of the rules are no use to someone on their first Saturday.

Write your line on paper before going on. The next check puts it to the test.
