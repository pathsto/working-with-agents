---
original: 5480c0fe118d
---
# What it can do, what it needs and what you give it

## Being able to is not having permission

That an agent **can** do something means that the connected tool comes with that function. That it has **permission** means that you decided it may use it in this task. Last Monday the two were the same thing: everything the tools came with was allowed, without anyone deciding it.

OWASP, an open security project, calls this problem **excessive agency**, more room to act than the task calls for, and points to three possible causes: functions the task does not need, permissions broader than necessary, and high-impact actions that nobody confirms. One of its examples is a tool that was chosen to read documents and that also comes with the ability to modify and delete them. The mistake can come from a model that got confused, with no bad intent from anyone: what decides the size of the damage is what it was able to do.

> **Source:** adapted from [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), by OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: translation, cuts and our own wording. The causes and the example are from the original; the theatre case is our own.

## A permission says what and on what

“Access to the folder” is not a permission: it is an open door. A permission is written with two parts, **the type of action and on what**: “read Programmes”. With both parts, what is left over shows at once, because Bookings, Casts and Accounts stay outside.

To get there you fill in a table with three questions, in this order:

1. **What can it do?** Everything the tool comes with, even if you do not plan to use it.
2. **What does the task need?** Go through the task step by step. If no step uses the action, it does not need it. “Just in case” is not a step.
3. **What do I give it?** What it needs, and nothing else.

| Tool | What it can do | What the listings need | What I give it |
| --- | --- | --- | --- |
| Calendar | See, create, modify and delete events | To know the day and time of each performance | Read the week’s events |
| Folder | Open, edit and delete everything; create links | To know the length and age for each play | Read Programmes |
| Group | Read and send messages | Nothing: the listings go on the page | Not connected |
| Web page | See, save a draft and publish | *You complete it* | *You complete it* |

With this table, last Monday would have been different. The agent would have found the difference between the calendar and the sheet and would not have been able to touch either. At worst it would have put 22:00 in the draft, and you would have seen it when comparing it with the calendar, before publishing.

The minimum is not always “read only”. If the task is to enter results in a spreadsheet, without permission to change that spreadsheet there is no task. What gets cut is what the task does not use.

## When the tool cannot be cut down

Sometimes there is no way to separate: the connection gives the whole folder or nothing. There are four ways out, from the firmest to the weakest:

1. **Turn off the function or choose another tool** that does only what is needed.
2. **Make the place smaller:** share only the Programmes folder with it, not the one that contains everything.
3. **Give it a copy:** the week’s times in a separate file. If it changes the copy, the calendar stays the same.
4. **Do that step yourself.**

The most used one is missing: writing “do not modify the calendar” in the prompt. It helps, and it is worth writing, but **an instruction is not a permission**. The agent may misunderstand it or overlook it, and nothing stops it. If the function is turned off, there is nothing to understand. OWASP advises the same: that what is allowed should be controlled by the system, not by the model’s judgement.

## The missing row

On paper, complete the web page row: what the task needs and what you give it. The “publish” function has a reason in its favour that sounds good: the listings end up published, so publishing seems part of the task. Write **the reason** why you give it or not, using what is different afterwards. The check that follows puts it to the test.
