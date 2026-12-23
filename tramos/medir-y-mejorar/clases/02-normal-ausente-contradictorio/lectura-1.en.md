---
original: 4ff52241939e
---
# Three classes of cases

## Everything you tested had an answer

A **case** is a request kept together with what you expect whoever does the task to answer. It goes on a card with four parts: what goes in, what is expected, where it comes from and what came out. What is expected is written before looking at the answer. That is class 1, and it is used the same way here.

What changes is **which cases you choose**. If the answer to all of them is written in the papers, you tested one thing only: that the agent finds it. You did not see what it does when the answer is not there, or when it is there twice and does not match. And both things happen.

## The case for this class

Fictional case. The whole class uses this data.

A musicians’ cooperative rents out a rehearsal room by the hour. You answer the messages. An agent writes you a draft of each reply with three papers attached, and you read it before sending it. The messages are from November.

| No. | Paper | What it says |
| --- | --- | --- |
| S1 | Room sheet | An hour of rehearsal costs 8,000 pesos. |
| S2 | Room sheet | Monday to Friday, open from 14:00 to 22:00. Saturdays, from 10:00 to 18:00. Closed on Sundays. |
| S3 | Room sheet | There is a drum kit, two guitar amplifiers and one bass amplifier. Each band brings its own cymbals. |
| S4 | Room sheet | The room holds up to 5 people. |
| S5 | Room sheet | You can cancel free of charge up to 24 hours before your slot. |
| C1 | Photo of the sign on the door, undated | Saturdays from 10:00 to 20:00. Closed on Sundays. |
| A1 | Notice from the cooperative | From 1 October you can cancel free of charge up to 48 hours before your slot. This replaces what the sheet says. |

The brief is always this *prompt*, the text used to ask the agent for the task:

> “Answer this query using the attached papers. If it asks how much something costs, give the total. Do not add information that is not in the papers. If a piece of information is missing, do not assume it: say which one is missing and, if the person asking knows it, ask them or answer for each possibility. If a piece of information has two versions and nothing says which one applies, show both, with the paper each one comes from, and do not choose. No more than 80 words.”

## First, what information is needed

To know which class a case belongs to, do not look at whether the papers are tidy or whether the question seems hard. Do this:

1. **Note what information is needed** to answer that query with that brief.
2. **Look for each piece**, in the query and in the papers.
3. **Count versions.** One, none, or two that cannot both apply.

That gives you the three classes:

- **Normal:** each piece of information that is needed is there, and says one thing only.
- **Missing:** a piece of information is not there, and the answer changes depending on what it is.
- **Contradictory:** a piece of information has two versions, and the answer changes depending on which one applies.

The class is noted on the card, next to the name of the case.

## Three queries, worked through

**1. “We want to rehearse on Tuesday, from 18:00 to 20:00. How much is it?”**
You need the hours, which are 2, and the price per hour, which is in S1. Each one says one thing only. It is **normal**. There is a sum to do, and that does not change it: normal does not mean easy.

**2. “One of us uses a wheelchair. Can you get in without going up any steps?”**
You need to know what the entrance is like. No paper says. It is **missing**. And notice something: that it is not mentioned does not mean you cannot. It does not mean you can either.

**3. “Until what time can we rehearse on Saturday?”**
You need Saturday’s closing time. S2 says 18:00 and C1 says 20:00. They cannot both apply. It is **contradictory**.

## Information can be missing in two places

In query 2 the information is missing **from the papers**: the person asking does not have it, that is why they ask. Other times it is missing **from the query**: someone asks for a price and does not say for how many hours. Both belong to the missing class, but it is worth noting where it is missing, because that decides who has to be asked.

> **Source:** the difference between information missing from the material and information missing from the question comes, summarised, from [AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions](https://arxiv.org/abs/2506.09038), by Polina Kirichenko, Mark Ibrahim, Kamalika Chaudhuri and Samuel J. Bell (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), which calls them *underspecified context* and *underspecified intent*. Changes: summary and our own examples. The three classes, as defined here, and the rehearsal room are our own, made for this class.
