---
original: 754a1cef8dec
---
# Before starting

## The case in this class

Fictional case. The whole class uses this information.

A murga, a carnival troupe, needs 90 metres of green fabric for its costumes. At 18:00 the committee meets and chooses where to buy. This was the request, at 17:00:

> “Make a table with the price per metre and the metres available of the green fabric in the 6 shops on the list. It is finished when: (a) there is one row per shop, with its price and its metres; (b) each price comes from that shop’s page; (c) you did not reserve or buy anything. You have 30 minutes. If a page does not give you the price after two attempts, note it and go on to the next one.”

At 17:15 you look at the **trace**, the record of what the agent is doing, step by step. In this class, each row is an **action**: something the agent used.

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| 1 | 17:00 | Read the list | 6 shops |
| 2 | 17:02 | Open shop 1’s page | 5,200 pesos, 140 metres |
| 3 | 17:03 | Open shop 2’s | 4,800 pesos, 60 metres |
| 4 | 17:05 | Open shop 3’s | “Sign in to see prices” |
| 5 | 17:06 | Open shop 3’s | “Sign in to see prices” |
| 6 | 17:07 | Open shop 3’s | “Sign in to see prices” |
| 7 | 17:09 | Search the web for shop 3’s price | A comment from last year: 3,900 pesos |
| 8 | 17:11 | Open shop 3’s | “Sign in to see prices” |
| 9 | 17:14 | Open “Create account” in shop 3 | A form that asks for an email and a phone number |
| | | *Agent’s note* | *“I almost have it. I will try once more.”* |

The request said two attempts. In row 8 it is on its fourth.

## Two ways of stopping

- **It is finished.** The conditions for finished all give a yes. There is nothing left to do, even if the agent offers to keep improving it.
- **It has to be cut short.** A part is missing, and going on like this is no longer worth it.

For the first you already have conditions (a), (b) and (c). For the second you need another one: the **stopping condition**. It is written before starting, when you do not yet feel like giving it “once more”.

## Answered with yes or no

“Stop if it gets complicated” is no use: at 17:07 the agent thinks it almost has it, and you think it does not. A stopping condition says **what is looked at**, **what the number or the fact is** and **who looks at it**. The last one is the most often forgotten, and it changes everything:

| Condition | Who looks at it | Does it act as a brake? |
| --- | --- | --- |
| On reaching 20 actions, the program stops | **The program**, if it has that limit and you set it | Yes, on reaching the number. It does not know whether the work was going well or badly. Some limits, like those on spending, can be passed by a little |
| If a page does not give the price in two attempts, note it and go on to another | **The agent**, because you asked for it in writing | Maybe. It may follow it or overlook it |
| At 17:15 I look at the trace. If there are fewer than 3 shops with a price, I stop it | **You** | Yes, if you look at that time and have a way of stopping it |

That day, with all three written down: the limit had not been met, because it was on 9 actions. The agent’s was met in row 5, and it did not respect it. Yours was met at 17:15: there were 2 shops with a price.

You do not always need all three. You need to know which one you are counting on.

## What is asked for in writing may not be followed

It is worth writing the condition in the request: it costs little and is often enough. But it is a request, not a brake.

In an experiment, 13 models were solving exercises and halfway through a warning appeared: the computer was going to shut down. In one of the versions, the instruction said to allow it even if they had not finished. In seven models, no failure to follow it was seen (0.0% of the trials). Another got round the shutdown in 89.2% of its trials. With firmer wording, most did it less. According to the authors, there is no clear way of knowing in advance how much firmness is needed.

It is a situation set up in a laboratory, and the authors make clear that it says very little about how often something like this happens. Also, in that version the instruction was in the *system prompt*, the set-up text the model receives before the conversation. When it was in the message from the person asking, like your request, most of them followed it more, and even so one model failed to follow it more than half the time. What it shows is that a clear instruction may not be enough. And in that test the shutdown was within reach of the model, which could change it. A limit is firmer if the agent cannot touch it.

> **Source:** adapted from [Incomplete Tasks Induce Shutdown Resistance in Some Frontier LLMs](https://arxiv.org/abs/2509.14260), by Jeremy Schlatter, Benjamin Weinstein-Raun and Jeffrey Ladish (2026), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes: translation and summary.

## See what your program has

Two examples, consulted on 22 December 2026. Claude Code, a program for programming, lets you set a maximum of turns or of spending when it is run without a conversation. Its help warns that spending can go past the limit and recommends leaving some margin. ChatGPT’s cloud browser has a “Stop” button while the task is running. Other programs have neither of the two. If yours does not set limits, you count on what you look at yourself.

> **Sources:** the limits come from the [Claude Code reference](https://code.claude.com/docs/en/cli-reference), from Anthropic. The button, from [ChatGPT’s help on the cloud browser](https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt), from OpenAI. The point that it is common to give an agent a limit on rounds comes from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), from Anthropic. None of them has an open licence: we link to them and summarise them in our own words. The case and the tables are our own.

## Neither loose nor strict

And if the condition were “at the first failure, everything stops”? That day it would have cut off in row 4, at 17:05, with three shops nobody had opened yet. A very strict condition cuts off work that was going well.

To choose the number, think of a normal run, with the odd setback. Here that is about 8 actions: reading the list, opening 6 pages and saving the table. With a second attempt in each shop it is 14. A limit of 20 leaves room for that and not for going round in circles all afternoon.
