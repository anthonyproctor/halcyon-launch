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
// ch2 lab (c2digits, Henry/Maisie story) retired 2026-12-21 with the Nico rebuild; re-anchor to the new ch2 later.
};
})();
