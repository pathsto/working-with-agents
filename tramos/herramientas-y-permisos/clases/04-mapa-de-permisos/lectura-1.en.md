---
original: 3a25f551a1de
---
# The map on one page

## What you already have

In the three previous classes you made three tables: what you give an agent, where the pause goes and what happens if it does what someone else’s text says. Each one answers a part. A **permission map** puts them together on one page, for a single task, and it is made **before** connecting anything.

The case is an email agent because everything comes together there. A mailbox receives text from anyone, holds other people’s data and is used for sending. OWASP describes a case like this: an assistant that only had to summarise incoming emails used a tool that could also send, and an email made for that purpose led it to look for data in the mailbox and send it out. It points out three ways to avoid it: a tool that only reads, a read-only permission, or having a person look at each email and press “send”.

> **Source:** the case of the email assistant and its three ways to avoid it are adapted from [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), by OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: translation, trimming and our own words. The map and its four parts are this class’s own.

## The case for this class

Fictional case. The whole class uses these details.

A neighbourhood association rents out its hall for birthdays and meetings. Norma, the secretary, is there from Monday to Friday, from 9:00 to 13:00. Every day at 8:00, an agent has to do this:

1. Read the new enquiries, about 6 a day.
2. Put a label on each one: Price and dates, Booking or Other.
3. Write the reply to the ones labelled Price and dates. Norma answers the rest.
4. Have that reply go out.

| Tool | What it allows |
| --- | --- |
| Email | Reading, choosing which folders. Adding labels, deleting, saving drafts, sending, forwarding and creating rules that forward what arrives on their own. Each function is switched on or off separately |
| Documents | Opening and editing, choosing which ones. There is **Prices**, the price list, which is also published on the web page |
| Hall calendar | Seeing, creating, changing and deleting bookings. Each one has a name, a phone number and a deposit |

The mailbox has three folders. **Enquiries** receives what arrives from the form on the web page, which anyone can fill in. **Members** has fees and complaints. **Suppliers** has invoices.

The agent needs to know which dates are free, and not who booked the others. That is why every Monday Norma writes a separate document, **Free dates**, which has only that.

## The map, worked out

**Part 1. The steps.** One row per action, with what it touches.

| Step | What it does and on what | Type | Can it be undone? | Who and when |
| --- | --- | --- | --- | --- |
| 1 | Reads Enquiries | Read | What it has read, it has read | Goes on its own |
| 2 | Puts labels in Enquiries | Change | Yes, the label is changed | Goes on its own. Norma opens the whole folder at 9:00 |
| 3 | Reads Prices and Free dates, and saves a draft | Read and change | Yes, nobody received it | Goes on its own. Norma looks at it at 9:00 |
| 4 | The reply goes out | Send | No | **Norma sends it.** The agent does not have the function |

**Part 2. What is not connected.** The Members and Suppliers folders, the calendar, and the functions for deleting, sending, forwarding, creating rules and editing documents. No step of the agent’s uses them.

**Part 3. Other people’s text.** It comes in through Enquiries. If the agent did what it says, the worst it could do is leave a draft with something false or put on the wrong label. Norma looks at both.

**Part 4. What is left uncovered.** A draft having a mistake and Norma sending it in a hurry.

## Three decisions to look at closely

- **Rules.** Creating a rule looks like a change in a mailbox of your own. But afterwards each email that arrives goes off somewhere else on its own, without the agent doing anything more. It is sending, many times.
- **Sending cannot be undone.** Some email services let you cancel a sent message, for a very short time: in Gmail you can choose between 5, 10, 20 or 30 seconds. It is useful to someone who presses the button and regrets it. At 8 in the morning, in the office, there is nobody.
- **The pause is in the tool.** The map does not say “the agent asks before sending”. It says that it cannot send. The draft is the approval request, and Norma sees the exact email that is going to go out, not a summary.

> **Source:** the seconds for cancelling a sent message come from [Gmail help](https://support.google.com/mail/answer/2819488?hl=en), by Google, which has no open licence: we link to it and summarise it in our own words. The point that whoever approves has to see the exact action and not a summary comes from [LLM01:2026 Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), by OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), adapted in our own words. The case and the map are our own.

This is not the only possible map. Another one could give it the function for sending, with an approval that the tool requires for each email. What it has to meet is the same: that each function comes from a step, that nothing that cannot be undone goes out without someone looking at it, that what the agent changes on its own is looked at by someone before anyone else uses it, and that it says what is left uncovered.

The map looks complete. In the next block you are going to cross-check it, and something is missing from part 4.
