---
description: "Calendar with month, week and day views, events on each day or at their time, a header with today's date and navigation."
astroNote: "Without a directive it renders the month without JavaScript. Changing month and `onSelectDate` need a `.tsx` island with `client:load`. The week and day views and the selector need hydration."
---

**Visual.** 112px cells with a `border-secondary` border; days of another month in `bg-secondary`; today in a `bg-brand-solid` circle. Events as utility chips (`-50` background, `-200` border, `-700` text).

**Views.** Those of the Figma (`Calendar`, `8022:24550`). With `view`, `defaultView` or `onViewChange` the view selector appears (the single choice `Dropdown`) and the navigation buttons move by a month, a week or a day.
- `month`: the usual one.
- `week`: a header with the seven days (today in a circle), a column of hours and a column per day, from Monday to Sunday. Each hour is 96 px high and the view starts at `startHour`; you scroll to the rest.
- `day`: a single column; `aside` shows on its right (below on narrow screens) any panel you want, such as the mini calendar and the event detail of the Figma.

**Timed events.** The start time comes from `date` and the height from `duration` (60 min by default; the Figma draws from 30 to 120). Each event takes one of the colours of `Badge`. Events that overlap share the width of the column. One that goes past midnight continues on the next day, with its full times. With `onSelectEvent`, each event is a button, in the month too. Give your events an `id` to know which one it is.

**Opening an event.** Put in `detail` what opens when it is pressed, usually an `EventDetail`, and take it away in `onCloseDetail`. The calendar shrinks and makes room for it on its right, so no day is covered. Escape closes it and the focus goes back to the event. With `selectedEvent` it stays marked. In the day view it takes the place of `aside`. Store the `id` and not the whole event: that way, after an edit, the detail shows the new version.

```tsx
const [openId, setOpenId] = useState<string>();
const [draft, setDraft] = useState<Draft>();
const open = events.find((event) => event.id === openId);
const close = () => setOpenId(undefined);

<CalendarView
	events={events}
	actions={<Button onClick={() => setDraft({ date: new Date() })}>New event</Button>}
	onSelectEvent={(event) => setOpenId(String(event.id))}
	selectedEvent={openId}
	onCloseDetail={close}
	onAddEvent={(date) => setDraft({ date })}
	detail={
		open && (
			<EventDetail
				title={open.title}
				time={open.start}
				endTime={open.end}
				date={open.day}
				onEdit={() => setDraft(open)}
				onDelete={() => remove(open)}
				onClose={close}
			/>
		)
	}
/>
```

**Adding from a day.** With `onAddEvent`, pressing a day of the month opens a small card with its events and an "Add" button, which gives you the date. The form is up to you: a short one in a [`Modal`](/components/modal/), with the day already filled in. On saving, if the event is in another month, say so in a notice.

**Deleting an event.** Delete straight away and show a notice with "Undo" ([CPS-015](/standards/composition/#cps-015)). If the event notifies other people, ask first: what reaches them can no longer be undone. Close the detail at the same time as you delete, and move the focus to something that is still there, such as "New event", because the event is no longer in the month.

**Current time.** A `brand` line crosses the current week or day at the time of `today` (the system time if you do not pass it), with the time in the column of hours. It does not appear in a week or a day that does not contain today.

**Phone.** When the calendar itself (not the window) is narrower than 576 px, the month shows up to three coloured dots on each day and, below, the list of events of the day you tap. There, each day is a button that says how many events it has, and tapping it does not call `onSelectDate`. If the calendar is narrower than 896 px, `detail` opens in a window: pass `onClose` to your `EventDetail` so that it has its X. The week becomes a strip with the seven days, with their coloured dots, and the column of the chosen day. Tapping a day changes the column.

**Accessibility.** The week and day views are a list per day (named after its date) with an item per event, named "title, 10:00-11:30"; the current time line is a separator with the time. The month view is a real table: headers Mo…Su and a row per week (in the guide it was a grid without rows, which is not valid ARIA). Each day has its full date for screen readers ("Thursday, 29 October, today"). With `onSelectDate`, the number of each day is a button (keyboard) and the whole cell responds to a click. When the month changes, the new one is announced.

**Title.** It is an `h3`: change it with `headingLevel` so that it follows the one of the page.

**Details.** "Today" comes from the `today` prop (by default, the current date); set it if the server and the browser may be on different days.

**Contrast of "N more…".** In the guide it is in `utility-neutral-500`, which in dark does not reach 4.5:1 (3.7:1 on the days of another month). Here it is in `text-quaternary`: the same grey in light and a lighter one in dark (7.7:1).
