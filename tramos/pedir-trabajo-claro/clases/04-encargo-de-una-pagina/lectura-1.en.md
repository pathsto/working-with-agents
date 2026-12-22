---
original: 8bf08265a704
---
# The whole page

## What you already have

In the three previous classes you built the request piece by piece: what the receiver does not know, the limits and the example, and when it is done. This class puts it all together in a **one-page request**: a complete request, with each part in its place, that can be read whole in one go. When the receiver is an agent, that text is called a *prompt*; here it is called a request because it also works for a person.

One page is not a magic measure: it is the limit this stage uses. It is useful for two reasons. You can reread it whole before sending it, and see whether one part contradicts another. And it forces you to decide what is written and what is attached: what does not fit goes in a separate file, and the page says what to look at in it.

## The five parts

| Part | What it answers | Which class it comes from |
| --- | --- | --- |
| 1. What I need and what for | What the result is, what it is for and who is going to use it | Class 1 |
| 2. What has already been decided | The data that is not made up: written exactly as it is, or in an attachment, with what to look at in it | Class 1 |
| 3. Limits | Each constraint, with its measure and where it comes from | Class 2 |
| 4. Example | What to take from it and what not | Class 2 |
| 5. When it is done | The conditions that are answered with yes or no | Class 3 |

Each part has its heading. OpenAI’s guide also proposes splitting a request into sections with headings, such as instructions, examples and context, so that it is clear where each one starts and ends. The order it gives is not the one in this table, and the guide itself points out that the best one may vary. What matters is that each thing is in only one part and can be found quickly.

The order in which it is read is not the order in which it is written. Anthropic’s guide asks for the success criteria to be there before writing the request, as you saw in class 3. Start with part 5: if you do not know when it is done, you do not yet know what to put in the other four.

> **Source:** splitting the request into sections with headings, in an order that may vary, comes from [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering), by OpenAI; having the success criteria before writing the request, from [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview), by Anthropic. Neither has an open licence: we link to them and summarise them in our own words. The five parts and the one-page limit are this stage’s own.

## The case for this class

Fictional case. The whole class uses this data.

You coordinate a neighbourhood dog shelter that runs on volunteers.

| Data | Value |
| --- | --- |
| The shelter | 18 dogs. From Monday to Friday there are two shifts a day: morning, from 8 to 11, and evening, from 17 to 20. The committee covers the weekend |
| The job | The rota for the week from Monday 6 to Friday 10 April: who goes on each of the 10 shifts |
| Where it goes | Printed on an A4 sheet, stuck to the shelter’s door |
| What the committee decided | Two people per shift, because one alone does not manage to walk the 18 dogs. On each shift, at least one with a key. Up to 3 shifts per person in the week |
| What went wrong | In February, two people without a key waited at the door and the dogs ate two hours late. In January, two volunteers stopped coming because they had been given five shifts in one week |
| The March rota | People liked it: the days in columns, morning and evening in rows, and whoever has a key first, with the mark (key). That week, Thursday evening was closed for pest control |
| What you have and is not needed | The volunteers’ spreadsheet, with phone number, address and why each one cannot make certain times |
| What the agent you have does | It reads files, writes texts and builds tables. It does not print or send anything |

The availability list for that week, with the first names that already appear on the rota on the door:

| Volunteer | Has a key | Can come |
| --- | --- | --- |
| Ana | Yes | Monday, Tuesday, Thursday and Friday mornings |
| Beto | Yes | Monday, Tuesday and Thursday evenings |
| Caro | Yes | Wednesday morning; Thursday and Friday evenings |
| Dani | Yes | Monday and Wednesday mornings; Friday evening |
| Eli | No | Monday morning and evening; Wednesday evening; Thursday morning |
| Fede | No | Tuesday morning and evening; Wednesday evening; Friday morning |
| Gabi | No | Monday evening; Wednesday morning; Thursday morning and evening |
| Iván | No | Tuesday morning and evening; Wednesday evening; Friday morning and evening |

## The request, solved

> **Request: the shelter’s rota, from Monday 6 to Friday 10 April**
>
> **1. What I need and what for.** The volunteers’ rota for that week: Monday to Friday, morning (8 to 11) and evening (17 to 20). It is stuck to the shelter’s door, so that each volunteer sees at a glance which shifts they have and with whom.
>
> **2. What has already been decided.** I’m attaching the availability list. It says which shifts each of the 8 volunteers can do and whether they have a key. A shift that is not there is a shift that person cannot do.
>
> **3. Limits.**
> - Two people per shift: one alone does not manage to walk the 18 dogs.
> - On each shift, at least one with a key: in February, two people without a key waited outside and the dogs ate two hours late.
> - Up to 3 shifts per person: in January, two volunteers stopped coming because they were given five.
> - One A4 sheet: it is what fits on the door.
>
> **4. Example.** I’m attaching the March rota. Take the form: the days in columns, morning and evening in rows, and whoever has a key first, with the mark (key). The names, the date and the closed shift belong to that week.
>
> **5. I consider it done if:**
> 1. All 10 shifts are there.
> 2. Each person appears only on shifts the list says they can do.
> 3. Each of the four limits is met, shift by shift and person by person.

## Why it is like this

- **The list is attached and not copied.** It is 8 people with their times: on the page they would take up half of it, and if someone changes a day you would have to correct it in two places. The page says what to look at in the list.
- **Each limit is written only once.** Condition 3 does not repeat them: it names them. When comparing, you look at them one at a time, as in class 3.
- **Each limit has its why**, kept short. It does not tell the whole story: it says what breaks.
- **What breaks nothing is not there.** It does not say “make it neat” or “take your time”.

Off the page, for you, two things remain. What you do not give and why: the volunteers’ spreadsheet, because the task does not need phone numbers or each person’s reasons. And the result you expect, written before sending the request: “a table with 10 cells, two names in each, and everyone with one, two or three shifts”.

The request looks complete. In the next block you are going to put it to the test, and it is missing something.

> **Source:** the case, the list, the request and the decisions in this section are our own.
