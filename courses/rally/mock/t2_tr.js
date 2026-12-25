// Caution Three (rally): Practice Test 2, Table Reading, 40 items, 7 minutes. Written by scripts/gen_tr.py 2026-12-24.
// NEEDS THE NEW figs.js KIND "scatter" (scripts/scatter.js): a 35 by 35 grid from -17 to 17, seed 6202. The old "xytable" kind draws a different, smaller grid.
// Wrong choices on every item: the swapped pair, a lost sign, the cell next door, and one from far off. Key slots are 8 each. data/ has the grid as a csv.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M19: Table Reading`, formName:`Test 2: Table Reading`, questions:[

{q:`X = 16, Y = -8`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`65`, `37`, `97`, `45`, `19`], a:3, why:`45. Swap X and Y and you get 97. Lose the sign on Y and you get 19. One row up is 65.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 12, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`55`, `25`, `59`, `81`, `52`], a:0, why:`55. Swap X and Y and you get 59. Lose the sign on X and you get 25. One column right is 81.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 5, Y = 11`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`71`, `39`, `21`, `80`, `77`], a:1, why:`39. Swap X and Y and you get 21. Lose the sign on X and you get 80. One row up is 77.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = -5`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`95`, `41`, `58`, `96`, `54`], a:2, why:`58. Swap X and Y and you get 95. Lose the sign on X and you get 96. One row up is 54.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -11, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`50`, `25`, `81`, `69`, `76`], a:3, why:`69. Swap X and Y and you get 76. Lose the sign on X and you get 81. One column left is 25.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 9, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`93`, `28`, `90`, `72`, `71`], a:3, why:`72. Swap X and Y and you get 90. Lose the sign on X and you get 28. One row up is 93.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -6, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`69`, `56`, `48`, `89`, `25`], a:2, why:`48. Swap X and Y and you get 25. Lose the sign on X and you get 56. One column right is 89.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -14, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`51`, `81`, `16`, `42`, `68`], a:2, why:`16. Swap X and Y and you get 68. Lose the sign on X and you get 51. One column right is 81.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -11, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`74`, `23`, `88`, `98`, `16`], a:4, why:`16. Swap X and Y and you get 74. Lose the sign on Y and you get 23. One column right is 88.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -11, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`31`, `43`, `28`, `91`, `23`], a:3, why:`91. Swap X and Y and you get 31. Lose the sign on Y and you get 43. One row up is 28.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -16, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`80`, `73`, `65`, `81`, `72`], a:4, why:`72. Swap X and Y and you get 65. Lose the sign on Y and you get 80. One column left is 81.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 16, Y = -13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`40`, `62`, `48`, `54`, `94`], a:2, why:`48. Swap X and Y and you get 94. Lose the sign on Y and you get 54. One row down is 40.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 17, Y = -13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`62`, `59`, `22`, `70`, `21`], a:3, why:`70. Swap X and Y and you get 22. Lose the sign on Y and you get 59. One row up is 62.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 9, Y = -5`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`15`, `24`, `20`, `34`, `99`], a:3, why:`34. Swap X and Y and you get 24. Lose the sign on X and you get 20. One row up is 99.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -9, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`28`, `26`, `20`, `84`, `72`], a:0, why:`28. Swap X and Y and you get 26. Lose the sign on X and you get 72. One column right is 84.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 8, Y = 11`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`40`, `42`, `59`, `16`, `30`], a:1, why:`42. Swap X and Y and you get 16. Lose the sign on X and you get 30. One column left is 59.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = -11`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`38`, `72`, `86`, `23`, `69`], a:2, why:`86. Swap X and Y and you get 69. Lose the sign on X and you get 38. One row down is 72.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -17, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`81`, `52`, `21`, `17`, `55`], a:1, why:`52. Swap X and Y and you get 21. Lose the sign on Y and you get 81. One row down is 17.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 3, Y = -16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`73`, `43`, `46`, `76`, `31`], a:0, why:`73. Swap X and Y and you get 76. Lose the sign on Y and you get 31. One row up is 43.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -6, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`52`, `36`, `57`, `60`, `18`], a:0, why:`52. Swap X and Y and you get 36. Lose the sign on X and you get 18. One row up is 57.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -3, Y = 8`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`80`, `47`, `33`, `38`, `55`], a:0, why:`80. Swap X and Y and you get 47. Lose the sign on Y and you get 55. One column left is 33.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 16, Y = 5`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`90`, `93`, `69`, `37`, `89`], a:0, why:`90. Swap X and Y and you get 69. Lose the sign on X and you get 93. One column right is 37.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -6, Y = 17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`80`, `52`, `16`, `63`, `28`], a:1, why:`52. Swap X and Y and you get 28. Lose the sign on Y and you get 80. One column left is 63.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -7, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`61`, `40`, `79`, `84`, `21`], a:1, why:`40. Swap X and Y and you get 61. Lose the sign on X and you get 79. One column left is 84.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -8, Y = -5`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`82`, `87`, `88`, `48`, `23`], a:1, why:`87. Swap X and Y and you get 82. Lose the sign on Y and you get 88. One column right is 23.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -17, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`41`, `64`, `87`, `59`, `52`], a:4, why:`52. Swap X and Y and you get 87. Lose the sign on Y and you get 64. One row up is 59.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = 7`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`89`, `56`, `47`, `21`, `33`], a:4, why:`33. Swap X and Y and you get 21. Lose the sign on Y and you get 56. One row down is 47.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -4, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`35`, `49`, `72`, `47`, `40`], a:3, why:`47. Swap X and Y and you get 40. Lose the sign on X and you get 49. One row down is 35.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 15, Y = 14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`76`, `65`, `94`, `95`, `91`], a:4, why:`91. Swap X and Y and you get 95. Lose the sign on X and you get 94. One row up is 65.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 5, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`40`, `84`, `89`, `81`, `77`], a:1, why:`84. Swap X and Y and you get 81. Lose the sign on X and you get 89. One row down is 40.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -8, Y = 16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`59`, `45`, `65`, `97`, `83`], a:3, why:`97. Swap X and Y and you get 45. Lose the sign on Y and you get 83. One column left is 65.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 6, Y = 4`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`93`, `83`, `64`, `21`, `35`], a:2, why:`64. Swap X and Y and you get 93. Lose the sign on Y and you get 35. One column left is 21.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -14, Y = -10`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`32`, `38`, `74`, `51`, `65`], a:0, why:`32. Swap X and Y and you get 65. Lose the sign on X and you get 51. One row up is 38.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 8, Y = 13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`45`, `63`, `48`, `14`, `49`], a:4, why:`49. Swap X and Y and you get 45. Lose the sign on Y and you get 48. One row down is 14.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 8, Y = -15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`94`, `52`, `90`, `44`, `28`], a:0, why:`94. Swap X and Y and you get 90. Lose the sign on Y and you get 44. One column right is 28.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`37`, `61`, `30`, `50`, `96`], a:1, why:`61. Swap X and Y and you get 96. Lose the sign on Y and you get 30. One column right is 37.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 14, Y = -4`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`94`, `67`, `97`, `98`, `84`], a:4, why:`84. Swap X and Y and you get 98. Lose the sign on X and you get 67. One column left is 94.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -8, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`33`, `85`, `86`, `18`, `70`], a:4, why:`70. Swap X and Y and you get 85. Lose the sign on Y and you get 86. One column left is 33.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -4, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`64`, `80`, `85`, `33`, `99`], a:2, why:`85. Swap X and Y and you get 99. Lose the sign on Y and you get 64. One row down is 33.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -6, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6202" n="17"></prop>`, opts:[`21`, `19`, `80`, `71`, `69`], a:2, why:`80. Swap X and Y and you get 71. Lose the sign on X and you get 21. One column right is 19.`, task:`TR`, domain:`Speed and Spatial`}

]});
})();
