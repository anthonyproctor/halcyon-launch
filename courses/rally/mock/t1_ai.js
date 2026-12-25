// Caution Three (rally): Practice Test 1, Aviation Information, 20 items. Carried over by scripts/carry.mjs 2026-12-24 from courses/afoqt/mock/t1_ai.js,
// every key checked again in that day's teaching audit. Changed here: 20 (lights).
// Halcyon isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson.
// Ids are the part prefix plus the array index: never reorder items.
(function(){
const D=window.HALCYON_DATA=window.HALCYON_DATA||{};
const C=D.rally=D.rally||{};
C.mock=C.mock||[];

C.mock.push({ part:`M11: Aviation Information`, formName:`Test 1: Aviation Information`, questions:[

{ q:`A wing's angle of incidence is the angle between`, opts:[`its chord line and the relative wind`, `the fuselage and the horizon`, `the wing and the propeller`, `its chord line and the longitudinal axis`, `the flight path and the ground below it`], a:3, why:`PHAK, Aerodynamics of Flight. Incidence is chord line against the longitudinal axis, fixed when the wing is built, so the pilot can't change it. Chord line against relative wind is angle of attack, which the pilot changes all the time.`, task:`AI`, domain:`Science and Aviation` },

{ q:`A wing stalls when`, opts:[`its airspeed drops below one fixed number`, `the nose rises above the horizon`, `it passes its critical angle of attack`, `the engine loses power`, `the bank angle passes 60 degrees`], a:2, why:`PHAK, Aerodynamics of Flight. Past the critical AOA the airflow separates and lift falls off, at any airspeed, attitude or power. A published stall speed holds only for one weight and load factor.`, task:`AI`, domain:`Science and Aviation` },

{ q:`In a level turn at 60 degrees of bank, the load factor on the aircraft is about`, opts:[`1 G`, `1.4 G`, `2 G`, `3 G`, `4 G`], a:2, why:`PHAK, Aerodynamics of Flight. Load factor in a level turn = 1 ÷ cos(bank). cos 60° = 0.5, so 2 G. Stall speed goes up by √2, about 41%.`, task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot rolls into a left turn using ailerons alone. The nose first tends to swing`, opts:[`to the left, into the turn`, `to the right, away from the turn`, `up, above the horizon`, `down, below the horizon`, `nowhere, it keeps pointing straight ahead`], a:1, why:`PHAK, Flight Controls. Adverse yaw: rolling left drops the right aileron, and the right wing gets more lift and more induced drag. That wing drags back, nose swings right. Left rudder with the roll fixes it.`, task:`AI`, domain:`Science and Aviation` },

{ q:`Moving the elevator turns the aircraft about which axis?`, opts:[`the longitudinal axis`, `the lateral axis`, `the vertical axis`, `the wing's chord line`, `the propeller's axis`], a:1, why:`PHAK, Flight Controls. Lateral axis runs tip to tip; elevator = pitch about it. Ailerons = roll about the longitudinal axis, rudder = yaw about the vertical axis.`, task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot levels off after a long climb and has to keep pushing forward on the yoke to stop the nose from rising. What takes that pressure off?`, opts:[`the rudder pedals`, `the wing flaps`, `the ailerons`, `the elevator trim`, `the mixture control`], a:3, why:`PHAK, Flight Controls. Elevator trim moves a small tab so the elevator holds where it's needed with no push on the yoke. The flaps change lift and drag, the rudder swings the nose left and right, and the ailerons roll the airplane.`, task:`AI`, domain:`Science and Aviation` },

{ q:`Lowering the flaps on a landing approach lets the aircraft`, opts:[`climb faster with less power`, `reach a higher top speed in level flight`, `turn without using the rudder`, `fly slower and descend more steeply`, `stall at a higher airspeed`], a:3, why:`PHAK, Flight Controls. Flaps add lift and drag. Lift lowers the stall speed (slower approach); drag lets the airplane come down steep without speeding up.`, task:`AI`, domain:`Science and Aviation` },

{ q:`Within about one wingspan of the runway, an aircraft in ground effect tends to`, opts:[`float, because induced drag drops`, `sink, because lift drops near the ground`, `stall at a higher airspeed`, `yaw toward the nearer wing`, `lose all aileron control`], a:0, why:`PHAK, Aerodynamics of Flight. The runway interrupts the downwash and the tip vortices, so induced drag drops. Flare with extra speed and you float well past your aim point.`, task:`AI`, domain:`Science and Aviation` },

{ q:`On a hot, humid afternoon at a high elevation airport, an aircraft will need`, opts:[`a shorter takeoff roll than on a cool day`, `the same roll at any temperature`, `a longer takeoff roll than on a cool day`, `less engine power to climb`, `a lower airspeed to lift off`], a:2, why:`PHAK, Aircraft Performance. Hot, high and humid all raise density altitude. Thinner air: less lift, less engine power, less prop thrust. Longer roll, weaker climb.`, task:`AI`, domain:`Science and Aviation` },

{ q:`In a turn, the ball in the turn coordinator sits right of center. To center it, the pilot adds`, opts:[`left rudder`, `more left aileron`, `back pressure on the yoke`, `engine power`, `right rudder`], a:4, why:`PHAK, Flight Instruments. Step on the ball: ball right, press right rudder until it centers. Off center means the turn isn't coordinated, a slip or a skid, and aileron, pitch or power won't fix that.`, task:`AI`, domain:`Science and Aviation` },

{ q:`Ice blocks the static port during a climb. From then on, the altimeter will`, opts:[`keep showing the climb correctly`, `drop to zero`, `read twice the true altitude`, `swing back and forth`, `stay stuck at the altitude where it blocked`], a:4, why:`PHAK, Flight Instruments. With the static port iced over, the altimeter is sealed off with the pressure it last saw, so it freezes there while you keep climbing. The VSI drops to zero.`, task:`AI`, domain:`Science and Aviation` },

{ q:`Why does a pilot reset the heading indicator to the magnetic compass from time to time?`, opts:[`It points to true north instead of magnetic.`, `It only works in turns.`, `It reads backward in a climb.`, `Its battery runs down in flight.`, `Its gyro drifts away from the true reading over time.`], a:4, why:`PHAK, Flight Instruments. The gyro precesses: bearing friction walks the card a few degrees every so often. The compass doesn't drift but jumps in turns and with speed changes, so read it in steady flight and reset the gyro.`, task:`AI`, domain:`Science and Aviation` },

{ q:`Flying east in the Northern Hemisphere, a pilot speeds up. For a moment the magnetic compass shows`, opts:[`a turn toward the north`, `a turn toward the south`, `no change at all`, `a heading of exactly 180`, `the needle spinning freely`], a:0, why:`PHAK, Flight Instruments. Acceleration error, Northern Hemisphere, east or west heading: speed up and the card shows a turn north, slow down and it shows south. ANDS: accelerate north, decelerate south.`, task:`AI`, domain:`Science and Aviation` },

{ q:`A pilot flies from an area of high pressure into low pressure without resetting the altimeter. The aircraft is`, opts:[`higher than the altimeter shows`, `lower than the altimeter shows`, `exactly where the altimeter shows`, `climbing without knowing it`, `faster than the airspeed shows`], a:1, why:`PHAK, Flight Instruments. High to low, look out below. Lower outside pressure reads as more altitude, so the altimeter shows high and the ground is closer than it says.`, task:`AI`, domain:`Science and Aviation` },

{ q:`An aircraft lined up on runway 9 is pointing`, opts:[`about 090 degrees magnetic`, `about 009 degrees magnetic`, `about 090 degrees true`, `about 270 degrees magnetic`, `about 190 degrees magnetic`], a:0, why:`AIM chapter 2, airport markings. Runway number = magnetic heading ÷ 10, rounded. Runway 9 ≈ 090 magnetic. Other end: 27.`, task:`AI`, domain:`Science and Aviation` },

{ q:`White arrows painted down the center of a runway lead up to a displaced threshold. A pilot may use that arrowed area for`, opts:[`touching down, but not for takeoff`, `neither takeoff nor landing`, `parking aircraft overnight`, `taxiing only, never takeoff`, `takeoff, but not for touching down`], a:4, why:`AIM chapter 2, airport markings. Before a displaced threshold (white arrows): taxi, takeoff and landing rollout, but no touchdown. Yellow chevrons are a blast pad: don't use it at all.`, task:`AI`, domain:`Science and Aviation` },

{ q:`At a runway holding position marking, with two solid and two dashed yellow lines across the taxiway, an aircraft waiting to enter the runway stops`, opts:[`on the side with the dashed lines`, `with its nosewheel on the lines`, `only if a light is flashing`, `on the side with the solid lines`, `anywhere within 100 feet`], a:3, why:`AIM chapter 2, airport markings. Solid lines face the aircraft that must hold; dashed lines face the runway. Hold short on the solid side until cleared.`, task:`AI`, domain:`Science and Aviation` },

{ q:`On final approach, a pilot sees all four PAPI lights red. The aircraft is`, opts:[`well below the glide path`, `well above the glide path`, `exactly on the glide path`, `slightly above the glide path`, `lined up with the wrong runway`], a:0, why:`AIM chapter 2, airport lighting. PAPI: 2 white, 2 red = on path. More white = high, more red = low. 4 red = well low. Add power.`, task:`AI`, domain:`Science and Aviation` },

{ q:`The lights across a runway's end show red to an aircraft rolling toward them on takeoff. To an aircraft on final approach, the same lights show`, opts:[`white`, `green`, `blue`, `yellow`, `red`], a:1, why:`AIM chapter 2, airport lighting. End lights are split: red faces down the runway to mark the end for a departure, green faces out to mark the threshold for a landing. Runway edge lights are white, yellow over the last 2,000 ft (or half the runway, if that's less) on an instrument runway.`, task:`AI`, domain:`Science and Aviation` },

{ q:`At night you see an aircraft with a steady green light and a steady white one behind it. You are looking at its`, opts:[`left side`, `nose, head on`, `right side`, `belly, from below`, `top, from above`], a:2, why:`Green is on the right wingtip and white is on the tail. Red would mean the left side. Head on you'd see red and green together.`, task:`AI`, domain:`Science and Aviation` }

]});
})();
