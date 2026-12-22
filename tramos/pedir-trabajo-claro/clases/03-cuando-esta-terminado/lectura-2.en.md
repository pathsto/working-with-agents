---
original: fae7a94668a6
---
# Before seeing the result, and in the request

## First the conditions, then the text

Anthropic’s page introducing how to write requests starts with what has to be there **before** you write the request: a clear definition of what counts as success and some way to test it. The order matters for two reasons.

The first: if you write the conditions after seeing the result, you fit them to what came back. You look at the 1st grade list with the ream and think “a ream wouldn’t hurt”. Without noticing, “complete” has come to mean “what came back”. Written beforehand, the condition says no, and that decision was already made when the ream turned up.

The second: writing the conditions forces you to know what you want. If you cannot write when the result is done, you do not yet know what you are asking for, and neither does the receiver.

Along with the conditions, write in two or three lines **what result you expect**: how you imagine it will come back. For the lists: “7 lists of one sheet each, each item on its own line, with what each teacher wrote and nothing else”. When it comes back, you compare it with that, and the difference tells you what you had not foreseen.

> **Source:** that before writing the request you need success criteria and a way to test them comes from [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview), by Anthropic, which has no open licence: we link to it and summarise it in our own words.

## The conditions go in the request

The conditions are not a secret list for keeping an eye on the receiver. They go in the request: that way the receiver knows when the result is done, and you use the same text to check it.

Anthropic’s guide also suggests adding to the request that, before finishing, the model compare its work with those criteria. It says this catches errors, above all in programming and maths, and points out that with some models it is no longer needed. It can help. But it does not replace your check: as you saw in the previous stage, it is the same source reviewing itself. Its saying “it meets all the conditions” is a clue about where to look, not a yes.

> **Source:** the suggestion to ask the model to compare its answer with the criteria before finishing, with what it catches and the caveat about some models, comes from [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), by Anthropic, which has no open licence: we link to it and summarise it in our own words.

The request for the lists, again:

> “I need a clean copy of the supplies lists for the school’s 7 grades for next year. Each list is handed out in print at the families’ meeting on 20 February and goes to each grade’s group. I’m attaching each teacher’s list, which is already decided, and the parents’ association’s list of shared materials. The management decided that no brands go in, so that each family buys where it suits them, and that shared materials do not go on any list, because the parents’ association buys them. I consider the lists done if:
> 1. All 7 grades are there.
> 2. Each grade has all the items on its teacher’s list, in the quantity they put, and no others.
> 3. No list has brands or shared materials.
> 4. Each list fits on one A4 sheet with a 12-point font.
>
> Before handing them back, check whether they meet all four.”

## The missing one: “clear”

In the first block one word was left without a condition: “clear”. Look again at the 1st grade list that came back. Graciela wrote “1 complete pencil case” and “1 box of coloured pencils”, without saying what the pencil case holds or how many pencils are in the box. The receiver filled it in: pencil, eraser, sharpener, ruler, glue stick and 12 pencils.

The second condition already rules out items the teacher did not put. But it does not say what to do with the ones they put halfway, and those are the ones that raise most doubts for families at the stationery shop.

You write the fifth condition. Write a condition that is answered with yes or no, that says what it is checked with and where it comes from, for what the teacher did not specify. Think of a family reading “pencil case with pencil, eraser, sharpener, ruler and glue stick”: what they buy, and what happens on 2 March if Graciela wanted something else.

Write your condition on paper before going on. The check that follows puts it to the test.
