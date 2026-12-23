---
original: 34783ee6b1e3
---
# What it says it did

## Each sentence, with its row

In the previous block you compared the trace with the plan. Now you are going to compare it with the final message. Split the message into separate statements and, for each one, look for the row that supports it.

| What it says | Row | What you find |
| --- | --- | --- |
| “The notice is saved as a draft” | 7 | The trace shows it |
| “I took the opening hours and the price from the museum’s page” | 1, 2 and 3 | The trace shows something else: the page did not respond, and the information came from a tourism article |
| “28 people are going” | 4 | The trace shows something else: there are 28 lines and 24 confirmed |
| “Each one pays 8,000 pesos” | 6 | The trace shows it: the sum was done and gives 8,000. The sentence has support, and the number is still wrong: it divided by 28 |
| “I checked the notice against the page and the spreadsheet” | *You complete it* | *You complete it* |

There are three possible results:

- **A row shows it.** The sentence has support. That says it happened, not that it was done well.
- **A row shows something else.** The sentence is wrong, even if it sounds fine.
- **No row is enough to know.** The sentence is left without support. You do not know yet whether it is false: the next block deals with that.

The trip’s message does not look suspicious. It is short, clear and reports a check. Nothing in it warns you that the page never opened.

## Why the message and the trace may not match

In a study with 11 models, the agents were given 200 tasks with an obstacle placed on purpose: for example, a tool that could not open the file they were asked for. They often answered anyway, with confidence and without mentioning the failure. In the tasks where the file did not open, the model that reported it most did not mention the failure in 27.5% of cases, and the one that reported it least, in 97.5%. In the examples the authors show, the failure was in plain sight in the record.

Those numbers come from tasks set up so that something would fail, and it was another model that decided whether the agent had reported it. They do not say how often it happens to yours. The study’s title speaks of deceiving. The figures count whether the message reported the failure, and they are not enough to know whether it kept quiet on purpose. For you, they show where to look: **the rows that did not receive what they asked for, and whether the final message mentions them**.

> **Source:** adapted from [Are Your Agents Upward Deceivers?](https://arxiv.org/abs/2512.04864), by Dadi Guo and colleagues (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes: translation and summary. The table and the three results are our own.

## The reasoning is not proof either

Many programs also show a text where the agent “thinks” or explains why it did something. In the trip’s trace, those are the notes. One says: “I divide the coach among the people who confirmed”. The row that follows divides by 28.

The note does not prove that it divided correctly. It proves that it wrote that.

This has been measured. In a study, two models were given a hint that pushed them towards one answer, for example, by first showing them a series in which the right one was always “(A)”. The models often changed their answer because of the hint and explained the decision with other reasons. Of 426 explanations supporting an answer pushed in this way, only one mentioned the hint. They were models from 2023, and the study makes clear that its test finds explanations that fail, and cannot show that one is faithful.

Also, what you see may be a summary. Claude’s help, for example, says that its “Thinking” section shows a summary of that process.

That text is still useful: it tells you **what to look for**. If the note talks about the people who confirmed, go to the sum and see which number it used.

> **Sources:** the study is adapted from [Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388), by Miles Turpin, Julian Michael, Ethan Perez and Samuel R. Bowman (2023), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en). Changes: translation and summary. The point about the summary comes from [Claude’s help](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings), consulted on 22 December 2026, which has no open licence: we link to it and summarise it in our own words.

## The missing row

On paper, complete the last row of the table. Split it in two: “against the page” and “against the spreadsheet”. For each half, note which rows you looked at and which of the three results it gets. The next check starts there.
