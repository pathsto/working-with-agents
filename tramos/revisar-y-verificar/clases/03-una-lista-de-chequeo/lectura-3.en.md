---
original: e15d5fb265d0
---
# Trying the list

## A list gets things wrong too

Version 1 finds the errors it came from. That is the least it can do: it was written while looking at them. What you do not know is what it does with a sheet it has not met.

Nor can you take it for granted that a list helps. In an experiment published in 2022, 70 programmers took part, most of them with little experience in reviewing. They reviewed three code changes: some with a checklist, others with a guided checklist that took them item by item and others with nothing. The ordinary list helped only in one of the two large changes, the more complex one; the guided one, only in the small one. In general they found few errors, with or without a list, and the authors could not draw strong conclusions. It is about code, with lists those people had not written. It does not say that lists are useless. It says that you should try yours.

> **Source:** summarised from [Do explicit review strategies improve code review performance? Towards understanding the role of cognitive load](https://doi.org/10.1007/s10664-022-10123-8), by Pavlína Wurzel Gonçalves, Enrico Fregnan, Tobias Baum, Kurt Schneider and Alberto Bacchelli, *Empirical Software Engineering*, 2022, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes: summary and the note on what it does not say.

## Two ways of failing

| What happens | What we call it here | What it costs |
| --- | --- | --- |
| There is an error and no step flags it | **It gets past** | The error is published |
| The sentence is right and a step flags it, or makes you take it out | **It flags wrongly** | You lose something true and, if it happens often, you stop paying attention to the list |

To see both you need a text that has errors **and** right sentences that look like them. And you need to know which they are, without using the list. That is why the trial goes in this order:

1. Choose a text you have not used to build the list, with its source.
2. Go through the list, step by step, and note what it flags.
3. Then review the whole text without the list, as in the previous classes: sentence by sentence with the source, and the source against the text.
4. Compare. What turned up only in point 3 got past the list. What the list flagged and was right, it flagged wrongly.
5. Correct the step that failed and go through the **whole** list again.

## The June trial

This is what the June log says, also fictional:

- 30 animals came in: 18 dogs and 12 cats.
- Adoptions: 11 in May, 15 in June.
- On 2 June a new sign was put up on the pavement.
- On Tuesday 10 we closed in the afternoon because the water was cut off.
- On Saturday 28, from 10 to 1, blankets are being collected at the door.

And this is what the sheet says, written for the class:

> “(1) In June 30 animals came in and half of them have already found a home. (2) On Tuesday 10 we closed in the afternoon because the water was cut off. (3) Since we put up the new sign, more people are deciding to adopt. (4) On Saturday 28, from 10 to 1, we are collecting blankets at the door.”

Version 1 was run and then everything was reviewed without it:

| Sentence | What the list did | Without the list | Result |
| --- | --- | --- | --- |
| 1. Half have already found a home | Step 3: “15 ÷ 30. The 15 are June adoptions. The log does not say that they are of the ones that came in during June”. It flags it | It does not hold: people may have adopted animals that were already there | **Rightly flagged** |
| 2. The water was cut off | Step 4: it has “because”. It takes it out | The log gives that cause | **Flagged wrongly** |
| 3. The sign | Step 2: adoptions went up from 11 to 15, it matches. Step 4: there is no “because”. It does not flag it | It suggests a cause the log does not give | **Got past** |
| 4. The blankets | Steps 1 and 3: it matches | It is right | Fine |

Sentence 1 is the best news. There is no 80% and it is not March, and step 3 found it all the same: it is about the type of error, not the case.

Step 4 failed in both ways, and for the same reason. It looks for **words** instead of looking for what the sentence claims. The cause with the sign does not use “because”. And it takes things out without looking at the log, which in sentence 2 had the answer. Two of its parts are corrected, where to look and what to do, and the copied sentence becomes what is noted:

> **Causes.** For each sentence that suggests that one thing happened because of another, even if it does not say “because”, copy the sentence in the log that gives the cause. If there is none, take the cause out.

With that and the step on people’s data, version 2 has five steps. The whole of it was run again: it flags 1 and 3, and leaves 2 and 4.

The WHO manual asks for the same with a modified checklist: to try it on a small scale, with those who are going to use it, correct it and try it again before extending it.

> **Source:** the small-scale, repeated trial comes from the section “Modifying the Checklist” in [Implementation Manual: WHO Surgical Safety Checklist](https://www.who.int/publications/i/item/9789241598590), by the World Health Organization, 2009, with no open licence: we link to it and summarise it in our own words. The table of failures, the five points and the trial are this class’s own.

## When it flags nothing

A sheet that passes all five steps is not “right”: **the list found nothing of what it looks for**. There may be an error of another type, or the log may be wrong. Always leave a free final read. If something turns up there, first see whether any step should have caught it. If so, that step is corrected; if there is none, a new one is considered.

Nor is a step going months without flagging anything enough to take it out. Look at what would happen if that error got past. If it is serious and the step takes a minute, it stays.

## To take away

- A step comes from a type of error and says three things: where to look, what to do with the source and what to note. You note what you saw, not a tick.
- The list has to be short enough to use the whole of it. What goes in is what could harm someone or make them do something wrong, if nothing else catches it. The most serious goes first.
- At least one step goes from the source to the text: it is the one that finds what the text does not mention at all.
- It is tried on a new text, looking at what gets past and what it flags wrongly. You correct the step and go through the whole list again.

## Decide it on your own

In July the sheet was reviewed by Norma, with version 2 and without anyone explaining anything. Then someone reviewed everything without the list. Three things happened:

- **A.** The sheet did not say that from August the shelter opens at 3 and not at 2. The log did, in the part called “Other”. Norma had done step 1 by looking only at the part of the log called “Notices”.
- **B.** Norma flagged “The vet advises waiting until the puppies have finished their vaccinations before bathing them”. The note says: “It is not advisable to bathe the puppies before completing their vaccinations”. The note Norma left: “They are not the same words”.
- **C.** The sheet thanked Ferretería Sur, a hardware shop, for the paint. The log said the same, and the steps flagged nothing. The paint had been donated by the builders’ yard on the next block: it was written down wrong in the log.

On paper, for each one write whether it got past, whether it was flagged wrongly or whether it is something else, and what you change: a step, which one and how it reads, or nothing in the list. With your paper ready, move on to the check: the feedback is there.
