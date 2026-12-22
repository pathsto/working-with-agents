---
original: 38a628c1a6c4
---
# Where the pause goes

## Asking for approval for everything is not safer

An **approval point** is a pause: the agent leaves the action prepared and does not do it until a person says yes.

After a Friday like the workshop’s, it is tempting to put a pause on every step. Do the sum: 9 orders, 9 notices, 40 photos and 1 parts order are 59 questions. You look at the first ones. By number 30, the easiest thing is to say yes without reading, and the one that mattered may be number 31.

This is called **approval fatigue**: getting tired of approving, so that you pay less attention to what you approve. Anthropic describes it in its own programming tool and says that users accept 93% of permission prompts. That number does not say how many were accepted without looking, or how many were wrong. It shows that in that tool the answer is almost always yes, and then it is easy to stop reading.

A pause is worth something if there are few of them and they are where they are needed.

> **Source:** the term and the 93% come from [How we built Claude Code auto mode](https://www.anthropic.com/research/claude-code-auto-mode), by Anthropic, which has no open licence: we link to it and summarise it in our own words. The company is talking about its own product, and in that passage it does not explain how it worked the figure out. The workshop’s sum is our own.

## Four questions, in order

For each action:

1. **Does any step of the task use it?** If not, it does not need a pause: you do not give it. That is what the previous class covered.
2. **Can it be swapped for one that can be undone?** Moving to the trash instead of deleting. Leaving a draft instead of publishing. Working on a copy. Often this solves the problem with no pause at all.
3. **Can it be undone?** With the three questions from the previous block.
4. **If it cannot be undone, does a mistake cost someone something?** Money, time, data, trust.

And depending on your answers, the action takes one of three paths:

| Path | When | What has to be written down |
| --- | --- | --- |
| **On its own** | It can be undone, or a mistake costs nobody anything | Nothing else |
| **On its own, with a review** | It can be undone within a time limit, and someone is going to look before it runs out | Who looks and when |
| **Waits for approval** | It cannot be undone and a mistake is costly. Or it has a time limit and nobody can be sure of looking before then | Who approves |

OpenAI’s guide points the same way: it asks for a person to step in on actions that are sensitive, irreversible or high-stakes, at least until there is more confidence in the agent, and gives as examples cancelling orders, authorising large refunds and making payments.

> **Source:** the examples and the advice on human intervention come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI, which has no open licence: we link to it and summarise it in our own words. The four questions and the three paths are our own.

## Friday, once more

| Action | Path | Why |
| --- | --- | --- |
| Marking the orders in the spreadsheet | On its own | You go back to the previous version |
| Moving photos to the trash | On its own, with a review | There are 30 days. Rita looks at them the following Monday |
| Emptying the trash | You do not give it | No step uses it, and it takes the time limit away |
| Confirming the parts order | Waits for approval | There is a time limit, but it is short, and at 18:00 the workshop is closed |
| Sending the notices | *You fill it in* | *You fill it in* |

The spreadsheet going on its own has one condition: that nobody acts on it before you look at it. In the workshop, the notices come from the bench sheet and not from the spreadsheet, so a mistake there stays there.

Pauses are grouped: one request with all the parts, not one per part.

## Make the pause a real one

Writing in the prompt “ask me before confirming” is an instruction, and the agent may overlook it. The pause is firmer if it is in the tool: the agent can **prepare** the order, and **confirming** it is on a button that only a person presses.

## The missing row

On paper, fill in the row for the notices: which path it takes and **the reason**. There is an argument against that sounds good: they are routine messages, always the same, and if one goes wrong you send another. The check that follows puts it to the test.
