---
original: 90c3b7f590fa
---
# Fixed steps or decided steps

## Two ways to automate

In class 1 you saw that an agent decides for itself which steps to take, and that an ordinary program follows steps someone set in advance. This class asks something else: when part of a piece of work can be automated, **which form is the right one?**

Anthropic calls a **workflow** a system where the path is written beforehand: first this, then that, and if such-and-such happens, something else. An **agent**, on the other hand, receives a goal and keeps choosing its steps as it goes, depending on what it finds. OpenAI’s guide explains it with a comparison: a rules system works like a checklist, flagging whatever meets certain conditions; an agent is more like someone investigating, who looks at the context and draws conclusions even when no written rule says so.

Neither form is better in general. Each one is for something different:

- **Fixed steps.** They always do the same thing given the same input. They are reviewed once, before use, and after that you can rely on them repeating what was reviewed. They are cheap and predictable.
- **Decided steps.** They are for when the path cannot be written beforehand. In exchange, you do not know in advance what the agent will do, it costs more and, as Anthropic says, a mistake in one step can carry over into the next ones.

That is why Anthropic advises starting with the simplest solution that does the task and adding complexity only when it is needed, and makes clear that this can mean not using an agent at all. OpenAI asks for something similar: before building an agent, check that the task really needs one.

> **Source:** the difference between a workflow and an agent, that an agent costs more and its mistakes can compound, and the advice to start with the simplest option come from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Erik S. and Barry Zhang, Anthropic; the comparison between the checklist and the investigator, and checking first that the task needs an agent, come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI. Neither has an open licence: we link to them and summarise them in our own words.

## The case for this class

Fictional case. The whole class uses this information.

You run the admin side of a neighbourhood bike repair shop. Someone offers you an AI agent that “takes care of everything”.

| Item | Value |
| --- | --- |
| Who works there | Two people; you run the admin side |
| Appointments | About 30 a week, in an appointment book: a spreadsheet with each customer’s name, phone number, day, time and repair |
| Reminder | The day before each appointment, the same message for everyone, with the day and time |
| Price list | A spreadsheet with 60 repairs and parts, each with its price |
| Suppliers | Three, who send their invoices as PDFs, each in its own format |
| The shop’s email | About 40 messages a week: appointment requests, price enquiries and complaints |
| The hard-to-find part | A 9-speed rear derailleur that is no longer made and that none of the three suppliers has. The customer agreed to pay up to 60,000 pesos |
| What the agent you are offered can do | Search the internet, read and send emails from the shop’s account and pay with the shop’s card |

The five parts the agent promises to handle:

1. Send the reminder for each appointment the day before.
2. Put together the quote for each repair using the price list.
3. Sort the email into appointment requests, price enquiries and complaints.
4. Enter the suppliers’ invoices in the expenses spreadsheet: supplier, date and amount.
5. Find the 9-speed derailleur.

## The first question

For each part you have already decided to delegate, the first question is: **can you write down in advance all the steps, and what to do in each case?**

If you can, fixed steps are enough: a spreadsheet with formulas, a scheduled send, an email rule. If you cannot, because the path depends on what turns up along the way, the part needs decided steps.

Watch out for a common confusion: the **data** changing does not mean the **steps** change. An appointment book with different appointments every week is always read the same way.

> **Source:** the question and the case are our own.

## A worked case

**Part 1, the reminder.** Can you write down the steps? Yes: every day, look up tomorrow’s appointments in the book and send each customer the same text with their day and time. There is nothing to decide. It goes to **fixed steps**: the appointment book or a scheduled send does it without AI. What gets reviewed is the text and the rule, just once, before switching it on.

**Part 5, the derailleur.** Can you write down the steps? No. You do not know which shops it will turn up in, whether you will need to ask on forums or ask collectors, how many searches it will take or what to do if a used one appears in another city. Each step depends on the one before. It goes to **decided steps**: it is work for an agent, or for you.

| Part | Can the steps be written beforehand? | Form |
| --- | --- | --- |
| 1. Reminder | Yes: same steps, only the data from the appointment book changes | Fixed steps |
| 5. Derailleur | No: each step depends on what it finds | Decided steps |

Parts 2, 3 and 4 come up in the check and in the next block.
