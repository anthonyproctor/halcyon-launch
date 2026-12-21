// Test fixture for the question types beyond single answer (qtypes.js): one sound item of each kind, in PMP terms, plus a plain single answer
// item beside them. Used by tests/qtypes.test.mjs and tests/qtypes.spec.mjs only. No live course loads this file.
window.HALCYON_QT_FIXTURE={
  single:{q:`A stakeholder asks for a new report after the scope baseline is approved. What should the project manager do first?`,opts:[`Add the report to the next release`,`Assess the impact of the change`,`Ask the sponsor for more money`,`Tell the stakeholder it's too late`],a:1,
    why:`A change starts with its impact. Only then can anyone approve or reject it.`,task:`B3`,domain:`Business Environment`,approach:`predictive`},
  multi:{kind:`multi`,choose:2,q:`A supplier says a part on the critical path will arrive three weeks late. What should the project manager do first?`,
    opts:[`Ask the supplier what's causing the delay and what could shorten it`,`Cancel the contract and start a new bid`,`Work out what the delay does to the finish date`,`Leave the date off the next status report`,`Move the project's finish date by three weeks`],a:[0,2],
    why:`Get the facts from the supplier and work out the effect on the finish date. Everything else waits for those two.`,task:`R8`,domain:`Process`,approach:`predictive`},
  match:{kind:`match`,q:`Match each team event to what it's for.`,left:[`Daily standup`,`Sprint review`,`Retrospective`],right:[`Get feedback on the finished work`,`Improve how the team works`,`Plan the next day of work and raise blockers`,`Approve the project's budget`],a:[2,0,1],
    why:`The standup plans the day, the review looks at the product, and the retrospective looks at the team's own habits.`,task:`P3`,domain:`People`,approach:`agile`},
  point:{kind:`point`,q:`The sponsor asks when the work started costing more than it was worth. Which spot marks the last month when cost still matched the value earned?`,
    chart:`<prop type="chart" kind="evm" title="Earned value by month, in $1,000s" pv="10,22,34,46,58" ev="10,20,27,33,38" ac="10,20,32,44,58" say="Three lines over five months. Planned value climbs steadily from 10 to 58. Earned value and actual cost run together through month 2 at 20, then cost climbs faster, to 58 against 38 earned."></prop>`,
    spots:[{x:7,y:75,say:`Month 1, where all three lines start`},{x:28,y:62,say:`Month 2, on the earned value and actual cost lines`},{x:50,y:46,say:`Month 3, on the actual cost line`},{x:93,y:37,say:`Month 5, at the end of the earned value line`}],a:1,
    why:`Cost and earned value are both 20 in month 2. By month 3 cost is 32 against 27 earned.`,task:`R6`,domain:`Process`,approach:`predictive`},
  pull:{kind:`pull`,q:`A project has a CPI of 0.8 and an SPI of 1.1. Finish the status line.`,line:`The project is {1} budget and {2} schedule.`,
    blanks:[{opts:[`over`,`under`,`exactly on`],a:0},{opts:[`ahead of`,`behind`,`exactly on`],a:0}],
    why:`A CPI under 1 means the work costs more than it earns. An SPI over 1 means more work is done than planned.`,task:`R6`,domain:`Process`,approach:`predictive`}
};
// One sound example of each project chart (figs.js), and a two question case whose text holds two of them.
window.HALCYON_QT_CHARTS={
  grid:`<prop type="chart" kind="grid" title="Who has power, who has interest" items="Mayor:9,8;Zoning board:8,3;Neighbors:3,9;Vendor:2,2"></prop>`,
  burndown:`<prop type="chart" kind="burndown" title="Sprint 4 burndown" left="40,38,36,35,28,22" days="10"></prop>`,
  burnup:`<prop type="chart" kind="burnup" title="Release burnup" per="Sprint" done="0,18,40,55,78" scope="100,100,120,120,120" days="6"></prop>`,
  tree:`<prop type="chart" kind="tree" title="Build or buy" scale="K" tree="Build it:-120|Strong demand,0.6,400|Weak demand,0.4,100;Buy it:-60|Strong demand,0.6,250|Weak demand,0.4,-20;Do nothing"></prop>`,
  heat:`<prop type="chart" kind="heat" title="Risks this month" items="R1:4,5;R2:2,2;R3:5,3;R4:2,2;R5:1,5"></prop>`,
  fishbone:`<prop type="chart" kind="fishbone" title="Why parts arrive late" effect="Parts arrive late" causes="People:New buyers,No backup;Suppliers:One source,Long lead time,Customs holds;Process:Late orders,Two approvals;Tools:Old scanner"></prop>`
};
window.HALCYON_QT_GRIDPOINT={kind:`point`,q:`A city inspector can stop the work but rarely asks about it. Where does the inspector belong on the grid?`,
  chart:`<prop type="chart" kind="grid" names="no" title="Power and interest" say="An empty grid of four boxes. Power runs up from low to high, and interest runs to the right from low to high."></prop>`,
  spots:[{x:31,y:25,say:`High power, low interest`},{x:75,y:25,say:`High power, high interest`},{x:31,y:69,say:`Low power, low interest`},{x:75,y:69,say:`Low power, high interest`}],a:0,
  why:`The inspector has power and little interest, so keep them satisfied.`,task:`P5`,domain:`People`,approach:`predictive`};
window.HALCYON_QT_CASE={id:`qtc1`,title:`Case: the clinic move`,text:[`A clinic is moving to a new building, and the team works in two week sprints.`,window.HALCYON_QT_CHARTS.grid,`The scrum master shares this sprint's chart.`,window.HALCYON_QT_CHARTS.burndown]};
