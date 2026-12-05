// AFOQT course "Commission": Practice Test 3, part B, subtest 6 of 6: Aviation Information (20 items, 8 minutes). Written 2026-12-04.
// Form "M33:" (see courses/lsat/mock/lr1.js for how forms work). Part B is M28 Situational Judgment, M29 Physical Science, M30 Table Reading,
// M31 Instrument Comprehension, M32 Block Counting, M33 Aviation Information.
// Airport and aviation security 5 (SIDA badges, TFRs in NOTAMs, the hijack code, prohibited areas, securing a parked airplane), helicopters 4
// (cyclic, translational lift, dissymmetry of lift, settling with power), fixed wing and flight physics 4 (washout, propeller thrust,
// maneuvering speed, weight and stall speed), rules 3 (right of way, crew oxygen, VFR cruising altitudes), instruments 1 (standard rate), engine 1
// (dual magnetos), airfield 2 (runway end identifier lights, segmented circle). Pearson's AI description names airport security, which Tests 1 and 2 didn't cover.
// Facts follow the FAA Pilot's Handbook of Aeronautical Knowledge, the Helicopter Flying Handbook, the Aeronautical Information Manual, 14 CFR 91
// and TSA's airport and general aviation security guidance, paraphrased; no text copied. No topic repeats Test 1 or 2.
// Tasks: AI 20. Keys by slot: 4/4/4/4/4.
// Original items written for Halcyon, not taken from the AFOQT information pamphlet, any official sample or any prep book, and none closely
// repeats a chapter quiz item, a chapter decision or a Practice Test 1 or 2 item (checked 2026-12-04 against ch01 to ch10 and t1_*.js, t2_*.js).
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson. Five choices; the engine shuffles them on
// display, so no explanation names a letter. Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.afoqt=D.afoqt||{};
C.mock=C.mock||[];

C.mock.push({ part:`M33: Aviation Information`, formName:`Test 3: Aviation Information`, questions:[

{ q:`At an airport, the Security Identification Display Area (SIDA) is where workers must`,
  opts:[`keep an airport approved ID in plain view`,
        `carry a pilot certificate and a government photo ID in a pocket`,
        `stay with a police escort from the gate to the work site`,
        `keep to marked walkways and stay in a vehicle when they can`,
        `sign in at the control tower at the start of every shift`],
  a:0, why:`TSA airport security rules. In the SIDA, everyone shows an airport approved ID on the outside of their clothes, above the waist, the whole time they're there. Someone without one gets challenged or reported.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot wants to know if a temporary flight restriction, like one over a stadium or a VIP visit, covers the route. Where are TFRs published?`,
  opts:[`on the legend of the sectional chart`,
        `in the airplane's flight manual`,
        `in a NOTAM`,
        `on the airport's wind sock`,
        `in the pilot's logbook`],
  a:2, why:`AIM chapters 3 and 5. TFRs come out as NOTAMs, the FAA's notices to air missions. They can show up on short notice, so a pilot checks before every flight. A chart printed months ago can't show them.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot sets the transponder to code 7500. That tells air traffic control the aircraft`,
  opts:[`has lost its radios`,
        `has an emergency of some other kind`,
        `is flying under visual rules`,
        `is low on fuel`,
        `is being hijacked`],
  a:4, why:`AIM chapters 4 and 6. 7500 means unlawful interference, a hijacking. 7600 is lost radios, and 7700 is a general emergency.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`On an aeronautical chart, an area marked with a P and a number is a prohibited area. Inside it,`,
  opts:[`only military aircraft are allowed to fly`,
        `aircraft aren't allowed to fly at all`,
        `aircraft have to stay above 10,000 feet`,
        `pilots have to call the tower before they enter`,
        `student pilots can't practice landings there`],
  a:1, why:`AIM chapter 3, special use airspace. A prohibited area is closed to flight for security or national welfare, like the airspace over the White House. A restricted area, marked R, is different. It's hazardous when it's active, with things like live firing, and can sometimes be crossed with permission.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot leaves a small airplane tied down overnight at an airport they don't know. The usual security advice is to`,
  opts:[`leave the keys inside so the line crew can move it if they need to`,
        `leave a window cracked open so the cabin doesn't get too hot`,
        `ask a pilot parked nearby to keep an eye on it overnight`,
        `lock it, take the keys and use any added lock it has`,
        `park it as close to the airport fence as they can get it`],
  a:3, why:`TSA's general aviation security guidelines. Lock the doors, take the keys and use a prop or throttle lock if there is one, so nobody can start it and leave. Anything odd gets reported to the airport.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`In a helicopter, moving the cyclic stick`,
  opts:[`changes the pitch of all the main rotor blades at once`,
        `changes the tail rotor's pitch to swing the nose left or right`,
        `sets how much power the engine sends to the rotor`,
        `tilts the main rotor disc, so the helicopter moves that way`,
        `brakes the main rotor to a stop after landing`],
  a:3, why:`Helicopter Flying Handbook. The cyclic tilts the rotor disc, and the helicopter goes the way the disc tilts. The collective changes all the blades at once, and the pedals work the tail rotor.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A helicopter moves forward out of a hover. At about 16 to 24 knots it picks up a burst of extra lift. That's called`,
  opts:[`ground effect`,
        `effective translational lift`,
        `autorotation`,
        `dissymmetry of lift`,
        `settling with power`],
  a:1, why:`Helicopter Flying Handbook. Moving forward, the rotor leaves its own churned up downwash behind and meets clean air, so it works better. The pilot feels a shudder, and the helicopter climbs a little unless they adjust.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`In forward flight, a helicopter's advancing blade meets the air faster than the retreating blade. Left alone, that would`,
  opts:[`lift the advancing side more and roll the helicopter`,
        `slow the engine down until the pilot adds throttle`,
        `stall the tail rotor and let the nose swing around`,
        `even out the lift on both sides of the rotor disc`,
        `pitch the nose up, but only while in a hover`],
  a:0, why:`Helicopter Flying Handbook, dissymmetry of lift. Faster air on the advancing side means more lift there. The blades flap to even it out: the advancing blade rises and loses angle of attack, and the retreating blade drops and gains it.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A helicopter is coming down nearly straight, at low airspeed, with some power on. It starts sinking faster even as the pilot adds power. The likely cause is`,
  opts:[`carburetor ice building up in the engine's intake`,
        `retreating blade stall from flying too fast`,
        `ground resonance from a hard touchdown on a slope`,
        `too much translational lift from a headwind`,
        `settling with power, also called vortex ring state`],
  a:4, why:`Helicopter Flying Handbook. In a steep, slow descent with power on, the rotor settles into its own downwash and keeps churning the same air. More power makes it worse. The way out is to fly out of it, forward or to the side, into clean air.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`Many wings are built with washout, the wingtip set at a lower angle of incidence than the root. That makes`,
  opts:[`the tips stall first, for a cleaner break`,
        `the wing lighter without losing any strength`,
        `the root stall first, so the ailerons keep working`,
        `the airplane faster in cruise at altitude`,
        `the flaps work better on a short final`],
  a:2, why:`PHAK, wing design. With less angle at the tip, the root reaches the critical angle of attack first. The stall starts inboard, and the tips, where the ailerons are, keep flying, so the pilot can still control roll.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A propeller moves an airplane forward because it`,
  opts:[`pushes against the ground through the landing gear`,
        `heats the air behind it so the air expands`,
        `throws air backward, and the air pushes back on it`,
        `makes the air ahead of the airplane heavier`,
        `spins the airframe the other way to balance it`],
  a:2, why:`PHAK, propellers. Each blade is a small wing turning on its side. It speeds air backward, and by Newton's third law the air pushes the propeller forward with an equal force. That push is thrust.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`An airplane's design maneuvering speed, VA, is`,
  opts:[`the speed that gives the best rate of climb at full power`,
        `the speed that gives the longest glide with the engine out`,
        `the top of the white arc on the airspeed indicator`,
        `the speed at which the airplane lifts off the runway`,
        `the top speed for full, abrupt control use`],
  a:4, why:`PHAK, V speeds. Below VA, the airplane stalls before the load can bend it. Above VA, a full yank on the controls can do damage. In rough air, pilots slow to VA or below.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`The same airplane is loaded heavier than usual. Compared with a light load, its stall speed is`,
  opts:[`lower`,
        `the same, since a stall depends only on angle of attack`,
        `zero on takeoff`,
        `higher`,
        `higher only with the flaps up`],
  a:3, why:`PHAK. The wing still stalls at the same critical angle of attack. But a heavier airplane needs more lift, so it has to fly faster at any angle, and it reaches the critical angle at a higher airspeed.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`Two airplanes of the same kind are converging at about the same altitude, not head on. Which one has the right of way?`,
  opts:[`the one on the right`,
        `the one on the left`,
        `the faster one`,
        `the higher one`,
        `the one closer to where it's going`],
  a:0, why:`14 CFR 91.113. When two aircraft of the same category converge, the one on the other's right has the right of way. Head on, both turn right.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`In a standard rate turn, an aircraft turns`,
  opts:[`1 degree a second, a full circle in 6 minutes`,
        `3 degrees a second, a full circle in 2 minutes`,
        `10 degrees a second, a full circle in 36 seconds`,
        `at a 60 degree bank, whatever the airspeed`,
        `with no rudder at all, on ailerons alone`],
  a:1, why:`PHAK, flight instruments. Standard rate is 3 degrees per second, so 360 degrees takes two minutes. The turn coordinator has a mark for it.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`Under the operating rules, the required flight crew must use supplemental oxygen when they fly above 12,500 feet up to 14,000 feet MSL for longer than`,
  opts:[`10 minutes`,
        `30 minutes`,
        `1 hour`,
        `2 hours`,
        `they ever do, from the moment they pass 12,500 feet`],
  a:1, why:`14 CFR 91.211. Between 12,500 and 14,000 feet MSL, the required crew goes on oxygen for any time past 30 minutes. Above 14,000 they use it the whole time, and above 15,000 every passenger has to be offered it. Thin air brings on hypoxia, and the first signs are easy to miss.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`Most piston aircraft engines have two magnetos. The main reason is that`,
  opts:[`one of them powers the radios and the lights`,
        `they let the engine start without a battery`,
        `the second one charges the battery in flight`,
        `if one fails, the other keeps the engine running`,
        `together they cut the fuel burned at idle`],
  a:3, why:`PHAK, ignition system. Each magneto fires its own spark plug in every cylinder, and neither needs the airplane's electrical system. If one quits, the other keeps the engine running. Two plugs firing also burns the fuel more completely.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`Two white lights flash together, one on each side of a runway's approach end. They're runway end identifier lights, there to`,
  opts:[`warn pilots that the runway is closed to traffic`,
        `show the pilot the aircraft is on the glide path`,
        `help a pilot pick out the end of the runway`,
        `mark where a taxiway crosses the runway`,
        `tell a pilot on final that the wind has shifted`],
  a:2, why:`AIM chapter 2. REIL is a pair of flashing lights, one each side of the threshold, that makes the runway's end easy to spot. They help most where there's a lot of other lighting around the airport, or one that blends in with the ground around it.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`At an airport with no tower, a pilot looks at the segmented circle beside the wind sock. Its L shaped markers show`,
  opts:[`which runway is closed for repair work`,
        `how far it is to the nearest towered field`,
        `which runway is the longest one there`,
        `the height the traffic pattern is flown at`,
        `which way the traffic pattern turns for each runway`],
  a:4, why:`AIM chapter 4. The segmented circle sits around the wind indicator, and its L shaped traffic pattern indicators show the direction of turns for each runway. The short leg of each L points the way the pattern turns.`,
  task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot cruising VFR more than 3,000 feet above the ground on a magnetic course of 090 picks among these altitudes. Which one fits the rule?`,
  opts:[`5,500 feet MSL`,
        `6,500 feet MSL`,
        `6,000 feet MSL`,
        `5,000 feet MSL`,
        `7,000 feet MSL`],
  a:0, why:`14 CFR 91.159. On a magnetic course from 000 to 179, VFR cruising altitudes are odd thousands plus 500. From 180 to 359 they're even thousands plus 500. Only 5,500 fits an eastbound course.`,
  task:`AI`, domain:`Science and Aviation` }

]});
})();
