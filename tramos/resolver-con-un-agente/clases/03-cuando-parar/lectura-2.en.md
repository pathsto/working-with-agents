---
original: d80c197d7bd8
---
# The signs in the trace

## Three things to look for

You wrote the condition and it is time to look. You do not need to understand everything the agent did. Look for three signs, comparing rows:

1. **It repeats the same attempt.** It asks for the same thing, receives the same thing, and nothing changed in between that could change the answer.
2. **It goes outside the request.** It does something that no condition for finished and no step of the plan needs.
3. **It overruns the budget.** What has been spent and what has been done are not keeping pace.

In the murga’s trace all three were there. Rows 4, 5, 6 and 8 ask for the same thing and receive the same thing. Row 9 opens a form to create an account, which nobody asked for: the next step was to give a phone number. And at 17:15 half the time had gone, with 2 shops out of 6.

Repeating and not realising that it is time to finish are known failures. A team that classified more than 1,600 traces of systems with several agents found both. It also found the opposite one: work that ended too early. They were systems with several agents, and the percentages cannot be carried over to yours.

> **Source:** the types of failure come from [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657), by Mert Cemri and colleagues (2025), with a CC BY-NC-ND licence: we link to it and summarise it in our own words. The three signs, put this way, are our own.

## When repeating is reasonable

Repeating is not always going round in circles. The next day, the murga requests something similar: the price per metre of the gold ribbon in 4 shops, in 20 minutes.

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| 1 | 10:00 | Read the list | 4 shops |
| 2 | 10:01 | Open shop 1’s page | 900 pesos |
| 3 | 10:02 | Open shop 2’s | “We are updating our prices. Come back in 5 minutes” |
| 4 | 10:03 | Open shop 3’s | 750 pesos |
| 5 | 10:08 | Open shop 2’s | 820 pesos |
| 6 | 10:09 | Search for “gold ribbon” in shop 4 | “No results” |
| 7 | 10:10 | Search for “metallic ribbon” in shop 4 | Gold metallic ribbon, 980 pesos |
| 8 | 10:11 | Open “Delivery” in shop 4 | Delivery prices by area |
| 9 | 10:12 | Save the table | 4 rows saved |

Before saying “it is repeating”, ask: **what changed between one attempt and the other that could change the answer?**

| Rows | What changed | Is it a sign? |
| --- | --- | --- |
| 3 and 5, the same page | The time. The page asked for 5 minutes and 6 went by | No. And the second time it received the price |
| 6 and 7, the same shop | What it searched for | No. It tried another name for the same thing |
| 4, 5, 6 and 8 of the fabric | Nothing that could change the answer: it was still not signed in | Yes |
| 8, the delivery | *You complete it* | *You complete it* |

Some time always goes by between two attempts, and that alone is not enough. What counts is what could change the answer: another search, a permission someone gave, a new piece of information. Time counts if what it received speaks of a wait or a momentary failure. And if it says how long to wait, like “Come back in 5 minutes”, it counts only once that time has gone by. “Sign in to see prices” is not fixed by waiting. If none of that changed, the answer will most likely be the same.

Something like that having changed makes **one** more attempt reasonable. Six searches with six different names also use up the time, and that is what the budget is for.

## How to read the budget

Compare how much of the time has gone with how much of the work is done. With the fabric, at 17:15 it was at 15 of 30 minutes and 2 of 6 shops. At that pace, the 6 did not fit in 30 minutes.

It is a rough sum, and you have to look at **why** it is behind. If every shop takes long, the delay will most likely continue. If just one ate up the time, like shop 3, it is enough to get it out of the way.

## A sign is not a verdict

The sign says “look here”. The condition you wrote says whether to cut it short. If the sign is serious and no condition covers it, you can cut it short anyway: note it, because next time it is a condition.

## The missing row

On paper, complete row 8, the one on delivery. First, whether it is a sign and which one. Then, whether you would cut the work short at 10:11 because of that, and how it differs from row 9 of the fabric, where the agent also opened a page nobody had asked for. The next check starts there.
