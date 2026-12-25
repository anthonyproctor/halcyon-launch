// Caution Three (rally): Practice Test 3, Arithmetic Reasoning, 25 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t3_ar.js,
// every key checked again in that day's teaching audit. Changed here: 1 (formula sheet).
// sheet:true asks the app to offer the formula sheet page beside this form.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M24: Arithmetic Reasoning`, formName:`Test 3: Arithmetic Reasoning`, sheet:true, questions:[

{ q:`A kilometer is about 0.62 miles. A road race is 15 kilometers. About how many miles is that?`, opts:[`24.2 miles`, `15.6 miles`, `7.5 miles`, `9.3 miles`, `6.2 miles`], a:3, why:`15 times 0.62 is 9.3. A mile is longer, so there are fewer of them. 24.2 divides.`, task:`AR`, domain:`Quantitative` },

{ q:`A sack holds 2.5 pounds of rice. How many ounces is that?`, opts:[`40 ounces`, `25 ounces`, `32 ounces`, `35 ounces`, `250 ounces`], a:0, why:`A pound is 16 ounces, so 2.5 × 16 = 40.`, task:`AR`, domain:`Quantitative` },

{ q:`A box of 144 bolts is split evenly into 9 bins. How many bolts go in each bin?`, opts:[`14`, `18`, `15`, `135`, `16`], a:4, why:`144 ÷ 9 = 16. Check it: 9 × 16 = 144.`, task:`AR`, domain:`Quantitative` },

{ q:`A 60 gallon tank is 3/4 full. How many gallons will fill it the rest of the way?`, opts:[`45 gallons`, `20 gallons`, `12 gallons`, `15 gallons`, `30 gallons`], a:3, why:`3/4 of 60 is 45 already in the tank, so 60 − 45 = 15 more. The 45 is what's in it, not what's needed.`, task:`AR`, domain:`Quantitative` },

{ q:`A squadron has 120 airmen, and 15 percent are on leave. How many are on duty?`, opts:[`18`, `105`, `108`, `102`, `100`], a:3, why:`15 percent of 120 is 18 on leave, so 120 − 18 = 102 on duty. The 18 answers the wrong question.`, task:`AR`, domain:`Quantitative` },

{ q:`An airplane flies 1,260 miles in 3.5 hours. What is its average speed?`, opts:[`4,410 miles per hour`, `420 miles per hour`, `360 miles per hour`, `315 miles per hour`, `380 miles per hour`], a:2, why:`Speed is distance over time: 1,260 ÷ 3.5 = 360. Multiplying gives the nonsense 4,410.`, task:`AR`, domain:`Quantitative` },

{ q:`A part's price goes from $50 to $65. By what percent did it go up?`, opts:[`15 percent`, `23 percent`, `65 percent`, `130 percent`, `30 percent`], a:4, why:`The increase is $15, and percent change uses the old price: 15 ÷ 50 = 30 percent. Dividing by the new price gives about 23.`, task:`AR`, domain:`Quantitative` },

{ q:`A scale model is built at 1 to 48. The model's wingspan is 9 inches. What is the real wingspan?`, opts:[`432 feet`, `36 feet`, `48 feet`, `27 feet`, `4 feet`], a:1, why:`9 × 48 = 432 inches, and 432 ÷ 12 = 36 feet. 432 feet forgets to change inches to feet.`, task:`AR`, domain:`Quantitative` },

{ q:`Two people's ages add up to 50, and one is 14 years older than the other. How old is the older one?`, opts:[`18`, `32`, `36`, `25`, `28`], a:1, why:`Call the younger x: x + (x + 14) = 50, so 2x = 36 and x = 18. The older is 18 + 14 = 32.`, task:`AR`, domain:`Quantitative` },

{ q:`Two thirds of a number is 18 more than one third of it. What is the number?`, opts:[`54`, `18`, `27`, `36`, `72`], a:0, why:`Two thirds minus one third is one third, so one third of the number is 18, and the number is 54.`, task:`AR`, domain:`Quantitative` },

{ q:`A deposit of $2,400 earns $360 in simple interest over 3 years. What is the yearly rate?`, opts:[`15 percent`, `5 percent`, `7.5 percent`, `3 percent`, `6 percent`], a:1, why:`Interest is principal × rate × time: 360 = 2,400 × r × 3, so r = 360 ÷ 7,200 = 0.05. 15 percent forgets the 3 years.`, task:`AR`, domain:`Quantitative` },

{ q:`A meal costs $36. Three friends add a 20 percent tip and split the total evenly. How much does each pay?`, opts:[`$12.00`, `$13.20`, `$2.40`, `$14.40`, `$43.20`], a:3, why:`The tip is $7.20, so the total is $43.20, and $43.20 ÷ 3 = $14.40. $12.00 leaves out the tip.`, task:`AR`, domain:`Quantitative` },

{ q:`Pipe A can fill a tank in 5 hours. Pipe B can fill it in 20 hours. With both open, how long does it take?`, opts:[`12.5 hours`, `25 hours`, `4 hours`, `15 hours`, `3 hours`], a:2, why:`Add the rates: 1/5 + 1/20 = 5/20 = 1/4 tank an hour, so 4 hours. Averaging the two times gives 12.5, a common slip.`, task:`AR`, domain:`Quantitative` },

{ q:`A car leaves a depot at 40 miles per hour. An hour later, a second car leaves the same depot on the same road at 60 miles per hour. How long after it leaves does the second car catch the first?`, opts:[`1 hour`, `3 hours`, `1.5 hours`, `2.5 hours`, `2 hours`], a:4, why:`The first car has a 40 mile head start, and the second closes at 60 − 40 = 20 miles per hour. 40 ÷ 20 = 2 hours.`, task:`AR`, domain:`Quantitative` },

{ q:`A shop mixes 30 pounds of nuts that cost $4 a pound with 20 pounds that cost $9 a pound. What does the mix cost per pound?`, opts:[`$6.50`, `$5.00`, `$13.00`, `$6.00`, `$7.00`], a:3, why:`Total cost: 30 × 4 + 20 × 9 = $300 for 50 pounds, so $6.00 a pound. $6.50 averages the prices without weighting them.`, task:`AR`, domain:`Quantitative` },

{ q:`Two fair coins are tossed. What is the probability that both land heads?`, opts:[`1/2`, `1/3`, `3/4`, `1/4`, `1/8`], a:3, why:`Each coin is 1/2, and the tosses are independent: 1/2 × 1/2 = 1/4. The four outcomes are HH, HT, TH and TT.`, task:`AR`, domain:`Quantitative` },

{ q:`A two stroke engine takes fuel and oil mixed 50 to 1. A gallon is 128 ounces. How many ounces of oil go into 2.5 gallons of fuel?`, opts:[`6.4 ounces`, `5 ounces`, `12.8 ounces`, `3.2 ounces`, `64 ounces`], a:0, why:`2.5 gallons is 320 ounces of fuel, and 320 ÷ 50 = 6.4 ounces of oil.`, task:`AR`, domain:`Quantitative` },

{ q:`A truck worth $30,000 loses 10 percent of its value each year. What is it worth after 2 years?`, opts:[`$24,300`, `$24,000`, `$27,000`, `$24,600`, `$21,870`], a:0, why:`Year one: 30,000 × 0.9 = 27,000. Year two: 27,000 × 0.9 = 24,300. Taking 20 percent off the start gives 24,000, which ignores that the second drop is smaller.`, task:`AR`, domain:`Quantitative` },

{ q:`A square field has an area of 2,500 square meters. Fencing costs $12 a meter. What does it cost to fence all the way around?`, opts:[`$600`, `$30,000`, `$1,200`, `$4,800`, `$2,400`], a:4, why:`Each side is √2,500 = 50 meters, so the fence runs 200 meters, and 200 × 12 = $2,400. $600 fences only one side.`, task:`AR`, domain:`Quantitative` },

{ q:`An airman has 4 shirts, 3 pairs of pants and 2 jackets. How many outfits of one shirt, one pair of pants and one jacket can they make?`, opts:[`9`, `12`, `24`, `18`, `36`], a:2, why:`Multiply the choices: 4 × 3 × 2 = 24. Adding them gives 9.`, task:`AR`, domain:`Quantitative` },

{ q:`A drone flies at 36 kilometers per hour for 25 minutes. How far does it go?`, opts:[`9 kilometers`, `900 kilometers`, `15 kilometers`, `14.4 kilometers`, `18 kilometers`], a:2, why:`25 minutes is 25/60 of an hour: 36 × 25/60 = 15 km. 900 forgets to change minutes to hours.`, task:`AR`, domain:`Quantitative` },

{ q:`A jar holds twice as many quarters as dimes, and the coins are worth $4.80 in all. How many dimes are there?`, opts:[`16`, `12`, `8`, `6`, `10`], a:2, why:`With d dimes and 2d quarters: 0.10d + 0.25(2d) = 0.60d = 4.80, so d = 8. The 16 is the number of quarters.`, task:`AR`, domain:`Quantitative` },

{ q:`Eight machines make 240 parts in 6 hours. At the same rate, how many parts do 5 machines make in 8 hours?`, opts:[`200`, `150`, `180`, `240`, `320`], a:0, why:`One machine makes 240 ÷ 8 ÷ 6 = 5 parts an hour. Five machines for 8 hours: 5 × 5 × 8 = 200.`, task:`AR`, domain:`Quantitative` },

{ q:`How much water must be added to 12 liters of a 25 percent solution to dilute it to 15 percent?`, opts:[`4 liters`, `8 liters`, `6 liters`, `10 liters`, `20 liters`], a:1, why:`The solution holds 0.25 × 12 = 3 liters of the chemical. For 3 liters to be 15 percent, the total must be 20 liters, so add 8. The 20 is the total.`, task:`AR`, domain:`Quantitative` },

{ q:`A boat goes 18 miles per hour in still water. On a river with a 6 mile per hour current, it travels 30 miles upstream and 30 back. How long does the round trip take?`, opts:[`3 hours 20 minutes`, `3 hours 30 minutes`, `4 hours`, `2 hours 30 minutes`, `3 hours 45 minutes`], a:4, why:`Upstream it makes 12 miles per hour, so 2.5 hours. Downstream it makes 24, so 1.25 hours. Total 3.75 hours. Ignoring the current gives 3 hours 20 minutes.`, task:`AR`, domain:`Quantitative` }

]});
})();
