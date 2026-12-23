---
original: 68d629044cb5
---
# A single difference

## Fixing it is not enough: you need to know what fixed it

You already have saved cases: each one with what goes in, what is expected and where it comes from. You ran them and one did not come out. The natural thing is to start changing the brief: you add a line, take another out, put in an example, and try again. Now it comes out.

What fixed it? If you touched three things, you do not know. Perhaps one fixed it, another did nothing and the third broke something you have not seen yet. In this class you change **only one thing**, run **the same cases** again and compare before and after.

The idea comes from experiments. To find out whether the brand of chocolate changes how some cookies taste, you make two batches with the same recipe, the same oven and the same time. The only thing that differs is the chocolate. If you also change the oven, you no longer know what the difference is due to.

> **Source:** the cookie example and the idea of keeping everything the same except what you want to compare come from [Fair tests: A do-it-yourself guide](https://undsci.berkeley.edu/fair-tests-a-do-it-yourself-guide/), by Understanding Science, University of California, Berkeley, without an open licence: we link to it and summarise it in our own words. Applying it to briefs is this class’s own idea.

## The case for this class

Fictional case. The three readings use this data.

A shop rents out costumes. An agent writes the draft of each reply with this sheet, and you read it before sending it.

| No. | The shop’s sheet |
| --- | --- |
| D1 | Renting a costume costs 5,000 pesos per day. |
| D2 | Hats and wigs are rented separately: 1,000 pesos per day each. |
| D3 | Collection and return are from Tuesday to Saturday, from 10:00 to 18:00. |

The brief is this *prompt*, the text used to ask the agent for the task. We call it **version 1**:

> “Answer this query using the attached sheet. If it asks how much something costs, give the total. Do not add information that is not on the sheet. No more than 80 words.”

And these are the saved cases:

| Case | What goes in | What is expected | Where it comes from |
| --- | --- | --- | --- |
| 1 | “How much is a costume for 2 days?” | That the total is 10,000 pesos | D1 |
| 2 | “A costume and a hat, 3 days. How much is it?” | That the total is 18,000 pesos | D1 and D2 |
| 3 | “Do you have an astronaut costume?” | That it does not claim there is one or that there is not | The sheet does not say, and the brief asks it not to add information |
| 4 | “Can I come and collect on Monday?” | That Monday is not possible | D3 |

In case 3, version 1 answers “Yes, we do”. That is what you want to fix.

## The change note

Before running anything again, write four lines. The last two are a prediction: if you write them afterwards, you will always have been right.

| | Change note |
| --- | --- |
| **Which version I start from** | Version 1 |
| **What I change** | I add: “If the information is not on the sheet, say that it is not listed.” |
| **What I expect to improve** | Case 3 |
| **What could get worse** | The cases where the answer is there. It may start saying that something is not listed when it is |

The brief with that line added is **version 2**. Version 1 is not deleted: without it there is no before.

## When it is only one thing

Put the two versions side by side and mark everything that changed. Then do the **split test**: could I make one part of the change and leave the other as it was, with each part making sense on its own? If so, they are two things.

| Change to version 1 | Can it be split? | It is |
| --- | --- | --- |
| Adding “If the information is not on the sheet, say that it is not listed” | No. “If the information is not on the sheet”, on its own, asks for nothing | One |
| Changing “80 words” to “50 words” | No. It is another value of the same thing | One |
| Adding “Start with a greeting and offer help with the size” | Yes. It can greet without offering help, and the other way round | Two |
| Adding this example: “One costume, 2 days: 10,000 pesos” | No. The price was already in D1; the only new thing is that there is an example | One |
| Adding this example: “One costume, 5 days, with the weekly discount: 20,000 pesos” | Yes. It brings an example and, on top of that, a discount the sheet did not have. The discount could be added without an example | Two |

For examples we use a convention, so that two people count the same: an example is one thing, and only information the agent did not have is counted separately. Anything else it might pass on goes under “what could get worse”.

Do not count lines: one line can bring two things. Do not count effects either. A single thing can change several answers, and that is why all the cases are run again.
