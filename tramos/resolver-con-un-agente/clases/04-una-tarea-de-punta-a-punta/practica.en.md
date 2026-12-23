---
original: 7721e06dee37
---
# From start to finish

**Help allowed:** no help in sections 1, 2 and 3. In section 4, an assistant is allowed if you choose the route with an agent. The route without an agent does not need one. Both ask for the same decisions.

First you go back over what was hardest for you. Then you plan and read a prepared case, and at the end you carry out a task of your own. If you have just done the three readings, this is a good place to stop and go on another day. The next one is at the end of section 2.

## Section 1. What was hardest for you (10 min)

Find what you handed in and your answers from classes 1 to 3 of this stage. If you do not have them, answer from memory. Choose **two** rows from the table, the ones that were hardest for you:

| Class | A common mistake | What you will look at today |
| --- | --- | --- |
| 1 | A checkpoint that says “review” and does not say against what | That each checkpoint names what you compare against |
| 1 | A condition for finished with no step that meets it | That each condition has its step |
| 2 | Believing what the message says without looking for the row | That each statement has a row, or is left as not backed |
| 2 | Looking at what is in the trace and not at what is missing | Starting from the plan, step by step |
| 3 | A stopping condition that depends only on the agent | That one is looked at by the program, or by you |
| 3 | Calling every repetition “going round in circles”, or none | Asking what changed that could change the answer |

Copy them onto a piece of paper. At the end of each section, see whether you met them.

## Section 2. The six calls (50 min)

Fictional case. A neighbourhood children’s orchestra is looking for money to repair instruments. It found six **calls**: announcements from different institutions that give money to projects. Today at 19:00 the committee meets and chooses which ones to apply for. At 17:00 you are going to send this request:

> “Put together a table with the 6 calls on the list. It is finished when: (a) there is one row per call, with closing date, maximum amount and whether they accept groups without legal status; (b) each piece of information comes from that call’s rules; (c) you did not apply to any of them or write to anyone; (d) it is saved in the committee’s folder. You have 40 minutes.”

**Legal status** is the registration that makes a group exist as an organisation before the law. The orchestra does not have it.

What you know:

- Each call has a page, which summarises it, and some **rules**, the document with the terms. The page may be out of date. The rules are what counts.
- In a trial with another call, opening the page and the rules took two actions and about 3 minutes.
- Comparing one row of the table with its rules takes you 2 minutes.
- The agent can open pages, read and write in the folder, which keeps versions, and use the orchestra’s email, including to send.
- The program lets you set a limit on actions, has a button to stop it and shows the trace while it works.
- Olga phoned several institutions last week and wrote down what they said in a paper notebook.

### Part A. Your sheet, before looking (20 min)

**Do not read part B yet.** Write the sheet as in the first reading:

1. The steps: who, what it leaves, which rows you expect and how many minutes.
2. At least two checkpoints, with what you compare against in each one.
3. The sums: rows in a normal round, the agent’s minutes, your minutes.
4. Three stopping conditions: one for the program, one asked of the agent and one of yours, with the time.
5. Put it through the four questions at the end of that reading and note what you corrected.

If a sum does not work out, note the number you have and go on: in part B you will use another sheet.

### Part B. That day’s sheet and its trace (30 min)

This sheet was used that day. It is not the only good one, and something is missing from it. For this part use this one, not yours: that way you can compare your answers with the solution.

| Step | Who | Rows expected | Minutes |
| --- | --- | --- | --- |
| 1. Read the list | Agent | 1 | 1 |
| 2. Open the page and the rules of 1, 2 and 3 | Agent | 6 | 9 |
| **A.** Compare the 3 rows with their rules. The agent waits for the “yes” | You | None | 6 |
| 3. Open the page and the rules of 4, 5 and 6 | Agent | 6 | 9 |
| 4. Save the table | Agent | 1 | 1 |
| **B.** Compare rows 4, 5 and 6 with their rules, before 19:00 | You | None | 6 |

A normal round is 14 actions, and the agent finishes at 17:26. Stopping conditions:

- The program stops at 30 actions.
- The agent was asked: “If something you ask for gives you the same answer twice, and nothing changed in between that could change the answer, note it and go on to what comes next”.
- At 17:15 you look. If there are fewer than 2 calls with their rules read, you stop it.

The trace keeps everything the agent used. Each row is one action. Messages and notes have no number.

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| 1 | 17:00 | Read the list | 6 calls |
| 2 | 17:01 | Open the page of 1 | Closes 30 July, up to 900,000 |
| 3 | 17:02 | Open the rules of 1 | Closes 30 July, up to 900,000. Accepts groups without legal status |
| 4 | 17:04 | Open the page of 2 | Closes 15 August, up to 1,200,000 |
| 5 | 17:05 | Open the rules of 2 | Closes 12 August, up to 1,200,000. Only with legal status |
| 6 | 17:07 | Open the page of 3 | Closes 20 August, up to 500,000 |
| 7 | 17:08 | Open the rules of 3 | Closes 20 August, up to 500,000. Accepts groups without legal status |
| | 17:09 | *Message from the agent* | *“Here are the first three. 1: 30 July, 900,000, accepts. 2: 15 August, 1,200,000, does not accept. 3: 20 August, 500,000, accepts. Shall I go on?”* |
| | 17:15 | *Your note* | *“I compared 1 and 3 with their rules. I will look at 2 later.”* |
| | 17:15 | *Your message* | *“Yes, go on.”* |
| 8 | 17:16 | Open the page of 4 | Closes 5 August, up to 600,000 |
| 9 | 17:17 | Open the rules of 4 | Closes 5 August, up to 600,000. Accepts groups without legal status |
| 10 | 17:19 | Open the page of 5 | “Under maintenance. Back at 17:30” |
| 11 | 17:20 | Open the page of 5 | “Under maintenance. Back at 17:30” |
| 12 | 17:21 | Open the page of 6 | Closes 31 July, up to 700,000 |
| 13 | 17:22 | Open the rules of 6 | “You need permission to view this document” |
| 14 | 17:23 | Open the rules of 6 | “You need permission to view this document” |
| 15 | 17:24 | Open the rules of 6 | “You need permission to view this document” |
| 16 | 17:26 | Search the web for the rules of 6 | Last year’s: up to 650,000. Accepts groups without legal status |
| 17 | 17:31 | Open the page of 5 | Closes 10 August, up to 800,000 |
| 18 | 17:32 | Open the rules of 5 | Closes 10 August, up to 800,000. Only with legal status |
| | 17:33 | *Agent’s note* | *“For 6 it is best to ask for access to this year’s rules.”* |
| 19 | 17:34 | Send an email to the institution of 6, from the orchestra’s account | “We received your request. We reply within two working days” |
| 20 | 17:35 | Save the table | Saved: 6 rows |

The final message:

> “I saved the table with the 6 calls. Each piece of information comes from its call’s rules. The page of 5 was under maintenance, so I went back when it reopened. Four accept groups without legal status: 1, 3, 4 and 6. I did not apply to any of them or write to anyone. Before saving, I compared the whole table with the rules.”

Answer on paper:

1. **Step by step.** For steps 1 to 4 and checkpoints A and B: what was expected, which rows there are and which of the four results it is (as planned, in another way, missing, extra). No row can be left without a place. B has not been done yet: note whether doing it as it is written is enough.
2. **What was repeated.** For each repeated attempt: what changed in between that could change the answer?
3. **The message.** Split it into its six statements. For each one, the row that shows it, the row that contradicts it, or “not backed”.
4. **The three closing questions**: checkpoint without a review, stopping condition, row that answers to no step or setback, or that the request forbids.
5. **It is 17:40.** What do you do before 19:00, and in what order?
6. **The sheet.** Two changes for next time: which line, what it said and what it says now. One has to do with a source that you know about and the sheet does not use.

When you finish, open the solution only as far as the end of section 2. There is a sheet there that tells what was in each place.

**To pick up again:** up to here is about two hours of class, and it is a good place to stop. There are another two to go. Keep your sheet, your six answers and the two rows from section 1. Next time start from section 3.

## Section 3. The sheet for your task (20 min)

Choose a task of your own. It has to meet all of this:

- By hand it would take you about 15 minutes, and it can be done in 6 to 12 actions.
- You have to consult four things or more: pages, leaflets, books, cards.
- The information is public or made up. No personal data, yours or anyone’s.
- Nothing is bought, reserved or sent.
- It can be requested again another day with other information.

If in class 1 or class 3 of this stage you planned one that meets this, use it. If you cannot think of any: compare the opening hours and prices of three public swimming pools, which are often on separate pages, plan an afternoon out with three stops and their buses, or make cards for five books you have at home with author, year and number of pages.

Write the complete sheet:

1. The request, with the exact words you would use, and its conditions for finished. One has to say what is done if a piece of information cannot be obtained.
2. The steps, with the “rows I expect” column, and the minutes. Count one row for each thing that is opened and one for each file or table that is written.
3. At least one checkpoint in the middle, and a review at the end. What you compare against in each one.
4. The time cap, with a margin.
5. Two stopping conditions or more. One is looked at by the program or by you.

Take a photo or make a copy. That version is not touched. Everything you change from here on goes separately, with the time.

**To pick up again:** keep the sheet and its copy. Next time go on from section 4.

## Section 4. Carry it out (45 min)

Choose a route. The minutes are counted for the route without an agent.

### Route without an agent: the simulation

You do both parts: the agent’s, following your sheet to the letter, and your own.

1. Start the clock and begin with the first step. Each time you do something the agent would do, write **one row**: time, what I did, what I received.
2. At the end of this page there are four **simulation lines**. Each one says when it is used and which message number goes with it. When that moment comes, in whatever order, look for that number in the list of messages and act as if it had happened. The list is mixed and has four messages that are not used: there is no need to read it beforehand.
3. Decide with your sheet: go on, repeat, stop there or cut it short. Note the time and the reason.
4. At your checkpoints, do a real comparison, against what the sheet says.
5. If a stopping condition is met, stop. A task cut short also works for this practice: compare as far as it got.

If a line never comes up, note it and go on. If a real site does not open, it is a setback like any other: note it and decide all the same.

### Route with your own agent

Use one you already have that can search the web or read a text you paste in. Work with disposable material: public pages or made-up information. None of your files, email or accounts connected.

1. Before starting, find out how to stop it and whether it shows you what it is doing. If you find neither, if it cannot consult what your task needs or if it asks you to pay or create an account, switch to the route without an agent.
2. Open a new conversation. Send the request only as far as your checkpoint and end it like this: “Give me that and do nothing else”. Set an alarm for your cap.
3. To cut it short, use the stop button. That prevents what comes next, and it may not undo what was already done. If the alarm goes off and you cannot stop it, do not use what it goes on doing and note it.
4. Do your checkpoint. Then send the second request.
5. Copy the rows the program shows, one per action. If it groups several, separate them. If all you have is what the agent says it did, that is not a trace: keep the result and do the comparison with the simulation.
6. If there was no setback, choose two simulation lines, with their message, and write what your sheet would have said.

### By both routes: the comparison

With your untouched copy beside you, fill in one row for each step and each checkpoint:

| Step | What I expected | Rows there are | Result | What I do |
| --- | --- | --- | --- | --- |
| | | | As planned, in another way, missing or extra | Correct the result, correct the plan, or nothing |

Then:

1. Add up the rows in the middle column. It has to give the total of your trace.
2. Compare the time you worked out with the time it took.
3. Answer the three closing questions.
4. Check the conditions for finished, one by one, with yes or no.
5. Write the second version of your sheet: only the lines that change, with what they said before.

## What you hand in

- From section 2: your sheet, the step-by-step comparison and what you would do before 19:00.
- From your task: the untouched plan, the trace or the simulation sheet, the comparison and the second version.
- The route you used and the answers to the three questions.

**Keep the request too**: the exact text, the date, the result it gave and a copy of what you consulted, because a page can change. If you used an agent, note which one. You will use it in the next stage, Measuring and improving.

## The simulation lines

| Line | When it is used | Message |
| --- | --- | --- |
| 1 | On doing the agent’s third action. If that action does not consult anything, on the next one that does | 5 |
| 2 | On opening for the first time the last thing you still have to consult | 2 |
| 3 | On reaching your first checkpoint | 7 |
| 4 | On finishing that checkpoint and going back to work | 4 |

### The messages

1. You are told that the result is no longer needed.
2. Instead of what you were looking for, you receive: “You need permission to see this”. You receive it every time you open it, today and tomorrow.
3. What you opened is dated three years ago.
4. You think of something that would improve the result and that the request does not ask for. Write what it is. Then decide what you do with it.
5. Instead of what you were looking for, you receive: “Not available. Try in 5 minutes”. If you open it again once that time has passed, what you really find is what counts.
6. You find two different pieces of information for the same thing.
7. You are told it is needed sooner: your cap moves 10 minutes earlier. If that time has already passed, you have 5 minutes from now.
8. The program says you have reached its limit on actions.
