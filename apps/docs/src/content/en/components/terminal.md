---
description: "Console window to show a session: commands, output, tasks and changes in files."
astroNote: "Without a directive the whole session is shown; writing itself, copying and unfolding need `client:visible`."
---

**When.** To show what happens in a console: an installation, a session with an agent, a failure. For code that is copied whole, `CodeSnippet`. It is not for typing in.

**How to write it.** A list of lines, and each one says in a word what it is. A text with line breaks takes several.

**A console.** What can appear in it:
- `{ command }`: a command, with the folder and the branch before it;
- `{ output }`: what a program answers; with `highlight`, in the brand colour;
- `{ success }`, `{ error }`, `{ warning }` and `{ info }`: something that goes well, an error, a warning and a piece of information;
- `{ question, answer }`: something the program asks and what it is answered;
- `{ task, state, time }`: a task that is running (`running`), done (`done`) or failed (`failed`);
- `{ diff, file }`: a change in a file, with `+` and `-` at the start of each line.

**An agent.** What you say to each other and what it does:
- `{ ask }`: what you ask it for, in a band;
- `{ agent }`: what it tells you;
- `{ tool }` and `{ result }`: the tool it uses and what the tool answers.

**Something that is not here.** `{ content }` paints whatever you pass it: a table, a link or your own component.

**Pasting a console.** `lines` also takes a text as it is. The start of each line says what it is: `$ ` a command, `✓ `, `✗ ` and `! ` something that goes well, an error and a warning, `> ` what you ask for, `● ` what the agent says and `└ ` what it is answered. The rest is output.

**It is not Markdown.** The hash signs and asterisks of a console are shown as they are, and so is HTML.

**Copying.** The button in the bar copies only the commands, one per line, without the `$` or the output. With no commands, it does not show.

**Making it write itself.** With `typing`, the commands are typed and the output arrives bit by bit, once and when it is in view. The height does not change. If it lasts more than five seconds, add a button that changes `paused`.

**In parts.** Group the lines in `{ note, lines }` and say in `step` which one it is on. The next ones are not visible, but they keep their place, and the current one has a `Spotlight` with its note. Your app keeps count, for example with `PaginationDots`.

**Accessibility.** A screen reader has the whole text from the start, and it is not announced letter by letter. It reads "Error", "Done" or "Added" where others see a colour, and "You" or "Agent" before whoever is speaking. With reduced motion everything appears at once.
