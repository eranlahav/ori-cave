# ori-cave — המערה של אורי

Ori's handwriting app (cursive, pen or finger). https://eranlahav.github.io/ori-cave/
Saved data: localStorage["ori.write.v1"] (same origin as ori-tablet, so it carries over).

## Two windows on one tablet
Every write first looks whether another window wrote since this one last read or wrote, and joins the two (`join()`): counts are added, "done" and the
further stage stay, the log keeps both, a parent's setting stays. Nothing goes down unless a parent reset it (`emptied`, the time of the reset), also when a
window of an older version wrote over it. `ver` rises with every write: text that changed without it has no say about settings. Check: `node tools/test-two-windows.js`, `node tools/test-save.js`.

## Adding a letter family
Everything is driven by the `FAMILIES` array at the top of the script in `index.html`.
Add one object with: `name`, `color`, mascot `sprite`/`spriteMove` (pixel maps), `order`,
`letters` (width, name, strokes in units: ceiling y=0, floor y=100, pit y=150),
`words` (practice words built only from known letters) and `pictures` (everyday word + emoji
for "בְּמָה זֶה מַתְחִיל?"). The letter practice, word practice, both games and the cave room
pick the new family up automatically. `room` picks the family's spot in the cave room:
`ceiling` (bats), then one band each, top to bottom: `vine` (monkeys hang from vines), `air` (butterflies),
`pond` (frogs), `ground` (bears on a rock ledge). Hand-traced strokes can go through `curve([...])`, which
smooths a few points into a curve. A letter may climb above the ceiling (negative y, cursive ל); the board
and the letter cards make room for it. The browser console warns about config mistakes.

## Games (same for every family)
- **בְּמָה זֶה מַתְחִיל?** picture → tap the first letter (auto-checked) → write it on the board
  (path-checked from the start dot, or over a faint model if the letter was not learned yet).
- **אִיקְס עִיגּוּל** Ori vs a parent on one tablet; each picks a family letter and writes it in a cell.
  Not graded (the opponent is watching); a cell locks ~1.2s after the pen lifts; ↩️ undoes the last move.

## Families
- Bats (קְבוּצַת הָעֲטַלֵּפִים): י ו ן נ מ
- Frogs (קְבוּצַת הַצְּפַרְדְּעִים): ר ה ק ח ת ב, workbook pp.20–29
- Butterflies (קְבוּצַת הַפַּרְפָּרִים): ס כ ז ם פ צ ד ך, workbook pp.35–39. Every letter starts at the top left
  (by the butterfly's body) and goes right first. ס = the wing on p.37; ז ם פ צ ד traced from p.39;
  כ and ך only appear in the p.35 grid, so their start follows the same rule.
- Bears (קְבוּצַת הַדֹּב): א ג ל ע ף ץ, traced from the cursive row of the workbook's bear page. ל climbs above
  the ceiling, ף and ץ end with a loop in the pit. Stroke start points follow the usual cursive way (א: the long
  line first, then the curve on the right); check with the teacher.
- Monkeys (קְבוּצַת זְנַב הַקּוֹף): ט ש. both start at the bottom by the monkey's back, like drawing its tail (workbook pp.58–59):
  ט goes down, round and up to the top tip; ש goes round the bottom, up and over, and closes the loop in the middle.

## Opened from the page of all the games
That page opens the app in a tab of its own, with `?hub` in the address. Then (and only then) a house stands top right on every
screen and closes the tab, which brings the page of the games back; the app's own 🏠 buttons turn into an arrow, one step back.
Without `?hub`, as from the home-screen icon, nothing changes. Nothing is saved for it. If the browser refuses to close the tab,
a line says to close it by hand. It is all in the first script of `<body>` and the last lines of the style.
