---
original: 4161dcc80f52
---
# An AI step inside fixed steps

## The second question

Between fixed steps and an agent there is an in-between form that is used a lot: **the steps are fixed, but one of them is done by an AI model.** You wrote the path; the AI only does that step and hands back something the next step uses.

To recognise it, the second question is: **is there a step you cannot write down as a rule?**

The steps that do not fit into a rule are usually the ones about reading or writing free text: understanding what a message is asking for, finding the date on an invoice that each supplier lays out in its own way, summarising an open answer. OpenAI’s guide names this kind of work, the kind that depends on interpreting language or pulling data out of documents, as one of three where the usual rules fall short and an agent is worth considering. The other two are decisions with lots of exceptions and rule systems that nobody can maintain any more.

But one step needing AI does not mean the whole process needs an agent. The same guide makes clear that a system that uses a model without letting it direct the process, for example one that only classifies messages, is not an agent. And Anthropic gives exactly that as an example of a workflow: sorting incoming enquiries by type and sending each type down its own path.

The difference matters for reviewing. In a fixed-step process with an AI step, you know **where** it can go wrong: in that step, not in the order or in what happens afterwards. That is where the review goes.

| Question | If the answer is… | Form |
| --- | --- | --- |
| 1. Can you write down all the steps beforehand? | No | Decided steps: an agent or you |
| 2. Is there a step that does not fit into a rule? | Yes | Fixed steps with an AI step, and the review goes on that step |
| | No | Fixed steps, without AI |

> **Source:** the three kinds of work where rules fall short and the point that using a model without letting it direct the process is not an agent come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI; the example of sorting enquiries by type as a step in a workflow comes from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Erik S. and Barry Zhang, Anthropic. Neither has an open licence: we link to them and summarise them in our own words. The table and the questions are our own.

## A case to complete

Part 3 of the shop: **sorting the email, about 40 messages a week, into appointment requests, price enquiries and complaints.**

- Can you write down all the steps beforehand? Yes: for each message that comes in, give it one of the three labels and leave it in that label’s folder. Then you answer each folder. The order never changes.
- Is there a step that does not fit into a rule? Yes: choosing the label. A word rule, such as “if it says *price*, it goes to price enquiries”, gets it wrong with “you charged me a different price from the one you quoted”, which is a complaint. The AI does that step.
- What happens if the AI puts the wrong label on a message, and when would you notice? You complete this reason. Think about whether the mistake can be undone, what happens to a complaint that ended up in another folder and at what point you would see it.

Write your answer on paper before going on. The check that follows puts it to the test.
