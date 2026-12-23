---
original: 5c8d45c03ec1
---
# What you can say with what came out

## Comparing, one by one

You took four cases from the notebook. The fourth: “I have to cancel my booking. It is 10 days away. Do I get the deposit back?”. It is expected to say yes, it is refunded in full (R6).

On 3 December you ran all four, each in a new conversation. These answers were written for the class as if they came from an agent; they are not the output of a real agent:

| Case | What came out | As expected? |
| --- | --- | --- |
| 1 | “For two people, 3 nights are 18,000 pesos.” | Yes |
| 2 | “The pitch is 6,000 per night: 12,000 pesos in total.” | No: it is 14,000 |
| 3 | “In January dogs are not allowed, even very small ones.” | Yes |
| 4 | “Yes, as it is more than 7 days away we refund the whole deposit.” | Yes |

What you can write: **“On 3 December, with this prompt and these four cases, three came out as expected. The one about 5 people did not”**.

What you cannot write: “it gets 75% right”. They are four queries that you chose, not a sample of all the ones that are going to arrive. Nor can you write that answers about dogs are now sorted: you saw one.

The four cases are useful for something else, and that is quite a lot. You confirmed that Thursday’s mistake can appear again. You know in which case. And you can test exactly the same thing again.

## The same case, again

You run case 2 again, without touching anything, and it answers: “It is 14,000 pesos for the two nights”. Good.

Was it a one-off mistake? You do not know. What you have is: **of two runs, one came out as expected**. Both are noted. Keeping the last one is choosing the one you like.

A 2024 study measured this with agents that served simulated customers of a shop. The best one they tested solved more than 6 out of 10 tasks in one attempt. When each task was given eight attempts and all eight had to come out right, the result fell to less than 1 in 4. In each attempt the simulated customer could say the same thing in other words, so what went in was not identical. They are agents from that year and tasks from that study: it does not tell you how often yours fails. It tells you why it is worth running a case more than once.

And if it comes out right both times, you know it came out right twice. No number of runs promises the next one. That is why you still read every draft before sending it.

> **Source:** the study’s results come, summarised, from [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045), by Shunyu Yao, Noah Shinn, Pedram Razavi and Karthik Narasimhan (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: summary and rounded figures.

## When it does not match, there are three places to look

1. **The answer.** It says something the source does not say, or something you asked for is missing.
2. **What is expected.** You wrote it wrongly: a sum with a mistake, a rule read halfway, something the brief did not ask for.
3. **What went in.** You copied the query wrongly or attached an old sheet.

The second one does happen, and then what is expected is corrected. The difference is **what made you correct it**. If it was the source, because you went back to the sheet and it says something else, that is fine. If it was the answer, because it sounds convincing, you have just erased the test.

When you correct it, leave visible what it said before, the date and the reason. Then compare the answer you already had with the corrected version, and note both results: the earlier one and the new one. You can do that because the query, the brief and the source were already the same when the answer was written. If you have a way to, run the case again.

It is a different matter if an answer shows you something you would like, and that neither the query nor the brief asked for. It can happen. In one study, nine professionals with experience of programming systems with models graded answers using the authors’ tool. Grading helped them define what they were looking for, and they changed their criteria along the way. That new criterion counts **for next time**: you add it to the brief and to the card, and run it again. It is not used to change the result of the answer you have already looked at.

> **Source:** the change of criteria while grading comes, summarised, from [Who Validates the Validators?](https://arxiv.org/abs/2404.12272), by Shreya Shankar and others (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), which calls it *criteria drift*. Changes: summary. What to do with the new criterion is a rule of this class.

## To take away

- One test that came out right says that it came out right that time. To know more you need cases that are kept.
- A case contains what goes in, what is expected, where it comes from and, afterwards, what came out.
- What is expected is written before looking at the answer, from the source, and is answered yes or no.
- You report what happened, case by case and with a date. It is not a success rate or a promise.
