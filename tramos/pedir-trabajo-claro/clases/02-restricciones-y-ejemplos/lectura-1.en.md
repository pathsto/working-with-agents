---
original: d3012d4db926
---
# What limits the result

## From context to constraints

In the previous class you wrote what the receiver does not know: what it is for, who it is for, what has already been decided and what “everyone knows” where you are. With that, the receiver understands the task. They are still missing something: knowing within what limits the result has to stay.

Those limits are called **constraints**. A constraint is a limit on the result that comes from your situation: where it goes, who reads it, what has already been decided, what must not be touched. Anthropic’s guide advises being specific about the format and the constraints you want, and saying what to do instead of what not to do.

> **Source:** the advice to be specific about format and constraints, and the advice to say what to do instead of what not to do, come from [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), by Anthropic, which has no open licence: we link to it and summarise it in our own words.

## The case for this class

Fictional case. The whole class uses this data.

You are on the committee of the pensioners’ centre in your neighbourhood.

| Data | Value |
| --- | --- |
| Members | 180, most of them between 65 and 90 years old |
| The job | The leaflet for the 8 workshops of the second term: one description per workshop |
| The workshops | Knitting, chair yoga, memory, phones for beginners, choir, play reading, pot gardening and salt-free cooking |
| The timetable | Drawn up by the committee and already decided. For each workshop it gives the day, the time, who runs it, what to bring and what is done in the first class, in a line written by each teacher |
| The leaflet | An A4 sheet printed on both sides, with a font size of at least 14 points, because many members have trouble reading. At that size, the title, the sign-up details and 8 descriptions of up to 40 words each fit |
| Cost | The workshops are free for members whose fee is up to date. The fee is 2,500 pesos a month |
| Signing up | At the office, Monday to Friday from 9:00 to 12:00, from 1 to 12 August. A limit of 15 people per workshop |
| Where notices go | The leaflet is handed out at the office and in the workshops. Notices go to the centre’s messaging group, of about 120 people, and to the noticeboard at the office |
| Last time | Each teacher wrote the description of their workshop in their own way: some had 15 words and others 90, and they did not fit on the sheet. The phones one used “app” and “download” without explaining them, and several members said they did not sign up because “that’s not for me” |
| The description everyone liked | The one for the knitting workshop, written by its teacher: “Knitting, with Marta. Tuesdays from 15:00 to 17:00. In the first class you learn to cast on and you start your scarf. Bring two size 5 needles and a ball of chunky wool. No knitting experience is needed.” It has 38 words |
| What the members’ meeting asked for | That messages in the group come without emojis: several members said they do not understand what they mean |
| What the committee has and is not needed | The members’ spreadsheet, with each member’s ID number, address and health insurance |
| What your agent does | Reads files and writes texts. It does not print or send anything |

Four rows of the timetable:

| Workshop | Day and time | Who runs it | What to bring | The first class |
| --- | --- | --- | --- | --- |
| Knitting | Tuesdays from 15:00 to 17:00 | Marta | Two size 5 needles and a ball of chunky wool | Casting on and starting a scarf |
| Chair yoga | Mondays and Wednesdays from 10:00 to 11:00 | Rosa | Nothing: the chairs belong to the centre | Breathing and mobility exercises, seated |
| Phones for beginners | Thursdays from 10:00 to 11:30 | Julián | Your own phone, charged | Making and answering a video call |
| Choir | Fridays from 16:00 to 18:00 | Hugo | Nothing. It is for people who have already sung in a choir | A short voice test, to find out which part each person sings |

Your first request, with the timetable attached, was this:

> “Write the descriptions of the 8 workshops for the leaflet. They should be short, clear and nice, for older people. I’m attaching the timetable.”

Back came 8 descriptions of between 25 and 70 words. Two of them, written for this class as if they were an agent’s answer (they are not the output of a real agent):

> “Chair yoga. A holistic wellbeing programme for older adults that gently combines conscious breathing, joint mobility and adapted mindfulness techniques, designed to improve your overall quality of life from the comfort of a chair. Mondays and Wednesdays from 10:00 to 11:00, with Rosa.”
>
> “Phones for beginners. Learn to use your smartphone: download apps, set up the wifi and make video calls. Thursdays from 10:00 to 11:30, with Julián. Bring your phone charged.”

The data is right: it came from the timetable. But the yoga one has 43 words, and others go over 60: the leaflet does not fit on the sheet. And the phones one repeats what went wrong last time. “Short” and “clear” did not tell the receiver where the limit was.

## Three questions for each constraint

Before writing a constraint, ask it three questions:

1. **Where does it come from?** A constraint comes from something: the sheet, who reads it, a decision, what went wrong last time. To find out, ask yourself what breaks if it is not met. If nothing breaks, it is not a constraint: it is a preference. You can say it, but as a preference, or you leave it out.
2. **Can it be met without guessing?** “Short” does not say how short. “Up to 40 words” does. The same with “clear”: you have to say what makes it clear for this reader.
3. **Does it say what to do?** “No jargon” leaves the receiver not knowing what to put instead. “Use everyday words” tells them what to do.

And, as in the previous class, each constraint carries its why: it says where it comes from.

## The leaflet’s constraints

| What the first request said | The constraint | Where it comes from |
| --- | --- | --- |
| “Short” | Each description, up to 40 words | The A4 sheet with a 14-point font: with more, the 8 do not fit |
| “Clear, for older people” | Everyday words. If a phone word is needed, such as “app”, explain it in the same sentence | The previous leaflet: “app” and “download” made several members not sign up |
| (nothing) | The day, the time, who runs it, what to bring and what is done in the first class come from the timetable, exactly as they are. Do not add workshops or change data | The timetable is already decided |
| “Nice” | (none) | Nothing breaks that you can point to. What “nice” means here is better shown than described: it is the topic of the next block |

The request, again:

> “I need the descriptions of the 8 workshops of the second term for the pensioners’ centre leaflet. It is read by members between 65 and 90 years old; many have trouble reading. I’m attaching the timetable, which is already decided: the day, the time, who runs it, what to bring and what is done in the first class come from there, exactly as they are; do not add workshops or change data. Each description, up to 40 words, because the leaflet is an A4 sheet with a 14-point font and with more the 8 do not fit. Use everyday words; if a phone word is needed, such as ‘app’, explain it in the same sentence: the previous leaflet used ‘app’ and ‘download’ without explaining them, and several members did not sign up because they thought it was not for them.”

Notice what it does not have: no list of prohibitions without a reason. More constraints do not make a request better. Each one has to come from something, because otherwise the receiver does not know what to do when two clash, and you do not know what to look at when the result comes back.

> **Source:** the case, the texts, the three questions and the tables are our own.
