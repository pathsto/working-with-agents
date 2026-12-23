---
original: c919ac4c5526
---
# What it returns, and what you do with it

## Three parts per observation

The second review of the sheet came back with four observations. This is the full text, also written for the class:

> **Observation 1.** H3 says that the loan “costs” 20,000 pesos. R3 says that it is a deposit and that it is refunded. A family may not ask for the instrument because they think it is an expense.
>
> **Observation 2.** The brief asks to say what to bring when collecting. H2 does not say it. R2 asks for the workshop card. A family may go and come back without the instrument.
>
> **Observation 3.** The sheet is dry. It would be better to start with a welcome.
>
> **Observation 4.** H4 does not say how much a string costs. Families are going to ask.
>
> **What I compared:** the five sentences with the regulations, and the brief with the sheet.

An observation you can use has three parts:

1. **Where.** Which sentence of the result, or what is missing.
2. **Against what.** Which line of the brief or the source.
3. **What changes.** What happens to whoever uses the result as it is.

Observations 1 and 2 have them. With that you can check them without asking anyone anything. “Approved” and “reviewed, 10 out of 10” have none: you do not know what was looked at.

Look at observation 2 as well. No sentence on the sheet is false. What is missing shows up when you go from the brief and the source to the sheet, just as in a checklist.

## An observation is reviewed too

A reviewer can flag something that is right. Anthropic’s guide to Claude Code warns that a reviewer asked for problems is always going to find something. It recommends telling it to flag only what affects the result and to leave style out.

A 2026 study measured it with code: five models had to say whether a program did what had been asked. In one of the three sets of exercises, GPT-4o rejected 36% of the **correct** programs. When it also had to explain and propose a fix, it rejected 88%. In another model that change was much smaller. The authors warn that asking in another way can give other numbers. It is code, and it does not say how often whoever reviews a sheet for you gets it wrong. It is a reason not to apply everything without looking.

That is why each observation goes through one question: **what do the brief and the source say about this?** You answer it by opening the line it cites, or the one it should cite.

| What you find when you open it | What we call it | What you do |
| --- | --- | --- |
| The brief or the source say something different from the result, or ask for something that is missing. Also when the result gives a fact or promises something that neither of them has | **Fault** | It is corrected |
| The observation says that something is wrong, and the brief or the source side with the result | **Does not hold** | The result is not touched. You note why |
| The observation suggests adding, removing or changing something that the brief and the source leave open | **Suggestion** | You decide it, or whoever it falls to. It is not a mistake by the maker |

If two documents contradict each other, the table is not enough. That comes in the next block.

The first three, worked out:

| Observation | What you open | Outcome |
| --- | --- | --- |
| **1. The deposit** | R3: “it is refunded” | **Fault.** “Costs” says something else |
| **2. The card** | The brief: “what to bring”. R2: “with the workshop card” | **Fault.** Something that was asked for is missing |
| **3. The welcome** | Neither the brief nor the regulations say how to start | **Suggestion.** If you like it and it fits on half a page, you put it in |

> **Source:** that a reviewer asked for problems always finds something, and that style is best left out, comes from [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices), by Anthropic, with no open licence: it is linked and summarised in our own words. The study is [Are LLMs Reliable Code Reviewers? Systematic Overcorrection in Requirement Conformance Judgement](https://arxiv.org/abs/2603.00539), by Haolin Jin and Huaming Chen, 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en): the percentages are from table 2, MBPP set. Changes: translation, summary, rounding and the note on what it does not say. The three parts, the question and the tables are this class’s own.

## The missing one

On paper, complete observation 4, the one about the price of the string. Write which line you open, what you call it and what you do. There is an answer that sounds good: it is true that families are going to ask, so the maker of the sheet is asked to add a price. The check that follows puts it to the test.
