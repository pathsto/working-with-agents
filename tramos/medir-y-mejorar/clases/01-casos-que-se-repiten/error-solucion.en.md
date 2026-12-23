---
original: 08e93f8de0c9
---
# Someone else’s test notebook: solution

The wrong ones are **3**, **5** and **8**.

## The three wrong ones

**3. Correcting what is expected to 12,000.** The sum is done correctly, but a rule is missing. What convinced the colleague was the answer, not the sheet. Leaving the date and the reason does not fix it: the reason is a bad one.
Evidence that refutes it: R2. There are 5 people, so it is 1,000 pesos more per night: 7,000 × 2 = 14,000. What was expected was right.
How I would write it: “In case 2 it answered 12,000. That is not what is expected: it used R1 and overlooked R2. I marked it ‘no’”.

**5. Marking “no” because the arrival time is missing.** What was expected in case 1 was the total, and the total is there. The time is a criterion that appeared after reading the answer. Neither the query nor the prompt asks for it: it counts for next time, not for this answer.
Evidence that refutes it: the card, written beforehand, says “it says the total is 18,000 pesos”, and the prompt asks for the total.
How I would write it: “Case 1 came out as expected. I would like it to give the arrival time too: I am adding it to the prompt and to the card, and running it again”.

**8. “We can now say it answers well”.** There were more runs, but of the same two queries: a dog in January and a cancellation 10 days ahead. None of the other queries about dogs and deposits was seen.
Evidence that refutes it: the list of cases. Nobody tested “we are coming in March with a dog”, where the answer is yes, on a lead, or “I am cancelling 3 days before”, where the sheet no longer promises the full deposit. And not even cases 3 and 4 have their next run guaranteed.
How I would write it: “Cases 3 and 4 came out as expected every time I ran them. We do not know about other queries on dogs and deposits, and we still read every draft”.

## The five correct ones, and what supports them

- **1. Copying the queries as they arrived.** What goes in has to be what came in. Taking out personal data does not change what is being asked.
- **2. Marking “yes” with other words.** It says they get everything back, which is what was expected. The card asks for it to be said, not for particular words.
- **4. A new conversation for each case.** If the previous answers can be seen, the agent is no longer receiving the same thing.
- **6. Correcting what is expected in case 3.** It looks like 3, because both change what is expected. The difference is what made it change: here the sheet says something different from the card. As it stood, the card accepted the answer “dogs are never allowed”, which is false. The answer already obtained can be compared again, because the sheet already said so when it was written. Noting both results leaves everything visible.
- **7. Working it out again with the new sheet.** The query does not depend on the price; what is expected does. A case with the old source would mark a correct answer as a mistake.

## What you had to look at

3 and 6 do the same thing, and one of them is right. Seeing that someone changed what is expected is not enough: you have to ask why. 2 and 5 are about whether an answer is good enough: 2 compares it with what was written, and 5 with something added afterwards. 8 reports something true in its first sentence and concludes too much in the second.
