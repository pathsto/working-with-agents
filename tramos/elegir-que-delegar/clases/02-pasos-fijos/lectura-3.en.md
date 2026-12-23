---
original: 891820e53c7e
---
# When the agent decides the steps

## What changes

With fixed steps, you review the path once, before using it. With an agent there is no path to review beforehand: it builds it while it works. So what you would review in the steps with fixed steps, with an agent you have to set **in the limits**, before it starts.

Anthropic describes an agent’s work like this: it receives the task from a person, plans and acts on its own, and can go back to that person when it needs information or a judgement. It recommends that the agent can pause for input at checkpoints, that it has a condition for stopping, such as a maximum number of attempts, and that it shows the steps it is planning. OpenAI asks for the same thing from another angle: that the agent hands control back to a person when it fails several times in a row and before a risky action.

That gives four limits, written down **before** you hand over the task:

| Limit | What you write | Why |
| --- | --- | --- |
| What it does on its own | The actions it can take without asking you: searching, reading, comparing, preparing | If you do not say so, the agent uses every tool it has |
| What waits for your approval | What cannot be undone (a payment, a message with new text) and what needs data you do not give it | It is the fourth question from class 1, now before the agent starts |
| When it stops | A cap on attempts or on time, and what it does when it reaches it: stop and tell you what it tried | A goal that may never be met is not a condition for stopping |
| What it shows you at the end | The result and what it did to get there: where it searched, whom it wrote to, what it ruled out | You did not see the steps as they happened: you review them afterwards, before using the result |

Three common mistakes when writing them:

- **Trusting the agent to know when to ask.** If a payment is not written down as “waits for approval”, to the agent it is just another tool.
- **Making the goal the only stopping condition.** “Until you find it” may never end, and every attempt costs something.
- **Asking only for the result.** A tidy result does not say where it came from. If the agent does not show what it did, you cannot check it against the source.

The four limits do not take away what makes the agent useful: it still decides its steps, but inside a space you set.

> **Source:** the agent’s work cycle, the checkpoints, the stopping condition and showing the planned steps come from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Erik S. and Barry Zhang, Anthropic; the two moments when the agent hands control back come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI. Neither has an open licence: we link to them and summarise them in our own words. The table of the four limits and the common mistakes are our own.

## Decide it on your own

Go back to part 5 of the shop: **finding the 9-speed rear derailleur** that is no longer made. You already know it needs decided steps.

Remember the facts: the customer agreed to pay up to 60,000 pesos; none of the three suppliers has it; the agent you are offered can search the internet, read and send emails from the shop’s account and pay with the shop’s card. The appointment book has the customer’s name and phone number. You have a written, approved text for asking sellers, the same for everyone: it asks whether they have the part, the price and the delivery time.

On paper, write the four limits for this task: what it does on its own, what waits for your approval, when it stops and what it shows you at the end. For each one, note what could go wrong if you did not write it. With your paper ready, go on to the check: the feedback is there.

## To take away

- Before choosing an agent, ask yourself whether you can write down all the steps. If you can, fixed steps are enough: they are reviewed once and repeat what was reviewed.
- If a single step does not fit into a rule, such as reading free text, AI can do that step inside fixed steps. It is not an agent, and the review goes on that step.
- An agent is worth it when the path depends on what it finds along the way. It costs more and you do not know in advance what it will do.
- With an agent, what you cannot review in the steps you set in the limits: what it does on its own, what waits for your approval, when it stops and what it shows you at the end.
