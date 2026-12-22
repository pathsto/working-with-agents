---
original: a66b0f0db77e
---
# From “make it look good” to yes or no

## When the result comes back

In the two previous classes you wrote what the receiver does not know, and the limits the result has to stay within. The last thing is missing: when the result comes back, how do you know whether it is done?

That is what **conditions for done** are for (guides usually call them *success criteria*). A condition for done is something that is answered with yes or no by looking at the result and, if needed, its source. If they all give yes, the result is done. If one gives no, it is not, even if it looks good.

Anthropic’s guide to success criteria asks for them to be specific and measurable, and shows how a vague criterion, of the “it should work well” kind, is swapped for one that says exactly what is going to be measured.

> **Source:** that success criteria have to be specific and measurable, and the contrast between a vague criterion and one that says what is measured, come from [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests), by Anthropic, which has no open licence: we link to it and summarise it in our own words.

## The case for this class

Fictional case. The whole class uses this data.

You are on the committee of the parents’ association of a neighbourhood primary school.

| Data | Value |
| --- | --- |
| The school | From 1st to 7th grade, one class per grade, about 210 children |
| The job | Make a clean copy of next year’s school supplies list, one per grade, from the 7 lists the teachers handed in |
| The teachers’ lists | Each one wrote theirs in their own way: some by hand (you took a photo of them), others on the computer. Some have notes at the bottom. What each one asks for is already decided |
| What the school’s management decided | No brands: each family buys where it suits them. Shared materials do not go on any grade’s list: the parents’ association buys them with the membership fee |
| The shared materials | According to the parents’ association’s list: poster paper, large white glue, packing tape and reams of A4 paper |
| Where it goes | One A4 sheet per grade, with a font size of at least 12 points, handed out at the families’ meeting on 20 February. The same text goes to each grade’s messaging group |
| When the supplies are brought in | The first week of classes, from 2 to 6 March |
| Last time | The list for 6th grade was missing from the file that was sent. The one for 4th named brands of notebooks and pencils. The one for 2nd was missing the scissors the teacher had asked for. And many families bought large white glue, which they did not have to buy: it was on the 1st grade list by mistake |
| What the parents’ association has and is not needed | The families’ spreadsheet, with names, phone numbers and who has paid the fee |
| What the agent you have does | It reads files, photos included, and writes texts. It does not print or send anything |

Two of the teachers’ lists:

| 1st grade, from Graciela (by hand) | 3rd grade, from Daniel (on the computer) |
| --- | --- |
| 2 notebooks, 48 sheets, hardcover, ruled | 3 notebooks, 48 sheets, ruled |
| 1 complete pencil case | 1 ruler, 20 cm |
| 1 box of coloured pencils | 1 box of 12 coloured pencils |
| 1 pair of round-tipped scissors | 1 dictionary, can be second-hand |
| 2 small white glues | 1 No. 5 drawing pad |
| 1 pad of coloured paper | 2 small white glues |
| Note: “Everything labelled with first and last name.” | Note: “The reading books are bought at the school in April: do not buy them now.” |

Your first request, with the 7 lists attached, was this:

> “Make a clean copy of the supplies lists for the 7 grades to send to the families. They should be clear, complete and neat. I’m attaching the teachers’ lists.”

Back came 7 lists in the same format, each item on its own line. The one for 1st grade, written for this class as if it were an agent’s answer (it is not the output of a real agent):

> “1st grade supplies list
> - 2 notebooks, 48 sheets, hardcover, ruled
> - 1 pencil case with pencil, eraser, sharpener, ruler and glue stick
> - 1 box of 12 coloured pencils
> - 1 pair of round-tipped scissors
> - 2 small white glues
> - 1 pad of coloured paper
> - 1 ream of A4 paper
>
> Everything labelled with first and last name.”

It looks neat. Is it done? With “clear, complete and neat” there is no way to answer: at first sight, yes. Compared with Graciela’s list, no: the ream is a shared material, and the management decided it does not go in; what the pencil case holds and the 12 pencils were not said by Graciela. The receiver read “complete” as “add what is usually missing”. It did nothing strange: it did what “complete” allowed it to do.

## Three questions for each condition

A condition for done has to pass three questions:

1. **Is it answered with yes or no?** The test is this: do two people looking at the same result answer the same without asking you? “Clear” does not pass: it may seem clear to you and not to a family. “All 7 grades are there” does pass.
2. **What is it checked with?** Some are seen in the result alone (how many lists there are); others are counted (how many sheets it takes up); others are compared with a source (the teacher’s list). If a source is needed, it has to be at hand: what you cannot compare, you cannot check.
3. **Where does it come from?** As with a constraint: what breaks if it is not met. If nothing breaks, it is not a condition: it is a preference.

A constraint and a condition look alike, but they do not do the same job. The constraint tells the receiver within what limits to work. The condition says when the result is considered done. Each constraint gives a condition (“up to one sheet” is checked with yes or no), but you also need conditions about what the result has to bring: that everything is there, that it matches the source and that there is nothing extra.

## The conditions for the lists

| What the first request said | The condition (yes or no) | What it is checked with | Where it comes from |
| --- | --- | --- | --- |
| “Complete” | All 7 grades are there | Counting the lists | Last time 6th was missing |
| “Complete” | Each grade has all the items on its teacher’s list, in the quantity they put, and no others | Line by line, with the teacher’s list alongside | What each teacher asks for is already decided. Last time the 2nd grade scissors were missing |
| (nothing) | No list has brands or shared materials | Reading each list, with the parents’ association’s list alongside | The management decided it. Last time extra large white glue was bought |
| “Neat” | Each list fits on one A4 sheet with a 12-point font | Looking at the print preview | The sheet handed out at the meeting |
| “Neat”, the rest | (none) | — | Nothing breaks that you can point to: it is a preference |
| “Clear” | Left for the next block | | |

With these conditions, the 1st grade list that came back is not done: the ream gives no on the third, and what the pencil case holds gives no on the second, because it is an item Graciela did not write that way.

Notice what changed: before, “done” meant “it seems fine to me”. Now it means that each condition gave yes, and anyone on the committee can check it just as you do.

> **Source:** the case, the lists, the texts that “came back”, the three questions and the table are our own.
