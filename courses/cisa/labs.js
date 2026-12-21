// Exception Noted labs: optional evidence rooms, registered by chapter number. Engine: lab.js (kind "evidence": CSV and text files,
// a row filter, and SQL through sql.js loaded from cdnjs only when the SQL tab is opened). Every file is fictional and built to agree
// with the chapter it sits in. Copy rules: plain words, no dashes, Dot talks to "you" from her workpapers.
//
// Ch 1: none for now. The old "Terminated, still signing in" lab was built on the old chapter 1 (Dot Kessler's examiner account) and
// came out with the v2 rebuild on 2026-12-20. The bible's re-anchored ch1 lab (Harper's examiner login at 3:12 AM on March 5 against
// the badge log) isn't written yet. Git keeps the old one.
//
// Ch 2 "First digits": a first digit (Benford) test on the claimed settlements. Facts it must agree with, all from
// courses/cisa/full/ch02.js (opening chart, scenes f2s1, f2s9, f2s11, the drill) and ch01.js f1s11:
//   12,400 claimed settlements totaling $41,000,000. 2,906 of them between $9,000 and $9,999.99, every one leading with 9.
//   Corrected first digit counts 1 to 9: 2871, 1662, 1190, 913, 758, 629, 556, 481, 3340 (sum 12,400). Henry's 2:52 AM first run on
//   Wednesday, March 10 counted the total row too (a leading 4), so it showed 914 fours and added to 12,401; the file here is corrected.
//   Benford share log10(1 + 1/d): .30103 .17609 .12494 .09691 .07918 .06695 .05799 .05115 .04576.
//   Expected 9s for 12,400 = 567.4; excess 3,340 minus 567 = 2,773. Remove the 2,906 and 434 leading 9s remain, against
//   9,494 x .04576 = 434.4 expected. Maisie's bills: 48 months, $61 to $148.
(function(){
const LABS=(window.HALCYON_LABS=window.HALCYON_LABS||{});

const digits=`digit,claimed_count
1,2871
2,1662
3,1190
4,913
5,758
6,629
7,556
8,481
9,3340`;

const benford=`digit,benford_share
1,0.30103
2,0.17609
3,0.12494
4,0.09691
5,0.07918
6,0.06695
7,0.05799
8,0.05115
9,0.04576`;

const maisie=`who made these up? (science fair notes, maisie ashby, grade 9)

benfords law: in lots of real numbers the first digit is 1 about 30% of the time and 9 only about 4.6%.
share for digit d = log10(1 + 1/d). i checked it on my calculator for all nine.

data set 1: population of every town and city in colorado (state website). fits really well.
data set 2: 31 people in my class each made up 10 numbers (310 numbers). way too flat. people think 5 and 7 look random lol
data set 3: mums electric bills, 48 months, smallest $61 biggest $148. DOESNT FIT. broken???

update wed: not broken. benford needs numbers that cover lots of sizes (like 10 to 700,000).
bills only go from 61 to 148 so the first digit can only really be 1, 6, 7, 8 or 9.
also it doesnt work on numbers people assign, like phone numbers or zip codes, or prices that end in .99

also update: dads chart added up to 12,401 instead of 12,400. he counted the total line. i found it.`;

LABS.cisa={
2:[{id:"c2digits",kind:"evidence",title:"First digits",sql:true,
  hook:[`A fourteen year old has the right idea, Lime Street. Before you read a single settlement, count how they start. Honest numbers lean toward the small digits. Numbers somebody chose don't.`,`Here's the claim list by first digit, the shares the law expects, and the notes from a science fair project, which are better than some workpapers I've reviewed. Work out where the list departs from the curve, and then work out how much of the departure you can explain.`],
  files:[{name:"settlement_first_digits.csv",text:digits},{name:"benford_expected.csv",text:benford},{name:"maisie_notes.txt",text:maisie}],
  source:`Made up files for chapter 2, nothing real. The digit counts are for the 12,400 settlements Meridian claimed as fraud, after Henry took the total row out.`,
  questions:[
   {id:"exp9",type:"number",q:`Out of 12,400 settlements, how many does Benford's law expect to begin with a 9? Round to the nearest whole number.`,a:567,tol:1,unit:"settlements",
    hints:[`Multiply the population by the share for 9 in benford_expected.csv.`,`In SQL: SELECT digit, ROUND(benford_share * 12400) AS expected FROM benford_expected`],
    sol:[`12,400 × 0.04576 = 567.4, so about 567. Meridian's list has 3,340, nearly six times as many.`]},
   {id:"excess",type:"number",q:`How many more settlements begin with 9 than the law expects?`,a:2773,tol:2,unit:"settlements",
    hints:[`Compare claimed_count for digit 9 with your expected figure.`,`In SQL: SELECT d.digit, d.claimed_count, ROUND(b.benford_share * 12400) AS expected, d.claimed_count-ROUND(b.benford_share * 12400) AS diff FROM settlement_first_digits d JOIN benford_expected b ON d.digit = b.digit`],
    sol:[`3,340 minus 567 = 2,773. Every other digit sits below its expected count, which is what you'd see if a big block of extra 9s had been added to an otherwise ordinary list. The excess is close to the 2,906 settlements just under the $10,000 line. The next question tests whether it's exactly them.`]},
   {id:"left9",type:"number",q:`Take out the 2,906 settlements between $9,000 and $9,999.99. How many leading 9s are left?`,a:434,tol:0,unit:"settlements",
    hints:[`Every one of the 2,906 begins with a 9.`,`3,340 minus 2,906.`],
    sol:[`3,340 minus 2,906 = 434. The rest of the list is 12,400 minus 2,906 = 9,494 settlements, and Benford expects 9,494 × 0.04576 = 434.4 of those to begin with 9. Take the block under the line away and what's left looks like ordinary numbers.`]},
   {id:"means",type:"choice",q:`What does the test tell you?`,opts:[`The 12,400 settlements were made up, so the claim should be declined`,`Benford's law can't be used on payments, so the result means nothing`,`The excess is the 2,906 under the line; test those first, then the rest`,`Meridian's settlement system has a fault that rounds amounts up`],a:2,
    hints:[`Is a digit test evidence of fraud, or a pointer to where you sample?`,`Think about what the 434 told you about the other 9,494.`],
    sol:[`The whole excess of 9s sits in the 2,906 settlements just under the second approver line, and the other 9,494 follow the curve. That tells you where to sample first and what to test there: source documents, approvals, and destinations. It doesn't prove fraud, and it doesn't clear the other 9,494 either. They still get their own sample.`]},
   {id:"bills",type:"choice",q:`Maisie's third data set didn't fit. Why not?`,opts:[`Electric bills are assigned numbers, like zip codes`,`Forty eight bills is too few for any test at all`,`Her mum must have rounded the amounts by hand`,`The bills cover too narrow a range to spread out`],a:3,
    hints:[`Look at the smallest and biggest bill in her notes.`,`How many orders of magnitude does $61 to $148 cover?`],
    sol:[`The bills only run from $61 to $148, so the first digit can only be 1, 6, 7, 8, or 9. Benford's law needs data that spans several orders of magnitude. Knowing when a test shouldn't work is half of using it, in a science fair or an audit.`]}
  ]}],
};
})();
