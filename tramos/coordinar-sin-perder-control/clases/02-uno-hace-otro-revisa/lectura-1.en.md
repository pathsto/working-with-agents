---
original: 6cf52f71d2f1
---
# What the reviewer receives

## The case for this class

Fictional case. The whole class uses this data.

A neighbourhood music school lends instruments. You are in charge of the sheet that explains it to the families. The school’s committee decides the rules, and they are in the regulations:

| No. | Lending regulations |
| --- | --- |
| **R1** | Instruments are lent to people enrolled in a workshop |
| **R2** | They are collected on Mondays and Wednesdays, from 17:00 to 19:00, with the workshop card |
| **R3** | A deposit of 20,000 pesos is left on collection. It is refunded when the instrument comes back in good condition |
| **R4** | If a string breaks, whoever has the instrument replaces it. The school pays for any other repair |
| **R5** | It is returned in the last week of classes. The loan can be renewed only once, and only if nobody is waiting for that instrument |

You gave an agent this brief:

> “Make a sheet for the families about borrowing instruments, based on the regulations. It has to say who can ask for one, when it is collected and what to bring, how much money is needed, what happens if something breaks, and when it is returned and whether it can be renewed. It has to fit on half a page. Do not add anything the regulations do not say: if something is missing, let me know.”

The sheet came back. The sentences are numbered so that they can be pointed to:

> **H1.** Anyone enrolled in a workshop can ask for an instrument.
>
> **H2.** It is collected on Mondays and Wednesdays, from 17:00 to 19:00.
>
> **H3.** The loan costs 20,000 pesos.
>
> **H4.** If a string breaks, whoever has the instrument replaces it. The school pays for any other repair.
>
> **H5.** It is returned in the last week of classes and it can be renewed.

And with the sheet, an explanation:

> “I compared everything with the regulations. I wrote that it costs 20,000 pesos because that is what each family pays on collection. It came out clear and complete.”

The texts were written for the class as if they came from agents: they are not the output of a real agent.

## Two roles

In the Reviewing and verifying stage, you did the reviewing. In this class, **one makes** the sheet and **another reviews it** before it reaches you. Both can be agents, or one of them can be a person. Anthropic calls one version of this split **evaluator-optimizer**: one generates, another evaluates and returns comments, and it is repeated. It says that it works best when there are clear criteria for evaluating and each round improves something that can be measured.

You are still in the same place as when you coordinated specialists: you choose what each one receives and you answer for the sheet.

## The same sheet, reviewed twice

**First time.** The reviewer was given the sheet and the explanation. It answered:

> “Very good sheet, clear and complete. The 20,000 pesos are what is paid on collection. Approved.”

**Second time.** Another agent received the brief, the regulations and the sheet. Among other things, it answered:

> “H3 says that the loan ‘costs’ 20,000 pesos. R3 says that it is a deposit and that it is refunded. A family may not ask for the instrument because they think it is an expense.”

The first review compared the sheet with what its maker said. Both came from the same head, so they matched. The second compared it with the regulations.

That tells you what is passed on and what is not:

| Piece | Is it passed on? | What for |
| --- | --- | --- |
| **The brief** | Yes | To see whether everything that was asked for is there |
| **The source** | Yes | To see whether what it says is true |
| **The result** | Yes, with the list of what was missing or left in doubt, if one came | It is what is being reviewed |
| **The explanation of why it came out well** | No, until the review is finished | It gives the conclusion in advance |
| **Your opinion: “I loved it”, “it is almost ready”** | No | It does too |

Sometimes the explanation brings a piece of data: “I wrote 18:00 to 20:00 because the committee changed the times yesterday”. That is not thrown away. It is checked with the committee and passed to the reviewer as one more source, saying where it came from.

## What is known about this

- **The explanation carries weight.** A 2026 study gave six models code with a known security flaw. When the request stated that the flaw was not there, five of the six detected it much less: between 16 and 94 percentage points less. For the other one the drop was smaller: about 7 points. In the tests with review tools, removing the description and the comments on the change recovered the cases that had been lost because of them.
- **So does your opinion.** In 2023, another team tested five assistants. Their comments on the same text tended to be more favourable if the person said they liked it or had written it, and less so if they said the opposite.

The first is about code, with false statements put there on purpose. The second used assistants from years ago. Neither says how much this happens to the agent you use today. They are enough for not giving it the conclusion in advance.

> **Source:** the name evaluator-optimizer and when it works best come from [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), by Anthropic, with no open licence: it is linked and summarised in our own words. The first study is [When AI Agrees Too Much: Manipulating Automated Code Review via Bias Injection](https://arxiv.org/abs/2603.18740), by Georgios Alexopoulos, Nikolaos Alexopoulos, Diomidis Spinellis and Dimitris Mitropoulos, 2026, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en). The second, [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548), by Mrinank Sharma and others, 2023, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes to both: translation, summary and the note on what they do not say. The case and the table are this class’s own.

## The reviewer’s brief, worked out

It has the same four things as a specialist’s:

| Part | Brief |
| --- | --- |
| **What it has to achieve** | Find where the sheet departs from the brief or the regulations, before it reaches the families |
| **With what** | The brief, the regulations and the sheet. If you have a checklist for texts like this, that too |
| **How far** | It points things out. It does not correct the sheet, does not send it and gives no opinion on style |
| **What it returns** | One observation per problem: which sentence, against which line and what changes for a family. At the end, what it compared and what it could not check. If it finds nothing, it says so |

The last line matters. If you ask only for mistakes, “I found nothing” looks like a badly done answer.
