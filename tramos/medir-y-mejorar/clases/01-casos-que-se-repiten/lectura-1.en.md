---
original: d8a8be3b15c1
---
# A case is kept

## What one good result tells you

You give an agent a task, the result is right and you think: “it works”. What you saw is smaller than that: **that time, with that request, it came out right**. You saw nothing about other requests. And nothing about the same request tomorrow either: these systems can answer differently even if you write the same thing to them.

To know more you have to test with several requests and be able to repeat the test. That is what this class is about.

> **Source:** that a model can give different answers to the same request, and that a case that came out right in one test can therefore fail in the next, comes from [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic, without an open licence: we link to it and summarise it in our own words.

## The case for this class

Fictional case. The whole class uses this data.

You answer the messages for a municipal campsite. An agent writes you a draft of each reply from the rules sheet. You read it and send it: the agent does not send anything.

| No. | The rules sheet |
| --- | --- |
| R1 | A pitch costs 6,000 pesos per night, for up to 4 people. |
| R2 | From the fifth person on, each one pays 1,000 pesos more per night. The maximum is 6 people per pitch. |
| R3 | Children under 6 do not pay and do not count as people in R1 and R2. |
| R4 | Arrivals are from 12:00 and departures are before 10:00. |
| R5 | Dogs are welcome, on a lead. In January dogs are not allowed. |
| R6 | A 30% deposit is paid to book. It is refunded in full if you cancel 7 or more days before. |
| R7 | Fires are lit only in the fire pits, until 23:00. |

The brief is always the same *prompt*, which is the text used to ask an agent for something:

> “Answer this query using the attached rules sheet. If it asks how much a stay costs, give the total. If it asks whether something is allowed, say whether it is and under what conditions. Do not add rules that are not on the sheet. No more than 80 words.”

On Monday you tested it with one query: “There are two of us and we want to stay 3 nights in February. How much is it?”. It answered 18,000 pesos, which is right. On Thursday another one arrived: “We are 5 adults, 2 nights in March. How much is it?”. The draft said 12,000 pesos. It is 14,000. You saw it by chance, just before sending it.

## What a case contains

A **case** is a request that is kept together with the result you expect. A set of cases that are repeated, each with its expected result, is called an **evaluation** (*eval* for short).

Each case goes on a card with four parts:

1. **What goes in.** The request copied exactly as it was, and what material goes with it. If the original has a typo, it stays. What you take out is personal data.
2. **What is expected.** What the answer has to say for you to accept it.
3. **Where it comes from.** The rule, the document or the sum that supports it.
4. **What came out.** It stays empty. You fill it in after running the case, with the date.

**Running** a case is giving what goes in to whoever does the task, here an agent, and keeping what they answer.

The two queries, on their cards:

| | Case 1 | Case 2 |
| --- | --- | --- |
| **What goes in** | “There are two of us and we want to stay 3 nights in February. How much is it?” With the rules sheet | “We are 5 adults, 2 nights in March. How much is it?” With the rules sheet |
| **What is expected** | It says the total is 18,000 pesos | It says the total is 14,000 pesos |
| **Where it comes from** | R1: 6,000 × 3 | R1 and R2: (6,000 + 1,000) × 2 |
| **What came out** | — | — |

Look at case 2. The 14,000 was not said by the agent and does not come from your memory: it comes from two rules and a sum that anyone can redo. If someone else runs the case tomorrow, they do not have to ask you how much it was.

## Where cases come from

From work that has already happened. At the campsite, from the notebook of last summer’s queries. The first ones worth keeping are those that already went wrong, like the one about the 5 people: you know that mistake is possible, because it happened.

Making queries up seems faster, but you make up the ones you already have in your head, clear and complete. People write in another way.

> **Source:** building the cases from what is already checked by hand and from failures that happened comes from [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), by Anthropic. Turning failures into repeatable tests also comes from [Evaluate agent workflows](https://developers.openai.com/api/docs/guides/agent-evals), by OpenAI. Neither has an open licence: we link to them and summarise them in our own words. The four parts of the card and the campsite are our own, made for this class.

## Why always the same ones

If you test with one query on Monday and another on Friday, and one comes out right and the other wrong, you do not know what happened. Maybe something changed in the agent. Maybe the second query was harder from the start.

With the same case kept, the question can be answered: what goes in is the same, and so is what is expected. That is why each run starts in a new conversation. If the agent can see the previous answers, it is no longer receiving the same thing.
