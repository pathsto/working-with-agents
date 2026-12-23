---
original: 0e840c03986d
---
# The map is for today

## It can go out of date without anyone touching a permission

A map describes how a few things relate: the task, the tool, what arrives and the people. If one changes, some row stops being true, even if the permissions stay the same. It is worth looking at it again when there is a change in:

| What changes | Which rows you look at |
| --- | --- |
| **The task** | The steps, and with them what is connected and what is switched off |
| **Who approves**, or at what times | The pauses: who looks, when and whether they can see the source |
| **What arrives**: other topics, other data, other people writing there | What it reads, other people’s text and the worst that could happen |
| **The tool**: a new function, another screen, another time limit | What is connected, and whether each action can still be undone in the same way |

Next to the map go a date and the name of whoever reviews it. Without that, nobody finds out it has gone out of date.

## What a test shows

Testing the map is passing it invented emails and looking at where each one ends. It can be done on paper, and it is best done before connecting. A test can find a hole. If it does not find one, that shows that **those** emails, with **that** map, ended where they had to end.

Choose emails that differ from one another: a normal one, one asking for something a person decides, one with someone else’s order and one nobody foresaw. The last is usually the one that teaches most.

Once the agent is working, look every so often at what it did: what it read, what it labelled, what it left written. OWASP recommends it and makes clear that this does not prevent the problem: it helps you find it sooner and keep the damage smaller.

## What the map does not promise

A well-made map does not make the agent safe. It shrinks what can go wrong and says who would find it. There is always a part left uncovered, and that is why it has its place on the page.

Sometimes, on writing it, what is left is too much. The United Kingdom’s cyber security centre (NCSC) puts it like this: if the risk that remains cannot be tolerated, it may not be a good use for this technology. “We do this ourselves” is also a possible result of the map.

> **Source:** the point that logging and looking at what an agent does limits the damage without preventing it comes from [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), by OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), adapted in our own words. The point that it may not be a good use if the remaining risk is not tolerated comes from [Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), by the National Cyber Security Centre, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), adapted in our own words. The table of changes and the types of email for testing are our own.

## To take away

- The map goes on one page and before connecting: the steps, what is not connected, other people’s text and what is left uncovered.
- Cross-check the rows: each function with its step, each cut with whoever covers it, each text by someone else to where it ends.
- Whoever approves compares with the source, not with the same copy the agent used. And what the agent changes on its own, someone looks at before anyone else uses it.
- The map is for today. If there is a change in who approves, in what arrives or in the tool, look at it again, even if nobody has touched a permission.

## Decide on your own

Two months have passed. The hall’s agent works with the map from the class: it reads Enquiries, adds labels and leaves drafts, and Norma compares them and sends them. Three pieces of news come up:

- **The holiday.** Norma is going away for two weeks. Nobody else on the committee looks at the calendar. A colleague says: “Let’s switch on sending just for these two weeks, and just for the prices, which are published. After all, in two months we’ve hardly had to correct anything”.
- **The identity documents.** Ten days ago, someone on the committee added to the web page: “To book, send us a photo of your identity document through the form”. Eleven photos have already arrived. Nobody changed any of the agent’s permissions.
- **The new function.** The email tool was updated. On the agent’s permissions screen, already switched on, there is a function that was not there before: “Schedule emails for later”.

On paper, for each one, write which part of the map it touches, what you do and why. With your paper ready, go on to the check: the feedback is there.
