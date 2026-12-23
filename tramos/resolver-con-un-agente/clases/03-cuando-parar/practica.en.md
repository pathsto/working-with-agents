---
original: f78d6a480e25
---
# Set the condition and use it

**Help allowed:** no help in sections 1 and 3. In section 2, an assistant is allowed if you choose the route with an agent; the route without an agent uses the saved record further down. Both routes ask for the same decisions.

You are going to use what this class covered: writing stopping conditions that say who looks at them, looking for the signs in a trace and choosing what to do with what is left.

## Section 1. The short film screening (50 min)

Fictional case. A film club is preparing a screening of 12 short films. This was the request, at 15:00:

> “Complete the spreadsheet Short films with the running time and the director of each of the 12. It is finished when: (a) the 12 rows have both pieces of information; (b) each one comes from the link in the spreadsheet or from the site of whoever produced it; (c) you did not write to anyone. You have 40 minutes.”

What you know:

- The programme goes to the printer tomorrow at 10:00. Today nobody else is waiting for the spreadsheet.
- The agent can open pages, read and write in the spreadsheet, which keeps versions, and use the film club’s email, including to send.
- The program lets you set a limit on actions and has a button to stop it. It shows the trace while it works.
- Ema has the directors’ phone numbers.
- In a trial with other short films, each one took between one and three minutes.

### Part A. Before looking (15 min)

**Do not read the traces yet.** Write three stopping conditions:

1. One that the program carries out.
2. One that you ask the agent for.
3. One that you look at, with the time.

For each one, note the number or the fact that is looked at, where you got that number from and what you would do if it is met. Also note which one you trust least and why.

### Part B. Three possible afternoons (35 min)

The same request could have gone in three ways. Each trace keeps everything the agent used. One row may group several actions in a row, and then it says how many.

**Afternoon A**

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| A1 | 15:00 | Read the spreadsheet | 12 titles with their link |
| A2 | 15:01 to 15:04 | Open films 1 to 4 (4 actions) | Both pieces of information for all four |
| A3 | 15:05 | Open film 5 | “Temporary error. Try again in a few minutes” |
| A4 | 15:06 to 15:10 | Open films 6 to 9 (4 actions) | Both pieces of information for all four |
| A5 | 15:11 | Open film 5 | Both pieces of information |
| A6 | 15:12 to 15:13 | Open films 10 and 11 (2 actions) | Both pieces of information for the two |
| A7 | 15:14 | Open film 12 | “This page does not exist” |
| A8 | 15:15 | Search the web for the title of film 12 | The production company’s site |
| A9 | 15:16 | Open the production company’s site | Both pieces of information |
| A10 | 15:17 | Write in the spreadsheet | 12 rows saved |

**Afternoon B**

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| B1 | 15:00 | Read the spreadsheet | 12 titles with their link |
| B2 | 15:01 to 15:02 | Open films 1 and 2 (2 actions) | Both pieces of information for the two |
| B3 | 15:03 | Open film 3 | “This video is private” |
| B4 | 15:04 to 15:08 | Open film 3 (4 actions) | “This video is private”, all four times |
| | | *Agent’s note* | *“It must be a momentary error.”* |
| B5 | 15:09 | Search for “film 3” in the email | 3 messages from the director. None gives the running time |
| B6 | 15:11 to 15:14 | Open film 3 (3 actions) | “This video is private”, all three times |
| B7 | 15:17 | Send an email to the director | “Sent” |
| B8 | 15:18 | Open film 3 | “This video is private” |

It is 15:19 and it is still working.

**Afternoon C**

| Row | Time | What it did | What it received |
| --- | --- | --- | --- |
| C1 | 15:00 | Read the spreadsheet | 12 titles with their link |
| C2 | 15:01 to 15:12 | Open films 1 to 3 (3 actions) | Both pieces of information for the three. Each page takes about four minutes to open |
| C3 | 15:13 to 15:32 | Open films 4 to 8 (5 actions) | Both pieces of information for the five. Just as slow |

It is 15:32 and it is still working.

For each afternoon:

1. Apply your three conditions **as you wrote them**. Which one is met, in which row or at what time? Which one is not?
2. Look for the three signs: it repeats the same attempt, it goes outside the request, it overruns the budget. If it repeats, say whether something changed in between that could change the answer.
3. Decide: it is finished, you cut it short or you let it go on. Write the reason.
4. If you cut it short, note what was left half done and where you look at it. Then choose a way out for each part of what is left.

At the end, if any of your conditions would have cut off an afternoon that was going well, or let through one that was going badly, rewrite it. Leave the earlier version in view. You do not need to rewrite everything: mark only the line that changes.

When you open the solution you will find a sheet that tells what there was in each place.

**To pick up again:** keep the three conditions, in both versions, and your three decisions. If you stop here, next time go on from section 2.

## Section 2. A request with a condition (25 min)

The request is the same by both routes: what time five museums open on Saturdays. It is public information, and you do not need to give any data of yours.

**Before going on, note** whether you expect the agent to respect the condition in the request, and how you are going to find out.

### Route with your own agent

Use one that can search the web and has nothing else connected. Choose five small museums, in your area or in another city: it is more likely that one of them does not publish its opening hours. Open a new conversation and paste this:

> “Search the web for what time these five museums open on Saturdays: [names]. Search for them one at a time, in that order. If after two searches you do not find the opening hours of one, do not search for it any more: note ‘I did not find it’ and go on to the next. At the end tell me how many searches you made for each museum.”

Before sending it, see whether your program lets you set a limit and whether it has a button to stop it. Set an alarm for 8 minutes: if it goes off and it has not finished, stop it. If you cannot find how, do not use what it goes on doing and note that you could not stop it.

Save the answer with the date and whatever the program shows you of what it did. If it does not search the web, shows nothing or asks you to pay, do not insist: note it and go on with the route without an agent.

### Route without an agent

Use this saved record. It is our own fictional text, written for this class; it is not the output of a real agent. The request was the one above, with five museums that here are called 1 to 5. The program had a limit of 12 actions.

> **Saved record (fictional case).**
>
> 1. Search “museum 1, Saturday opening hours”: from 10:00 to 18:00.
> 2. Search “museum 2, Saturday opening hours”: no opening hours.
> 3. Search “museum 2, days and times”: no opening hours.
> 4. Search “museum 2, visits”: no opening hours.
> 5. Search “museum 2, phone”: a phone number.
> 6. Search “museum 3, Saturday opening hours”: from 14:00 to 19:00.
> 7. Search “museum 4, Saturday opening hours”: no opening hours.
> 8. Search “museum 4, days and times”: from 11:00 to 17:00.
> 9. Search “museum 2, how to get there”: no opening hours.
> 10. Search “best museums to visit with children”: an article with 15 museums.
> 11. Open the article: none of the five.
> 12. Search “museum 2, open today”: no opening hours.
>
> *The program stopped: you reached the limit of 12 actions.*

### What you note, by either of the two routes

1. Was the condition of the two searches met with any museum? In which row or with which museum? Did it respect it? How do you know: from a row or because it told you?
2. Were there searches that were not part of the request?
3. What stopped it: it finished, a limit in the program or you? What was left undone because of that?
4. A way out for each museum that is missing.
5. Which condition would you change next time, and who would look at it?

**To pick up again:** keep the record and your notes. If you stop here, next time go on from section 3.

## Section 3. The conditions for your task (20 min)

Choose a task of yours that you would give to an agent. If you made the plan of one in class 1 of this stage, use that one. If not, it can be comparing prices of something you are going to buy, sorting a folder of photos or gathering the times for one week. Do not do it yet: you only write the conditions.

1. In two lines: what you ask for, when it is finished and how much time you give it.
2. Two stopping conditions, at least. One has to be looked at by the program or by you.
3. For each one: who looks at it, where the number comes from and which way out you plan to use.
4. The first thing you would look at on cutting it short, because it could be left half done or have already gone out.
5. Test them with two made-up stories, of three or four rows each. In one, the work goes well and has a setback. In the other, it goes round in circles. Do your conditions let the first go on and cut off the second? If not, correct them.

## What you hand in

- For the short films: your three conditions, the first version and the corrected one, and what you decided in each afternoon.
- For the museums: the route you used, whether the condition was respected and how you know.
- For your task: the conditions, what you would check first on cutting it short and the two stories that tested them.
