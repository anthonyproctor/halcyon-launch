// Caution Three (rally): Practice Test 3, Physical Science, 20 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t3_ps.js,
// every key checked again in that day's teaching audit. Changed here: nothing.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M29: Physical Science`, formName:`Test 3: Physical Science`, questions:[

{ q:`A car travels 150 kilometers in 2.5 hours. What is its average speed?`, opts:[`37.5 km/h`, `75 km/h`, `60 km/h`, `375 km/h`, `50 km/h`], a:2, why:`Speed is distance over time: 150 ÷ 2.5 = 60 km/h. Multiplying instead gives 375.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A cart's velocity goes from 10 m/s to 30 m/s over 4 seconds. How fast is it accelerating?`, opts:[`5 m/s²`, `7.5 m/s²`, `20 m/s²`, `2.5 m/s²`, `10 m/s²`], a:0, why:`Acceleration is the change in velocity over time: (30 − 10) ÷ 4 = 5 m/s². 7.5 uses the final speed alone.`, task:`PS`, domain:`Science and Aviation` },

{ q:`What is the momentum of a 2 kg ball moving at 3 m/s?`, opts:[`1.5 kg·m/s`, `9 kg·m/s`, `6 kg·m/s`, `5 kg·m/s`, `18 kg·m/s`], a:2, why:`Momentum is mass times velocity: 2 × 3 = 6 kg·m/s. 9 would be the kinetic energy in joules, a different quantity.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A box has a mass of 50 kg. Using g as 10 m/s², what is its weight?`, opts:[`50 N`, `500 N`, `5 N`, `50 kg`, `60 N`], a:1, why:`Weight is the force of gravity on a mass: 50 × 10 = 500 newtons. 50 kg is the mass, which isn't a force.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A 600 N crate rests on a base that covers 0.2 m². What pressure does it put on the floor?`, opts:[`120 Pa`, `3,000 Pa`, `600 Pa`, `300 Pa`, `6,000 Pa`], a:1, why:`Pressure is force over area: 600 ÷ 0.2 = 3,000 pascals. Multiplying gives 120, which goes the wrong way.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Two 6 ohm resistors are wired in parallel. What is their combined resistance?`, opts:[`12 ohms`, `6 ohms`, `36 ohms`, `1 ohm`, `3 ohms`], a:4, why:`Two equal resistors in parallel give half of one: 1/6 + 1/6 = 1/3, so 3 ohms. In series they'd add to 12.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A wave has a frequency of 5 hertz. What is its period?`, opts:[`5 seconds`, `0.5 seconds`, `2 seconds`, `0.2 seconds`, `25 seconds`], a:3, why:`Period is one over frequency: 1 ÷ 5 = 0.2 seconds per wave.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A transformer has 1,000 turns on its primary coil and 100 on its secondary. It's fed 120 volts. What voltage comes out?`, opts:[`1,200 volts`, `120 volts`, `1.2 volts`, `10 volts`, `12 volts`], a:4, why:`Voltage scales with the turns: 120 × 100 ÷ 1,000 = 12 volts. Fewer turns on the secondary means a step down. 1,200 has the ratio upside down.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Warm air near a heater rises, and cooler air sinks to take its place. Heat moving this way is called`, opts:[`conduction`, `radiation`, `insulation`, `convection`, `evaporation`], a:3, why:`Convection carries heat by moving a fluid, liquid or gas. Conduction passes heat through touching matter that stays put.`, task:`PS`, domain:`Science and Aviation` },

{ q:`At sea level, water boils at`, opts:[`212 °F`, `100 °F`, `180 °F`, `32 °F`, `373 °F`], a:0, why:`Water boils at 100 °C, which is 212 °F. 373 is the boiling point in kelvins, and 32 °F is where it freezes.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A room is at 25 °C. What is that in kelvins?`, opts:[`298 K`, `248 K`, `77 K`, `25 K`, `−248 K`], a:0, why:`Add 273 to a Celsius reading: 25 + 273 = 298 K. 77 is the Fahrenheit reading.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A 400 g metal block has a volume of 50 cm³. What is its density?`, opts:[`0.125 g/cm³`, `20,000 g/cm³`, `450 g/cm³`, `350 g/cm³`, `8 g/cm³`], a:4, why:`Density is mass over volume: 400 ÷ 50 = 8 g/cm³. Dividing the other way gives 0.125.`, task:`PS`, domain:`Science and Aviation` },

{ q:`How many atoms are in one molecule of water, H₂O?`, opts:[`2`, `3`, `1`, `4`, `18`], a:1, why:`Two hydrogen atoms and one oxygen atom, so 3. 18 is water's molecular mass in atomic units, not its atom count.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Which particle in an atom has no electric charge?`, opts:[`the proton`, `the neutron`, `the electron`, `the nucleus`, `the ion`], a:1, why:`Neutrons are neutral. Protons are positive and electrons negative. The nucleus holds the protons, so it's positive.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Pure water at room temperature has a pH of`, opts:[`0`, `1`, `14`, `7`, `10`], a:3, why:`A pH of 7 is neutral. Below 7 is acidic and above 7 is basic.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Which is the largest planet in our solar system?`, opts:[`Saturn`, `Earth`, `Jupiter`, `Neptune`, `Mars`], a:2, why:`Jupiter is the largest, more than 11 times as wide as Earth. Saturn is second.`, task:`PS`, domain:`Science and Aviation` },

{ q:`What is the chemical symbol for sodium?`, opts:[`S`, `So`, `Na`, `Sd`, `N`], a:2, why:`Sodium's symbol, Na, comes from its Latin name, natrium. S is sulfur and N is nitrogen.`, task:`PS`, domain:`Science and Aviation` },

{ q:`What is the kinetic energy of a 4 kg cart moving at 5 m/s?`, opts:[`20 J`, `100 J`, `10 J`, `25 J`, `50 J`], a:4, why:`Kinetic energy is ½mv²: ½ × 4 × 5² = 50 joules. Forgetting the half gives 100, and forgetting to square gives 10.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A mechanic pushes with 50 N on the end of a wrench 0.3 m long, at a right angle. How much torque is on the bolt?`, opts:[`15 N·m`, `150 N·m`, `166 N·m`, `50.3 N·m`, `1.5 N·m`], a:0, why:`Torque is force times the lever arm: 50 × 0.3 = 15 newton meters. A longer wrench gives more torque for the same push.`, task:`PS`, domain:`Science and Aviation` },

{ q:`When moist air cools to its dew point,`, opts:[`the air starts to warm again`, `the air pressure doubles`, `rain always starts to fall`, `water vapor begins to condense`, `the humidity drops to zero`], a:3, why:`At the dew point the air is saturated, so vapor condenses into dew, fog or cloud. It doesn't always rain.`, task:`PS`, domain:`Science and Aviation` }

]});
})();
