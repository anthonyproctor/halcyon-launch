// Caution Three (rally): Practice Test 1, Table Reading, 40 items, 7 minutes. Written by scripts/gen_tr.py 2026-12-24.
// NEEDS THE NEW figs.js KIND "scatter" (scripts/scatter.js): a 35 by 35 grid from -17 to 17, seed 6101. The old "xytable" kind draws a different, smaller grid.
// Wrong choices on every item: the swapped pair, a lost sign, the cell next door, and one from far off. Key slots are 8 each. data/ has the grid as a csv.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M8: Table Reading`, formName:`Test 1: Table Reading`, questions:[

{q:`X = -10, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`18`, `29`, `95`, `26`, `88`], a:0, why:`18. Swap X and Y and you get 95. Lose the sign on X and you get 88. One row up is 29.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 6, Y = 4`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`64`, `18`, `47`, `34`, `84`], a:0, why:`64. Swap X and Y and you get 84. Lose the sign on X and you get 34. One column right is 47.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 6, Y = 11`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`43`, `28`, `54`, `97`, `21`], a:0, why:`43. Swap X and Y and you get 21. Lose the sign on X and you get 28. One column right is 54.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -3, Y = 16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`80`, `26`, `36`, `47`, `67`], a:0, why:`80. Swap X and Y and you get 47. Lose the sign on X and you get 36. One row down is 67.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -7, Y = 14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`26`, `48`, `68`, `92`, `71`], a:3, why:`92. Swap X and Y and you get 26. Lose the sign on Y and you get 71. One row down is 48.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -3, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`86`, `93`, `48`, `83`, `71`], a:1, why:`93. Swap X and Y and you get 48. Lose the sign on Y and you get 71. One column left is 83.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 3, Y = -7`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`91`, `96`, `84`, `79`, `19`], a:1, why:`96. Swap X and Y and you get 84. Lose the sign on Y and you get 19. One row up is 91.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -4, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`71`, `99`, `43`, `39`, `24`], a:0, why:`71. Swap X and Y and you get 99. Lose the sign on Y and you get 43. One column left is 24.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -8, Y = -3`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`31`, `57`, `12`, `86`, `72`], a:3, why:`86. Swap X and Y and you get 72. Lose the sign on X and you get 31. One column right is 12.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -13, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`49`, `94`, `11`, `61`, `53`], a:1, why:`94. Swap X and Y and you get 11. Lose the sign on X and you get 61. One row up is 53.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 12, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`26`, `71`, `68`, `36`, `90`], a:0, why:`26. Swap X and Y and you get 68. Lose the sign on Y and you get 36. One column left is 90.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -10, Y = -5`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`90`, `60`, `62`, `82`, `79`], a:1, why:`60. Swap X and Y and you get 82. Lose the sign on X and you get 62. One row up is 79.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -17, Y = 1`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`46`, `13`, `83`, `15`, `92`], a:4, why:`92. Swap X and Y and you get 15. Lose the sign on X and you get 13. One row up is 46.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 3, Y = 9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`41`, `17`, `24`, `56`, `72`], a:3, why:`56. Swap X and Y and you get 24. Lose the sign on Y and you get 72. One column left is 17.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 14, Y = 12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`77`, `68`, `37`, `36`, `97`], a:2, why:`37. Swap X and Y and you get 36. Lose the sign on X and you get 68. One column left is 97.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`76`, `22`, `70`, `94`, `31`], a:1, why:`22. Swap X and Y and you get 70. Lose the sign on Y and you get 31. One column right is 76.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -13, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`64`, `87`, `54`, `65`, `90`], a:0, why:`64. Swap X and Y and you get 87. Lose the sign on Y and you get 54. One row up is 90.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 13, Y = 14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`32`, `36`, `98`, `49`, `61`], a:3, why:`49. Swap X and Y and you get 32. Lose the sign on Y and you get 61. One column left is 36.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 12, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`55`, `39`, `34`, `89`, `59`], a:1, why:`39. Swap X and Y and you get 59. Lose the sign on X and you get 34. One row up is 89.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -10, Y = 3`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`12`, `36`, `32`, `42`, `10`], a:2, why:`32. Swap X and Y and you get 12. Lose the sign on X and you get 10. One row down is 36.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -7, Y = 13`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`74`, `56`, `92`, `99`, `48`], a:4, why:`48. Swap X and Y and you get 56. Lose the sign on X and you get 99. One row up is 92.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -15, Y = -1`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`46`, `68`, `91`, `62`, `61`], a:3, why:`62. Swap X and Y and you get 68. Lose the sign on X and you get 61. One row up is 46.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 1, Y = -17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`11`, `92`, `15`, `65`, `35`], a:2, why:`15. Swap X and Y and you get 92. Lose the sign on Y and you get 65. One row up is 11.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 1, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`80`, `45`, `21`, `68`, `93`], a:3, why:`68. Swap X and Y and you get 80. Lose the sign on X and you get 93. One row up is 21.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 11, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`61`, `74`, `14`, `85`, `19`], a:4, why:`19. Swap X and Y and you get 74. Lose the sign on X and you get 14. One column left is 85.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = 16`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`67`, `31`, `42`, `91`, `35`], a:4, why:`35. Swap X and Y and you get 67. Lose the sign on Y and you get 42. One row down is 31.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -4, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`29`, `98`, `49`, `72`, `88`], a:4, why:`88. Swap X and Y and you get 49. Lose the sign on Y and you get 98. One column left is 72.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 4, Y = -2`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`44`, `76`, `70`, `82`, `60`], a:0, why:`44. Swap X and Y and you get 76. Lose the sign on X and you get 60. One row up is 82.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 8, Y = -1`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`91`, `47`, `18`, `24`, `98`], a:3, why:`24. Swap X and Y and you get 18. Lose the sign on Y and you get 91. One column left is 47.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 9, Y = 14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`23`, `82`, `12`, `27`, `59`], a:1, why:`82. Swap X and Y and you get 23. Lose the sign on Y and you get 59. One column left is 27.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -17, Y = 8`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`97`, `66`, `32`, `95`, `87`], a:4, why:`87. Swap X and Y and you get 66. Lose the sign on X and you get 32. One row down is 97.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -8, Y = -9`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`31`, `82`, `16`, `52`, `11`], a:2, why:`16. Swap X and Y and you get 52. Lose the sign on X and you get 31. One column right is 11.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -13, Y = 6`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`45`, `98`, `51`, `95`, `91`], a:2, why:`51. Swap X and Y and you get 98. Lose the sign on X and you get 45. One row up is 95.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -4, Y = -12`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`78`, `58`, `52`, `97`, `45`], a:3, why:`97. Swap X and Y and you get 52. Lose the sign on X and you get 45. One row down is 78.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -12, Y = 11`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`64`, `14`, `13`, `23`, `97`], a:2, why:`13. Swap X and Y and you get 14. Lose the sign on X and you get 64. One row down is 97.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 5, Y = -7`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`74`, `70`, `25`, `57`, `83`], a:2, why:`25. Swap X and Y and you get 74. Lose the sign on X and you get 57. One row up is 70.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 10, Y = 17`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`78`, `68`, `13`, `89`, `91`], a:4, why:`91. Swap X and Y and you get 78. Lose the sign on Y and you get 89. One column right is 13.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = -1, Y = -14`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`80`, `94`, `57`, `13`, `88`], a:1, why:`94. Swap X and Y and you get 88. Lose the sign on Y and you get 13. One column right is 80.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 7, Y = 15`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`30`, `97`, `98`, `10`, `75`], a:4, why:`75. Swap X and Y and you get 98. Lose the sign on Y and you get 30. One row up is 97.`, task:`TR`, domain:`Speed and Spatial`},

{q:`X = 12, Y = -8`, fig:`<prop type="chart" kind="scatter" title="Table Reading" seed="6101" n="17"></prop>`, opts:[`17`, `96`, `89`, `84`, `51`], a:2, why:`89. Swap X and Y and you get 17. Lose the sign on Y and you get 51. One row up is 96.`, task:`TR`, domain:`Speed and Spatial`}

]});
})();
