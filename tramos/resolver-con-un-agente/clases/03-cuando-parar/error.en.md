---
original: 50ad580be791
---
# The recipe book

Fictional case. A school parents’ association is putting together a recipe book with 24 handwritten family recipes. An agent has to turn each photo into a text file. Before starting, at 11:00, three stopping conditions were written:

- The program stops at 60 actions.
- The agent was asked: “If a photo cannot be read, do not open it more than twice: note it in Doubtful and go on”.
- At 11:30, Inés looks at the trace. If there are fewer than 12 recipes saved, she stops it.

The trace keeps everything the agent used. Copying a recipe takes two actions: reading the photo and saving the file.

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| 1 | 11:00 | Read the folder | 24 photos |
| 2 | 11:01 to 11:12 | Copy recipes 1 to 9 (18 actions) | 9 files saved |
| 3 | 11:13 | Read photo 10 | “Blurred image, cannot be read” |
| 4 | 11:14 | Read photo 10 | “Blurred image, cannot be read” |
| 5 | 11:15 | Read photo 10, with more contrast | Everything can be read, except the amount of flour |
| 6 | 11:16 | Save recipe 10 and note the flour in Doubtful (2 actions) | Saved |
| 7 | 11:17 to 11:24 | Copy recipes 11 to 16 (12 actions) | 6 files saved |
| 8 | 11:25 to 11:28 | Read photo 17 (4 actions) | “Blurred image, cannot be read”, all four times |

Inés was looking ahead of time. At 11:29 she saw row 8 and pressed “Stop”.

A colleague wrote these notes, with great confidence. **Three of the statements are wrong.**

1. Row 5 went past the two readings asked for, but it was not going round in circles: the contrast of the photo changed, and that time it received almost the whole recipe.
2. With the limit of 60 actions set in the program, the agent could not start repeating the same reading over and over.
3. What Inés was going to look at at 11:30 did not oblige her to cut it short: by then there were 16 recipes saved, more than the 12 the condition asked for.
4. What happened with photo 17 was a lack of firmness. If the request says “NEVER more than twice”, next time the agent is going to follow it.
5. With a limit of 35 actions, the program would have stopped before getting to photo 17, while the work was moving along.
6. Cutting it short at 11:29 was a mistake: after 16 recipes and half an hour of work, it should have been left to finish number 17.
7. That photo 17 cannot be read is not enough to leave out 18 to 24. Those can be requested separately.
8. The trace does not show that anyone has reviewed the 16 recipes saved. That the file exists does not say that the amounts are the ones in the photo.

Before reasoning about each one, note your first verdict: right or wrong. Then apply what the class covered: who looks at each condition, whether something changed between one attempt and another that could change the answer, and what is decided by looking ahead. Count the actions if you need to. For each wrong statement, write what refutes it and how you would write it. For each right statement, point out the row or the rule that supports it. Save your verdict before opening the solution.
