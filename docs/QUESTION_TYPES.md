# Question types

An item with no `kind` is a single answer question, exactly as before. `qtypes.js` adds four kinds. They work in chapter quizzes, practice exams (exam, handbook and practice modes, and a full sitting), practice sets and the final. One sound item of each is in `tests/fixtures/qtypes.js`.

Every kind keeps `q`, `why`, `task`, `domain` and `approach`. Scoring is all or nothing. Don't write "Choose two" in `q`: the app adds the instruction.

```js
{ kind:`multi`, choose:2, q:`...`, opts:[`a`,`b`,`c`,`d`,`e`], a:[0,2], why:`...` }              // choose 2 or 3; 4 to 6 options
{ kind:`match`, q:`...`, left:[`x`,`y`,`z`], right:[`1`,`2`,`3`,`4`], a:[2,0,1], why:`...` }      // a[i] is the right entry for left i; reuse:true lets one entry serve twice
{ kind:`point`, q:`...`, chart:`<prop type="chart" kind="evm" title="..." pv="..." ev="..." ac="..." say="The chart in words."></prop>`,
  spots:[{x:28,y:62,say:`Month 2, on the actual cost line`}, ...], a:1, why:`...` }               // x and y are percent of the drawing from its top left; 3 to 6 spots
{ kind:`pull`, q:`...`, line:`The project is {1} budget and {2} schedule.`, blanks:[{opts:[`over`,`under`],a:0},{opts:[`ahead of`,`behind`],a:0}], why:`...` }
```

- Order is shuffled by the item's id. `fixedOrder:true` keeps the written order. Spots are lettered in the order written.
- A chart can be `evm`, `cfd`, `control`, `network` or any project chart below. The bar chart isn't a drawing, so it can't hold spots.
- `say` on a spot names the place. It mustn't hint at the answer, because it's the reader's text alternative.

**Rating items.** `rate:true` on a `match` item (with `reuse:true, fixedOrder:true`) shows each action beside the whole scale and pays part credit: 2 points for the same rating, 1 for one step away. A form that's all rating items shows its points. Anywhere it's mixed, the item counts as one question with part credit. The final scores it the same way.

## Project charts

Six drawings in `figs.js`. Each is a `<prop type="chart" kind="..." title="...">` and works in a chapter, a case's `text`, an item's `fig` and a point question. The reading in words is built from the values. Add `say="..."` to change what narration says. A point question always needs its own `say`.

```html
<prop type="chart" kind="grid" title="..." items="Mayor:9,8;Vendor:2,2"></prop>                       power, then interest, 0.5 to 9.5 and never 5
<prop type="chart" kind="burndown" title="..." left="40,38,36,35" days="10"></prop>                    work left at the start and after each day
<prop type="chart" kind="burnup" title="..." per="Sprint" done="0,18,40" scope="100,100,120"></prop>   scope is one number, or one a step
<prop type="chart" kind="tree" title="..." scale="K" tree="Build it:-120|Strong demand,0.6,400|Weak demand,0.4,100;Do nothing"></prop>
<prop type="chart" kind="heat" title="..." items="R1:4,5;R2:2,2"></prop>                               probability, then impact, 1 to 5
<prop type="chart" kind="fishbone" title="..." effect="Parts arrive late" causes="People:New buyers,No backup;Tools:Old scanner"></prop>
```

- `names="no"` on a grid leaves out the four strategies, and on a heat map the scores and colors. Use it when they'd give the answer away.
- Spots for a question on the four boxes of a grid: x 31 or 75, y 25 or 69.
- Burndown and burnup take `days` (the planned length), `per` (`Day`) and `unit` (`points`). The burndown plan is a straight line to zero.
- A tree takes 2 to 4 choices with none, 2 or 3 chances each. It shows costs, chances and results, and leaves the expected value to the reader. `unit` is `$` unless you change it.
- A heat map is low to 5 and high from 15. Change that with `low` and `high`.
- A fishbone takes 2 to 4 groups of 1 to 3 causes, 14 characters a cause.
- The checkers fail a missing value, chances that don't add to 1, a label that won't fit and a kind the app can't draw.

## Tables, dials, blocks and the roadbook box

```html
<prop type="chart" kind="scatter" title="..." seed="7" n="17"></prop>                                  a scattered table, X and Y from -n to n (5 to 17); at="x,y" marks a cell
<prop type="chart" kind="xytable" title="..." card="rally" n="17"></prop>                              the same table off HALCYON_DATA.rally.card, 35 rows of 70 digits
<prop type="chart" kind="dials" title="..." look="official" bank="-30" pitch="10" heading="90"></prop> show="attitude" draws the first dial alone
<prop type="chart" kind="blocks" title="..." boxes="..." labels="..." from="low,high"></prop>          from is the corner you look from; mark, apart and hit are for the drills
<prop type="chart" kind="road" title="..." total="8.40" since="0.36" turn="hard left" heading="275" marks="2"></prop>   or rows="total,since,turn,heading,marks;..."
<prop type="chart" kind="sketch" title="..." show="balance"></prop>                                    a teaching drawing: balance, axes, parallel, right, cars, forces, wing, copter, lights, line, machines, slopes, snug, cone, runway, pattern, airspace, signs, lever, moon, circuits, table, down, test or shapes
```

- The turns are straight, left, right, bear left, bear right, hard left, hard right, keep left, keep right and cross. `marks` is 0 to 3.
- A table's label describes the table and never reads a value.

## What the Full edition reads

- `full="table"` beside `say=""` on a prop reads its table row by row in the Full edition. `full="Some words."` reads those words. The Story edition stays on `say`.
- `screen:true` on a lesson section keeps it on the page, labeled "On screen only", and out of every recording. A lesson page with nothing but these sections has no recording: the Listen button hides there, and the Audiobook goes straight on.

## Test center only types

PMI's outline (revised 11 August 2026, pages 17 to 19) marks matching, enhanced matching, point and click and pull-down "Only available on CBT", its name for the computer at a test center. Multiple response, case and graphic questions are on "all modalities". So the PMP entry in `courses.js` has ``testCenterOnly:["match","point","pull"]``. When a practice exam has any of them, its start page shows a box for people taking the real exam online. Ticked, a new attempt leaves them out and its time drops in step. Chapter quizzes, practice sets and the final keep every type.

**Balancing a mock both ways.** Count each exam twice: whole, and without its `match`, `point` and `pull` items.

- Both counts should sit within a point of People 33, Process 41 and Business Environment 26 percent, and near 60 percent agile or hybrid.
- The easy way: spread the test center items in that same mix. For 14 of them (6 matching, 4 pull-down, 4 point and click), use 5 People, 6 Process and 3 Business Environment, with 8 or 9 agile or hybrid. A 180 question exam at 59, 74 and 47 then leaves 54, 68 and 44 of 166.
- Every task still needs a question that stays. Don't let a test center item be a task's only one.
- Put them outside case sets, so a case never loses a question.
- An online attempt is shorter (166 questions in 221 minutes), not topped up to 180.

**The exam's intro.** PMP's `mockBlurb` in `courses.js` is written from the questions in the exam, so its counts, weights and question types follow the bank and the online box. If the weights drift, it gives the real ones. A course whose `mockBlurb` is plain text that says "single answer" fails `check_course` once its exam has another type.

**Changing a live item's kind.** Give the item a new id in an exam or the final, so a saved answer to the old question is never read as an answer to the new one.

**Saved answers.** Multi is a sorted array, match and pull are arrays with -1 for a gap, point is a number. In a quiz, -1 alone is untouched. In an exam or the final, an unfinished pick sits in `part`, never in `ans`, so counts of answered questions stay true. In practice mode the pick stays in `part` until Check my answer. A saved answer that doesn't fit its item any more counts as blank.

**Checkers.** `check_full`, `check_course` (quizzes and the practice exam files) and `check_final` run `HalcyonQ.check` on every item. The answer position and length checks read single answer items only.

## Reading aloud

Quizzes and exams aren't narrated today. `HalcyonQ.say(item, key)` and `HalcyonQ.sayKey(item, key)` give the lines for when they are, with a short pause after each. Pass the key the screen uses (`mq` plus the item id in a practice exam, `q3_4` for chapter 3's fifth question) so the letters agree.

- **Multi:** the question, "Choose two.", each lettered option. Then "The answers are B and C." and both options again.
- **Match:** the question, the instruction, "The items." with numbers, "The letters." with letters. Then "1 goes with C." with both texts, for each item.
- **Point:** the question, "The chart." with its `say`, each spot with its `say`. Then "The answer is spot B." and that spot.
- **Pull:** the question, the line with "blank one" and "blank two" in the gaps, then "For blank one: over, under, or exactly on." Then the full line with the right words in it.

## A story page between two decisions

A chapter can carry story pages of its own between decisions. Everyone gets the same page, whatever they picked.

```js
between: [
  { after:`f1s10`, title:`Five forty one`, text:[`First paragraph.`, `<!--sfx:radio-squelch-->`, `Next paragraph.`] },
],
```

- `after` is the id of the decision it follows. It comes right after that decision, before a drill, an exercise or a lesson that follows the same one. Use as many as you like, and more than one after the same decision plays in the order written.
- `text` is a list of paragraphs, written like the opening: speaker tags, props, `<!--sfx:...-->`, `<!--scene-->` (a gap on the page) and `<!--hold:3-->` all work, and a page can have more than one hold. A hold goes between two paragraphs with no other marker beside it. `text` can't be a function.
- The page opens once its decision is answered. It counts in the book's progress, and it has its own bookmark, Contents line and read along.
- Both audio editions read it right after the decision's outcome. The title is on the screen only.
- Its page id is `b` and the decision's place counting from 0, so `b9` follows decision 10, then `b9_1` for a second one. A picture named `art/scenes/f1-b9` shows on it, and a recaps file can give it words under `b9`. Without them, Story so far uses the decision's.
- Add it before the chapter's recorded. A recorded chapter needs its audio built again.

## A lesson before the opening

`lesson: { first:true, ... }` puts the lesson before the chapter's opening. With `split`, only part one moves and part two stays where `split` puts it. Leave it out and nothing changes. It can't be combined with `lesson.after`.

- The "Previously" card and the spoken intro move with it, to the top of the chapter's first page. In the Full edition the order is intro, lesson, then "Chapter eight" and the opening.
- The Story edition has no lesson. It says the chapter's name, then that lesson's `<!--story-->` paragraphs, then the opening. Set `lesson.storyAt` to place them yourself.
- Focus mode keeps its own order, with the story first.
- Set it before the chapter ships, and before it's recorded.

## Typed numbers

A drill field with a negative answer needs nothing special. On a touch screen every typed drill box has a plus and minus button, because a phone's number keypad may have no minus key, and it's on every box so it never gives the sign away. In a lab, set `kb:"text"` on a number question whose answer can be negative.

## How many decisions

A chapter has 12 decisions unless `courses.js` says otherwise: `scenes:11` for the whole book, `scenesIn:{6:9, 8:10}` for single chapters. Only `check_course` and Caution Three's roadbook read it. Scores, progress, badges and the audio tools count what's in the chapter.

## Practice sets

Any number of them in a chapter. On the screen only: neither audio edition says a word of one.

```js
practice: [
  { after:`f6s5`, title:`What holds it up`, intro:`Three to try before you go on.`, items:[
    { q:`...`, opts:[`...`,`...`,`...`,`...`], a:2, why:`...`, task:`AI`, domain:`Science and Aviation`, fig:`<prop type="chart" kind="dials" ...></prop>` },
  ] },
],
```

- `after` is the decision it follows, as in `between`. When both follow the same decision, the story page comes first. In Focus mode the set waits with the drills.
- Items are quiz items: any question type, `fig`, and pictures for choices. Four or five choices. `intro` is one paragraph or a list.
- The app shows one at a time, checks it, says why, and offers another try. "Skip this set" is always there, and nothing in the chapter waits for it.
- The choices are shuffled, so don't write "if you picked b" in a `why`. Say what the choice said.
- The first answer to each item counts toward its area on Progress. It doesn't touch the chapter quiz or the chapter's score.
- The coverage tools count the items as practice, tested where the set sits.
