# Accessibility Compliance Notes

## 1. Project

- Project: Galilee Strike (Bible trivia review game, built from the Vital Strike template)
- Files covered: galilee-strike.html (the game), index.html (a copy of the game), cinematic.js and the ships folder (battle scenes), bible-card-bank.js (the questions)
- Date: December 26, 2026 (Build 1226-2)

## 2. WCAG version and level

Target: WCAG 2.2 AA, with AAA contrast where achievable.

| Criterion | Level | Status | How it is met |
|---|---|---|---|
| 1.1.1 Non-text content | A | Met | Every grid square has a text label (for example "C4, hit"). Decorative effects are hidden from assistive technology. |
| 1.3.1 Info and relationships | A | Met | Landmarks, heading order, a labeled group for the Old Testament and New Testament checkboxes, a labeled group for the topic checkboxes, and a definition list for the scoreboard. |
| 1.4.1 Use of color | A | Met | Hits show an X, misses show a ring, and answer feedback uses text tags ("Correct answer", "Your answer", "Translation note"), so nothing depends on color alone. |
| 1.4.3 / 1.4.6 Contrast | AA / AAA | Met with one exception | See the audit in section 3. The warm maroon title word and step numerals are an approved brand exception. |
| 1.4.10 Reflow | AA | Met | Single column layout at 390 px wide with no horizontal scrolling. |
| 1.4.11 Non-text contrast | AA | Met | Controls, ship shapes and focus rings are 3:1 or higher. |
| 2.1.1 Keyboard | A | Met | Every control works from the keyboard. The enemy grid uses arrow keys to move and Enter or Space to fire. |
| 2.2.1 Timing adjustable | A | Met | There is no timer on any question or turn. |
| 2.3.1 Three flashes | A | Met | Explosions are a single burst and do not flash repeatedly. |
| 2.3.3 Animation from interactions | AAA | Met | All motion is removed when the reader has "reduce motion" turned on. |
| 2.4.1 Bypass blocks | A | Met | Skip link to the game. |
| 2.4.3 Focus order | A | Met | The game runs in a native modal dialog. Focus moves to the new question, the feedback, or the grid as each phase begins, and returns to Start game when the dialog closes. |
| 2.4.7 / 2.4.11 Focus visible | AA | Met | 3 px focus ring on every control. |
| 2.5.8 Target size | AA | Met | Grid squares are about 44 px at phone width and larger on desktop. All buttons are well above the 24 px minimum. |
| 3.3.1 Error identification | A | Met | Pressing Submit answer with an empty box shows a text message that is announced, and focus returns to the box. |
| 3.3.2 Labels or instructions | A | Met | The checkboxes and buttons have visible labels. The answer box has a visible "Your answer" label and is tied to the question text. The Topic, Level and Questions menus show their names as the starting text and keep an accessible name after a choice is made. |
| 4.1.2 Name, role, value | A | Met | Sound toggle uses aria-pressed. Grid squares report whether they can be fired on. |
| 4.1.3 Status messages | AA | Met | Hits, misses, sunk ships and results are announced through a polite live region. |

## 3. Color contrast audit

| Text or element | Foreground | Background | Ratio | Result |
|---|---|---|---|---|
| White body text on page | #FFFFFF | #141416 | 18.4:1 | Pass |
| Soft text on page | #D5DAE6 | #141416 | 13.1:1 | Pass |
| Gold labels and rank on page | #E0B861 | #141416 | 9.8:1 | Pass |
| Red title word Strike and Defeat (large, 3:1 needed) | #C8321F | #141416 | 3.4:1 | Pass |
| White text on maroon buttons | #FFFFFF | #8A3324 | 8.1:1 | Pass |
| Setup field borders (non-text, 3:1 needed) | #8A8F98 | #141416 | 5.7:1 | Pass |
| Card heading on white | #141416 | #FFFFFF | 18.4:1 | Pass |
| Card body text on white | #1E3D4C | #FFFFFF | 11.5:1 | Pass |
| Maroon label and message on white | #8A3324 | #FFFFFF | 8.1:1 | Pass |
| Missile count, pill and answer buttons on white | #1E3D4C | #FFFFFF | 11.5:1 | Pass |
| Text on correct-answer fill | #1E3D4C | #EDF1F3 | 10.1:1 | Pass |
| Answer box border on white (non-text) | #75818E | #FFFFFF | 4.0:1 | Pass |
| White X on hit square (large) | #FFFFFF | #D8374F | 4.6:1 | Pass |
| Ship on the placement grid (non-text) | #8792A3 | #0B1118 | 6.0:1 | Pass |
| Selected ship on the placement grid (non-text) | #E0B861 | #0B1118 | 10.1:1 | Pass |

The small HUD labels drawn over the battle scenes sit on moving pictures and were not measured. They are decorative and hidden from assistive technology. The result of every shot is also given as text.

## 4. Keyboard navigation flow verified

Verified with automated browser tests that played complete games at desktop (1200 px) and phone (390 px) widths. See the test record at the end of this file.

1. Skip link
2. Sound and How to play buttons in the banner, Old Testament and New Testament checkboxes, Topic menu button (opens a list with one checkbox per section and a + button that shows the topics inside each section, closes with Escape), Level menu and Questions menu (standard selects), Start game, and a Missed questions button when the device has any saved. A message says what is still missing if Start game is pressed too early. The game opens in a modal dialog that holds focus and closes with Escape or the Close game button.
3. The answer box receives focus and is described by the question text (on a touch screen the question heading receives focus so the keyboard does not cover it). Enter submits. Submit answer and I don't know follow in tab order.
4. Feedback heading receives focus, then the Go to the grid or Continue button. The correct answer is also announced.
5. Focus moves to the enemy grid. Arrow keys move between squares and Enter fires.
6. End screen heading receives focus, then Play again and Change question set
7. Sound and Close game buttons are in the bar at the top of the dialog

## 5. Screen reader testing

Not yet tested with a screen reader. The markup was written for screen reader use (landmarks, labels on every square, live announcements for every hit, miss and sunk ship), but no reader has been run against it.

## 6. Known limitations and remediation plan

- The 3D battlefield is drawn on a canvas that is hidden from assistive technology. The regular grid buttons stay in the page for keyboard and screen reader use, and the square in focus is highlighted in the 3D view. Mouse and touch players click the 3D grid directly.
- If the 3D library cannot load, WebGL is unavailable, or the player has "reduce motion" turned on, the game uses the flat boards.
- The opening intro plays by itself when the page loads. It tells a short story for about 40 seconds, with each line on screen for about six seconds, then waits on the title for the player to press Press start. A Skip intro button is there the whole time (WCAG 2.2.2). The directions are also in the How to play window, opened with the "?" button. With "reduce motion" on, the intro is skipped entirely.
- Theme music starts with the intro where the browser allows it, and otherwise when the player presses Press start or Skip intro, and a sound button in the banner turns it off (WCAG 1.4.2). It fades out when the game starts.
- Screen reader testing is still needed. Plan: run one full game in VoiceOver or NVDA and confirm the announcements read in a sensible order.
- A blind player can fire on the enemy grid and hears every result, but the layout of their own fleet is summarized (ships afloat and hits taken) instead of read square by square.
- Sound effects have no captions. Every sound has a matching text announcement, and sound can be turned off.

## 7. Reviewer

Prepared by Claude for Dr. Sharilyn Rennie. Awaiting her review.

## Changes from the Vital Strike template

- Answers are typed. Each question has one text box with a visible label. Small spelling mistakes and common alternate names are accepted, so a player is not marked wrong for a typo.
- Levels are Easy, Advanced, Expert and Mixed challenge. A Questions menu sets the game length (10, 25, 50 or 100).
- After each answer the game shows the correct answer, the Bible reference, and a translation note where one applies. These are text, not color.
- The end screen shows the final score as a percentage, the number correct, ships sunk, and every missed question with the player's answer.
- Missed questions are saved in the browser on the player's own device (local storage) so they can be reviewed later from the start screen. Nothing is sent anywhere, no name or other personal information is collected, and Clear the list erases it.
- No link preview picture is set. Add an og:image line when a picture is ready.

## Test record, November 15, 2026

Tested with automated runs in Chromium:

- Topics load for Old Testament, New Testament and both. 13 topics in 5 sections.
- Full games played at Easy (25 questions), Advanced (50), Expert (10), Mixed (100) and Easy with 100 chosen (shorter game, with the on-screen notice).
- No question repeated in any game, and no two questions from the same no-repeat group appeared together.
- One full game at phone size (390 px, touch) with no sideways scrolling.
- One full game on the 3D battlefield at desktop size.
- The answer checker was run against all 250 cards: every card accepts its own answer, and 58 spot checks of typos, alternate names and wrong answers behaved as expected.
- No script errors in any run.

Not tested: a real phone, Safari or Firefox, a screen reader, the theme music and sound effects (the test browser has no audio), and the page inside a Kajabi iframe.

## Update, November 15, 2026 (Go to the grid)

- Go to the grid now outlines the battlefield in gold for about a second, highlights the square in focus, and announces "Pick any square on the enemy grid to fire." Before, on a wide screen the grid was already in view, so the button moved keyboard focus but showed no change. The outline is a single fade, not a flash, and is removed when "reduce motion" is on.
- Inside an iframe the game also asks the parent page to scroll the grid into view. The embed code has to include the matching listener.
- Tested in Chromium at desktop and phone sizes, both standalone and inside a test iframe on a different address. Not tested in Kajabi, Safari or on a real phone.

## Update, November 15, 2026 (multiple choice)

- Each question now has two answer buttons, Type it and Multiple choice. They are a labeled group, each reports whether it is pressed (aria-pressed), and the choice is remembered on the device.
- Multiple choice shows the answers as buttons labeled A to D in a shuffled order. They are reached with Tab and chosen with Enter or Space, the same as in Vital Strike. Feedback names the correct answer and the player's answer in text.
- Contrast: white on navy for the pressed button is 11.5:1, navy on white for the other is 11.5:1.
- Tested in Chromium: full multiple choice games at Easy, Expert and Mixed, one at phone size (390 px) and one on the 3D battlefield, plus a typed game to confirm typing still works. Every card showed its right answer among the choices, and the score matched the answers picked. Not tested with a screen reader, in Safari, or on a real phone.

## Update, November 15, 2026 (ranks and game length)

- The end screen now shows a rank based on the final score: Seeker (under 50%), Student (50%), Disciple (70%), Scribe (85%) and Bible Scholar (95%). The rank is text in gold on the dark page (10.5:1) and is included in the spoken end-of-game announcement.
- Under the rank, one line gives the level and score, the player's best score at that level, and the score needed for the next rank. The best score for each level is saved on the player's device only.
- The shortest game is now 25 questions. The 10 question choice was removed because a fleet cannot realistically be sunk in 10.
- Tested in Chromium at phone size: six games at scores from 20% to 100% each showed the expected rank and best-score line, with no sideways scrolling and no script errors.

## Update, November 15, 2026 (sound on phones)

- When a game starts, the theme music now fades out over about three seconds and the game sounds (ocean, missiles, splashes, explosions) fade in over about four. Before, on phones the music stayed at full volume for a moment and then cut off, because phones ignore the volume setting on a music file.
- On iPhones the game sounds were silent when the ring switch was set to silent, while the theme music still played. The game now asks the phone to treat its sound as media, and on older iPhones it keeps a silent sound file looping while a game is open, so the game sounds can be heard.
- The sound buttons still turn everything off (1.4.2 Audio Control). Every sound still has a matching text announcement.
- Tested in Chromium only: the music fades and stops, the game sound level rises, and the music returns at the menu, with no script errors. The test browser has no speakers and is not an iPhone, so this has not been heard on a real phone.

## Update, December 26, 2026 (Build 1226-1): battle scenes, night look, stockpile mode, two-player matches

What changed
- The look now matches Vital Strike: soft black page, night sea, game-style start and end screens.
- Battle scenes play for each shot, for the player and the enemy. Every scene has Skip and Turn scenes off buttons, and a Scenes button in the top bar turns them back on. With "reduce motion" on, no scene plays (WCAG 2.2.2, 2.3.3). If the scene file or pictures are missing, the plain shot effect is used.
- Stockpile, then battle: a second way to play that uses 25 questions. Missile counts are shown and announced as text. The Questions menu is locked while it is chosen, and a message says why.
- Points for right answers, hits and sinkings. The best points for each mode are kept on the player's device only.
- Closing the window pauses the game, and Resume game picks it up again.
- Play a friend: a two-player match with a four-letter code or an invite link. Ships are placed with buttons (pick a ship, pick a square, Rotate, Shuffle), so no dragging is needed (WCAG 2.5.7). Each square has a text label, and messages are announced.
- The class projector game and class leaderboard from Vital Strike are not included.

Privacy
- A match sends only a made-up tag, the chosen topics and level, and the shots. The answers a player types are not sent. The game does not store any of it. The page tells players not to use their real name.

Tested in Chromium
- Full games at Easy, Advanced, Expert and Mixed, in both modes, typed and multiple choice. No question repeated within a one-player game.
- Full two-player matches between two browser tabs using the game's local test switch, including the invite link, ship placement and both end screens.
- Battle scenes for the player's shots and enemy shots at desktop and phone width (390 px). No sideways scrolling on the start or play screens at either size.
- Resume game and the missed questions list. No script errors from the game.

Not tested
- A match over the live match server, a real phone, Safari, a screen reader, how the sounds mix, or the page inside Kajabi.

## Update, December 26, 2026 (Build 1226-2): 500 more questions

- The bank now has 750 questions: 250 Easy, 250 Advanced and 250 Expert. Expert questions now cover the New Testament too.
- The 500 new questions were written by Claude and are marked in bible-card-bank.js. They are listed in galilee-strike-new-questions.csv for Dr. Rennie to review.
- Every answer was compared with its Bible passage in the King James Version and the World English Bible, by a script and then by reading the ones the script could not match.
- The game's own answer checker accepts every correct answer and rejects every listed wrong answer when typed. One older question (the five loaves and two fish) still accepts the numbers typed in the wrong order.
- Questions that give each other away are never asked in the same one-player game.
- Tested with six more full games at phone width, typed and multiple choice, up to 100 questions. No repeats and no script errors.
