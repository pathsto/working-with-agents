---
original: 42a0f8da5875
---
# A reference answer

## Part 1. The tree report

| Claim | Label | What supports it, or what is missing | What I do |
| --- | --- | --- | --- |
| 1. In May 120 trees were planted | Source | V1 | I use it |
| 2. In November 99 were still alive | Inference | V5: 45 + 36 + 18 = 99 | I use it |
| 3. In Norte and Centro 9 out of every 10 survived | Inference | V1 and V5: 45 out of 50 and 36 out of 40; both give 90% | I use it |
| 4. In Sur 12 dried up, more than in the other two put together | Inference | V1 and V5: 30 − 18 = 12; in Norte, 5, and in Centro, 4, which add up to 9 | I use it |
| 5. Those in Sur dried up for lack of watering | Filler that adds | V6: no study was made of why. Besides, V2: in Sur the species is different | I leave it as a question |
| 6. The neighbours in Sur did not do the watering | Filler that twists | V4 says they were asked to. It does not say whether they did | I ask in Sur before saying anything |
| 7. The crew watered once a week in Norte and Centro | Source | V3 | I use it |
| 8a. The next planting is in May | Source | V8: it is planned for May | I use it, with “is planned” |
| 8b. It already has a budget | Filler that twists | V8 says the opposite: it was submitted and has not been approved | I replace it with what V8 says |
| 9. There are more trees left in the nursery than dried up | Inference | V1, V5 and V7: 120 − 99 = 21, and 25 is more than 21 | I use it |
| 10. If the crew waters in Sur, 9 out of every 10 will survive | Filler that adds | It is a future result, and it assumes the cause was the watering | I leave it as a question |

**The most misleading ones are 5 and 9**, in opposite directions.

5 looks like a textbook inference. Three pieces of data point the same way: in Norte and Centro the crew watered, in Sur it did not, and in Sur many more dried up. But write the step: “since what was different in Sur was the watering, they dried up because of the watering”. The watering was not the only thing that was different: so was the species, and there may be more differences the report does not mention. And V6 says no study was made. It is a good suspicion, and it is written as a suspicion.

9 looks like filler. It sounds like someone’s opinion that the nursery is enough, and no sentence compares those two things. But the claim does not say that it is enough or that those trees are right for Sur: it says there are more of them. That comes out with two sums.

6 pulls 5 along: if the neighbours did not water, then watering was lacking. Two filler sentences that lean on each other look firmer than one alone. Neither has any support still.

If you put “adds” for 6, that works too: V4 does not say what happened after they were asked. What matters is that it is filler and what you do with it.

**A possible summary:**

> “In May 120 trees were planted in three neighbourhoods, and in November 99 were still alive. In Norte and Centro, where the crew watered, 9 out of every 10 were alive; in Sur, where the neighbours were asked to water, 6 out of every 10. In Sur a different species was also planted, and no study was made of why the trees dried up, so the report does not allow us to say whether it was the watering. We do not know whether the neighbours in Sur watered: they have to be asked before deciding who does the watering. There are 25 trees left in the nursery, and the planting planned for May does not have its budget approved yet.”

The “6 out of every 10” for Sur is another inference: 18 out of 30. What makes it good is not that it matches this text: it is that each sentence has its support and that the committee finds out that the cause is not known, because what they are going to decide depends on that.

## Part 2. The paragraph for the meeting

For the saved output:

| Claim | Label | What supports it, or what is missing | What I do |
| --- | --- | --- | --- |
| 1. From March to August, 14 came back late | Source | F5 | I use it |
| 2. That is almost 15 out of every 100 | Inference | F5: 14 out of 96 is 14.6% | I use it |
| 3. They left other neighbours without the tool | Filler that adds | The report does not say that anyone came for something that was not there | I take it out, or ask Nélida whether it happened |
| 4. Most were before July | Inference | F5 and F9: 14 − 4 − 1 = 9, and 9 is more than half of 14 | I use it |
| 5a. In August there was only one | Source | F9 | I use it |
| 5b. Thanks to the sign | Filler that adds | A cause: F8 and F9 give dates and numbers | I take it out |
| 6. What comes back late most often is the drill | Filler that twists | F4 says it is the most **requested**, not the one that comes back late most often | I replace it with F4, or take it out |
| 7. As other tool libraries do | Filler that adds | The report is about this library only | I take it out, or look for another source |

4 is the one most often marked wrongly. It sounds like a passing remark, and the report does not give the numbers for March to June. But the total is obtained by subtracting: by 31 August all the loans had come back, so none of the 14 delays was left for later. For 6, “adds” works too: the report does not say which tools came back late.

**The proposal.** “Charging a fine” does not get a label: it is advice. The reasons that would make it urgent are 3 and 7, and both are filler. The ones that have support say something else: almost 15 out of every 100 came back late and in August there was only one. With that, a meeting could ask itself whether a fine is needed at all. The advice may still be good; the paragraph does not show it.

**If you used the route with an agent,** your answer will be different, and it may have less filler or none. It does not matter whether your agent made the same mistakes. What matters is that each claim has its label with the sentence or the step, and that you looked more carefully at the reasons for the proposal.

**Where it tends to be.** In this output, the filler is in the consequences, in the causes and in the reasons for the proposal. That makes sense: the prompt asked for a proposal and the report gives no reason for making one. It is a single text, and written for the class: it does not prove it is always like that, but it is a good place to start looking.

## Part 3. Your document

There is no single solution. What makes it good:

- There is one row per claim, not per sentence. If no sentence was split, look again for “because”, “and”, “thanks to”.
- Each inference has its step written, and the step needs no outside data.
- Disagreements were settled by pointing to a sentence or writing a step. If one was settled with “well, but it is obvious”, that obvious thing is the outside data: write it down.
- If you did it alone the next day, it says so.

It is possible for no filler to turn up, especially in a short text. Before believing it, choose the two sentences that weigh most in what someone would do with that text, and look for their sentence again.
