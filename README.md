# Samantha’s Krillion

**Birthday trivia · design preview**  
Open [index.html](index.html) in a browser to play three fictional practice menus. Use **Party scores → Add demo guest** to see the curve change. Clear the simulated guests to try an empty room. The birthday questions, choices and rankings are blank.

## Party flow

1. **Welcome.** Guests follow the same link or scan a QR code on the projector. The birthday octopus greets them. No account needed. The rules explain that a less obvious correct answer earns more.
2. **One topic at a time.** Everyone gets the same 11 prompts in the same order. Show the round, running score, one text field and a 25-second clock. Allow a pass. No speed bonus. Eleven full timers take 4 minutes 35 seconds, plus reveals.
3. **Reveal.** Show the submitted answer, its icon, tier and points. A crown and confetti celebrate the top answer. Add a host-written memory where it won't give away later rounds. Let the player advance when ready.
4. **Finish.** Show the total out of 1,100, rank, number of friends outscored, score distribution and personal recap. Share only points and tier squares. Keep other answers off the projector until everyone has finished.
5. **Group reveal.** Show the top answer for each prompt and how many guests got it. Give Samantha the chance to tell the story behind it.

## Choosing the answers

First decide what qualifies. Then rank each accepted answer by how often Samantha mentions it and how many guests would know it. A favorite can be a deep cut if she hardly ever talks about it. Decide the tiers before opening the room. A popular guess during the party never reduces someone's points.

| Krillion reference | Birthday label | Points | Host’s test |
|---|---|---:|---|
| Plankton | On repeat | 10 | She talks about this constantly. |
| Too Clever | Too clever | 15 | Everyone thinks this is the secret pick. Optional. |
| Schooler | Group chat | 30 | Most friends know it. |
| Rare | Rare | 60 | It comes up occasionally. |
| Deep Cut | Deep cut | 85 | A few friends would remember it. |
| One in a Krillion | One in a Krillion | 100 | A specific, memorable detail someone could actually guess. |
| Miss | Miss | 0 | Pass, timeout or unlisted answer. |

Aim for one 100-point answer per prompt. Skip tiers that don't fit. If only one answer qualifies, broaden the category or make it a separate bonus. Give every guest the same attainable maximum.

| Topic | Decide before writing the prompt |
|---|---|
| Games | Choose a time window and whether editions count together. |
| Screen time | Use a top group of apps over a fixed period. |
| Movies | Decide which films count and how to treat sequels. |
| Shows | Use series names and common abbreviations. |
| Music | Decide whether bands and solo projects count separately. |
| Bubble tea | Accept brand names and familiar shop nicknames. |
| Jobs | Pick roles or workplaces. Avoid private details. |
| Clothing | Distinguish brands from retailers. |
| Food | Pick dishes or snacks and include alternate spellings. |
| Travel | Stick to one scale such as cities. |
| Social media | Restrict to social platforms. If this repeats screen time, exclude social apps from that round. |

For each prompt, record its wording, qualifying rule and time period. For each answer, record its canonical name, aliases, points, reason for that tier and an optional story. Check aliases for collisions. Ignore case, punctuation and accents. Ask for confirmation on a unique close spelling while the clock runs. Never silently turn a guess into a prize answer.

## Score curve and hosting

The preview starts with 24 simulated runs. It stores only practice tier numbers in this browser. Replaying replaces your score. The histogram counts finishes in 15 equal score ranges. After three finishes, a smooth line adds one bell-shaped contribution per score, with bandwidth equal to one twelfth of the maximum. Peaks can move or split. Rank is one plus the number strictly higher. Only strictly lower scores count as outscored.

For the party, serve the interface from [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). Pages serves static files. Use a separate shared service for live scores. Keep real answers and stories outside the published client. The service should freeze one question set per room, issue an anonymous player ID, check guesses and deadlines, and count each completed player once. Broadcast updated totals to the projector and phones on every finish. Reload the latest totals on reconnect. Never mix practice results into the party.

Before launch, test two phones and a projector. Check a tie, timeout, double submission, refresh, reconnect and the last reveal. Confirm that a second device's finish moves the chart on the first without changing any answer points.

## Research behind the design

- [Krillion FAQ](https://krillion.io/faq) explains familiarity, answer curation and why a satisfying top pick matters.
- [Daily Games Index walkthrough](https://dailygamesindex.com/games/krillion/how-to-play/) documents seven prompts, 25 seconds each, the six tiers and the score recap. The birthday plan expands to eleven topics.
- [Teen Vogue interviews](https://www.teenvogue.com/story/krillion-gen-z-new-favorite-trivia-game-is-a-balm-for-ai-fatigue) describe comparing surprising guesses and swapping stories.
- [MobileSyrup review](https://mobilesyrup.com/2026/11/30/trivia-game-krillion-dive-deep-rare-answers/) highlights recognizable tier art and shareable results.
