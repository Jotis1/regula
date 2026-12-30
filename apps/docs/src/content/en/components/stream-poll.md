---
description: "Poll or prediction for the stream with the progress of each option, the time left and the result."
---

**When to use it.** In the overlay, while the vote lasts and for a few seconds afterwards to show the result. Each option has its percentage and its figure (votes in a poll, points in a prediction), and its bar is the background of the row, in `bg-brand-solid`. The one in the lead has the full colour and the others have it at 40%. As votes arrive, the bar and the percentage move to their value in 260 ms. A prediction also shows how many people have bet. When locked, it says "Voting closed"; when ended, the winner has the check and the full colour, and the footer says "… won".

**Time.** `seconds` is the number of seconds left, shown as m:ss ("0:42 left"). The component has no clock: whoever uses it keeps the figure up to date. That way it renders the same on the server and on any PC, whatever its clock says.

**Accessibility.** The percentages and the figures are given as text and the bars are decorative (`aria-hidden`). The time is a `role="timer"` with `aria-live="off"`, like `StreamCountdown`. The winner is also announced as text.

**Avoid.** More than five options in a poll: they cannot be read at a glance over the game. Leaving the result on screen for more than a few seconds.

**Extensions of the guide.** It is a new piece of the family, for Twitch polls and predictions. As `state` is the state of the vote, the entrance and exit go in `motion`, as in the whole family; `state` is the state of the vote.
