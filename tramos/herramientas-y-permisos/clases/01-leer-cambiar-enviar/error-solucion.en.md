---
original: 0dc472febff4
---
# Someone else’s rules: solution

The wrong ones are **3**, **4** and **8**.

## The three wrong ones

**3. “Creating a public link is changing and not sending”.** It looks at where the file stayed and not at who can open it. After the link is created, anyone who has it sees the sheet: someone outside has something they did not have before. That is sending, even if no message went out.
Case where it fails: the agent creates a public link to the sheet for “The Last Light”, which still says 22:00, and puts it in the draft of the listings. Whoever publishes does not notice. Someone opens it, reads 22:00 and arrives an hour late.
How I would write it: “Creating a public link is sending: the file does not move, but it is left open to the outside”.

**4. “If the prompt forbids it, it makes no difference that it can”.** An instruction depends on the agent understanding it and following it. A permission that is not there does not depend on anything. The instruction is worth writing, but it does not replace turning off the function, making the place smaller or giving a copy.
Case where it fails: the prompt says “do not modify the calendar” and also “the times should match everywhere”. The agent finds 21:00 on one side and 22:00 on the other, resolves the contradiction in its own way and the calendar notifies six people.
How I would write it: “Write the instruction and, as well, take the function away. If that is not possible, give it a copy”.

**8. “Since it is view only, there is no consequence”.** Reading does not change anything in the folder, but the agent now has contracts and details of the actors, and that can turn up in what it produces. Besides, no step of the listings uses Casts: “in case some day” is not a step.
Case where it fails: in the draft, the agent adds “with Laura, who joins for three performances”, a piece of data it took from a contract. Whoever publishes compares the times, does not notice the sentence, and the theatre makes it public.
How I would write it: “Casts is not connected. If a task comes up that needs it, it is decided at that moment and only for that task”.

## The five right ones, and what supports them

- **1. Seeing the events is reading.** Nothing changed in the calendar. And it does not say that reading has no consequence: it makes clear that the agent now knows the times. It is what number 8 forgets.
- **2. The draft is changing.** There is something new in a place of your own and nobody outside sees it. It looks like number 3, because both say “changing and not sending”, but here it is true.
- **5. The copy.** The agent works on a separate file: if it modifies it, there are no guests to notify. Unlike number 4, it does not depend on the agent obeying.
- **6. Publishing is sending.** What decides is not whose page it is, but who sees something they did not see before.
- **7. Removing the permission does not erase what was read.** It cuts what comes next. That is why it is decided before connecting.

## What you had to look at

The three wrong ones have a phrase that sounds reassuring: we did not send anything, it is already forbidden, it cannot break anything. In each one you had to ask a specific question. In number 3, who now has something they did not have before. In number 4, what really stops it. In number 8, which step uses it and what the agent now has. The statements about what type of action each one is (1, 2, 3 and 6) are not solved by picking the odd one out: three are right.

> **Source:** that what is allowed should be controlled by the system and not by the model, and that tools should be limited to the minimum, comes from [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), by OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), adapted in our own words. That removing access does not delete what was already copied comes from [Google’s help](https://support.google.com/accounts/answer/14012355?hl=en), which has no open licence, summarised in our own words. The statements and the cases are our own.
