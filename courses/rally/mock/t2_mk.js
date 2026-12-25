// Caution Three (rally): Practice Test 2, Math Knowledge, 25 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t2_mk.js,
// every key checked again in that day's teaching audit. Changed here: nothing.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M15: Math Knowledge`, formName:`Test 2: Math Knowledge`, questions:[

{ q:`What is the value of 18 − 3 × (4 − 2)²?`, opts:[`6`, `60`, `−18`, `12`, `30`], a:0, why:`Order of operations. Inside first: 4 − 2 is 2. Square it: 4. Times 3: 12. Then 18 − 12 = 6. Got 60? You subtracted before you multiplied.`, task:`MK`, domain:`Quantitative` },

{ q:`What is 2/3 + 3/4?`, opts:[`17/12`, `5/7`, `5/12`, `6/7`, `1/2`], a:0, why:`Common denominator, 12. Two thirds is 8/12, three quarters is 9/12. Sum: 17/12. Got 5/7? Tops and bottoms added straight across, and that's smaller than 3/4 by itself.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the greatest common factor of 36 and 60?`, opts:[`12`, `6`, `4`, `180`, `24`], a:0, why:`GCF. 36 = 12 × 3, 60 = 12 × 5. Three and 5 share nothing, so 12. Picked 180? That's the LCM, wrong end.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the value of |−7| − |3 − 10|?`, opts:[`14`, `−14`, `4`, `−4`, `0`], a:4, why:`Bars first. |−7| is 7. Inside the other, 3 − 10 = −7, and its absolute value is 7 too. 7 − 7 = 0.`, task:`MK`, domain:`Quantitative` },

{ q:`Which of these equals 0.00042?`, opts:[`4.2 × 10⁴`, `4.2 × 10⁻³`, `4.2 × 10⁻⁴`, `42 × 10⁻³`, `4.2 × 10⁻⁵`], a:2, why:`Scientific notation. Slide the point right to 4.2: four hops, so 10⁻⁴. Positive exponents make big numbers.`, task:`MK`, domain:`Quantitative` },

{ q:`Two angles are supplementary. One measures 38°. What does the other measure?`, opts:[`52°`, `322°`, `128°`, `62°`, `142°`], a:4, why:`Supplementary: sum 180°. 180 − 38 = 142. The 52 uses 90, which is complementary.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the value of 2⁻³?`, opts:[`−8`, `−6`, `1/6`, `1/8`, `8`], a:3, why:`2⁻³ means 1/(2 · 2 · 2), so 1/8. A negative exponent flips; it doesn't negate.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the median of 7, 3, 9, 4, 12 and 5?`, opts:[`7`, `6`, `6.5`, `5`, `9`], a:1, why:`Median. Sort: 3, 4, 5, 7, 9, 12. Six values, so average the middle two, 5 and 7: 6. The 6.5 comes from 9 and 4, the unsorted middle.`, task:`MK`, domain:`Quantitative` },

{ q:`Multiply: (x + 5)(x − 3)`, opts:[`x² − 15`, `x² + 8x − 15`, `x² − 2x − 15`, `x² + 2x − 15`, `x² + 2x + 15`], a:3, why:`(x + 5)(x − 3): x², then −3x + 5x = 2x, then −15. So x² + 2x − 15. x² − 15 lost the middle term.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the area of a circle with a diameter of 12 inches?`, opts:[`36π square inches`, `12π square inches`, `144π square inches`, `24π square inches`, `6π square inches`], a:0, why:`r = 12 ÷ 2 = 6. Area πr² = π · 36 = 36π. 12π is circumference (πd); 144π squares d.`, task:`MK`, domain:`Quantitative` },

{ q:`A central angle in a circle measures 72°. What fraction of the circle does its sector cover?`, opts:[`1/4`, `1/5`, `1/6`, `2/5`, `1/3`], a:1, why:`Full turn 360°. 72/360 = 1/5.`, task:`MK`, domain:`Quantitative` },

{ q:`Which point lies on the line y = 3x − 4?`, opts:[`(1, 1)`, `(0, 4)`, `(3, 6)`, `(−1, −1)`, `(2, 2)`], a:4, why:`Plug in. x = 2: 3 · 2 − 4 = 2. Matches. At x = 0 you get −4, not 4.`, task:`MK`, domain:`Quantitative` },

{ q:`Simplify: (3x²y)³`, opts:[`9x⁶y³`, `27x⁵y³`, `27x⁶y³`, `3x⁶y³`, `27x⁶y`], a:2, why:`Power of a product. 27 from 3³. x⁶ from (x²)³, multiply 2 · 3. y³. Answers with x⁵ added the exponents, and 9 is 3², not 3³.`, task:`MK`, domain:`Quantitative` },

{ q:`The area of a triangle is A = ½bh. Solve for h.`, opts:[`h = A/(2b)`, `h = 2b/A`, `h = 2A/b`, `h = A − 2b`, `h = Ab/2`], a:2, why:`A = ½bh. Times 2: 2A = bh. Over b: h = 2A/b.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the midpoint of the segment from (−2, 5) to (6, −1)?`, opts:[`(4, 4)`, `(2, 2)`, `(4, 2)`, `(2, 3)`, `(8, −6)`], a:1, why:`Midpoint: average each coordinate. x: (−2 + 6)/2 = 2. y: (5 + −1)/2 = 2. (8, −6) subtracts instead.`, task:`MK`, domain:`Quantitative` },

{ q:`What is √12 × √3?`, opts:[`√15`, `3√2`, `36`, `9`, `6`], a:4, why:`One root. √12 · √3 = √36 = 6. The 36 forgot the root.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the volume of a cylinder with a radius of 3 feet and a height of 10 feet?`, opts:[`30π cubic feet`, `60π cubic feet`, `180π cubic feet`, `900π cubic feet`, `90π cubic feet`], a:4, why:`V = πr²h = π · 9 · 10 = 90π. 60π swapped in 2πr.`, task:`MK`, domain:`Quantitative` },

{ q:`Triangles ABC and DEF are similar, with AB matching DE and BC matching EF. AB = 4, BC = 6 and DE = 10. What is EF?`, opts:[`12`, `9`, `15`, `8`, `24`], a:2, why:`Ratio 10 : 4 = 2.5. 6 × 2.5 = 15. 12 is 6 + 6, a difference, not a ratio.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the value of 5! ÷ 3!?`, opts:[`2`, `60`, `20`, `120`, `40`], a:2, why:`Factorials cancel. 5!/3! = 5 · 4 = 20. 5! alone is 120. 5!/2! is 60.`, task:`MK`, domain:`Quantitative` },

{ q:`Triangle ABC is isosceles, with AB = AC. Angle A measures 40°. What does angle B measure?`, opts:[`40°`, `70°`, `140°`, `50°`, `100°`], a:1, why:`Base angles equal. 180 − 40 = 140. 140 ÷ 2 = 70°. 140 skips the halving.`, task:`MK`, domain:`Quantitative` },

{ q:`A rectangle is 3 times as long as it is wide, and its perimeter is 48 centimeters. What is its area?`, opts:[`48 square centimeters`, `144 square centimeters`, `96 square centimeters`, `108 square centimeters`, `72 square centimeters`], a:3, why:`Width 6, length 18: 8 widths around make 48. Area = 6 × 18 = 108. A square with the same perimeter (12 × 12) gives the 144 trap.`, task:`MK`, domain:`Quantitative` },

{ q:`If 2^(x + 1) = 32, what is x?`, opts:[`5`, `3`, `16`, `4`, `31`], a:3, why:`Same base. 32 = 2⁵. So x + 1 = 5, x = 4. Picked 5? Dropped the + 1.`, task:`MK`, domain:`Quantitative` },

{ q:`What are the solutions of |2x − 3| = 7?`, opts:[`x = 5 or x = −5`, `x = 5 or x = −2`, `x = 2 or x = −5`, `x = 5 or x = 2`, `x = 5 only`], a:1, why:`|2x − 3| = 7. So 2x − 3 = 7 or −7. x = 5 or x = −2. 'Only 5' misses the −7 case.`, task:`MK`, domain:`Quantitative` },

{ q:`In a 30°-60°-90° triangle, the hypotenuse is 10 units long. How long is the shortest side?`, opts:[`5 units`, `5√3 units`, `5√2 units`, `10√3 units`, `20 units`], a:0, why:`Half the hypotenuse. The side across from 30° is always half of it: 5. Across from 60° you'd get 5√3. 5√2 shows up in the 45° triangle, a different one.`, task:`MK`, domain:`Quantitative` },

{ q:`For what value of k does x² − 6x + k = 0 have exactly one solution?`, opts:[`6`, `36`, `3`, `9`, `−9`], a:3, why:`b² − 4ac = 0 for one root. 36 − 4k = 0, k = 9. Check: x² − 6x + 9 = (x − 3)². Picked 36? You stopped before dividing by 4.`, task:`MK`, domain:`Quantitative` }

]});
})();
