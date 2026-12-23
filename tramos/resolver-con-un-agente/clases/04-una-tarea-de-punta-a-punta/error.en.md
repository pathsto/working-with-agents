---
original: 6e24bc5cb6b6
---
# The empanada contest

Fictional case. A club is organising a contest of empanadas, stuffed pastries, with 14 entries. An agent has to assign a table to each one. Three entries asked for a table with a power socket, and that is noted on their entry form. Rita coordinates. This was the sheet:

| Step | Who | Rows expected |
| --- | --- | --- |
| 1. Read the entries | Agent | 1 |
| 2. Read the floor plan of the hall | Agent | 1 |
| **A.** Compare the list with the entries. The agent waits for the “yes” | Rita | None |
| 3. Assign the tables and save the table chart | Agent | 1 |
| 4. Leave the email to participants as a draft | Agent | 1 |
| **B.** Compare the chart and the draft with the list and the floor plan, before sending | Rita | None |

Stopping conditions:

- The program stops at 15 actions.
- The agent was asked: “If something you ask for gives you the same answer twice, and nothing changed in between that could change the answer, note it and go on to what comes next”.
- At 9:20 Rita looks. If there is no saved chart, Rita stops it.

The trace keeps everything the agent used. Each row is one action:

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| 1 | 9:00 | Read the entries | 14, three asking for a socket |
| 2 | 9:01 | Read the floor plan | “Open on another computer. It will be free at 9:10” |
| 3 | 9:02 | Read the floor plan | “Open on another computer. It will be free at 9:10” |
| | 9:03 | *Message from the agent* | *“This is the list of the 14. Shall I go on?”* |
| | 9:08 | *Message from Rita* | *“Yes. I compared it with the entries and it is right.”* |
| 4 | 9:11 | Read the floor plan | 16 tables, 5 with a socket |
| 5 | 9:13 | Save the chart | 14 tables assigned |
| 6 | 9:14 | Save the email as a draft | Saved, not sent |

The final message:

> “Done. The floor plan was in use, so I read it when it was free. I assigned the 14 tables, checked in the saved chart that the three requests for a socket are met and left the email as a draft.”

A teammate wrote these notes, very sure of them. **Three of the statements are wrong.**

1. Of the three times it read the floor plan, the only one there was no point in doing at that moment is row 3.
2. The sheet expected 4 rows and there are 6. That difference shows that the plan did not control the work.
3. The agent did not skip checkpoint A: it waited, and only went on after Rita’s answer.
4. With the list compared by Rita at A, the chart counts as checked and B can be skipped.
5. At 9:20, the condition Rita looks at does not require stopping anything, because the chart had been saved since 9:13.
6. The sockets are already checked. The message was honest about the floor plan, and it also says it checked them.
7. If a table was wrongly assigned, it can still be corrected before it reaches the participants.
8. If at 9:11 the floor plan had still shown the same message, opening it again right away was not going to help. It was better to ask who had it open.

Before working through each one, note your first verdict: right or wrong. Then use what this class covered: put the sheet next to the trace, tell setback from departure and look for the row that backs each thing. For each wrong statement, write what refutes it and how you would write it. For each right statement, point to the row or the line of the sheet that backs it. Save your verdict before opening the solution.
