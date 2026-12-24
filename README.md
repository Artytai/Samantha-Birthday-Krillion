# Samantha’s Krillion

Open [index.html](index.html) in a browser and choose **Play** for nine rounds about Samantha. **Try a practice round** opens a separate three-round demo. Completed birthday games on the same browser populate the party score curve.

## Party flow

1. **Welcome.** Guests follow the same link or scan a QR code on the projector. The birthday octopus greets them. No account needed. The rules explain that a less obvious correct answer earns more.
2. **One topic at a time.** Everyone gets the same nine prompts in the same order. Show the round, running score, one text field and a 25-second clock. Accept repeated incorrect guesses without restarting the clock. The first accepted answer locks in. A player may also pass. No speed bonus. Nine full timers take 3 minutes 45 seconds, plus reveals.
3. **Reveal.** Show the submitted answer, its icon, tier and points. A crown and confetti celebrate the top answer. Add a host-written memory where it won't give away later rounds. Let the player advance when ready.
4. **Finish.** Show the total out of 900, rank, number of friends outscored, score distribution and personal recap. Share only points and tier squares. Keep other answers off the projector until everyone has finished.
5. **Group reveal.** Show the top answer for each prompt and how many guests got it. Give Samantha the chance to tell the story behind it.

## Choosing the answers

First decide what qualifies. Then rank each accepted answer by how often Samantha mentions it and how many guests would know it. A favorite can be a deep cut if she hardly ever talks about it. Decide the tiers before opening the room. A popular guess during the party never reduces someone's points.

| Krillion reference | Birthday label | Points | Host’s test |
|---|---|---:|---|
| Plankton | Plankton | 10 | She talks about this constantly. |
| Too Clever | Too clever | 15 | Practice mode only. |
| Schooler | Schooler | 30 | Most friends know it. |
| Rare | Rare | 60 | It comes up occasionally. |
| Deep Cut | Deep Cut | 85 | A few friends would remember it. |
| One in a Krillion | One in a Krillion | 100 | A specific, memorable detail someone could actually guess. |
| Miss | Miss | 0 | Pass or timeout without an accepted answer. |

Aim for one 100-point answer per prompt. Skip tiers that don't fit. If only one answer qualifies, broaden the category or make it a separate bonus. Give every guest the same attainable maximum.

The birthday rounds cover travel, games, screen time, music artists, boba and matcha shops, jobs, clothing, food and restaurants, and concerts. The latest games and screen-time lists supply the rankings. Brawl Stars scores Plankton and Depop scores One in a Krillion for screen time. Artist rankings apply within their own round.

For each prompt, record its wording, qualifying rule and time period. For each answer, record its canonical name, aliases, points, reason for that tier and an optional story. Check aliases for collisions. Ignore case, punctuation and accents. Ask for confirmation on a unique close spelling while the clock runs. Never silently turn a guess into a prize answer.

## Score curve and hosting

The birthday scoreboard starts empty. It counts each completed game as one entry in this browser's local storage. Results are not shared with other devices. In Party scores, choose **Clear local results** and confirm to delete every birthday result from that browser, including test runs. In practice mode, **Reset practice results** removes the practice score and restores the sample guest scores. Neither action affects the other mode. The separate practice scoreboard starts with 24 simulated runs. It stores only practice tier numbers in this browser. Replaying replaces your score. The histogram counts finishes in 15 equal score ranges. After three finishes, a smooth line adds one bell-shaped contribution per score, with bandwidth equal to one twelfth of the maximum. Peaks can move or split. Rank is one plus the number strictly higher. Only strictly lower scores count as outscored.

The current standalone game includes the answer key in its HTML. For a hosted multi-device version, serve the interface from [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). Pages serves static files. Use a separate shared service for live scores. Keep real answers and stories outside the published client. The service should freeze one question set per room, issue an anonymous player ID, check guesses and deadlines, and count each completed player once. Broadcast updated totals to the projector and phones on every finish. Reload the latest totals on reconnect. Never mix practice results into the party.

Before launch, test two phones and a projector. Check a tie, timeout, double submission, refresh, reconnect and the last reveal. Confirm that a second device's finish moves the chart on the first without changing any answer points.

## Research behind the design

- [Krillion FAQ](https://krillion.io/faq) explains familiarity, answer curation and why a satisfying top pick matters.
- [Daily Games Index walkthrough](https://dailygamesindex.com/games/krillion/how-to-play/) documents seven prompts, 25 seconds each, the six tiers and the score recap. The birthday game has nine topics.
- [Teen Vogue interviews](https://www.teenvogue.com/story/krillion-gen-z-new-favorite-trivia-game-is-a-balm-for-ai-fatigue) describe comparing surprising guesses and swapping stories.
- [MobileSyrup review](https://mobilesyrup.com/2026/11/30/trivia-game-krillion-dive-deep-rare-answers/) highlights recognizable tier art and shareable results.
