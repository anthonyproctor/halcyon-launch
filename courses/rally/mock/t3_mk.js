// Caution Three (rally): Practice Test 3, Math Knowledge, 25 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t3_mk.js,
// every key checked again in that day's teaching audit. Changed here: 5 (parallelograms not taught), 20 (fraction powers not taught), 22 (cones not taught), 23 (two sided inequalities not taught).
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M26: Math Knowledge`, formName:`Test 3: Math Knowledge`, questions:[

{ q:`Which fraction equals 0.375?`, opts:[`3/8`, `3/5`, `5/8`, `3/4`, `37/50`], a:0, why:`Decimal to fraction. 0.375 is 375/1000. Divide the top and bottom by 125 and you get 3/8. Check it: 3 divided by 8 is 0.375. 5/8 is 0.625, a common slip.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the complement of a 27° angle?`, opts:[`153°`, `27°`, `73°`, `63°`, `117°`], a:3, why:`Complementary angles add to 90°, so 90 − 27 = 63. The 153° choice is the supplement, which adds to 180°.`, task:`MK`, domain:`Quantitative` },

{ q:`Which of these numbers is irrational?`, opts:[`√16`, `√7`, `0.25`, `2/3`, `−5`], a:1, why:`An irrational number can't be written as a fraction of two integers. 7 isn't a perfect square, so √7 never ends or repeats. √16 is just 4, and 0.25 is 1/4.`, task:`MK`, domain:`Quantitative` },

{ q:`Solve for x: x/3 + 2 = 7`, opts:[`3`, `9`, `27`, `5/3`, `15`], a:4, why:`Take 2 off both sides: x/3 = 5. Multiply both sides by 3 and x is 15. Dividing by 3 instead gives 5/3, and adding the 2 instead of taking it off gives 27.`, task:`MK`, domain:`Quantitative` },

{ q:`A rectangle is 9 centimeters long and has an area of 54 square centimeters. What is its perimeter?`, opts:[`15 centimeters`, `63 centimeters`, `24 centimeters`, `30 centimeters`, `54 centimeters`], a:3, why:`54 over 9 gives a width of 6. Twice 9 plus twice 6 is 30. 15 is only halfway around.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the range of 14, 3, 22, 9 and 17?`, opts:[`13`, `14`, `19`, `22`, `8`], a:2, why:`Range is the largest value minus the smallest: 22 − 3 = 19. The 14 is the median, and 13 is the mean.`, task:`MK`, domain:`Quantitative` },

{ q:`Five less than twice a number is 17. What is the number?`, opts:[`11`, `6`, `12`, `22`, `29`], a:0, why:`Write it out: 2n − 5 = 17. Add 5 to both sides: 2n = 22. Divide by 2 and n is 11. Taking the 5 off instead of adding it gives 6.`, task:`MK`, domain:`Quantitative` },

{ q:`A triangle has a base of 14 inches and a height of 9 inches. What is its area?`, opts:[`126 square inches`, `23 square inches`, `46 square inches`, `31.5 square inches`, `63 square inches`], a:4, why:`A triangle's area is half the base times the height: ½ × 14 × 9 = 63. Forget the half and you get 126.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the surface area of a cube whose edges are 5 inches long?`, opts:[`125 square inches`, `150 square inches`, `25 square inches`, `100 square inches`, `60 square inches`], a:1, why:`A cube has six square faces. Each one is 5 × 5 = 25, and 6 × 25 = 150. The 125 is the volume, and 60 is the length of all twelve edges added up.`, task:`MK`, domain:`Quantitative` },

{ q:`Simplify: (3x² − 2x + 5) − (x² + 4x − 1)`, opts:[`2x² + 2x + 4`, `2x² − 6x + 4`, `4x² + 2x + 4`, `2x² − 6x + 6`, `2x² − 2x + 6`], a:3, why:`Subtract every term in the second group: 3x² − x² = 2x², −2x − 4x = −6x, and 5 − (−1) = 6. If you don't flip the sign on the −1, you get 2x² − 6x + 4.`, task:`MK`, domain:`Quantitative` },

{ q:`Simplify: (4x³)(−2x⁴)`, opts:[`−8x¹²`, `2x⁷`, `8x⁷`, `−8x⁷`, `−6x⁷`], a:3, why:`Multiply the coefficients and add the exponents: 4 × −2 = −8, and x³ · x⁴ = x⁷. Multiplying the exponents gives x¹², a common slip.`, task:`MK`, domain:`Quantitative` },

{ q:`What is √(49/64)?`, opts:[`7/64`, `7/8`, `49/8`, `8/7`, `7/16`], a:1, why:`Take the root of the top and the bottom: √49 = 7 and √64 = 8, so it's 7/8. Check it: 7/8 times 7/8 is 49/64.`, task:`MK`, domain:`Quantitative` },

{ q:`What is the prime factorization of 84?`, opts:[`2² × 3 × 7`, `2 × 3 × 7`, `4 × 3 × 7`, `2 × 3² × 7`, `2² × 21`], a:0, why:`Split it until every factor is prime: 84 = 2 × 42 = 2 × 2 × 21 = 2 × 2 × 3 × 7. That's 2² × 3 × 7. Both 4 × 3 × 7 and 2² × 21 make 84, but each keeps a factor that isn't prime.`, task:`MK`, domain:`Quantitative` },

{ q:`Solve for x: x/12 = 5/8`, opts:[`4.8`, `19.2`, `7.5`, `9`, `60`], a:2, why:`Cross multiply: 8x = 60, so x = 7.5. Check it: 7.5/12 is 0.625, and so is 5/8. The 60 is where you'd stop if you forgot to divide by 8.`, task:`MK`, domain:`Quantitative` },

{ q:`The mean of five numbers is 13. Four of them are 10, 14, 9 and 15. What is the fifth?`, opts:[`12`, `13`, `48`, `15`, `17`], a:4, why:`Five numbers with a mean of 13 add up to 5 × 13 = 65. The four you have add to 48. The fifth is 65 − 48 = 17.`, task:`MK`, domain:`Quantitative` },

{ q:`Multiply out: (x − 6)²`, opts:[`x² − 36`, `x² + 36`, `x² − 12x − 36`, `x² − 6x + 36`, `x² − 12x + 36`], a:4, why:`Square of a difference: (x − 6)(x − 6) = x² − 6x − 6x + 36 = x² − 12x + 36. Squaring each term on its own gives x² + 36 and drops the middle term.`, task:`MK`, domain:`Quantitative` },

{ q:`If f(x) = 2x + 1 and g(x) = x², what is f(g(3))?`, opts:[`49`, `13`, `19`, `10`, `37`], a:2, why:`Work from the inside out. g(3) = 3² = 9. Then f(9) = 2 × 9 + 1 = 19. Doing f first gives g(f(3)) = 7² = 49.`, task:`MK`, domain:`Quantitative` },

{ q:`Which line is parallel to y = −4x + 1?`, opts:[`y = 4x − 3`, `y = ¼x + 1`, `y = −¼x + 2`, `y = −4x + 7`, `y = x − 4`], a:3, why:`Parallel lines have the same slope. This one's slope is −4, and so is the slope of y = −4x + 7. The line y = ¼x + 1 is perpendicular, since its slope is the negative reciprocal.`, task:`MK`, domain:`Quantitative` },

{ q:`How far apart are the points (1, 2) and (4, 6)?`, opts:[`5`, `7`, `25`, `√7`, `3`], a:0, why:`Distance formula. The run is 4 − 1 = 3 and the rise is 6 − 2 = 4, so the distance is √(3² + 4²) = √25 = 5. The 25 forgets the root, and 7 just adds the run and rise.`, task:`MK`, domain:`Quantitative` },

{ q:`If 9^x = 27, what is x?`, opts:[`3`, `3/2`, `2`, `1/3`, `2/3`], a:1, why:`Put both on the same base. 9 is 3 squared and 27 is 3 cubed, so 2x = 3 and x = 3/2. 2/3 is upside down.`, task:`MK`, domain:`Quantitative` },

{ q:`Simplify 6/√3 so no root is left in the bottom.`, opts:[`6√3`, `√2`, `3√2`, `2`, `2√3`], a:4, why:`Multiply the top and bottom by √3: 6√3/3 = 2√3. Check it: 2√3 is about 3.46, and 6 divided by 1.73 is about 3.46 too.`, task:`MK`, domain:`Quantitative` },

{ q:`A cube holds 27 cubic feet. Another cube is twice as long on every edge. How many cubic feet does it hold?`, opts:[`54`, `108`, `216`, `81`, `729`], a:2, why:`Volume goes with the cube of the size, and 2 cubed is 8. 8 times 27 is 216. 54 only doubles it.`, task:`MK`, domain:`Quantitative` },

{ q:`Solve the inequality: 4 − 3x ≤ 19`, opts:[`x ≤ −5`, `x ≥ 5`, `x ≤ 5`, `x ≥ −5`, `x ≥ −23/3`], a:3, why:`Take 4 from both sides: −3x ≤ 15. Divide by −3 and turn the sign around: x ≥ −5. x ≤ −5 forgets to turn it.`, task:`MK`, domain:`Quantitative` },

{ q:`What are the solutions of 2x² − 7x + 3 = 0?`, opts:[`x = 3 or x = 1/2`, `x = −3 or x = −1/2`, `x = 3 or x = −1/2`, `x = 1 or x = 3/2`, `x = 6 or x = 1`], a:0, why:`Factor it: (2x − 1)(x − 3) = 0. Then 2x − 1 = 0 gives x = 1/2, and x − 3 = 0 gives x = 3. Check 3: 18 − 21 + 3 = 0.`, task:`MK`, domain:`Quantitative` },

{ q:`Which describes every x with |x − 4| < 3?`, opts:[`x < 7`, `1 < x < 7`, `−1 < x < 7`, `x < 1 or x > 7`, `−7 < x < 7`], a:1, why:`|x − 4| < 3 means x is within 3 of 4, so −3 < x − 4 < 3. Add 4 to every part: 1 < x < 7. The answer with "or" and two outside pieces goes with a greater than sign.`, task:`MK`, domain:`Quantitative` }

]});
})();
