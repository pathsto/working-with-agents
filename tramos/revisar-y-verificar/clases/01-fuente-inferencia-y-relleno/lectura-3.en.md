---
original: a0ffde2c9d9c
---
# What you do with each one

## The label does not say whether it is true

Before deciding, a clarification that prevents two mistakes. The label says **what support the sentence has in this source**. It does not say whether it is true.

- **A sentence labelled source can be false**, if the source is wrong or out of date. If Nélida miscounted the loans, “there were 96 loans” is still source. The researchers behind the “according to the source” test keep it separate in the same way: one thing is whether the text respects the document, and another, assessed separately, is whether the document is reliable.
- **A filler sentence can be true.** Perhaps the three tools did break through misuse. What is missing is something to state it with.

And could you not trust that what was added is nearly always true? In the 2020 study of news summaries, more than 90% of what the systems had added on their own was false. It is a study with systems from that year and one-sentence summaries: it does not say how often an agent fails today. It does show that “it sounds right and it is not in the document” is not a reason to believe it.

> **Source:** the separation between respecting the document and the document being reliable comes from [Measuring Attribution in Natural Language Generation Models](https://aclanthology.org/2023.cl-4.2/), by Hannah Rashkin, Vitaly Nikolaev and others, licensed [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.en): we link to it and summarise it in our own words. The figure comes, summarised, from [On Faithfulness and Factuality in Abstractive Summarization](https://aclanthology.org/2020.acl-main.173/), by Joshua Maynez, Shashi Narayan, Bernd Bohnet and Ryan McDonald, ACL 2020, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes: summary and the note on what it does not show.

## From the label to the decision

| Label | What you do |
| --- | --- |
| **Source** | You use it. If it matters a lot, you also ask yourself whether the source is up to date and who wrote it |
| **Inference** | You check the step and use it as your conclusion, not as something the source said: “according to the numbers in the report, more than 8 out of every 10…” |
| **Filler that twists** | You replace it with what the source does say |
| **Filler that adds** | You choose one of three: you take it out, you ask someone who may know, or you leave it written as a question |

To choose between those three, look at how much the sentence weighs in what you are going to decide. “Through misuse” changes nothing about what is voted on Saturday: it comes out. **Sentence 8, “If it opens on Saturdays, there will be more loans”**, is filler too: it speaks about something that has not happened, and seven people who asked do not tell you how many will come. But that is exactly what the meeting is going to decide. Taking it out and keeping quiet hides the problem. It is better to leave it as a question: “We do not know whether opening on Saturdays would bring more loans. Shall we try it for a month and count?”.

If you know it from somewhere else, for example because the ladder broke in front of you, the sentence has support, but in another source. Note which one: “I saw it myself, on 12 June”. What you cannot do is put it down to the report.

## Recommendations

“It would be a good idea to open on Saturdays” is not a piece of data: it is advice. It does not get a label. You label **the reasons** it brings. If the ones that hold up the advice are filler, the advice is left without support, even if there are five sentences next to it correctly labelled as source. You do not count how many sentences are right: you look at which ones hold up the decision.

## What if I ask the agent to do the labelling?

You can ask. Anthropic’s documentation suggests, for example, that the model look for a quote from the source for each claim and withdraw the ones that have none. It also makes clear that these techniques reduce the problem and do not eliminate it. They save you looking for the sentence. They do not save you reading it: you have already seen that a claim can point to a sentence that exists and say something else.

> **Source:** the suggestion to look for a quote for each claim and the point that it does not eliminate the problem come from [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), by Anthropic, which has no open licence: we link to it and summarise it in our own words. The table and the cases are this class’s own.

## To take away

- Split the answer into claims and give each claim one label: source, if you can point to the sentence; inference, if you can write the step; filler, if you can do neither.
- An inference needs no outside data. If it needs some, it is filler until someone brings it. The sum coming out right is not enough: the sentence has to say what the sum calculates.
- Filler adds something that is not there or twists something that is. For the second kind, read the whole sentence: who, how many, what they did, when.
- The label is about support, not about truth. What you do with the sentence depends on how much it weighs in your decision.

## Decide it on your own

You asked the agent: “Should we open on Saturdays as well?”. It answered, with the same report:

> “(A) At present the library is open six hours a week. (B) With the four volunteers there are, there are enough to staff Saturday as well. (C) The seven people who asked about Saturday cannot come during the week. That is why I recommend opening on Saturdays from 10:00 to 13:00.”

It is a fictional text written for this class, like the previous one. On paper, for A, B and C write the label, what supports it or what outside data it needs, and what you do with the sentence before the meeting. Then write what is left standing of the recommendation. With your paper ready, go on to the check: the feedback is there.
