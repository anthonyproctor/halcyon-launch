// Caution Three (rally): Practice Test 2, Arithmetic Reasoning, 25 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t2_ar.js,
// every key checked again in that day's teaching audit. Changed here: 1 (formula sheet).
// sheet:true asks the app to offer the formula sheet page beside this form.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M13: Arithmetic Reasoning`, formName:`Test 2: Arithmetic Reasoning`, sheet:true, questions:[

{ q:`A kilogram is about 2.2 pounds. A crate weighs 176 pounds. About how many kilograms is that?`, opts:[`387 kilograms`, `80 kilograms`, `88 kilograms`, `174 kilograms`, `35 kilograms`], a:1, why:`176 divided by 2.2 is 80. A kilogram is heavier, so there are fewer of them. 387 multiplies.`, task:`AR`, domain:`Quantitative` },

{ q:`A training block starts at 0930 and runs 2 hours and 45 minutes. At what time does it end?`, opts:[`1145`, `1230`, `1115`, `1245`, `1215`], a:4, why:`Add hours, then minutes. 0930 plus 2 hours is 1130. Add 45 minutes: 30 plus 45 is 75 minutes, which is one hour and 15 minutes, so 1215. The 1245 option carries that extra hour twice.`, task:`AR`, domain:`Quantitative` },

{ q:`A running track is 400 meters around. How many laps does a cadet run in a 5 kilometer run?`, opts:[`12.5`, `12`, `13`, `125`, `20`], a:0, why:`Convert first. 5 kilometers is 5,000 meters, and 5,000 divided by 400 is 12.5 laps. 125 comes from losing a zero along the way.`, task:`AR`, domain:`Quantitative` },

{ q:`A briefing room has 150 chairs to set up in rows of 16. All rows are full except the last. How many chairs are in the last row?`, opts:[`6`, `9`, `10`, `4`, `14`], a:0, why:`Divide and keep the remainder. 16 times 9 is 144, so 9 full rows use 144 chairs, and 150 minus 144 leaves 6 for the last row. Nine is the count of full rows.`, task:`AR`, domain:`Quantitative` },

{ q:`A dinner bill comes to $40 before tax. Sales tax is 7.5 percent. What's the total with tax?`, opts:[`$43.00`, `$40.75`, `$47.50`, `$3.00`, `$42.80`], a:0, why:`Percent of, then add. 7.5 percent of 40 is 3, from 10 percent being 4 and 2.5 percent being 1, so 4 minus 1. The total is $43.00. The $3.00 is just the tax.`, task:`AR`, domain:`Quantitative` },

{ q:`A cadet has $420 saved and adds $150 a month. A used car costs $2,220. How many months until the cadet can pay cash for it?`, opts:[`14`, `15`, `12`, `11`, `18`], a:2, why:`Subtract what's already there. The cadet still needs 2,220 minus 420, or 1,800. At 150 a month that's 1,800 over 150, which is 12 months. 2,220 over 150 is about 14.8, the answer if you forget the $420 already saved.`, task:`AR`, domain:`Quantitative` },

{ q:`A recipe uses 3 cups of flour for 24 biscuits. How much flour is needed for 40 biscuits?`, opts:[`4 cups`, `6 cups`, `4.5 cups`, `5 cups`, `8 cups`], a:3, why:`Proportion. 3 cups for 24 biscuits is one cup per 8 biscuits, and 40 over 8 is 5 cups.`, task:`AR`, domain:`Quantitative` },

{ q:`A store pays $25 for a pair of boots and sells them for 40 percent more than it paid. What's the selling price?`, opts:[`$26`, `$65`, `$35`, `$10`, `$41.67`], a:2, why:`Markup on cost. 40 percent of 25 is 10, and 25 plus 10 is $35. Ten is the markup alone, and $41.67 comes from dividing by 0.6, which answers a different question.`, task:`AR`, domain:`Quantitative` },

{ q:`A floor is 12 feet by 15 feet. Tile costs $3 a square foot. What does tile for the whole floor cost?`, opts:[`$162`, `$180`, `$486`, `$600`, `$540`], a:4, why:`Area, then price. 12 times 15 is 180 square feet, and 180 times 3 is $540. The $162 comes from using the perimeter, 54 feet, instead of the area.`, task:`AR`, domain:`Quantitative` },

{ q:`A car gets 28 miles per gallon. Gas costs $3.20 a gallon. What does the fuel for a 350 mile trip cost?`, opts:[`$35.00`, `$40.00`, `$44.80`, `$12.50`, `$32.00`], a:1, why:`Gallons, then dollars. 350 over 28 is 12.5 gallons, and 12.5 times 3.20 is $40.00. The $12.50 option is the gallon count wearing a dollar sign.`, task:`AR`, domain:`Quantitative` },

{ q:`A rectangular lot is 40 meters by 25 meters. A fence goes all the way around it, with a post every 5 meters, including one at each corner. How many posts are needed?`, opts:[`27`, `13`, `24`, `28`, `26`], a:4, why:`Closed loop. The perimeter is 2 times 65, or 130 meters, and 130 over 5 is 26 gaps. On a loop the last gap ends at the first post, so posts equal gaps: 26. Twenty seven is the straight line habit of adding one.`, task:`AR`, domain:`Quantitative` },

{ q:`Six airmen can rebuild a storage shed in 10 days. Working at the same rate, how long would 4 airmen take?`, opts:[`12 days`, `8 days`, `6 days`, `20 days`, `15 days`], a:4, why:`Inverse proportion. The job is 6 times 10, or 60 airman days. Four airmen need 60 over 4, which is 15 days. Fewer people means more days, so anything under 10 can't be right.`, task:`AR`, domain:`Quantitative` },

{ q:`A mechanic earns $18 an hour and time and a half for every hour past 40 in a week. What does the mechanic earn for a 46 hour week?`, opts:[`$882`, `$828`, `$1,242`, `$864`, `$900`], a:0, why:`Split the hours. 40 hours at 18 is 720. The 6 extra hours pay 27 each, which is 162. 720 plus 162 is $882. The $828 pays all 46 hours at the base rate.`, task:`AR`, domain:`Quantitative` },

{ q:`A salesperson earns $400 a week plus 5 percent of sales. Last week the salesperson earned $1,150. What were the week's sales?`, opts:[`$15,000`, `$23,000`, `$7,500`, `$750`, `$8,000`], a:0, why:`Take out the base first. 1,150 minus 400 leaves 750 from commission. If 750 is 5 percent of sales, sales are 750 times 20, or $15,000. The $23,000 skips taking out the base.`, task:`AR`, domain:`Quantitative` },

{ q:`A flight departs at 1430 local time and is in the air 3 hours and 50 minutes. It lands in a time zone 2 hours ahead of the one it left. What's the local time at landing?`, opts:[`1620`, `2020`, `1820`, `2120`, `1910`], a:1, why:`Clock time, then the zone. 1430 plus 3 hours 50 minutes is 1820 back home. The new zone is 2 hours ahead, so 2020 local. The 1820 option forgets the zone, and 1620 subtracts it.`, task:`AR`, domain:`Quantitative` },

{ q:`In one class, 10 cadets average 80 on an exam. In another class, 15 cadets average 90 on the same exam. What's the average for all 25 cadets?`, opts:[`85`, `88`, `86`, `84`, `87`], a:2, why:`Weighted average. Totals first: 10 times 80 is 800, and 15 times 90 is 1,350. That's 2,150 over 25, or 86. The 85 averages the two class averages and ignores that one class is bigger.`, task:`AR`, domain:`Quantitative` },

{ q:`A bin holds 4 red, 6 blue and 10 green markers. One marker is drawn at random. What's the probability that it isn't green?`, opts:[`3/10`, `1/5`, `2/3`, `1/2`, `3/5`], a:3, why:`Probability. Count what you want over the total. Red and blue make 10 of 20 markers, so 10/20, or 1/2. The 3/10 counts the blue markers only, and 1/5 the red ones only.`, task:`AR`, domain:`Quantitative` },

{ q:`A squadron's training budget of $50,000 goes up 20 percent one year and down 20 percent the next. What's the budget after the second year?`, opts:[`$50,000`, `$48,000`, `$60,000`, `$40,000`, `$49,000`], a:1, why:`Up, then down, on different bases. The raise: 120 percent of 50,000 is 60,000. The cut: 20 percent of 60,000 is 12,000, which leaves $48,000. The $50,000 assumes the two changes cancel, but the cut comes off the bigger number.`, task:`AR`, domain:`Quantitative` },

{ q:`Of 40 cadets, 25 run, 18 swim, and 7 do neither. How many cadets both run and swim?`, opts:[`3`, `7`, `17`, `10`, `11`], a:3, why:`Overlap. 33 cadets do at least one, since 40 minus 7 is 33. Runners plus swimmers is 43, and the 10 extra are counted twice, so 10 do both. Three comes from 43 minus 40, which forgets the 7 who do neither.`, task:`AR`, domain:`Quantitative` },

{ q:`Eight officers meet, and each one shakes hands once with every other officer. How many handshakes take place?`, opts:[`56`, `28`, `64`, `36`, `16`], a:1, why:`Pairs. Each officer shakes 7 hands, so 8 times 7 is 56. But that counts every handshake from both ends, so half of 56 is 28.`, task:`AR`, domain:`Quantitative` },

{ q:`A base theater sells 40 tickets for $380. Adult tickets cost $12 and child tickets cost $7. How many adult tickets were sold?`, opts:[`16`, `20`, `24`, `12`, `28`], a:1, why:`Assume, then adjust. If all 40 were child tickets, the take would be 280. The real take is 100 more, and each adult ticket adds 5, so 100 over 5 is 20 adults. Check: 20 times 12 plus 20 times 7 is 240 plus 140, or 380.`, task:`AR`, domain:`Quantitative` },

{ q:`A courier drives to a site at 60 miles per hour and returns over the same road at 40 miles per hour. What's the average speed for the round trip?`, opts:[`50 miles per hour`, `45 miles per hour`, `52 miles per hour`, `48 miles per hour`, `46 miles per hour`], a:3, why:`Total distance over total time. Pick a distance, say 120 miles each way. Out takes 2 hours, back takes 3, so 240 miles in 5 hours is 48. The 50 is the trap: more time is spent at the slower speed.`, task:`AR`, domain:`Quantitative` },

{ q:`After a 20 percent raise, a technician's salary is $54,000. What was the salary before the raise?`, opts:[`$43,200`, `$44,000`, `$46,000`, `$50,000`, `$45,000`], a:4, why:`Reverse percent. The new salary is 120 percent of the old one, so divide by 1.2: 54,000 over 1.2 is $45,000. Taking 20 percent off 54,000 gives $43,200, the wrong base.`, task:`AR`, domain:`Quantitative` },

{ q:`Unit A has 25 percent more aircraft than Unit B. By what percent is Unit B smaller than Unit A?`, opts:[`25 percent`, `75 percent`, `80 percent`, `20 percent`, `15 percent`], a:3, why:`Change the base. Say B has 100 and A has 125. B is 25 short of A, and 25 out of 125 is 20 percent. The 25 percent answer measures against B instead of A.`, task:`AR`, domain:`Quantitative` },

{ q:`A train 300 meters long travels at 72 kilometers per hour. How long does it take to pass completely through a station platform 500 meters long?`, opts:[`25 seconds`, `15 seconds`, `40 seconds`, `50 seconds`, `11 seconds`], a:2, why:`Convert, then count the whole train. 72 kilometers an hour is 20 meters a second. The front has to cover the platform and then the train's own length, 800 meters in all. 800 over 20 is 40 seconds. The 25 counts the platform only.`, task:`AR`, domain:`Quantitative` }

]});
})();
