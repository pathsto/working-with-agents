---
original: 362eb87b4dc7
---
# Permissions add up and stay

## What it reads can go out where it sends

Up to now you looked at permissions one by one. But the agent has them all together, and two permissions that seem reasonable separately may not be so together.

The case that matters most is **reading and sending**. An agent that reads the bookings spreadsheet and sends nothing can put a phone number in a draft, and you see it before using it. An agent that sends messages to the group and only reads the programme can send a wrong time, but not a phone number, because it does not have it. With both permissions, a phone number can reach 240 people.

From there comes a question for the whole table: **if something it can read went out where it can send, what would be the worst thing?** If you do not like the answer, remove one of the two sides. When sending is the task itself, what gets cut is what it reads.

## A permission is for a task

A permission is given for a task, not for an agent. That has two consequences:

- **When the task ends, the permission is removed.** A permission that was left on does not bother anyone and does not warn anyone. It is still there the day the agent gets confused.
- **When the task changes, the table is made again.** A new task does not inherit the permissions of the previous one, nor is it added to them without looking: you ask again what it needs and what can go out.

And removing a permission cuts what comes next, not what already happened: what the agent read, it has already read. That is why it is better to decide before connecting, not after.

> **Source:** the question about reading and sending and the two consequences are our own. Limiting each tool to the minimum it needs comes from [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), by OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), adapted in our own words. That removing access does not delete what was already copied comes from [Google’s help](https://support.google.com/accounts/answer/14012355?hl=en), which has no open licence, summarised in our own words.

## To take away

- To find out whether an action reads, changes or sends, ask yourself what is different afterwards and where. An action can be of two types.
- That the tool allows it does not mean the task needs it. A permission says what action and on what, and it comes from a step of the task.
- An instruction is not a permission. If something must not happen, turn off the function, make the place smaller or give it a copy.
- Look at the permissions together: what it can read can go out where it can send. And when the task ends or changes, go back to the table.

## Decide on your own

Go back to the theatre. The agent works with the new table: it reads the week’s events, reads Programmes and saves a draft on the page. Three things come up at the team meeting:

- **The group.** A teammate suggests that the agent should also read the group and answer the audience’s questions by itself, such as “what time is tomorrow’s?”. “It already knows the times,” your teammate says.
- **The March permission.** When you go over the connection you see that the agent has permission to edit Programmes. You gave it in March so that it could put all the sheets in the same format. It finished in March, and since then it has not touched any.
- **The last tickets.** They want the listings to say “last tickets” when a performance has fewer than 10 seats left. That piece of data comes from Bookings. A teammate suggests giving it permission to read the spreadsheet: “it’s only reading”.

On paper, for each one, write which permission is at stake (what action and on what), what you decide and why. With your paper ready, go on to the check: the feedback is there.
