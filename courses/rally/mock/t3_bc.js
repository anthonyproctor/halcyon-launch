// Caution Three (rally): Practice Test 3, Block Counting, 3 piles of 10, 30 items, 5 minutes. Written by scripts/gen_bc.mjs 2026-12-24.
// Standing and flat blocks mixed, some hidden. Every other way to fill a pile that draws the same picture was listed, and all of them give the same ten counts.
// Each pile is a case, so its ten items stay together and in order. Choices are five counts in a row, unshuffled, like the test.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M32: Block Counting`, formName:`Test 3: Block Counting`,
cases:[
{ id:`t3p1`, label:`Pile`, title:`Pile 1`, text:[`Every block in this pile is the same size and shape. The pile is solid, with no gaps inside. Count the blocks that touch the numbered one face to face. Part of a face counts. Edges and corners don't.`] },
{ id:`t3p2`, label:`Pile`, title:`Pile 2`, text:[`Every block in this pile is the same size and shape. The pile is solid, with no gaps inside. Count the blocks that touch the numbered one face to face. Part of a face counts. Edges and corners don't.`] },
{ id:`t3p3`, label:`Pile`, title:`Pile 3`, text:[`Every block in this pile is the same size and shape. The pile is solid, with no gaps inside. Count the blocks that touch the numbered one face to face. Part of a face counts. Edges and corners don't.`] }
], questions:[

{ q:`In pile 1, how many other blocks does block 1 touch?`, case:`t3p1`, cq:1,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`4`, `5`, `6`, `7`, `8`],
  fixedOrder:true, a:2, why:`6. 1 under it, 4 at its right front, 1 at its left front.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 2 touch?`, case:`t3p1`, cq:2,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`5`, `6`, `7`, `8`, `9`],
  fixedOrder:true, a:0, why:`5. 1 at its right front, 4 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 3 touch?`, case:`t3p1`, cq:3,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`5`, `6`, `7`, `8`, `9`],
  fixedOrder:true, a:4, why:`9. 4 at its right front, 1 at its left front, 4 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 4 touch?`, case:`t3p1`, cq:4,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`0`, `1`, `2`, `3`, `4`],
  fixedOrder:true, a:3, why:`3. 1 at its right front, 1 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 5 touch?`, case:`t3p1`, cq:5,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`4`, `5`, `6`, `7`, `8`],
  fixedOrder:true, a:3, why:`7. 2 at its right front, 1 behind on the left, 4 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 6 touch?`, case:`t3p1`, cq:6,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`6`, `7`, `8`, `9`, `10`],
  fixedOrder:true, a:1, why:`7. 1 at its right front, 2 at its left front, 4 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 7 touch?`, case:`t3p1`, cq:7,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`2`, `3`, `4`, `5`, `6`],
  fixedOrder:true, a:0, why:`2. 1 at its left front, 1 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 8 touch?`, case:`t3p1`, cq:8,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`7`, `8`, `9`, `10`, `11`],
  fixedOrder:true, a:1, why:`8. 1 on top, 1 under it, 1 at its right front, 1 at its left front, 4 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 9 touch?`, case:`t3p1`, cq:9,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`0`, `1`, `2`, `3`, `4`],
  fixedOrder:true, a:4, why:`4. 1 under it, 2 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 1, how many other blocks does block 10 touch?`, case:`t3p1`, cq:10,
  fig:`<prop type="chart" kind="blocks" title="Pile 1" boxes="0,0,0,1,4,1;1,0,0,1,1,4;2,0,0,1,4,1;3,0,0,1,1,4;4,0,0,1,1,4;1,1,0,1,1,4;3,1,0,1,4,1;4,1,0,1,4,1;1,2,0,1,1,4;1,3,0,1,1,4;0,4,0,1,1,4;1,4,0,1,1,4;2,4,0,1,1,4;0,0,1,1,4,1;2,0,1,1,4,1;3,1,1,1,4,1;0,0,2,1,4,1;2,0,2,1,4,1;0,0,3,1,4,1;2,0,3,1,4,1" labels="1:18,2:10,3:1,4:11,5:12,6:3,7:4,8:17,9:15,10:6"></prop>`,
  opts:[`1`, `2`, `3`, `4`, `5`],
  fixedOrder:true, a:4, why:`5. 1 on top, 1 at its right front, 2 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 1 touch?`, case:`t3p2`, cq:1,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`0`, `1`, `2`, `3`, `4`],
  fixedOrder:true, a:3, why:`3. 2 under it, 1 at its right front.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 2 touch?`, case:`t3p2`, cq:2,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`3`, `4`, `5`, `6`, `7`],
  fixedOrder:true, a:0, why:`3. 2 under it, 1 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 3 touch?`, case:`t3p2`, cq:3,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`6`, `7`, `8`, `9`, `10`],
  fixedOrder:true, a:3, why:`9. 1 on top, 2 under it, 4 at its right front, 2 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 4 touch?`, case:`t3p2`, cq:4,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`3`, `4`, `5`, `6`, `7`],
  fixedOrder:true, a:2, why:`5. 1 at its left front, 3 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 5 touch?`, case:`t3p2`, cq:5,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`2`, `3`, `4`, `5`, `6`],
  fixedOrder:true, a:2, why:`4. 3 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 6 touch?`, case:`t3p2`, cq:6,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`4`, `5`, `6`, `7`, `8`],
  fixedOrder:true, a:1, why:`5. 1 at its left front, 3 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 7 touch?`, case:`t3p2`, cq:7,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`2`, `3`, `4`, `5`, `6`],
  fixedOrder:true, a:3, why:`5. 1 on top, 1 at its left front, 3 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 8 touch?`, case:`t3p2`, cq:8,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`3`, `4`, `5`, `6`, `7`],
  fixedOrder:true, a:2, why:`5. 1 on top, 1 under it, 1 at its right front, 2 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 9 touch?`, case:`t3p2`, cq:9,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`4`, `5`, `6`, `7`, `8`],
  fixedOrder:true, a:3, why:`7. 1 on top, 1 under it, 4 at its right front, 1 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 2, how many other blocks does block 10 touch?`, case:`t3p2`, cq:10,
  fig:`<prop type="chart" kind="blocks" title="Pile 2" boxes="0,0,0,1,2,4;1,0,0,2,4,1;3,0,0,2,1,4;3,1,0,2,1,4;0,2,0,1,2,4;3,2,0,2,1,4;3,3,0,2,1,4;1,0,1,1,4,2;2,0,1,1,4,2;1,0,3,2,4,1;0,0,4,1,4,2;1,0,4,4,1,2" labels="1:10,2:11,3:9,4:3,5:6,6:5,7:2,8:7,9:8,10:1"></prop>`,
  opts:[`6`, `7`, `8`, `9`, `10`],
  fixedOrder:true, a:2, why:`8. 2 on top, 4 at its right front, 2 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 1 touch?`, case:`t3p3`, cq:1,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`4`, `5`, `6`, `7`, `8`],
  fixedOrder:true, a:0, why:`4. 3 under it, 1 at its right front.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 2 touch?`, case:`t3p3`, cq:2,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`1`, `2`, `3`, `4`, `5`],
  fixedOrder:true, a:3, why:`4. 3 under it, 1 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 3 touch?`, case:`t3p3`, cq:3,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`5`, `6`, `7`, `8`, `9`],
  fixedOrder:true, a:4, why:`9. 1 on top, 3 at its right front, 1 at its left front, 3 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 4 touch?`, case:`t3p3`, cq:4,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`6`, `7`, `8`, `9`, `10`],
  fixedOrder:true, a:1, why:`7. 1 under it, 3 at its right front, 3 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 5 touch?`, case:`t3p3`, cq:5,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`5`, `6`, `7`, `8`, `9`],
  fixedOrder:true, a:0, why:`5. 1 at its left front, 3 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 6 touch?`, case:`t3p3`, cq:6,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`3`, `4`, `5`, `6`, `7`],
  fixedOrder:true, a:1, why:`4. 1 on top, 1 under it, 1 at its right front, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 7 touch?`, case:`t3p3`, cq:7,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`8`, `9`, `10`, `11`, `12`],
  fixedOrder:true, a:0, why:`8. 1 on top, 1 under it, 3 at its right front, 3 behind on the left.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 8 touch?`, case:`t3p3`, cq:8,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`3`, `4`, `5`, `6`, `7`],
  fixedOrder:true, a:2, why:`5. 1 on top, 3 at its right front, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 9 touch?`, case:`t3p3`, cq:9,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`0`, `1`, `2`, `3`, `4`],
  fixedOrder:true, a:2, why:`2. 1 behind on the left, 1 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` },

{ q:`In pile 3, how many other blocks does block 10 touch?`, case:`t3p3`, cq:10,
  fig:`<prop type="chart" kind="blocks" title="Pile 3" boxes="0,0,0,1,1,3;1,0,0,1,1,3;2,0,0,1,3,1;3,0,0,1,1,3;0,1,0,1,1,3;1,1,0,1,1,3;3,1,0,1,1,3;0,2,0,1,3,1;1,2,0,1,1,3;3,2,0,1,1,3;1,3,0,3,1,1;1,4,0,3,1,1;2,0,1,1,3,1;0,2,1,1,3,1;2,0,2,1,3,1;0,2,2,1,3,1;0,0,3,1,3,1;1,0,3,1,3,1" labels="1:16,2:17,3:8,4:14,5:9,6:13,7:12,8:7,9:11,10:10"></prop>`,
  opts:[`4`, `5`, `6`, `7`, `8`],
  fixedOrder:true, a:1, why:`5. 1 at its left front, 1 behind on the left, 3 behind on the right.`,
  task:`BC`, domain:`Speed and Spatial` }

]});
})();
