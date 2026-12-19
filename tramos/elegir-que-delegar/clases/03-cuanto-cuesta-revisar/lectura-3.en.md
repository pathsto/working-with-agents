---
original: bf9168bca9b1
---
# Measuring instead of assuming

## What you feel and what you measure

So far you have done the sums with estimated times. But the times you estimate, and above all the saving you feel, can be very far from the real ones.

Go back to the METR trial. Before starting each task, the sixteen developers estimated that with AI they would finish 24% faster. At the end of the trial, after working both with and without AI, they believed they had been 20% faster. The measurement showed that with AI they took 19% longer. What stands out is not just the estimating error at the start: it is that **having used it did not correct the feeling**.

Its authors make clear what the trial does not show: it does not say that AI slows down most people who program, it says nothing about other trades and it does not rule out ways of using it that do save time. The same page warns that those results, from tools of early 2025, are out of date. For this class something else matters: the only way to know whether you saved time is to measure it, and using a tool for a while does not replace measuring.

Anthropic gives similar advice to people who build systems with agents: add complexity only when it is shown to improve the result, and measure before going further.

> **Source:** the trial’s figures, what its authors say it does not show and the notice that it is out of date come from [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), by Joel Becker, Nate Rush, Beth Barnes and David Rein, METR, which has no open licence: we link to it and summarise it in our own words. The advice to add complexity only when it is shown to improve the result comes from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Erik S. and Barry Zhang, Anthropic, which has no open licence: we link to it and summarise it.

## A small test

You do not need a trial with sixteen people to make a decision of your own. A small test, done properly, is enough:

| Step | What you do | Why |
| --- | --- | --- |
| 1. Predict | Before starting, you note how long you think each way takes and what result would make you choose one or the other | If you decide the criterion after seeing the numbers, the numbers prove you right |
| 2. Choose the cases | A few cases of the same kind as the real ones, not the easiest | To measure, a sample is enough; to treat the rest as reviewed, it is not |
| 3. Measure both ways the same | With a clock, from start to finish, on the same cases or similar cases from the same days | A measured time against a remembered one is not a comparison |
| 4. Count everything on the agent’s side | Asking, waiting, reviewing and correcting | What the agent takes is the smallest part of the sum |
| 5. Note the mistakes | How many you found when reviewing and of what kind | A time saving with more mistakes may not be a saving |
| 6. Write down what it does not show | The unusual cases that did not come up, the mistakes your review may not have seen, that with another tool or other material the result may be different | A small test decides for now, not for ever |

> **Source:** the small test table is our own.

## Decide it on your own

Go back to part 4 of the hardware shop: **the draft replies to the enquiries by message.**

Remember the data: about 25 enquiries come in a day, nearly all about whether an item is in stock and what it costs. You reckon that answering each one by hand, looking at the spreadsheet, takes you about 5 minutes, but you have never measured it. The agent looks things up in the same spreadsheet and prepares a draft for each enquiry; sending it is your decision. Your colleague tried it for a week and says it “saves loads of time”.

On paper, design the test you would run before deciding: which enquiries you use, what you time on each side, what you compare it against, what you note besides the time, what result would make you drop it and what the test will not show you. With your paper ready, go on to the check: the feedback is there.

## To take away

- Delegating costs asking, waiting, reviewing and correcting. What the agent takes is the smallest part of the sum.
- If checking is much faster than doing, delegating is usually worth it. If checking costs the same as doing, asked like that it is not worth it.
- A review gets cheaper when you ask for the result with its source next to it and in order, or ask only for what you are going to use. A sample tells you how often something fails, not which ones: it is enough only if the mistake can be undone before it does harm or if you are going to use a count.
- The feeling of saving time is not a measurement. Before deciding, a small test with the criterion written down in advance.
