// Caution Three (AFOQT) exam week review (2026-12-25): one on screen page for the last days before the test. Never narrated, and no story in it.
// Load it with "review.js" in the rally scripts list. engine.js (renderReview, route #rally/review) reads window.HALCYON_REVIEW.rally; its header has the shape.
// Shape here: intro [paragraphs]; sections [[id, title, kind]]; kind list = groups of {name, where?, d}; formulas = groups of {name, f, means, ex};
// rules [{r, why}]; contrasts [{topic, l, a, b}]. Every item has ch and sec (the lesson section that teaches it, 0 based, courses/rally/full/chNN.js) and task.
// If a lesson section is added, taken out or moved, these links have to be read again.
// Sources: the lessons in courses/rally/full, testday.js (the test facts, checked December 24, 2026) and the topic table in the exam check. All in our own words.
// Copy rules: plain words, contractions, no dashes, "minus" for subtraction in sentences.
(function(){
const I=(name,d,ch,sec,task,where)=>where?{name,where,d,ch,sec,task}:{name,d,ch,sec,task};
const M=(name,f,means,ex,ch,sec,task)=>({name,f,means,ex,ch,sec,task});
const Q=(r,why,ch,sec,task)=>({r,why,ch,sec,task});
const V=(topic,la,a,lb,b,ch,sec,task)=>({topic,l:[la,lb],a,b,ch,sec,task});
window.HALCYON_REVIEW=window.HALCYON_REVIEW||{};
window.HALCYON_REVIEW.rally={
 intro:[
  "One page for the last few days. Everything here was in a lesson, boiled down, with a link back to it.",
  "This is Form T of the AFOQT: twelve parts, three hours and 23 minutes on the clock, and about five hours in all. The facts about the test were checked on December 24, 2026. Look at Pearson's AFOQT page again the week you test.",
  "If you only have time for two things, do math and tables. This book isn't affiliated with or endorsed by the Department of the Air Force, AFPC or Pearson."],
 sections:[["test","The test","list"],["parts","Every part in one line","list"],["verbal","Analogies, words and reading","list"],["formulas","Math to know cold","formulas"],["moves","Word problems, one move each","list"],["people","Judgment and the inventory","list"],["see","Tables, dials and blocks","list"],["science","Science","list"],["fly","Aviation","list"],["rules","What the test wants","rules"],["contrasts","Easy to mix up","contrasts"]],
 test:[
  {group:"The day",items:[
   I("What you get","A pencil, scratch paper, a clock you can see, and a formula sheet for the word problems. Practice without a calculator.",1,6,"AR"),
   I("Guessing","Nothing comes off for a wrong answer, and you need an answer on every question to get results. Never leave one.",1,6,"TR"),
   I("The night before","Read the confirmation to the bottom. ID, the address, the way there, food, sleep. Nothing new.",12,2,"VA"),
   I("The last minute","At twenty seconds, stop working, pick one letter, and mark every one that's left.",12,5,"MK"),
   I("A bad part","Everybody has one. Let out one breath and start the next part clean. Every clock starts new.",12,4,"BC")]},
  {group:"The scores",items:[
   I("Pilot","Math Knowledge, Table Reading, Instrument Comprehension, Aviation Information.",1,8,"IC"),
   I("Combat Systems Officer","Word Knowledge, Math Knowledge, Table Reading, Block Counting.",1,8,"BC"),
   I("Air Battle Manager","Analogies, Math Knowledge, Table Reading, Instruments, Block Counting, Aviation.",1,8,"TR"),
   I("Verbal, Quantitative and Academic","Verbal is analogies, words and reading. Quantitative is word problems and math. Academic is all five.",1,8,"VA"),
   I("Not in any of the six","Situational Judgment, the inventory and Physical Science. You still have to answer them.",1,8,"PS"),
   I("The floors","Verbal 15 and Quantitative 10 for any commission, and 25 on the flying score for the job you want. Your board can ask for more.",1,8,"MK"),
   I("Trying again","Two tries, at least 90 days apart. A third takes a waiver. Your best on each score is the one that counts.",12,6,"MK")]}],
 parts:[
  {group:"Before the break",items:[
   I("Verbal Analogies","Say the sentence first, then look at the choices.",12,3,"VA","25 in 8 minutes, 19 seconds each"),
   I("Arithmetic Reasoning","Slow down on purpose. Read the first one twice.",12,3,"AR","25 in 29 minutes, 70 seconds each"),
   I("Word Knowledge","Know it or guess it, and go.",12,3,"WK","25 in 5 minutes, 12 seconds each"),
   I("Math Knowledge","The quick ones buy you time for the long ones.",12,3,"MK","25 in 22 minutes, 53 seconds each"),
   I("Reading Comprehension","Put your finger on the line.",12,3,"RC","25 in 24 minutes, reading included"),
   I("Situational Judgment","All five actions get a rating.",12,3,"SJ","16 situations in 35 minutes, about 2 minutes each")]},
  {group:"After the 15 minute break",items:[
   I("Self-Description Inventory","First honest answer. Save your eyes.",12,3,"SDI","240 in 45 minutes, 11 seconds each"),
   I("Physical Science","Know it or guess it.",12,3,"PS","20 in 10 minutes, 30 seconds each"),
   I("Table Reading","X, then Y, then the choices.",12,3,"TR","40 in 7 minutes, 10 seconds each"),
   I("Instrument Comprehension","Compass, bank, pitch. Four choices, not five.",12,3,"IC","25 in 5 minutes, 12 seconds each"),
   I("Block Counting","Under, on top, sides, ends.",12,3,"BC","30 in 5 minutes, 10 seconds each"),
   I("Aviation Information","It's the last one, and it counts. Don't quit early.",12,3,"AI","20 in 8 minutes, 24 seconds each")]}],
 verbal:[
  {group:"Analogies",items:[
   I("Make the sentence","Put a verb in it. A glove covers a hand. Then say the same sentence about the next pair, in the same order.",3,3,"VA"),
   I("Two choices fit","Your sentence is too loose. Make it tighter.",3,4,"VA"),
   I("How far it goes","Warm to scorching is a jump, so you want a jump on the other side. Cool to chilly isn't one.",3,10,"VA"),
   I("Goes with it, doesn't fit it","A tractor goes with a farmer. If the sentence is about where he works, it's still wrong.",3,5,"VA"),
   I("The links you'll see most","Same, opposite, stronger, part of, kind of, tool and job, maker and thing, cause, purpose, measures, without.",3,9,"VA"),
   I("You don't know a word","Make a sentence for each choice, and see which one could be true of the first pair.",3,10,"VA"),
   I("A word doing its other job","A bolt is also a roll of cloth. Watch bark, bolt, draft, file, novel, pitch, table and tender.",3,10,"VA")]},
  {group:"Words",items:[
   I("Pieces","ante before, anti against, bene good, mal bad, circum around, inter between, sub under, super over, trans across.",3,6,"WK","Fronts"),
   I("More pieces","chron time, cred believe, dict say, fid faith, loqu talk, luc light, spec look, tac silent, vac empty, ver true, voc call.",3,6,"WK","Middles"),
   I("The piece that lies","In can mean not, or it can mean into. Inflammable means it burns.",3,6,"WK"),
   I("Good word or bad word","If you half know it, ask which way it leans, and throw out the ones that lean the other way.",3,7,"WK"),
   I("The four traps","A sound alike, the opposite, a neighbor that's too strong or too weak, and a word that only goes with it.",3,7,"WK"),
   I("When there's nothing","Three seconds and two choices is a coin flip. Take it and go.",3,7,"WK")]},
  {group:"Reading",items:[
   I("Main idea","The choice that covers all of it, and no more.",7,6,"RC"),
   I("Detail","One line you can put a finger on. If you can't find it, it isn't in there.",7,1,"RC"),
   I("What you can conclude","The smallest step the words force you to take. Then stop.",7,2,"RC"),
   I("What it's assuming","Something it needs and never says.",7,6,"RC"),
   I("Word in context","The meaning that fits the sentence, which usually isn't the usual one.",7,6,"RC"),
   I("How it sounds","Something mild, most of the time.",7,6,"RC"),
   I("The five traps","True but not in here. Right words, wrong claim. Too strong. Too small. Backward.",7,8,"RC"),
   I("Little words","May lets you and must makes you. Unless and except open a door. Not is easy to miss.",7,8,"RC"),
   I("The reading clock","If it's five passages, that's a little under five minutes each: about a minute and a half to read, and 40 seconds a question.",7,5,"RC")]}],
 formulas:[
  {group:"You bring these",note:"None of these are on the formula sheet.",items:[
   M("Right triangle","leg² + leg² = long side²","The long side's across from the square corner. Know 3, 4, 5 and 5, 12, 13 and 8, 15, 17.","Legs of 10 and 24: 100 + 576 = 676, so 26.",4,13,"MK"),
   M("Percent change","difference ÷ where you started","Always over the starting number.","60 to 75 is 15 over 60, so 25 percent.",5,9,"AR"),
   M("Average","total ÷ how many","Turn it around, and the total is the average times how many.","Four runs average 15, so they add up to 60.",5,10,"AR"),
   M("Average speed","all the distance ÷ all the time","It's never the average of the two speeds.","60 miles at 30, then 60 at 60: 120 miles in 3 hours is 40.",5,7,"AR"),
   M("Two on one job","1/a + 1/b = 1/together","Add what gets done in an hour. It always beats the faster one alone.","10 hours and 15 hours: 1/10 + 1/15 = 1/6, so 6 hours.",5,11,"AR"),
   M("Mixtures","pure part = percent × amount","Follow the pure part. The water hasn't got any.","6 gallons at 20 percent is 1.2 pure. At 15 percent that's 8 gallons, so you add 2.",5,11,"AR"),
   M("Chance","ways you want ÷ all the ways","For and, multiply. For not, take it from 1.","4 red and 6 blue: red is 4 over 10.",5,12,"AR"),
   M("Simple interest","money × rate × years","The rate goes in as a decimal.","800 at 5 percent for 3 years is 120.",5,9,"AR")]},
  {group:"On the sheet, and worth knowing anyway",items:[
   M("Distance","rate × time","If you have two of them you can get the third.","2 hours 45 minutes is 2.75 hours, and it isn't 2.45.",5,7,"AR"),
   M("Triangle","half × base × height","The height goes straight up.","Base 10 and height 6 is 30.",1,7,"AR"),
   M("Circle","around 2 × π × r, inside π × r²","If they give you the diameter, cut it in half first.","A radius of 6 is 12π around and 36π inside.",8,11,"MK"),
   M("Can","π × r² × h","A cone the same size holds a third of it.","Radius 2 and height 9 holds 36π.",8,13,"MK"),
   M("Units","bigger unit, fewer of them","1 kilogram is 2.2 pounds, 1 kilometer is 0.62 miles, 1 gallon is 3.78 liters.","45 kilograms is 99 pounds.",5,6,"AR"),
   M("Fahrenheit","9/5 × Celsius + 32","Multiply first, then add.","25 Celsius is 45 + 32, so 77.",5,6,"AR")]},
  {group:"Numbers and powers",items:[
   M("What goes first","parentheses, powers, × and ÷, + and minus","Times and divide are a tie. So are plus and minus. Go left to right.","30 − 24 ÷ 6 × 2 + 1 is 23.",4,9,"MK"),
   M("Adding fractions","same bottoms first","Never add the bottoms.","1/2 + 1/3 = 3/6 + 2/6 = 5/6.",1,2,"MK"),
   M("Dividing fractions","flip the second one, then multiply","Only the second one.","3/4 ÷ 1/8 = 3/4 × 8 = 6.",1,4,"MK"),
   M("Two minuses","3 − (−4) = 3 + 4","Taking away a minus is adding.","From minus 3 up to 4 is 7.",1,3,"MK"),
   M("Powers","same base: × adds, ÷ subtracts, a power of a power multiplies","Anything but zero, to the zero, is 1. A minus power flips it over.","x² · x⁵ = x⁷ and (x³)² = x⁶ and 3⁻² = 1/9.",4,11,"MK"),
   M("Roots","pull out the biggest square","You can add them only when the insides match.","√98 = √(49 × 2) = 7√2.",4,11,"MK"),
   M("Scientific notation","front number at least 1 and less than 10","Slide the point and count.","47,000 is 4.7 × 10⁴.",4,11,"MK")]},
  {group:"Letters and lines",items:[
   M("Equations","the same thing to both sides","Then put your answer back in.","7x − 5 = 4x + 16, so 3x = 21 and x = 7.",4,10,"MK"),
   M("Inequalities","× or ÷ by a minus turns the sign around","Anything else leaves it alone.","8 − 5x < 23, so x > −3.",8,5,"MK"),
   M("Absolute value","how far from zero","It's never a minus, and equals gives you two answers.","|x − 4| = 9, so x is 13 or −5.",8,6,"MK"),
   M("Factoring","multiply to the last, add to the middle","Get zero on one side first.","x² − 11x + 24 = (x − 3)(x − 8).",8,8,"MK"),
   M("Difference of squares","a² − b² = (a + b)(a − b)","A square plus a square doesn't factor.","x² − 81 = (x + 9)(x − 9).",8,8,"MK"),
   M("Functions","put the number in where the x is","One inside another? Do the inside first.","f(x) = 3x − 4, so f(5) = 11.",8,7,"MK"),
   M("Slope","up ÷ across","In y = mx + b, m is the slope and b is where it crosses the y axis.","(1, 7) to (5, −1) is −8 over 4, so −2.",8,10,"MK"),
   M("Parallel and perpendicular","same slope, or flip it and change the sign","Perpendicular lines cross at 90 degrees.","3 and −1/3 are perpendicular.",8,10,"MK")]},
  {group:"Shapes",items:[
   M("Inside angles","(sides − 2) × 180","If they're all equal, divide by how many. Outside angles always add up to 360.","Four sides is 360, and five is 540.",4,12,"MK"),
   M("45, 45, 90","leg, leg, leg × √2","Two sides match.","6, 6, 6√2.",4,13,"MK"),
   M("30, 60, 90","short, short × √3, twice the short","The short side's across from the 30.","4, 4√3, 8.",4,13,"MK"),
   M("Same shape, different size","every side × the same number","Multiply. Never add.","A 5 foot post has an 8 foot shadow. A 40 foot shadow is a 25 foot tree.",4,14,"MK"),
   M("Making it bigger","lengths × n, areas × n², volumes × n³","It isn't the same for all three.","Three times as long is 9 times the area and 27 times the volume.",8,13,"MK"),
   M("Trapezoid","average the parallel sides × height","Straight up height, never the slanted side.","5 and 11 with a height of 6: 8 × 6 = 48.",8,12,"MK")]}],
 moves:[
  {group:"Before you touch a number",items:[
   I("Say the story first","How much for each one, times how many. Then ask if it should come out bigger or smaller.",5,0,"AR"),
   I("Read the last line again","Plenty of wrong answers are right answers to a different question.",5,13,"AR")]},
  {group:"The usual ones",items:[
   I("Coming at each other","Add the speeds. If they're going the same way, subtract them.",5,7,"AR"),
   I("Boats and headwinds","Do each way by itself. With the current, add it. Against it, take it off.",5,7,"AR"),
   I("Splitting by parts","Add up the parts and find what one part is. Don't stop there.",5,8,"AR"),
   I("More people, less time","The total work stays put. 6 people for 8 hours is 48 hours of work, so 4 people take 12.",5,8,"AR"),
   I("Two discounts","Multiply. Down 10 and then down 20 is 0.9 × 0.8, so it's 28 off and not 30.",5,9,"AR"),
   I("Working back from a sale price","15 percent off made it 68, so 68 is 85 percent of it. Divide: 80.",5,9,"AR"),
   I("Two groups","Get each total first. The bigger group pulls the average its way.",5,10,"AR"),
   I("In both groups","Add them, and what's over is in both. 18 ski and 15 climb, out of 26: 7 do both.",5,13,"AR"),
   I("Picking a set","Multiply the choices. 3 jackets, 5 shirts and 2 hats is 30.",5,12,"AR"),
   I("Handshakes","People × (people minus 1), over 2. Nine people is 36.",5,12,"AR"),
   I("Fence posts","A straight line needs one more post than gaps. A loop needs the same number.",5,13,"AR"),
   I("Leftovers","50 people, 12 to a van. Four vans hold 48, so you need five.",5,13,"AR")]},
  {group:"Names of numbers",items:[
   I("Prime","Exactly two factors, 1 and itself. 1 isn't one, 2 is, and 57 and 91 aren't.",4,8,"MK"),
   I("Factor and multiple","6 is a factor of 18, and 36 is a multiple of 18.",4,8,"MK"),
   I("Greatest and least","The greatest common factor's never bigger than either number. The least common multiple's never smaller.",4,8,"MK"),
   I("Mean, median, mode, range","Average. The middle, after you sort. The most often. Biggest minus smallest.",8,14,"MK"),
   I("Factorial","5! is 5 × 4 × 3 × 2 × 1, so 120. 8! over 6! is 8 × 7.",4,8,"MK")]}],
 people:[
  {group:"Rating five actions",items:[
   I("Read all five first","Find your best and your worst. Then put the other three in between.",5,3,"SJ"),
   I("Ratings can repeat","Two actions can get the same one. Nobody publishes how it's scored, so say what you'd really do.",5,14,"SJ"),
   I("Usually good","To the person, soon, alone if it's a problem, and with the bad news first.",5,4,"SJ"),
   I("Usually bad","Wait and see. Tell everybody but him. Say it's fine. Fix it and don't mention it.",5,4,"SJ"),
   I("When you get told","Ask them to show you where. Don't explain.",5,4,"SJ"),
   I("When the plan falls apart","Keep the goal, change the plan, and tell people.",5,14,"SJ"),
   I("The one on top","If somebody could get hurt, or something false is about to be used, stop it right then and tell whoever's over you.",5,5,"SJ")]},
  {group:"The inventory",items:[
   I("No right answers","240 statements about you. It isn't graded, and it isn't in any score.",11,11,"SDI"),
   I("How to do it","Your first honest answer, and go on to the next one. Answer every one.",11,11,"SDI")]}],
 see:[
  {group:"Table Reading",items:[
   I("The order","X across the top, then Y down the side, then the number, and then the choices.",1,1,"TR"),
   I("Say the sign","It isn't nine. It's minus nine.",1,1,"TR"),
   I("Three ways to miss","You swap them, you lose a minus, or you slide over one. All three will be in the choices.",1,9,"TR"),
   I("Finding it faster","Near an edge, count in from the edge. Near the middle, count out from zero.",1,9,"TR"),
   I("The table clock","Ten done by 1:45, twenty by 3:30, thirty by 5:15. At 6:40, mark the rest.",1,9,"TR")]},
  {group:"Instrument Comprehension",items:[
   I("Which way are you leaning","White arrow right of the black one is a right bank. Left of it is a left bank.",2,6,"IC"),
   I("Check it with the line","The end where the ground's higher is your low wing.",2,0,"IC"),
   I("How much","The dot's 45. Straight out to the side is 90.",2,6,"IC"),
   I("The nose","Line below you, climbing. Line above you, diving. Through you, level.",2,6,"IC"),
   I("Where you're standing","South of the airplane, looking north. East is on your right.",2,7,"IC"),
   I("Heading north or south","North, you see the tail. South, it's coming at you, and its right is on your left.",2,4,"IC"),
   I("Top or belly, sideways","If the near wing's low, you see the top. If the far wing's low, you see the belly.",2,7,"IC"),
   I("Throw pictures out","Compass first, then the bank, then the nose. Usually there's one left.",2,8,"IC")]},
  {group:"Block Counting",items:[
   I("What counts","Flat against flat, all of it or part of it. An edge doesn't, a corner doesn't, and the ground doesn't.",9,1,"BC"),
   I("The block order","Under, on top, sides, ends. The same way every time.",9,2,"BC"),
   I("The ones you can't see","Nothing floats. If one's up high, something's under it, and it counts.",9,3,"BC"),
   I("Standing ones","A tall one's beside every layer it goes past. Check them all.",9,4,"BC"),
   I("The block clock","A few seconds to look the pile over. Halfway is question 15, at two and a half minutes.",9,5,"BC")]}],
 science:[
  {group:"Moving",items:[
   I("Force","Mass × acceleration. 50 kilograms at 3 is 150 newtons.",11,4,"PS"),
   I("Newton's three","It keeps going till something pushes it. Force is mass times acceleration. Push it and it pushes back just as hard.",11,4,"PS"),
   I("Momentum","Mass × velocity.",11,4,"PS"),
   I("Falling","Speed is 10 × the seconds. Distance is 5 × the seconds squared.",11,4,"PS"),
   I("Work and power","Work is force × distance, in joules. Power is work over time, in watts.",11,5,"PS"),
   I("Moving energy","Half × mass × speed squared. Twice the speed is four times the energy.",11,5,"PS"),
   I("Machines","They trade distance for force. A long lever or a long ramp takes less push. With pulleys, count the ropes holding the load.",11,5,"PS")]},
  {group:"Stuff",items:[
   I("Pressure","Force over area. In water it's how deep, not how wide.",11,6,"PS"),
   I("Floating","Density is mass over volume, and water's 1. Under 1 floats.",11,6,"PS"),
   I("Gases","Half the room, twice the pressure. Heat it and it wants more room.",11,6,"PS"),
   I("Temperature","Water freezes at 0 Celsius, 32 Fahrenheit and 273 kelvin. It boils at 100, 212 and 373.",11,7,"PS"),
   I("How heat gets around","Conduction is touching. Convection is moving air or water. Radiation crosses empty space.",11,7,"PS"),
   I("Atoms","Protons say which element. Neutrons say which isotope. Electrons set the charge.",11,10,"PS"),
   I("Bonds","Ionic hands electrons over, like salt. Covalent shares them, like water.",11,10,"PS"),
   I("pH","Under 7 is an acid, 7 is water, over 7 is a base. Each step is ten times.",11,10,"PS"),
   I("Half life","How long till half's gone. 48, 24, 12, 6.",11,10,"PS"),
   I("Fission and fusion","Fission splits a big one. Fusion joins small ones, and that's the sun.",11,10,"PS")]},
  {group:"Electricity, waves and sky",items:[
   I("Volts","Amps × ohms. Watts are volts × amps.",11,8,"PS"),
   I("Series and parallel","In series, one goes out and they all do. In parallel, the rest stay on.",11,8,"PS"),
   I("Waves","Speed is frequency × wavelength. Pitch is frequency, and loud is amplitude.",11,9,"PS"),
   I("The light family","Radio, microwave, infrared, the colors, ultraviolet, X ray, gamma. Shorter wave, more energy.",11,9,"PS"),
   I("Doppler","Higher coming at you, lower going away.",11,9,"PS"),
   I("Seasons and tides","Seasons are the tilt. Tides are mostly the moon.",11,12,"PS"),
   I("Eclipses","Of the moon, we're in the middle. Of the sun, the moon is.",11,12,"PS"),
   I("The air","About 78 percent nitrogen and 21 percent oxygen. The weather's all in the troposphere.",11,12,"PS"),
   I("Fronts of units","Kilo is a thousand, mega's a million, giga's a billion. Milli's a thousandth, micro's a millionth, nano's a billionth.",11,3,"PS")]}],
 fly:[
  {group:"What holds it up",items:[
   I("Four forces","Straight, level and steady, lift equals weight and thrust equals drag.",6,6,"AI"),
   I("Angle of attack","Between the chord line and the air coming at the wing. It isn't the nose against the ground.",6,7,"AI"),
   I("A stall","It's an angle, not a speed. The nose goes down first, and then level the wings, and then power.",6,8,"AI"),
   I("Load in a level turn","1.4 G at 45 degrees and 2 G at 60. The stall speed goes up with it.",6,9,"AI"),
   I("Two kinds of drag","Parasite is worst when you're fast. Induced is worst when you're slow with the nose up.",6,6,"AI"),
   I("Ground effect","Within about a wingspan of the ground, induced drag drops off and the airplane floats.",6,6,"AI"),
   I("High, hot, humid or heavy","A longer runway and a slower climb.",4,7,"AI"),
   I("Wake turbulence","Worst behind something heavy, slow and clean. It sinks, so stay above it.",6,7,"AI")]},
  {group:"Working it",items:[
   I("Ailerons","Roll, around the long axis. The bank is what turns the airplane.",4,7,"AI"),
   I("Elevator","Pitch, around the lateral axis.",4,7,"AI"),
   I("Rudder","Yaw, around the vertical axis.",4,7,"AI"),
   I("Flaps","More lift and more drag, so you can come in slow and steep.",4,7,"AI"),
   I("Balance","Weight × distance has to match on both sides. Too far back is the dangerous one.",4,6,"AI"),
   I("Helicopters","Collective is up and down. Cyclic is which way. Pedals are the nose. Hanging still takes a lot of power.",6,10,"AI"),
   I("Lights on an airplane","Red on the left wing, green on the right, white on the tail. Red and green together is coming at you.",6,11,"AI")]},
  {group:"Dials",items:[
   I("Pitot and static","The airspeed needs both. The altimeter and the vertical speed only use static.",6,12,"AI"),
   I("High to low, look out below","Fly into lower pressure without resetting the altimeter, and you're lower than it says.",6,12,"AI"),
   I("Four altitudes","True is above the sea. Absolute is above the ground. Pressure is set to 29.92. Density is that, fixed for heat.",6,12,"AI"),
   I("The ones that spin","Attitude, heading and the turn coordinator. The heading one drifts, so set it off the compass.",6,13,"AI")]},
  {group:"The airport",items:[
   I("Runway numbers","The heading with the last zero off. The other end is 18 away.",10,1,"AI"),
   I("Paint","White's the runway and yellow's the taxiway. Stop on the solid side of a hold line.",10,1,"AI"),
   I("Signs","Red, don't go past without a clearance. Black, you're on it. Yellow, which way to go.",10,2,"AI"),
   I("Lights","White runway sides, green at the start, red at the end, blue taxiway sides.",10,3,"AI"),
   I("Four lights beside the runway","Two white and two red is right. All white is high. All red is low.",10,3,"AI"),
   I("Light signals in the air","Steady green, cleared to land. Steady red, give way and keep circling. Flashing red, unsafe, don't land.",10,4,"AI"),
   I("Light signals on the ground","Steady green, cleared to take off. Flashing green, taxi. Steady red, stop.",10,4,"AI"),
   I("Codes","7500 hijacked, 7600 no radio, 7700 any other emergency. Person, radio, everything.",10,4,"AI"),
   I("Who goes first","Somebody in trouble, always. Crossing, the one on the right. Head on, both turn right.",10,5,"AI"),
   I("Badges","One person, one badge, one swipe. Somebody with no badge? Ask, or call it in.",10,11,"AI")]},
  {group:"The sky",items:[
   I("Airspace","A is 18,000 and up. B is the busiest. C is busy. D has a tower. E is most of the rest. G isn't controlled.",10,6,"AI"),
   I("Getting in","B, hear them say you're cleared. C and D, hear them say your call sign.",10,6,"AI"),
   I("East is odd","By sight, over 3,000 feet up: 0 to 179 is odd thousands plus 500, and 180 to 359 is even plus 500.",10,7,"AI"),
   I("Speed limit","No faster than 250 knots under 10,000 feet.",10,7,"AI"),
   I("Letters","A attack, B bomber, C cargo, F fighter, R reconnaissance, T trainer, H helicopter, Q no pilot. K in front is a tanker.",10,9,"AI"),
   I("Thunderstorms","A tower with a flat top. Cold air falls out of it and spreads out. Go around by miles, not under.",6,14,"AI"),
   I("Fronts","Cold, a quick line of storms and then clear. Warm, slow, low, gray and steady rain.",10,10,"AI"),
   I("Oxygen","No pressure in the cabin: crew uses it past 30 minutes above 12,500 feet, and the whole time above 14,000.",6,14,"AI")]}],
 rules:[
  Q("Put something down for every one.","A blank can't be right, and you need all of them answered to get results.",1,6,"TR"),
  Q("Get your own answer before you look at the choices.","The wrong ones are the mistakes you just about made.",1,1,"TR"),
  Q("Say the sentence, then look.","If you look first, the choices will make up a sentence for you.",3,3,"VA"),
  Q("Percent of what?","The answer goes over what you started with, or what you need.",5,2,"AR"),
  Q("Put it back in.","It takes five seconds, and it catches the sign you dropped.",4,10,"MK"),
  Q("Don't add anything to the passage.","If you can't find the line, you brought it with you.",7,1,"RC"),
  Q("The same order, every time.","Compass, bank, pitch. Under, on top, sides, ends. Then you never have to think about the order.",2,8,"IC"),
  Q("Get it right first, and then get it fast.","A quick wrong one takes as long as a right one.",1,9,"TR"),
  Q("Answer about people the way you'd really act.","To the person, soon, and in private if it's bad.",5,4,"SJ"),
  Q("Do the quick ones quickly.","In math the seconds don't come out even. Names and signs buy you a triangle.",4,14,"MK"),
  Q("Don't carry a bad part into the next one.","Each score's made of several parts. It only costs you twice if you let it.",12,4,"BC")],
 contrasts:[
  V("Affect and effect","Affect","To change something.","Effect","The result.",3,8,"WK"),
  V("Imply and infer","Imply","To suggest it.","Infer","To figure it out.",3,8,"WK"),
  V("Principal and principle","Principal","The main one, or the head of a school.","Principle","A rule you live by.",3,8,"WK"),
  V("Prescribe and proscribe","Prescribe","To order it.","Proscribe","To forbid it.",3,8,"WK"),
  V("Eminent and imminent","Eminent","Famous.","Imminent","About to happen.",3,1,"WK"),
  V("Complementary and supplementary","Complementary","Two angles that make 90.","Supplementary","Two angles that make 180.",4,12,"MK"),
  V("Minus five, squared","(−5)²","25. The minus is inside.","−5²","Minus 25. Only the 5 gets squared.",4,11,"MK"),
  V("Mean and median","Mean","One wild number drags it.","Median","One wild number leaves it alone. Sort first.",8,14,"MK"),
  V("Mass and weight","Mass","How much stuff. The same on the moon.","Weight","How hard gravity pulls. About a sixth on the moon.",11,4,"PS"),
  V("Reflection and refraction","Reflection","It bounces off.","Refraction","It bends going into something else.",11,9,"PS"),
  V("Angle of attack and of incidence","Attack","The wing against the air. The pilot changes it.","Incidence","How the wing's bolted on. The factory picked it.",6,7,"AI"),
  V("Pilotage and dead reckoning","Pilotage","You can see the ground, and you match it to the chart.","Dead reckoning","A heading, a speed and a clock.",10,8,"AI"),
  V("Heading and track","Heading","Where the nose points.","Track","Where you're really going.",10,8,"AI"),
  V("Variation and deviation","Variation","Magnetic north isn't true north.","Deviation","The airplane's own metal pulling on the compass.",6,13,"AI"),
  V("Prohibited and restricted","Prohibited, P","Not without permission from the agency in charge.","Restricted, R","Not without permission while it's in use.",10,6,"AI"),
  V("Steady and flashing green, on the ground","Steady","Cleared to take off.","Flashing","Cleared to taxi.",10,4,"AI")]
};
})();
