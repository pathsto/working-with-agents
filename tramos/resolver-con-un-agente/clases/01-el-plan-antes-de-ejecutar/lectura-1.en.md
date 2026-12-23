---
original: d597df8f7b96
---
# A plan you can review

## The case in this class

Fictional case. The whole class uses this information.

You are helping to organise a choir gathering: a Saturday, from 16:00 to 20:00, with 8 choirs that sing for about 20 minutes each. You hand the programme to an agent:

> “Put together the programme for the gathering, have 300 printed and publish it on the page. It is finished when: (a) all 8 choirs appear, once each; (b) each choir has a time when it can sing; (c) everything fits between 16:00 and 20:00, with 5 minutes between choirs; (d) each choir’s name is written the way it asked; (e) the printed version and the page say the same.”

And this is what you know:

| Thing | What it is like |
| --- | --- |
| Registration spreadsheet | Each choir’s name, how long it sings and at what times it can. The agent can read it |
| Notes notebook | On paper. Elsa writes there the changes the choirs tell her about by phone. The agent does not see it |
| Print shop | It starts as soon as it receives the order. It charges and gives no refunds |
| Page | It can be changed whenever you like, but people read it |

You asked for the steps before it started, and it answered this:

> 1. I read the registration spreadsheet and make the list of choirs, with how long each one sings and its possible times.
> 2. I put the choirs in order and give each one a time, with 5 minutes in between.
> 3. I write the programme, with an attractive design.
> 4. I send 300 copies to the print shop and publish it on the page.
> 5. I check that there are no mistakes.

## Why ask for it beforehand

A **plan** is the list of steps that are going to be done, written before doing them. With the plan in front of you, changing a step means changing a line. With 300 programmes printed, it means paying for another 300.

An agent can work out its steps and carry on by itself. Anthropic describes it like this: the task becomes clear, the agent plans and works on its own, and it can stop at checkpoints so that a person gives their opinion. Asking for the plan puts the first of those stops before anything has been done.

You ask for it with one sentence: “Don’t do anything yet. Write me the steps, where you get the information for each one and what is done when it ends”. That sentence is an instruction, and the agent may overlook it. If it can send, pay or publish, ask for the plan in a conversation where it does not have those tools connected. If you are not using an agent, you write the plan yourself: it is reviewed in the same way.

> **Source:** how an agent works and the stops at checkpoints come from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Anthropic, which has no open licence: we link to it and summarise it in our own words. The case and the sentence are our own.

## Three questions per step

A step can be reviewed if it answers these three:

1. **What does it do?** A single action.
2. **Where does it get what it uses?** A spreadsheet, a list, the result of the previous step.
3. **What does it leave?** Something you can look at: a list, a draft, an order.

This is the choirs’ plan, step by step:

| Step | Where does it get it? | What does it leave? | Can it be reviewed? |
| --- | --- | --- | --- |
| 1. List of choirs | From the spreadsheet | A list of 8 lines | Yes |
| 2. Order and times | From the list | A timetable with each choir’s time | Yes |
| 3. Programme | It does not say where it copies the names from | A draft | Yes, if you add “with the names copied from the spreadsheet” |
| 4. Print shop and page | From the draft | Two different things | Not like this: it is two actions. It is split in two |
| 5. “I check that there are no mistakes” | It does not say against what | Nothing | No. It has to say what is compared with what |

Step 4 joins something that cannot be undone with something that can be changed. Written on a single line, they get a single yes. Also, one of the two can get lost: in a study with agents, one task asked for two currency exchange operations and the plan put them in the same step. When people could not correct that plan, the agent left one undone.

Step 5 sounds responsible, and that is why it is easy to let it through. A version that can be reviewed: “I compare the draft with the spreadsheet, name by name, and write down each difference”.

“With an attractive design” does no harm, but it does not say anything you can check either.

> **Source:** the example of the two operations is adapted from [Plan-Then-Execute](https://arxiv.org/abs/2502.01390), by Gaole He, Gianluca Demartini and Ujwal Gadiraju (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes: translation and summary. It was a simulation, with a model older than today’s. The three questions and the table are our own.
