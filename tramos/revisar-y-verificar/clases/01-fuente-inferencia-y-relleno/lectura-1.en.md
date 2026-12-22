---
original: b1f930c0e28a
---
# Three labels

## An answer that all sounds the same

You give an agent a document, ask it a question and back comes a tidy paragraph. Some sentences repeat what the document says. Others combine it. Others do not come from there. They are all written with the same confidence.

The generative AI risk profile by NIST, the United States standards institute, uses the word **confabulation** (also called hallucination) for these systems confidently presenting false or mistaken content, including content that departs from what they were given. It explains it by how they are built: they predict which word comes next. That can produce a text that is correct, and also one that is not. And it warns that the confident tone is one of the reasons people believe it.

That is why the tone is no use for reviewing. What is useful is looking at where each sentence comes from.

> **Source:** what confabulation is, why it appears and the role of the confident tone come from section 2.2 of [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), NIST AI 600-1: we link to it and summarise it in our own words.

## The case for this class

Fictional case. The whole class uses this data.

You are on the committee of a neighbourhood tool library: neighbours take out a tool, use it and bring it back. There is a members’ meeting on Saturday. This is the report for the half-year written by Nélida, who keeps the records. The sentences are numbered so that they can be pointed to.

| No. | The report |
| --- | --- |
| F1 | The library opens on Tuesdays and Thursdays, from 17:00 to 20:00. |
| F2 | From March to August there were 96 loans. |
| F3 | Of those 96, 60 were made on a Tuesday and 36 on a Thursday. |
| F4 | Each loan is of a single tool. The most requested was the drill, with 31 loans. There are 2 drills. |
| F5 | By 31 August all 96 loans had come back: 14 after the 7-day time limit and the rest on time. |
| F6 | 3 tools broke: an angle grinder, a sander and a ladder. All 3 were repaired. |
| F7 | The repairs cost 45,000 pesos in total and were paid for with the members’ fees. |
| F8 | On 1 August a sign reminding people of the time limit was put up on the door. |
| F9 | In July there were 4 late returns; in August, 1. |
| F10 | 4 volunteers staff the library, 2 for each opening day. |
| F11 | Over the half-year, 7 people asked whether tools could be picked up on Saturdays. Nobody noted down who they were or whether they asked for anything afterwards. |

You gave the report to an agent with this *prompt*, which is the text used to ask it for something: “Tell me how the library did and what should change”. This is the answer, written for this class as if it were an agent’s (it is not the output of a real agent). The sentences are numbered too:

> “(1) Between March and August the library made 96 loans. (2) The most requested tool was the drill. (3) More was lent on Tuesdays than on Thursdays. (4) More than 8 out of every 10 loans came back on time. (5) Three tools broke, through misuse. (6) The sign on the door reduced late returns. (7) The neighbours are asking for the library to open on Saturdays. (8) If it opens on Saturdays, there will be more loans.”

## The “according to the source” test

A group of researchers, almost all of them at Google, proposed a simple test for whether a sentence is supported by a document: put “according to the document” in front of it and ask yourself whether what you get can be stated. “According to the report, the most requested tool was the drill”: yes. “According to the report, the tools broke through misuse”: no, the report does not say why they broke.

They also accept what is obtained by reasoning with the document, for example with a sum. In this class we keep that separate, because it is reviewed differently. That leaves three labels:

| Label | What it means | What you have to be able to show |
| --- | --- | --- |
| **Source** | The document says it, in those words or in others | The sentence |
| **Inference** | The document does not say it, but it follows from what it says | The sentences it starts from and the step |
| **Filler** | It does not say it and it does not follow from what it says | Nothing: you looked and there is none |

You may hesitate between source and inference when the sentence says the same thing turned around, with no sum involved: “no tool was requested more than the drill” for “the most requested was the drill”. If you pointed to the sentence, either label works. The border that is not negotiable is the one with filler.

> **Source:** the test of putting “according to” in front and the point that what is obtained by reasoning with the document also counts as support come from [Measuring Attribution in Natural Language Generation Models](https://aclanthology.org/2023.cl-4.2/), by Hannah Rashkin, Vitaly Nikolaev and others, *Computational Linguistics*, licensed [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.en): we link to it and summarise it in our own words. The three labels and the table are this class’s own.

## Four sentences worked out

**Sentence 1. “Between March and August the library made 96 loans.”** F2 says the same in other words. **Source.** It does not have to copy it letter by letter: it has to say the same thing.

**Sentence 2. “The most requested tool was the drill.”** F4. **Source.**

**Sentence 3. “More was lent on Tuesdays than on Thursdays.”** No sentence puts it that way. But F3 gives 60 loans on Tuesdays and 36 on Thursdays, and 60 is more than 36. **Inference**: it starts from F3, and the step is comparing two numbers that are there.

**Sentence 5. “Three tools broke, through misuse.”** There are two claims in one sentence here, and it helps to split it:

- “Three tools broke”: F6. **Source.**
- “Through misuse”: F6 says what broke and that it was repaired, not why. **Filler.** It may be true. It may also be wear and tear. The report does not say.

Sentence 5 is the most dangerous of the four. The first half is true and can be checked, and that lends its confidence to the second. If you read it out at the meeting, you are accusing the people who took them out of something nobody noted down. That is why, before labelling, you split: **one label per claim, not per sentence**.

Sentences 4, 6, 7 and 8 come in the blocks that follow.

> **Source:** the case, the report, the answer and the four worked sentences are this class’s own.
