---
original: 8b9009624f79
---
# Undoing is not correcting

## The case for this class

Fictional case. The whole class uses this data.

You work in a neighbourhood bicycle workshop with two other people. Rita does the repairs and notes each one by hand on a sheet that hangs from the workbench: the **bench sheet**. Every Friday the week has to be closed, and that was handed to an agent:

| Step | What the agent does | How the tool works |
| --- | --- | --- |
| 1 | In the orders spreadsheet, marks as finished the ones the bench sheet says are finished | The spreadsheet keeps every version and you can go back to any of them |
| 2 | Tells those customers they can collect their bike on Saturday, from 9 to 13 | The message goes out immediately |
| 3 | Moves the old photos to the trash. Every bike is photographed when it comes in, in case there is a complaint later | What goes to the trash can be recovered for 30 days. After that it is deleted by itself. The trash can also be emptied earlier |
| 4 | Orders the missing parts from the supplier | The order can be cancelled free of charge until 18:00 the same day. After that it is dispatched and charged, with no returns |

Last Friday the agent started at 17:30, when the workshop was closing, and finished at 17:40. It did everything without asking: it marked 9 orders, sent 9 notices, moved 40 photos and confirmed one parts order. There were three mistakes:

- **Order 118.** The bench sheet said “brake pads missing”. The agent marked it as finished and notified Julián, who makes deliveries on that bike.
- **The parts order.** 2 brake pads were missing. It ordered 20.
- **The photos.** Among the 40 were the ones for order 97, which has an open complaint about a scratch.

On Saturday at 9:00, Rita saw the first two. She took the spreadsheet back to the previous version in a minute. But Julián had already crossed the city by bus to collect the bike, and the parts had already been dispatched. The photos were noticed on Wednesday, and they were recovered from the trash.

Three similar mistakes, and what could be done about each one was very different.

## Three questions

**Undoing** means everything is left as if the action had not happened. **Correcting** means fixing what you can after it happened. Sending Julián another message, “sorry, it isn’t ready yet”, is correcting: it has to be done, but it does not give him back his morning.

To find out which one you are dealing with, ask three questions:

1. **Can it go back to how it was?** Is there a previous version, a trash, a cancel button?
2. **Until when, and who would notice before then?** A time limit is useful if someone looks in time.
3. **Has anyone already done something because of it?** If a person read, travelled, paid or decided, that does not come back.

With the answers, each action falls into one of three groups. This is that Friday, worked out:

| Action | Can it go back? | Until when? | Has anyone already done something? | Group |
| --- | --- | --- | --- | --- |
| Marking 118 in the spreadsheet | Yes, to the previous version | No time limit | Not because of the spreadsheet: because of the notice | **Can be undone** |
| Moving 40 photos to the trash | Yes | 30 days | No | **Can be undone within a time limit** |
| Ordering 20 brake pads | Yes, by cancelling | 18:00, and nobody was looking at that time | After 18:00, the supplier dispatched | **Can be undone within a time limit**, and the limit was missed |
| Notifying Julián | No | — | Yes: he travelled | **Cannot be undone** |

Notice two things. A single mistake, believing 118 was ready, left two consequences: the one in the spreadsheet was undone and the one from the notice was not. That is why you look at each action and not at “the task”. And the photos and the parts order are in the same group but ended differently: the time limit for the photos was long and someone looked in time.

The name of the button does not help here either. “Delete” is frightening and can often be undone. “Confirm” or “notify” sound like a formality and often cannot.

## Look at how yours works

It is not enough for there to be a trash: you have to know what it does. In Google Drive, for example, what you send to the trash is deleted forever after 30 days, and emptying it deletes it immediately. Also, while a file is in the trash, the people you shared it with can still open it. If the mistake was sharing it, sending it to the trash does not undo that.

> **Source:** the 30 days, what happens when the trash is emptied and who can still see the file come from [Delete files in Google Drive](https://support.google.com/drive/answer/2375102?hl=en), from Google’s help, which has no open licence: we link to it and summarise it in our own words. Other tools work differently. That whether an action can be reversed counts when rating the risk of a tool comes from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI, also without an open licence. The case, the three questions and the three groups are our own.
