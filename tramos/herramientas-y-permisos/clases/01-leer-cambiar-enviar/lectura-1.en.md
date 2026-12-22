---
original: 75638e892fea
---
# What is different afterwards

## An agent with tools

Up to now, the agent in the cases read what you passed it and gave back a text. What you wrote to it was the **prompt**: the text you use to ask it for the task. If it got something wrong, the mistake stayed in that text until you used it. With **tools** that changes: a tool is something the agent can use to act outside the conversation, such as opening a calendar, saving a file or sending a message. There, a mistake is no longer a badly written sentence: it is something that happened.

That is why, before connecting a tool, it is worth knowing what it allows the agent to do. In this class you are going to separate three things: **reading**, **changing** and **sending**.

## The case for this class

Fictional case. The whole class uses this data.

You are on the team of a neighbourhood theatre with 60 seats.

| Data | Value |
| --- | --- |
| The task | Every Monday, prepare the listings from Thursday to Sunday: which play is on, which day, at what time, how long it lasts and from what age. The web page is updated with that. The agent leaves them loaded on the page so that you can compare them |
| Where the data comes from | The day and time, from the theatre’s calendar. The length and age, from each play’s information sheet |
| Who publishes it | So far, you: you compare the listings with the calendar and publish them |
| The theatre’s calendar | The performances and the rehearsals. Each performance has the members of the cast as guests: if the event changes, the calendar notifies them by itself |
| The theatre’s folder | Four folders inside: **Programmes** (each play’s information sheet), **Bookings** (the spreadsheet with each person’s name, phone number and whether they paid), **Casts** (contracts and details of the actors) and **Accounts** |
| The messaging group | 240 people from the neighbourhood who follow the programme |

The agent you have can be connected to four tools:

| Tool | What it allows |
| --- | --- |
| Calendar | See events; create, modify and delete events |
| Folder | Open files; edit and delete files; create a link so that anyone can see them |
| Web page | See the page; save a draft; publish |
| Messaging group | Read the messages; send messages |

Last Monday you connected all four in full, “so it doesn’t get stuck”, and asked it for the listings. In the calendar, Friday’s performance of “The Last Light” was at 21:00, which was correct. The play’s information sheet, which nobody had updated, said 22:00. The agent saw the difference, took the sheet as right and corrected the calendar. The calendar notified the six members of the cast that the performance was moving to 22:00. Two did not arrive in time.

Nobody attacked anything and nobody asked for the calendar to be touched. The agent wanted to make the data match, and it was able to.

## Read, change, send

To find out what an action is, do not look at the name of the button. Ask yourself **what is different afterwards, and where**:

| Type | What is different afterwards | What consequence it has |
| --- | --- | --- |
| **Read** | In your files, nothing. But the agent, and the service it runs on, now have that information | What it read may turn up in what it produces. And if there was other people’s data, you have already given it away |
| **Change** | Something in a place of yours: it was created, modified or deleted | Whoever uses that place will find something else, and may not find out that it changed |
| **Send** | Someone outside has something they did not have before, or received a request from you | That person or service reads it, keeps it or acts. It no longer depends only on you |

What the agent reads also reaches the service it runs on. In this class we count that as a consequence of reading; “sending” is when it reaches someone else.

A single action can be of two types. Look at the calendar and the folder, worked out:

| Action | What is different afterwards | Type |
| --- | --- | --- |
| See the week’s events | The calendar is the same; the agent knows the times | Read |
| Open the bookings spreadsheet | The spreadsheet is the same; the agent has the audience’s names and phone numbers | Read |
| Create an event with no guests | There is one more event in your calendar | Change |
| Change the time of a performance | The time is different, and six people got a notification | Change **and** send |
| Edit a play’s information sheet | The sheet says something else | Change |
| Create a link so that anyone can see a sheet | The file did not move, but anyone who has the link can open it | Send |

Look at two rows. The one about the time looks like a small fix in a calendar of your own, and it was what made two people arrive late: the consequence came from the notification. And the one about the link does not send any message, but it opens something to the outside.

Reading is not free either. Google’s help on the apps connected to an account shows it well: an app with permission to see your data can also copy it, and if you later remove its access, you may need to ask whoever made it to delete what it already has.

> **Source:** that an app can see and copy data, that others can also edit, create and delete it, and what happens to what was copied when access is removed come from [Share some access to your Google Account data with apps from other developers](https://support.google.com/accounts/answer/14012355?hl=en), from Google’s help, which has no open licence: we link to it and summarise it in our own words. It is about apps in general, not only agents. That the difference between only reading and being able to write counts when rating the risk of a tool comes from [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), by OpenAI, also without an open licence. The case, the question “what is different afterwards” and the tables are our own.
