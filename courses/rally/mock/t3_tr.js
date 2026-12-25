// Caution Three (rally): Practice Test 3, Table Reading, 40 items, 7 minutes. Written by scripts/gen_tr.py 2026-12-24.
// NEEDS THE NEW figs.js KIND "scatter" (scripts/scatter.js): a 35 by 35 grid from -17 to 17, seed 6303. The old "xytable" kind draws a different, smaller grid.
// Wrong choices on every item: the swapped pair, a lost sign, the cell next door, and one from far off. Key slots are 8 each. data/ has the grid as a csv.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M30: Table Reading`, formName:`Test 3: Table Reading`, questions:[

{q:`X = -9, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`26`, `87`, `58`, `27`, `65`], a:2, why:`58. Swap X and Y and you get 27. Lose the sign on X and you get 87. One column left is 65.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 17, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`52`, `94`, `50`, `71`, `70`], a:4, why:`70. Swap X and Y and you get 94. Lose the sign on X and you get 71. One row down is 50.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -7, Y = -13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`81`, `24`, `93`, `77`, `86`], a:0, why:`81. Swap X and Y and you get 77. Lose the sign on X and you get 93. One row down is 86.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = 6`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`97`, `31`, `84`, `79`, `29`], a:3, why:`79. Swap X and Y and you get 31. Lose the sign on X and you get 29. One column left is 97.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 11, Y = 6`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`60`, `12`, `10`, `79`, `86`], a:0, why:`60. Swap X and Y and you get 10. Lose the sign on X and you get 12. One column left is 79.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 16, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`70`, `18`, `61`, `81`, `14`], a:2, why:`61. Swap X and Y and you get 70. Lose the sign on X and you get 81. One column left is 18.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = -16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`42`, `30`, `11`, `72`, `27`], a:0, why:`42. Swap X and Y and you get 27. Lose the sign on X and you get 72. One column left is 30.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -15, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`90`, `21`, `31`, `48`, `35`], a:2, why:`31. Swap X and Y and you get 35. Lose the sign on X and you get 90. One row up is 48.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -6, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`63`, `72`, `61`, `91`, `11`], a:1, why:`72. Swap X and Y and you get 61. Lose the sign on Y and you get 11. One column left is 63.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -8, Y = -6`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`69`, `31`, `51`, `80`, `34`], a:1, why:`31. Swap X and Y and you get 34. Lose the sign on Y and you get 69. One column right is 51.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -14, Y = -10`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`87`, `65`, `45`, `49`, `95`], a:2, why:`45. Swap X and Y and you get 65. Lose the sign on Y and you get 95. One column left is 49.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -7, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`22`, `99`, `26`, `63`, `59`], a:3, why:`63. Swap X and Y and you get 99. Lose the sign on X and you get 22. One row up is 59.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -11, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`23`, `13`, `52`, `40`, `81`], a:4, why:`81. Swap X and Y and you get 13. Lose the sign on X and you get 52. One column right is 23.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -11, Y = 7`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`37`, `86`, `72`, `18`, `36`], a:4, why:`36. Swap X and Y and you get 18. Lose the sign on Y and you get 72. One column left is 86.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -6, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`81`, `11`, `96`, `72`, `17`], a:1, why:`11. Swap X and Y and you get 96. Lose the sign on Y and you get 72. One column right is 81.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = 7`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`39`, `19`, `98`, `81`, `64`], a:4, why:`64. Swap X and Y and you get 81. Lose the sign on X and you get 19. One row up is 98.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -13, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`80`, `61`, `49`, `71`, `12`], a:1, why:`61. Swap X and Y and you get 12. Lose the sign on X and you get 49. One row up is 80.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 16, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`24`, `99`, `17`, `16`, `47`], a:4, why:`47. Swap X and Y and you get 16. Lose the sign on Y and you get 24. One row up is 99.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`84`, `42`, `14`, `15`, `86`], a:0, why:`84. Swap X and Y and you get 14. Lose the sign on Y and you get 86. One column left is 42.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = 13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`50`, `90`, `51`, `70`, `59`], a:3, why:`70. Swap X and Y and you get 59. Lose the sign on X and you get 50. One row down is 90.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 17, Y = -16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`28`, `50`, `12`, `37`, `30`], a:4, why:`30. Swap X and Y and you get 28. Lose the sign on Y and you get 12. One row up is 50.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -10, Y = 16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`32`, `82`, `21`, `72`, `14`], a:1, why:`82. Swap X and Y and you get 21. Lose the sign on Y and you get 72. One row down is 32.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 17, Y = -6`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`19`, `69`, `91`, `48`, `49`], a:2, why:`91. Swap X and Y and you get 48. Lose the sign on Y and you get 69. One row down is 19.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -10, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`53`, `57`, `81`, `72`, `89`], a:3, why:`72. Swap X and Y and you get 89. Lose the sign on X and you get 81. One row up is 53.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -7, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`69`, `75`, `63`, `10`, `42`], a:0, why:`69. Swap X and Y and you get 10. Lose the sign on Y and you get 63. One row down is 42.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -12, Y = -16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`78`, `68`, `16`, `17`, `91`], a:1, why:`68. Swap X and Y and you get 17. Lose the sign on Y and you get 16. One column right is 91.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = 8`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`24`, `22`, `98`, `64`, `47`], a:2, why:`98. Swap X and Y and you get 47. Lose the sign on Y and you get 22. One row down is 64.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 17, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`50`, `62`, `49`, `81`, `60`], a:4, why:`60. Swap X and Y and you get 62. Lose the sign on X and you get 49. One row up is 50.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -17, Y = 6`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`42`, `51`, `33`, `38`, `21`], a:0, why:`42. Swap X and Y and you get 21. Lose the sign on Y and you get 38. One row down is 51.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 14, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`27`, `14`, `29`, `98`, `40`], a:2, why:`29. Swap X and Y and you get 98. Lose the sign on X and you get 27. One column right is 40.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 17, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`24`, `50`, `61`, `37`, `72`], a:3, why:`37. Swap X and Y and you get 24. Lose the sign on X and you get 50. One column left is 61.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -10, Y = 13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`50`, `74`, `96`, `83`, `70`], a:0, why:`50. Swap X and Y and you get 83. Lose the sign on X and you get 70. One row down is 96.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -16, Y = 8`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`93`, `90`, `83`, `95`, `54`], a:4, why:`54. Swap X and Y and you get 93. Lose the sign on Y and you get 95. One column right is 90.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 14, Y = -13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`73`, `25`, `29`, `69`, `10`], a:3, why:`69. Swap X and Y and you get 29. Lose the sign on Y and you get 73. One row up is 25.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 9, Y = -10`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`68`, `23`, `97`, `13`, `93`], a:0, why:`68. Swap X and Y and you get 23. Lose the sign on X and you get 93. One row down is 13.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 14, Y = -11`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`28`, `25`, `62`, `38`, `81`], a:2, why:`62. Swap X and Y and you get 38. Lose the sign on Y and you get 28. One row down is 25.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 12, Y = 7`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`31`, `10`, `82`, `77`, `94`], a:3, why:`77. Swap X and Y and you get 94. Lose the sign on Y and you get 10. One row down is 82.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -10, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`62`, `59`, `72`, `61`, `93`], a:3, why:`61. Swap X and Y and you get 62. Lose the sign on X and you get 93. One row up is 72.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -12, Y = -10`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`12`, `89`, `72`, `83`, `15`], a:1, why:`89. Swap X and Y and you get 72. Lose the sign on Y and you get 15. One row up is 12.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 8, Y = 14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6303" n="17"></prop>`, opts:[`44`, `76`, `29`, `21`, `75`], a:1, why:`76. Swap X and Y and you get 75. Lose the sign on X and you get 29. One row up is 44.`, task:`TR`, domain:`Speed and Spatial`}

]});
})();
