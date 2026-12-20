// CPHIMS network map (World > Map, #cphims/map; engine.js "network map"). Sets window.HALCYON_MAP.cphims. Another book adds a map with its
// own courses/<id>/map.js and map:"map.js" in its courses.js entry (bookFiles loads it with the rest of the book). Every place here is named in
// chapter 1, so a node's name is never a spoiler. A link's name and note show only once its chapter is reached (opened); before that it's
// dark and says "Opens in chapter N". A link lights when its chapter is finished, and its color is that exam domain's accuracy.
// Shape:
//   view: [width, height] of the drawing (SVG user units). regions: big faint labels. border: an SVG path, the state line.
//   nodes: {id, name, x, y, kind: "island" (one of the three cut off hospitals) | "cascade" (a Cascade hospital that stayed on the network)
//          | "outside" (not Cascade's) | "clinic", label: [dx, dy, anchor], note}
//   links: {id, a, b, domain (a meta.js DOMS name), ch (the chapter that heals it), name, note, bend (curve offset, + bends left of a to b)}
//   here: {chapter: node id}, where Maria is for most of that chapter.
// Geography: rough, from real latitude and longitude, nudged so labels don't collide. North is up. Rawlins to Laramie to Fort Collins is
// the road the book drives (287 and I-80); Casper is north of Rawlins.
(function(){
const M=window.HALCYON_MAP=window.HALCYON_MAP||{};
M.cphims={
  title:"The Cascade network",
  view:[360,420],
  regions:[{name:"WYOMING",x:14,y:26},{name:"COLORADO",x:14,y:306}],
  border:"M0 282H360",
  nodes:[
    {id:"casper",name:"Casper",x:170,y:56,kind:"outside",label:[14,5,"start"],note:"Not a Cascade hospital. Its transfer center takes the patients Rawlins can't keep."},
    {id:"rawlins",name:"Rawlins",x:52,y:176,kind:"island",label:[0,26,"middle"],note:"Twenty two beds and the only ER for a long way. Runs MedaLink."},
    {id:"snowy",name:"Snowy Range clinics",x:196,y:138,kind:"clinic",label:[0,-14,"middle"],note:"Six community clinics around Laramie, hosted on Cheyenne's MedaLink box."},
    {id:"laramie",name:"Laramie",x:200,y:226,kind:"island",label:[-14,5,"end"],note:"A Cascade hospital in Wyoming. Runs MedaLink."},
    {id:"cheyenne",name:"Cheyenne",x:316,y:214,kind:"island",label:[0,-15,"middle"],note:"A Cascade hospital in Wyoming. Runs MedaLink."},
    {id:"fortcollins",name:"Fort Collins",x:252,y:334,kind:"cascade",label:[-14,5,"end"],note:"Cascade's home campus: the data center, the Relay room and the hospital."},
    {id:"greeley",name:"Greeley",x:318,y:382,kind:"cascade",label:[0,27,"middle"],note:"The ICU where Maria started. On the Corvane chart with Cascade's other hospitals."}
  ],
  links:[
    {id:"call",a:"snowy",b:"fortcollins",domain:"Leadership",ch:1,bend:-55,name:"The 3:52 call",note:"Snowy Range's CEO calls Maria's cell with her clinics' charts gone dark and one question: what do I tell them?"},
    {id:"transfer",a:"rawlins",b:"casper",domain:"Environments",ch:1,bend:-14,name:"The transfer line",note:"Rawlins sends its sickest patients north. The image has to go with them."},
    {id:"kits",a:"laramie",b:"fortcollins",domain:"Environments",ch:2,bend:12,name:"Up 287",note:"A door left open in Laramie on Maria's say so, and an hour of road to go stand next to it."},
    {id:"wan",a:"rawlins",b:"laramie",domain:"Systems Management",ch:3,bend:-10,name:"The results queue",note:"Every lab and read for the islands since Saturday, stuck in a queue in Fort Collins. Marcus hums at it."},
    {id:"fax",a:"laramie",b:"greeley",domain:"Clinical Informatics",ch:4,bend:-26,name:"The fax line",note:"Dee's page two came down this line nine hours late. Sick patients still go to Greeley on paper, one page at a time."},
    {id:"pages",a:"cheyenne",b:"greeley",domain:"Clinical Informatics",ch:5,bend:-14,name:"Counted pages",note:"Cheyenne's overflow comes to Greeley on faxed pages. Every page gets counted now. The alerts can't read any of them."},
    {id:"hosted",a:"snowy",b:"cheyenne",domain:"Environments",ch:6,bend:-12,name:"Six clinics",note:"Two of them are the only doctor in their county, and their charts live on Cheyenne's MedaLink box."},
    {id:"extract",a:"cheyenne",b:"fortcollins",domain:"Systems Management",ch:7,bend:10,name:"The extract",note:"Records leave each island on encrypted drives, checked in a clean room."},
    {id:"gonogo",a:"cheyenne",b:"laramie",domain:"Leadership",ch:8,bend:-12,name:"Go or no go",note:"At seven every owner answers for their own row, out loud. Gail, Winona, Bev, Marcus."},
    {id:"cutover",a:"rawlins",b:"fortcollins",domain:"Systems Management",ch:9,bend:30,name:"Sixty three in eight",note:"Cutover day. Three islands are due onto one chart by ten, on the feeds Marcus rebuilt."},
    {id:"roomtwo",a:"rawlins",b:"cheyenne",domain:"Systems Management",ch:10,bend:-24,name:"Room two",note:"A heart attack in the Rawlins ER, a cath lab in Cheyenne, and three logins that won't open."},
    {id:"golive",a:"fortcollins",b:"greeley",domain:"Leadership",ch:11,bend:-10,name:"Go live support",note:"Three months of keeping the new chart standing, the first three without Marcus."},
    {id:"tele",a:"greeley",b:"rawlins",domain:"Clinical Informatics",ch:12,bend:-70,name:"Bev's camera",note:"A Greeley ICU nurse watching a Rawlins bed at night, three and a half hours away."}
  ],
  here:{1:"fortcollins",2:"laramie",3:"laramie",4:"laramie",5:"greeley",6:"fortcollins",7:"fortcollins",8:"rawlins",9:"fortcollins",10:"fortcollins",11:"laramie",12:"rawlins"}
};
})();
