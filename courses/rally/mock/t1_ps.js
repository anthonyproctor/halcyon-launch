// Caution Three (rally): Practice Test 1, Physical Science, 20 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t1_ps.js,
// every key checked again in that day's teaching audit. Changed here: nothing.
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M7: Physical Science`, formName:`Test 1: Physical Science`, questions:[

{ q:`A 1200 kg car speeds up from rest to 20 m/s in 10 seconds. What net force acts on it?`, opts:[`240 N`, `600 N`, `2400 N`, `12000 N`, `24000 N`], a:2, why:`a = 20 m/s ÷ 10 s = 2 m/s². F = ma = 1200 × 2 = 2400 N. Using the final speed in place of a gives 24000.`, task:`PS`, domain:`Science and Aviation` },

{ q:`An astronaut has a mass of 80 kg on Earth. On the Moon, where gravity is about one sixth as strong, the astronaut's mass is`, opts:[`about 13 kg`, `80 kg`, `about 480 kg`, `0 kg`, `about 800 kg`], a:1, why:`Mass doesn't change with location: 80 kg here, 80 kg there. Weight does, dropping to about 1/6. About 13 kg is weight thinking applied to mass.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A rifle kicks back against the shooter's shoulder when it fires. Which law explains the kick?`, opts:[`Newton's first law`, `Newton's third law`, `Newton's second law`, `Boyle's law`, `the law of gravitation`], a:1, why:`Third law. Gases shove the bullet forward, the bullet shoves the rifle back, same size force. Jets and rockets too. First law is inertia; second is F = ma.`, task:`PS`, domain:`Science and Aviation` },

{ q:`If a truck's speed doubles, its kinetic energy`, opts:[`stays the same`, `doubles`, `becomes four times as great`, `drops to half`, `becomes eight times as great`], a:2, why:`KE = ½mv². Doubling v quadruples v², so the energy goes ×4. Same story for braking distance.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A 12 volt battery drives current through a 4 ohm resistor. How much current flows?`, opts:[`0.33 A`, `8 A`, `16 A`, `48 A`, `3 A`], a:4, why:`I = V ÷ R = 12 ÷ 4 = 3 A. 48 A is V × R; 0.33 A is R ÷ V.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Three bulbs are wired in series to one battery. One bulb burns out. The other two`, opts:[`go dark`, `get brighter`, `get dimmer`, `stay as they were`, `flicker on and off`], a:0, why:`In series there's one path. Pop one filament and the path's open, so nothing flows anywhere. Old cheap Christmas lights did exactly this.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Sound can't travel through`, opts:[`a vacuum`, `water`, `steel`, `air`, `wood`], a:0, why:`No medium, no sound. Steel carries it fastest, water next, air slowest. Light crosses a vacuum fine; sound can't.`, task:`PS`, domain:`Science and Aviation` },

{ q:`You see a lightning flash and hear its thunder 6 seconds later. Sound travels about 340 m/s. About how far away was the strike?`, opts:[`about 57 m`, `about 340 m`, `about 20 km`, `about 2 km`, `about 200 km`], a:3, why:`Light: effectively instant. Sound: 6 s × 340 m/s = 2040 m, call it 2 km. 340 ÷ 6 ≈ 57 m is the divide slip.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A metal spoon left in a pot of hot soup soon has a hot handle. The heat reached the handle mainly by`, opts:[`convection`, `radiation`, `evaporation`, `insulation`, `conduction`], a:4, why:`Conduction, atom to atom through the metal. Convection is the soup itself moving; radiation is the heat off a campfire. Insulation slows heat; it doesn't carry it.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A 200 g block with a volume of 250 cm³ is placed in fresh water. What happens?`, opts:[`It sinks to the bottom.`, `It floats with about 80 percent below the surface.`, `It floats with about 20 percent below the surface.`, `It hangs halfway down without rising or sinking.`, `It floats with all of it above the surface.`], a:1, why:`ρ = 200 ÷ 250 = 0.8 g/cm³ < 1.0, so it floats, 0.8 of it under: 200 g of water displaced is 200 cm³ of the 250.`, task:`PS`, domain:`Science and Aviation` },

{ q:`The main cause of the ocean's tides is`, opts:[`wind blowing across the ocean`, `the spin of the Earth alone`, `heat from the Sun`, `the pull of the Moon's gravity`, `earthquakes on the sea floor`], a:3, why:`Moon's pull: stronger on the near side, weaker on the far side. Net result, two bulges. Sun adds a smaller share (spring tides at new and full moon). Wind and quakes: waves.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A sealed syringe of air is pushed to half its volume while its temperature stays the same. The pressure of the air inside`, opts:[`drops to half`, `stays the same`, `doubles`, `becomes four times as great`, `drops to zero`], a:2, why:`Boyle: P₁V₁ = P₂V₂ at constant T. Halve V, double P.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Absolute zero, the coldest temperature possible, is`, opts:[`0 °C`, `0 K`, `0 °F`, `273 K`, `100 K`], a:1, why:`Zero on the kelvin scale. In Celsius that's minus 273. 273 K is a winter morning at the freezing point; 0 °F is colder but nowhere near the floor.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Compared with a solution at pH 5, a solution at pH 3 is`, opts:[`2 times more acidic`, `100 times less acidic`, `2 times less acidic`, `100 times more acidic`, `about equally acidic`], a:3, why:`pH is logarithmic. pH 5 → 4 is 10×; 4 → 3 is 10× again. 10 × 10 = 100× the hydrogen ions, so more acidic, not less.`, task:`PS`, domain:`Science and Aviation` },

{ q:`An element's atomic number is the number of`, opts:[`protons in each atom's nucleus`, `neutrons in each atom's nucleus`, `protons and neutrons together`, `electron shells around the nucleus`, `grams in one mole of the element`], a:0, why:`Atomic number = protons. Carbon 6, oxygen 8, always. Protons + neutrons = mass number.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Carbon-12 and carbon-14 are both carbon. They differ in their number of`, opts:[`protons`, `electrons in a neutral atom`, `chemical bonds they form`, `neutrons`, `nuclei`], a:3, why:`C-12 = 6 protons + 6 neutrons. C-14 = 6 protons + 8 neutrons. Neutrons differ, protons can't.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Sodium and chlorine form table salt when`, opts:[`sodium gives an electron to chlorine`, `the two atoms share electrons equally`, `chlorine gives an electron to sodium`, `the two nuclei fuse into one`, `they trade protons with each other`], a:0, why:`Ionic bond. Na has 1 outer electron to lose; Cl is 1 short of a full shell. Na⁺ and Cl⁻, held by opposite charges.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Earth has seasons mainly because`, opts:[`it's closer to the Sun in summer`, `the Sun's output rises and falls each year`, `its axis is tilted relative to its orbit`, `the Moon blocks more sunlight in winter`, `its orbit takes it through dust clouds`], a:2, why:`Axial tilt, about 23.5°. Summer hemisphere: sun higher, days longer. Perihelion is early January, mid northern winter, so distance isn't it.`, task:`PS`, domain:`Science and Aviation` },

{ q:`Nearly all of Earth's weather happens in which layer of the atmosphere?`, opts:[`the stratosphere`, `the mesosphere`, `the thermosphere`, `the exosphere`, `the troposphere`], a:4, why:`Troposphere: surface up to about 8 km at the poles, 18 km at the equator. Clouds, rain and storms live there. Ozone: stratosphere, one layer up.`, task:`PS`, domain:`Science and Aviation` },

{ q:`A sample holds 80 g of a radioactive isotope with a half-life of 5 years. How much of the isotope is left after 15 years?`, opts:[`5 g`, `20 g`, `26.7 g`, `40 g`, `10 g`], a:4, why:`15 ÷ 5 = 3 half-lives. 80 → 40 → 20 → 10 g. 80 ÷ 3 ≈ 26.7 is the trap: decay halves, it doesn't divide evenly.`, task:`PS`, domain:`Science and Aviation` }

]});
})();
