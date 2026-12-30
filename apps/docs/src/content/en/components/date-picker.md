---
description: "Field for a date, with or without a time, that you type or choose from a calendar, and a range picker with presets."
astroNote: "`onApply` is a function and cannot cross from Astro to an island: wrap it in a `.tsx` and use it with `client:load`."
---

**When to use it.** For any date: one you know by heart, such as a date of birth, an appointment with a time, or a range to filter by. Don't use `Input` with `type="date"`: its format and its panel are the browser's.

**From the app.** With `value`, the app is in charge: store what `onApply` receives and pass it back there. `{ start: null }` is empty, so a "Clear filters" button can empty the range. What is being typed is not lost as long as the app returns the last thing it received. `ref` gives the field or, in a range, its button, so that you can focus it.

**Typing the date.** With a single date it is a field: it adds the slashes itself (`14031989` shows as `14/03/1989`), in the order of the app's language, and you can paste into it. The date is taken on leaving the field or with Enter. If it does not exist, is half written, is outside `min` and `max`, or is a day or time that is not available, the text is left alone, an error appears and the form is not sent. The year has four digits.

**In a form.** With `name` it sends the date in ISO: `1989-03-14`, or `2028-04-16T10:30` with a time. A range is not sent by itself: use two `DatePicker`, "From" and "To", or store what `onApply` receives. With `required`, a range with nothing chosen stops the form and says why. Resetting the form brings back `defaultValue` and calls `onApply`. Without JavaScript, only `defaultValue` is sent.

**Removing a range.** With a range applied, the panel has a "Remove" button. Like everything else, it is confirmed with **Apply**, and `onApply` receives `{ start: null, end: null }`. With `required` it does not appear.

**Outside the limits.** If the choice is outside `min` or `max`, even from a preset, the panel says why it cannot be applied.

**Visual.** With one date, the frame of `Input` with the calendar button (20px) in front. With a range, a secondary `sm` button with a calendar icon. Panel `bg-primary_alt`, `radius-2xl`, `shadow-xl`; presets on the left (152px); round 40px cells, the selected one in `bg-brand-solid` with white text, the days in between in `bg-secondary_hover`, today with a `fg-brand-primary` dot. The month and the year are chosen from two lists like the one in `Select`, and the year list has a search box: `198` leaves 1980 to 1989. Without `min` or `max` there are a hundred years each way. The week starts on Monday and the months are in the language of `RegulaMessages`, Spanish by default.

**On a phone.** Under 640 px wide, the presets move to a row above the calendar and the times to another one below, both with scrolling. The cells share the width, up to 40px, and the panel fits on a 320 screen.

**Rules.** What you choose or type in the panel is not applied until you press **Apply**: that way you can choose a range without reloading the table twice. To filter expenses or reports, offer presets ("This month", "Last month").

**Keyboard.** The arrows move the day (and change month at the edges), Enter chooses, Escape closes without applying and returns the focus to the button. With the list of months or years open, Escape only closes the list.

**Presets with no end.** In a range picker, a preset without `end` ("Today") is a range of a single day and can be applied.

**Details.** `today` decides which day has the dot (by default, the system date). While you choose a range, after the first click the footer still shows the previous range until the second one; the calendar already marks the day. The texts can be changed with `labels`.

**Days that cannot be chosen.** `unavailable` receives a day and says whether it cannot be chosen: `(day) => day.getDay() === 1` closes Mondays, and with a list of dates it closes public holidays. The day is crossed out, the screen reader says "not available" and the arrows still pass over it. If it is typed or comes from a preset, "That day isn't available." appears. A range cannot have one inside: the calendar stops at it and, if the range is typed, the panel says so. For anything before or after a date, `min` and `max`.

**Full times and times for each day.** In `times`, a time can be `{ time: "14:30", disabled: true, note: "Full" }`: it is shown with its note and cannot be chosen. The note is short ("Full", "2 left") and also works on a free time. If the times depend on the day, pass a function: it receives the day being chosen, or `null` if there is none yet, and returns the list. If there are none, the panel says "No times available that day."

**Available times.** The initial time is `time` or the one in `start`, if it is in the list. With `times` (["09:00", "09:30"…]) there is a list of times to the right of the calendar (`Date picker`, `1150:16803`). You have to choose a day and a time before you can apply; changing the day keeps the time, unless it is not free that day: then it is cleared and Apply waits for another. `onApply` receives `start` with the time set and `time`, and the field shows "15/10/2026, 10:30". The chosen time has `aria-pressed`. It is not for ranges.

**Modal.** `presentation="modal"` (`1547:269867`) opens the same panel centred over the page, with the backdrop and blur of `Modal`, the focus trapped, and Escape or a click outside to close; the focus returns to the button.
