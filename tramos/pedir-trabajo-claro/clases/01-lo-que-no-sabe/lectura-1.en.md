---
original: eac57dd77cc6
---
# What the receiver does not know

## What is in your head

In the previous stage you decided which parts of a task to delegate. This stage starts once you have decided: now you have to ask for it. And a request has a problem you cannot see from your side. You know what the work is for, who is going to use it, what has already been decided and what went wrong last time. The person who receives it knows only what you wrote.

The providers’ guides say this in similar ways. Anthropic’s suggests picturing the model as someone who knows a lot but is new to your place: they do not know how things are done there, and the more precise your explanation, the better the result. It adds that if you want more than what the task literally asks for, you should ask for it, instead of expecting it to be worked out from a vague request. OpenAI’s calls **context** the information the model may need in order to respond and does not have, for example your own data, and advises putting it in the request.

This is not only about agents. It also happens to a person who receives a job without having been at the meeting. A person sometimes asks. With an agent, do not count on that: what is not in the request, it does not have.

> **Source:** the comparison with someone who knows a lot but is new to your place, and the advice to ask explicitly for what you do not want to leave to inference, come from [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), by Anthropic; context as the information the model needs and does not have, such as your data, comes from [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering), by OpenAI. Neither has an open licence: we link to them and summarise them in our own words.

## The case for this class

Fictional case. The whole class uses this data.

You are on the committee of the market in the square, which your neighbourhood association organises.

| Data | Value |
| --- | --- |
| When | The first Saturday of every month, from 10 to 18, in the neighbourhood square. If it rains, it moves to the following Saturday |
| Stalls | 40. Today 34 are taken, almost all crafts and clothes, and only two food stalls |
| What the committee decided | The 6 free stalls are for home-made prepared food (empanadas, baked goods, preserves), because it is what neighbours ask for most |
| Rules | 8 pages, approved by the stallholders’ assembly. Each stallholder sells what they make: no reselling. Anyone selling food has to have a food handler’s card |
| Stall fee | 6,000 pesos per market day. It pays for cleaning and the portable toilets |
| What each stallholder brings | Their own table and gazebo |
| Signing up | By message to the market’s number or at the committee’s stall, until the Wednesday before the market day |
| Where it is published | In the neighbourhood messaging group, of about 300 people, and on the noticeboard in the square, printed |
| Last time | Last year’s call only said “join the market”, and three resellers signed up who had to be turned down |
| What the committee has and is not needed | The stallholders’ spreadsheet, with each one’s name, ID number and phone number |
| What the agent you have does | It reads files, writes texts and searches the internet. It publishes nothing: you publish |

Your first request was this:

> “Write a text inviting new people to the market in the square.”

And this came back. It is a fictional text, written for this class as if it were an agent’s answer; it is not the output of a real agent.

> “This Saturday, come to the market in the square! Crafts, clothes, music and much more. Bring your family and have a different kind of day. See you there!”

It is well written and it is no use. It invites visitors, and you were looking for stallholders. It says nothing about food. And “this Saturday” it made up on its own: the request did not say when. Whoever does not know, guesses, and what they guess is the most usual thing: “inviting people to a market” usually means inviting them to stroll around.

## Four things the person receiving it does not know

Before you send a request, ask yourself whether it says these four things:

1. **What it is for.** What the result has to achieve and why you need it. “Getting 6 home-made food stallholders” is not the same as “inviting people to the market”.
2. **Who it is for.** Who is going to read or use it, and what they already know. A neighbour who cooks and has never had a stall does not know the rules or the stall fee.
3. **What has already been decided.** The data that is not made up: dates, amounts, requirements, deadlines. It is written exactly as it is, or the paper it comes from is attached and the request says what to look at in it.
4. **What “everyone knows” where you are.** Your own words, agreements nobody wrote down, what went wrong last time. “The committee’s stall” is crystal clear to the stallholders and says nothing to someone who has never been.

And one that comes from the previous stage: **what you do not give it.** Context is what the task needs, not everything you have. The stallholders’ spreadsheet is not needed to write a call, and it holds other people’s data: it does not go in.

## The request, again

> “I need a text to get 6 new stallholders for home-made prepared food (empanadas, baked goods, preserves) for the market in the square. We are looking for food because it is what neighbours ask for most and today there are only two stalls. We are going to publish it in the neighbourhood messaging group and on the noticeboard in the square: it is read by neighbours who cook and may never have had a stall. This data has already been decided and goes in exactly as it is: first Saturday of every month, from 10 to 18; if it rains, the following Saturday; stall fee of 6,000 pesos per market day; each stallholder brings their own table and gazebo; signing up by message to the market’s number or at the committee’s stall, until the Wednesday before. I am attaching the rules: two of them matter for this text, that each person sells what they make and that selling food requires a food handler’s card. Last year’s call only said ‘join the market’ and resellers signed up: make it clear that there is no reselling.”

Where each thing is:

| What the person receiving it does not know | Where the request says it |
| --- | --- |
| What it is for | Getting 6 food stallholders, because it is what people ask for most and there are two stalls |
| Who it is for | Neighbours who cook and may never have had a stall; they read it in the group and on the noticeboard |
| What has already been decided | Day, time, rain, stall fee, table and gazebo, signing up and deadline, written exactly as they are; the rules attached, with the two that matter |
| What “everyone knows” | What happened with the resellers. “The committee’s stall” was left unexplained: the text reaches people who have never been to the market, and it is worth saying where it is |
| What you do not give it | The stallholders’ spreadsheet |

The request is longer, and every line is there because the person receiving it does not know it. Notice also what it does not say yet: how long the text has to be, what tone to use, whether there is an example you like, when you consider it finished. That comes in classes 2 and 3. This class deals with what the person receiving it does not know.

> **Source:** the case, the texts and the four things the person receiving it does not know are our own.
