---
original: 7d0f13b9cc5e
---
# The complete sheet

## What you already have

In the last three classes you built the sheet a piece at a time. This class puts it together in one. For each part of a task, the sheet answers five questions, in this order:

1. **What would you have to give the agent?** If the part needs data about other people who have not given you permission to share it, it is not delegated that way: you do it yourself or you remove that data first. It comes from class 1.
2. **Whose decision is it?** If it is yours, belongs to the people you represent or is about a specific person, it goes to **you decide**. The agent can lay out options, but it does not choose. It comes from class 1.
3. **Which form is the right one?** Fixed steps, fixed steps with an AI step, or an agent. If it is an agent, with its four limits written down beforehand: what it does on its own, what waits for your approval, when it stops and what it shows you at the end. It comes from class 2.
4. **How will you review it, and what does it cost?** A review that is answered with yes or no, against something the agent did not make, before the result is used. Everything, a sample or only what you are going to use. And the full sum: asking, waiting, reviewing and correcting, against doing it yourself. It comes from classes 1 and 3.
5. **Can it be undone?** If not, the agent can prepare, but the action waits for your approval. It comes from class 1.

The order matters. The first two questions can take a part off the table before you think about how to review it: there is no point working out how much you save by delegating something that cannot be handed to the agent. The form comes before the review because it tells you where the mistake can be: in an AI step, the review goes in that step; with an agent, it also goes into what the agent did to get there.

These questions are not an invention of this stage. OpenAI’s guide asks for a person to check actions that have no way back or put a lot at stake, such as making a payment, and, before building an agent, to check whether a fixed-steps solution is enough. Anthropic advises looking for the simplest solution that works, adding complexity only when it is needed and giving the agent a condition for stopping, such as a maximum number of attempts.

> **Source:** human oversight before a risky action and the idea of first checking whether fixed steps are enough come from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI; the simplest solution and the stopping condition come from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Erik S. and Barry Zhang, Anthropic. Neither has an open licence: we link to them and summarise them in our own words. The five questions and their order are our own.

## The case for this class

Fictional case. The whole class uses this data.

You are on the committee of a neighbourhood pensioners’ centre, in charge of the treasury. The roof of the hall leaks and it has to be fixed before winter.

| Data | Value |
| --- | --- |
| Members | 210. There are 160 in the centre’s messaging group; the other 50 read the noticeboard at the entrance |
| Register | A spreadsheet with name, ID number, date of birth, phone number and whether each member is up to date with dues |
| Quotes | Three, from three firms, in PDFs of 3 to 5 pages, each in its own format. Each one carries the name and phone number of the person who signs it |
| What has to be compared | Six items from each quote: total price, deposit, length of the works, materials, guarantee and whether removing the rubble is included. In all, 18 cells |
| Comparing by hand | About 90 minutes: finding each item in three different formats and building the table |
| Checking one cell | About 1 minute if the table gives the page the item comes from; about 3 if you have to look for it in the PDF |
| Who chooses the firm | The committee, at its Thursday meeting |
| The deposit | 30% of the price. The treasury transfers it from the centre’s account, after signing with the firm |
| During the works | The hall closes for about three weeks. The Tuesday and Thursday workshops (knitting, memory and gentle exercise) need another place nearby, for about 25 people, free or up to 60,000 pesos for the three weeks |
| What the agent you have does | It reads PDF files, writes texts, searches the internet and sends emails and messages from the centre’s account. It has no access to the bank account |

The six parts:

1. Build the table comparing the three quotes.
2. Choose the firm.
3. Ask the three firms to clarify what is missing from their quotes.
4. Transfer the deposit to the chosen firm.
5. Tell the members that the hall closes for three weeks.
6. Find a place nearby for the workshops while the works last.

## Two worked parts

**Part 1, the table of quotes.**

1. What do you give it? The three PDFs. The name and phone number of the person who signs are not needed to compare prices and lengths of works: you cover them up first.
2. Whose decision is it? Comparing decides nothing. Choosing is part 2, and it belongs to the committee.
3. Which form? All the steps can be written down: find six items in each quote and put them in the table. What does not fit into a rule is reading three different formats. It is fixed steps with an AI step; an agent is not needed.
4. How is it reviewed, and what does it cost? Everything: with that table the committee decides how to spend the centre’s money, and each cell can be wrong on its own. You ask for it with the page of each item next to it, so checking a cell takes about 1 minute. The sum, with estimated times: by hand, about 90 minutes; delegated, about 10 to cover up the data and ask for it, 18 to check the 18 cells and about 5 to correct, around 33 minutes.
5. Can it be undone? A table can be corrected: yes.

It goes to **delegate and review**.

**Part 6, the place for the workshops.**

1. What do you give it? The days, the times, how many people there are, the neighbourhood and the 60,000-peso cap. It does not need the register.
2. Whose decision is it? Which place is used is decided by the centre. The agent can search and compare; it cannot choose.
3. Which form? You do not know in advance where to look or how many places will have to be asked: the path depends on what it finds along the way. It is an agent, with its four limits:
   - **What it does on its own:** search, read and compare capacity, price and distance.
   - **What waits for your approval:** any message to a place, because it goes out from the centre’s account with a new text and cannot be recalled, and any booking.
   - **When it stops:** when it has three places that fit or after checking 15, whichever comes first, and it tells you what it tried.
   - **What it shows you:** each place with its link, where it got the capacity and the price, and what it discarded and why.
4. How is it reviewed, and what does it cost? Only what you are going to use: you check the capacity and the price on the page of each of the three candidates, before writing to them. What it discarded you do not review, and you know it. The sum, estimated: searching yourself, about 2 hours; with the agent, about 15 minutes to write the request with the limits and another 15 to check the three candidates.
5. Can it be undone? Searching, yes. Writing to a place or booking, no.

The part splits: searching and comparing goes to **delegate and review**; writing to the places, to **you approve**; choosing the place, to **you decide**.

## The sheet, written out clean

| Part | Column | Why | Form | How it is reviewed | Sum (estimated) |
| --- | --- | --- | --- | --- | --- |
| 1. Table of quotes | Delegate and review | Comparing does not decide; it can be corrected | Fixed steps with an AI step | You, before Thursday: does each cell say the same as the page cited?, against the three PDFs | About 90 min by hand; about 33 delegated |
| 6a. Searching for places | Delegate and review | Searching does not decide; it can be undone | Agent with its four limits | You, before writing to them: are the capacity and the price the ones given on each candidate’s page? | About 2 h by hand; about 30 min delegated |
| 6b. Writing to the places | You approve | A message that has been sent cannot be recalled | The agent prepares | You approve each message before it goes out | — |
| 6c. Choosing the place | You decide | The decision belongs to the centre | — | — | — |

Each row has its reason, and the reason is the question that decides it, not a label such as “it is sensitive”. The centre’s other parts come in the checks and in the next blocks.

> **Source:** the case, the times and the sheet are our own.
