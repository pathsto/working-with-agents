---
original: 9dd63eb21220
---
# The full sum

## What you do not see when the agent finishes quickly

In class 1 you saw that delegating saves time only if reviewing takes less than doing it. This class works out that sum properly: **how much does delegating a part really cost?**

When an agent gives you back in two minutes something that takes you an hour, it looks as if you saved 58 minutes. But those two minutes are only what the agent took. The full sum has five parts:

1. **Asking.** Giving it what it needs: the files, an example of how you want the result, the conditions.
2. **Waiting.** What it takes to give it back, if you cannot do anything else in the meantime.
3. **Reviewing.** Checking the result with yes or no, against something the agent did not make, as in class 1.
4. **Correcting.** Fixing what you found wrong, or redoing it if it is no good.
5. **What a mistake you did not see costs.** It is not measured in minutes, but it is part of the decision: a price charged wrongly, a customer who bought the wrong thing.

Delegating is worth it when the first four add up to quite a lot less than doing it yourself, and the fifth is a risk you can accept.

These costs are not an invention of this class. In the 2025 METR trial you saw in class 1, the researchers recorded the developers’ screens while they worked. When they could use AI, they spent less time writing code and searching for information, and more time asking the AI for things, waiting for its answers and reviewing them. They accepted fewer than half of the AI’s suggestions, and all of them said they had to modify what the AI generated. On part of the recorded tasks, reviewing and cleaning up what the AI produced took about 9% of their time.

It is a trial with experienced developers, on projects they knew well: it does not say how much these costs weigh in other kinds of work. What it does show is that they exist and that they are easy to forget when you only look at how fast the tool answers.

> **Source:** how the time recorded on screen was split, that they accepted fewer than 44% of the suggestions, that they had to modify what they accepted and the 9% of time spent reviewing and cleaning up come, translated and summarised, from [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089), by Joel Becker, Nate Rush, Elizabeth Barnes and David Rein, METR, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: translation, selection of figures and summary in our own words. The five parts of the sum are our own.

## The case for this class

Fictional case. The whole class uses this information.

You run the admin side of a neighbourhood hardware shop. Someone offers you an AI agent, and your colleague at the counter says that with it four tasks “get done in minutes”. The times are the ones you reckon: you have never measured them.

| Item | Value |
| --- | --- |
| Who works there | Three people; you run the admin side |
| Item spreadsheet | 800 items, each with its code, its price and how many there are |
| Wholesaler’s list | Every month it sends a PDF with about 150 prices that change, each with its code. It does not come in the order of your spreadsheet |
| Entering the prices by hand | About 2 hours: about 50 seconds per row |
| Checking a row against the PDF | About 40 seconds if you have to look for the item in the PDF |
| New products for the online shop | 40, each with the manufacturer’s data sheet: dimensions, material and use |
| Writing a description by hand | About 10 minutes each |
| Checking a description against its data sheet | About 2 minutes |
| Lease for the shop premises | 14 pages. It expires on 31 March and you have to decide whether to renew it. Reading it all: about an hour |
| Enquiries by message | About 25 a day, nearly all about whether an item is in stock and what it costs. Answering them by hand, looking at the spreadsheet: about 5 minutes each |
| What the agent you are offered does | Reads PDF files, writes texts, looks things up in the item spreadsheet and prepares draft replies. It does not send anything on its own |

The four parts:

1. Entering into the spreadsheet the 150 new prices from the wholesaler’s PDF.
2. Writing the descriptions of the 40 new products for the online shop.
3. Summarising the lease so you can decide whether to renew it.
4. Preparing draft replies to the enquiries by message, which you send yourself.

## Two worked cases

**Part 2, the descriptions.**

- Writing them yourself: 40 descriptions of 10 minutes, about **400 minutes**, almost seven hours.
- Delegating them: asking for them, with the 40 data sheets and an example of how you want each text to look, about 15 minutes. Reviewing them: each one against its data sheet, are the dimensions and the material the ones on the data sheet?, 2 minutes times 40, about 80 minutes. Correcting: suppose one in five has something wrong; that is 8, at 3 minutes each, about 24 minutes. In total, about **120 minutes**.

It is worth it, by a long way: about four and a half hours less. The reason is that here **checking is much faster than doing**. Writing a description means thinking about what to say; checking it means reading two numbers and a word against the data sheet.

**Part 3, the lease.**

- Doing it yourself: reading it all, about **60 minutes**.
- Delegating it the way your colleague asked, “summarise the lease for me”: asking for it, a couple of minutes. Reviewing it: to know whether the summary says the same as the lease and did not leave out anything important, you have to read the lease. Again, about 60 minutes. In total, **more than 60 minutes**.

Asked like that, it saves nothing. And if you do not review it, you decide on a renewal lasting several years on the basis of a text you did not check: the fifth part of the sum, the mistake you did not see, is the most expensive one here. Here **checking costs the same as doing**.

| Part | Doing it yourself | Delegating it: asking, reviewing and correcting | Worth it like this? |
| --- | --- | --- | --- |
| 2. Descriptions | About 400 min | About 120 min | Yes: checking is much faster than writing |
| 3. Lease | About 60 min | More than 60 min | No: to check the summary you have to read it all |

That the lease is not worth it **like this** does not mean nothing about it can be delegated. In the next block you will see whether changing the form of the request changes the sum. Parts 1 and 4 come in the check and in the last block.

> **Source:** the case, the times and the table are our own.
