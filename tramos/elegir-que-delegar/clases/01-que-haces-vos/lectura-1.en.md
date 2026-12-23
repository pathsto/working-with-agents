---
original: ec2cd1a5ab2a
---
# What stays on your side

## What an agent is

OpenAI’s guide to agents compares them with ordinary software: a regular program helps you do a piece of work; an agent carries the work out itself, in your place and with a good deal of autonomy. Anthropic draws a useful distinction: a **workflow** follows steps set in advance, while an **agent** uses an AI model to decide for itself which steps to take and which tools to use.

One example of each:

- A program that every Monday at 9 sends the same reminder to the same list follows fixed steps. It decides nothing.
- An agent that receives “organise the invitation to the meeting” decides whether to open the members’ spreadsheet or last year’s draft first, what to write and whom to send it to.

Both sources give the same advice: before reaching for an agent, check whether a program with fixed steps can do the task; if it can, the agent is unnecessary. Anthropic adds that an agent usually costs more time and money, and that its errors can compound from one step to the next.

What does not change with any tool: the agent works **on your behalf**. What it sends, your account sends; what it promises, you promised. Delegating a task is not delegating responsibility for the result.

> **Source:** the comparison with ordinary software and the advice to try fixed steps first come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI; the difference between workflows and agents, the cost and the compounding errors come from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Erik S. and Barry Zhang, Anthropic. Neither has an open licence: we link to them and summarise them in our own words. The examples are our own.

## The case for this class

Fictional case. The whole class uses this information.

You are on the committee of a neighbourhood club and you are in charge of the secretary’s office. The club holds its annual general meeting on a Saturday at 10, in the hall.

| Item | Value |
| --- | --- |
| Members in the register | 180 |
| Members with an email address | 157 |
| Members without an email address | 23: they get a printed notice |
| What the register holds | A spreadsheet with name, membership number, email, phone number and whether they owe dues |
| Who approves the agenda | The committee, at its Tuesday meeting |
| Annual accounts | 12 pages, prepared by the treasurer |
| When the invitation goes out | On Friday |

The work has six parts:

1. Set the agenda.
2. Write the draft invitation.
3. Summarise the accounts in one page.
4. Build the mailing list from the register.
5. Send the invitation to the 157 members with an email address.
6. Answer the enquiries that reach the secretary’s email.

## Three places for each part

The decision sheet you will build in this stage puts each part in one of three columns:

- **You decide.** What defines the work and makes you responsible: the goal, the limits and the final approval.
- **Delegate and review.** The agent does it and you review it before using it.
- **Not delegated.** It is not handed to the agent, not even to prepare.

Four questions help you decide the column. This reading uses two; the other two come in the next readings.

- **Whose decision is this?** If it is yours or belongs to the people you represent, you decide it. The agent can help you lay out options, but it does not choose.
- **Can it be undone if it goes wrong?** If it cannot, the agent can prepare, but the action waits for your approval.

The second question comes from OpenAI’s guide: it asks for a person to check risky actions, the ones with no way back or with a lot at stake, until there are reasons to trust the agent; one of its examples is making a payment. It also asks for control to go back to a person when the agent fails several times in a row.

> **Source:** the two moments of human oversight come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI, which has no open licence, summarised in our own words. The three columns and the questions are our own.

## A worked case

Three of the club’s six parts, question by question.

**Part 1, setting the agenda.** Whose decision is it? The committee’s: what is voted on at the meeting is decided on behalf of the club. It goes to **you decide**. An agent could gather the topics members proposed during the year, but which ones go in is approved by the committee on Tuesday.

**Part 2, writing the draft invitation.** Whose decision is it? What the invitation says has already been decided: the day, the time, the place and the approved agenda. Writing it decides nothing new. Can it be undone? A draft can be corrected as many times as needed. It goes to **delegate and review**: the agent writes and you check that the date, time, place and items match what was approved.

**Part 5, sending the invitation to the 157 members.** Can it be undone? No: an email that has been sent cannot be recalled, and a mistake reaches 157 people at once. The agent can get the emails ready, but the send waits for your approval. The part splits in two: preparing goes to **delegate and review**; approving the send, to **you decide**.

| Part | Column | The question that decides |
| --- | --- | --- |
| 1. Agenda | You decide | Whose decision is it? The committee’s |
| 2. Draft | Delegate and review | Nothing new to decide and it can be corrected |
| 5. Send | The agent prepares; you approve | Can it be undone? No |
