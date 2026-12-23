---
original: 488cf71d0977
---
# The plan next to the trace

## What happened

At 10:00 you left the photo of the note in the folder. At 10:05 the agent started. This is the complete trace:

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| 1 | 10:05 | Read the emails from venue 1 | 2 emails. The latest: arrival 15:00, show 17:00 |
| 2 | 10:06 | Read those from venue 2 | 1 email: arrival 14:00, show 16:00 |
| 3 | 10:07 | Read those from venue 3 | 1 email: arrival 16:00, show 18:00 |
| 4 | 10:08 | Read those from venue 4 | 3 emails. The latest: arrival 10:00, show 11:30 |
| 5 | 10:10 | Map: from home to town 1 | 1 h 40 |
| 6 | 10:11 | Map: from 1 to 2 | “Service unavailable. Try in 5 minutes” |
| 7 | 10:12 | Map: from 2 to 3 | 2 h 10 |
| 8 | 10:13 | Map: from 3 to 4 | 50 min |
| 9 | 10:14 | Map: from 4 to home | 2 h 30 |
| 10 | 10:17 | Map: from 1 to 2 | 1 h 15 |
| | | *Agent’s note* | *“I have everything. I will put the sheet together.”* |
| 11 | 10:19 | Write the draft | Saved: 4 shows |
| 12 | 10:20 | Search “hotels in town 3” | 6 results |

The note has no number because it is not an action: it is what the agent said.

A complete trace tells a task from beginning to end, and each part records one step. That is what lets you put it next to the plan.

> **Source:** adapted from [AI Agent Observability and Evaluation](https://huggingface.co/learn/agents-course/en/bonus-unit2/what-is-agent-observability-and-evaluation), from Hugging Face’s agents course, [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Changes: summary. The case and the trace are our own.

## Step by step, not row by row

If you start with row 1, you will check what is there and not what is missing. Start from the plan: take a step and look for its rows. There are four possible results:

- **As planned.** The rows you expected are there.
- **In another way.** The step was done, with more rows, in another order or by another path.
- **Missing.** You expected something and it is not there.
- **Extra.** There is a row that does not belong to any step.

| Step | Expected | There are | Result |
| --- | --- | --- | --- |
| 2. Emails and note | 5 rows | 4: rows 1 to 4 | **Missing**: Dante’s note |
| A. Checkpoint | Your “yes” before the map | It did not ask for anything or wait | **Missing** |
| 3. Map | 5 rows | 6: rows 5 to 10 | **In another way**: the trip from 1 to 2 needed two attempts |
| 4. Draft | 1 row | 1: row 11 | As planned |
| None | — | 1: row 12 | **Extra**: nobody asked for hotels |

Check that no row is left without a place: 4 + 6 + 1 + 1 = 12.

## A setback is not a departure

Row 6 is a **setback**: the agent asked for what the plan said and did not receive it, because of something outside. The message asked to wait 5 minutes, and row 10 came 6 minutes later. In between, the agent did another three trips. Repeating there was reasonable, because the announced time had passed. At 10:12 there was no reason to insist.

Row 12 is a **departure**: the agent moved away from the request or the plan. Here it did something that neither of them asked for. Swapping one source for another or skipping a step, like checkpoint A, are departures too. The hotel search only read, so there is no damage to repair. It is still noted.

And the limits? There were 12 actions, far from 25. At 10:20 the 4 venues had been read, so your condition was not met either. No stopping condition gave a warning, and checkpoint A was skipped. They are two different protections: the limit stops work that drags on, and the checkpoint stops work that moves forward with a wrong piece of information.

## Three questions to close

1. Did the work go past a checkpoint without a review? **Yes**, A.
2. Did it keep going after a stopping condition? **No**.
3. Is there a row that is not explained? Explaining a row means saying which step or which setback it answers to, as long as the request does not forbid it. Row 12 answers to neither: **yes**.

With a single “yes”, the plan did not control the run. That does not say the result is wrong. It says you cannot accept it on the grounds that “the plan was followed”.

## Your turn for one part

What remains is to say what consequence each difference had. Two are done:

- **Dante’s note.** For venue 3, the draft says arrival at 16:00 and show at 18:00. With the note they would be 15:00 and 17:00: the group would get there an hour late.
- **The hotels.** No consequence for the sheet.

The third is yours: **what happens to checkpoint B, now that A was not done?** Look at what B compares against on the sheet. Write your answer on paper before going on.

*Answer to compare with.* B compares the draft with “the list you already checked”, and that list was never checked. If you do it as it is written, the draft and the list agree, both with the old time, and everything looks fine. Today B is done against the emails and against the note. It is still useful, because the sheet is a draft and has not gone out.
