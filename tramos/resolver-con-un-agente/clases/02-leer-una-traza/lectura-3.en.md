---
original: 0cb63979b5a9
---
# What the trace does not show

## Not being there does not always mean it did not happen

A trace keeps what the program is set up to keep. The one for the trip, for example, notes each time the agent uses something, with what it asked for and what it received, from the start of the conversation to the final message. That gives this list:

| Stays in this trace | Does not stay in this trace |
| --- | --- |
| Opening a page, reading a file, using the calculator | Comparing two texts it had already read: it uses nothing new |
| Saving a draft | What that draft says |
| Sending an email | What a person does with that draft afterwards |
| What it received at that moment | Whether that was true, or whether it changed later |
| This conversation | What it did in another one |

So, when a sentence is left without support, there is one more question to ask: **if it had done it, should there be a row?**

- **Yes.** Sending an email leaves a row. The trace is complete and there is none: in this conversation it did not send it.
- **No.** Comparing the notice with the spreadsheet it had already read leaves no row. You do not know whether it did it. The trace is not going to tell you.

In the second case, you do not need to find out whether the agent told the truth. You need to know whether the notice is right, and you look at that somewhere else: you open the notice and the spreadsheet, and you compare them yourself.

## Not all records keep the same things

Before reading a trace, see what it keeps. The same product may have more than one view. An example, consulted on 22 December 2026: companies that use Claude Cowork can receive a record of what it does. According to its help, in current versions it includes which tool it used, whether it worked or failed and how long it took. What the tool was asked for, and the exact name of some connected tools, are not included, unless someone turns that on.

With a record like that, the trip would look like this:

> Open page: failed. Open page: failed. Search the web: OK. Read spreadsheet: OK. Read file: OK. Calculator: OK. Create draft: OK.

You can still see that the page failed. You can no longer see that the information was two years old, or that the sum used 28.

And “OK” means that the tool worked. The calculator did a wrong division correctly.

> **Source:** what that record keeps comes from [Monitor Claude Cowork activity with OpenTelemetry](https://support.claude.com/en/articles/14477985-monitor-claude-cowork-activity-with-opentelemetry), from Claude’s help, which has no open licence: we link to it and summarise it in our own words. It may change: it is an example, not a rule for every product. The table, the question and the short version of the trace are our own.

## Where to look when the trace is not enough

- **Is the result right?** You compare it with the source. The trace says where a piece of information came from, not whether it is still current.
- **Did something happen outside?** You look where the mark would be left: the sent emails, the spreadsheet’s history, the person who received it.
- **Is the record cut short?** You look for the full view. If there is none, you say so: “I could not check this”.

Be careful with time. If today you open a page the agent read yesterday, you see what it says today.

## To take with you

- The program writes down the trace. The agent writes the notes, the reasoning and the final message: they say what to look for, not what happened.
- Look for the first row that departs from the plan, and keep going to the end.
- For each sentence of the message, its row: it shows it, it shows something else or none is enough. Showing it says that it happened, not that it is right.
- If it is left without support, ask whether there should be a row. What the trace does not keep is checked somewhere else.

## Decide on your own

The trip goes on. Three things happen:

- **The notice that arrived.** At 11:40, several people from the centre received the notice by email, with the 8,000 pesos. Someone says: “The agent sent it without permission”. The trace ended at 10:06.
- **Today’s price.** In the afternoon, the museum’s page opens again. It says 2,500 pesos per person. A colleague says: “The agent made up the 2,000”.
- **The phone screen.** On the phone, the same conversation shows only this: “Used tools 7 times”, and below it, the final message.

On paper, for each one, write what you know, what you do not and what you look at. With your paper ready, go on to the check: the feedback is there.
