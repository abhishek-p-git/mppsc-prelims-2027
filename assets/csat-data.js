// CSAT (General Aptitude Test, Paper 2) mocks. Qualifying paper: 40% (30% reserved). +3 right, -1 wrong.
var CSAT_TESTS=[
{id:"csat1",title:"CSAT Mock 1",desc:"Numeracy, reasoning, decision making, English and Hindi comprehension.",minutes:30,questions:[
{q:"15% of 480 + 20% of 360 = ?",o:["132","144","150","156"],a:1,e:"72 + 72 = 144."},
{q:"A 200 m long train runs at 72 km/h. How long does it take to pass a pole?",o:["8 s","10 s","12 s","15 s"],a:1,e:"72 km/h = 20 m/s. 200 ÷ 20 = 10 s."},
{q:"Simple interest on ₹5,000 at 8% a year for 3 years is:",o:["₹1,000","₹1,200","₹1,250","₹1,300"],a:1,e:"5000 × 8 × 3 ÷ 100 = ₹1,200."},
{q:"The average of the first 10 natural numbers is:",o:["5","5.5","6","10"],a:1,e:"55 ÷ 10 = 5.5."},
{q:"If A:B = 3:5 and B:C = 4:7, then A:C = ?",o:["3:7","12:35","15:28","12:28"],a:1,e:"A:B:C = 12:20:35, so A:C = 12:35."},
{q:"An article bought for ₹400 is sold for ₹500. The profit percent is:",o:["20%","25%","30%","33%"],a:1,e:"Profit 100 on cost 400 = 25%."},
{q:"A finishes a job in 12 days and B in 18 days. Together they take:",o:["7 days","7.2 days","7.5 days","8 days"],a:1,e:"1/12 + 1/18 = 5/36, so 36/5 = 7.2 days."},
{q:"If the price of sugar rises by 25%, by how much must a family cut use to keep spending the same?",o:["15%","20%","25%","30%"],a:1,e:"25 ÷ 125 × 100 = 20%."},
{q:"The LCM of 12, 18 and 30 is:",o:["90","120","180","360"],a:2,e:"2² × 3² × 5 = 180."},
{q:"The angle between the hands of a clock at 3:30 is:",o:["60°","75°","90°","105°"],a:1,e:"|30×3 − 5.5×30| = |90 − 165| = 75°."},
{q:"1 January 2027 is a Friday. What day is 24 January 2027?",o:["Saturday","Sunday","Monday","Friday"],a:1,e:"23 days later: 23 = 3 weeks + 2 days, so Friday + 2 = Sunday."},
{q:"Find the next number: 2, 6, 12, 20, 30, ?",o:["40","42","44","48"],a:1,e:"Differences 4, 6, 8, 10, 12, so 30 + 12 = 42."},
{q:"Find the next number: 3, 9, 27, 81, ?",o:["162","243","324","729"],a:1,e:"Each term × 3."},
{q:"If CAT = 24 (letters by alphabet position added), then DOG = ?",o:["24","25","26","27"],a:2,e:"D4 + O15 + G7 = 26."},
{q:"Pointing to a man, Riya says, \"He is the son of my grandfather's only son.\" The man is Riya's:",o:["Uncle","Cousin","Brother","Father"],a:2,e:"Grandfather's only son is Riya's father; his son is her brother."},
{q:"Ram walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. How far is he from the start?",o:["3 km","5 km","8 km","13 km"],a:0,e:"He ends 3 km east of the starting point."},
{q:"Find the odd one out: 121, 144, 169, 180",o:["121","144","169","180"],a:3,e:"The others are perfect squares."},
{q:"Statements: All pens are books. Some books are bags. Conclusions: I. Some pens are bags. II. Some bags are books.",o:["Only I follows","Only II follows","Both follow","Neither follows"],a:1,e:"II is the converse of \"some books are bags\". I is not certain."},
{q:"Ravi is 12th from the top and 18th from the bottom of a class. How many students are there?",o:["28","29","30","31"],a:1,e:"12 + 18 − 1 = 29."},
{q:"A number is raised by 20% and then cut by 20%. The net change is:",o:["No change","4% rise","4% fall","2% fall"],a:2,e:"1.2 × 0.8 = 0.96, a 4% fall."},
{q:"You are a clerk. An elderly villager cannot fill a pension form and the office is about to close. You should:",o:["Ask him to come tomorrow","Help him fill the form and accept it","Tell him to hire an agent","Fill it yourself without asking him anything"],a:1,e:"The helpful, lawful and practical choice is to assist him and take the form."},
{q:"As a relief officer after a flood, you find a local leader diverting relief goods to his supporters. You should:",o:["Ignore it to avoid conflict","Stop the diversion, record it, inform seniors and ensure fair distribution","Give him more goods to keep peace","Publicly insult him"],a:1,e:"Act within the law, protect the victims and report through proper channels."},
{q:"Passage: \"Groundwater in many districts is falling because farmers pump more than rain can refill. Check dams and drip irrigation slow this fall, but they work only when villages manage them together.\" What does the passage mainly suggest?",o:["Farmers should stop farming","Community management makes water-saving methods work","Drip irrigation alone solves the problem","Rainfall is increasing"],a:1,e:"The key line: they work only when villages manage them together."},
{q:"From the same passage, why is groundwater falling?",o:["Too many check dams","Pumping is more than recharge","Rainfall has stopped","Drip irrigation wastes water"],a:1,e:"Farmers pump more than rain can refill."},
{q:"गद्यांश: \"वन केवल लकड़ी का स्रोत नहीं हैं; वे वर्षा, मिट्टी और जीवन का संतुलन बनाए रखते हैं।\" इस गद्यांश का मुख्य भाव है:",o:["वन केवल लकड़ी देते हैं","वन प्रकृति का संतुलन बनाए रखते हैं","वन वर्षा रोकते हैं","मिट्टी का कोई महत्व नहीं"],a:1,e:"गद्यांश कहता है कि वन वर्षा, मिट्टी और जीवन का संतुलन बनाए रखते हैं।"}
]},
{id:"csat2",title:"CSAT Mock 2",desc:"A second full mix at the same level, with harder reasoning.",minutes:30,questions:[
{q:"25% of 25% of 1,600 = ?",o:["80","100","120","400"],a:1,e:"25% of 1600 = 400; 25% of 400 = 100."},
{q:"A car covers 240 km in 4 hours. What speed is needed to cover it in 3 hours?",o:["70 km/h","75 km/h","80 km/h","90 km/h"],a:2,e:"240 ÷ 3 = 80 km/h."},
{q:"Compound interest on ₹10,000 at 10% a year for 2 years is:",o:["₹2,000","₹2,100","₹2,200","₹2,210"],a:1,e:"10000 × 1.21 − 10000 = ₹2,100."},
{q:"The average of 5 numbers is 20. When one is removed, the average of the rest is 18. The removed number is:",o:["20","24","28","30"],a:2,e:"100 − 72 = 28."},
{q:"A father is 3 times his son's age. In 10 years he will be twice his son's age. The son's age now is:",o:["5","10","15","20"],a:1,e:"3x + 10 = 2(x + 10), so x = 10."},
{q:"Pipe A fills a tank in 10 hours and pipe B empties it in 15 hours. Both open, the tank fills in:",o:["12 h","20 h","25 h","30 h"],a:3,e:"1/10 − 1/15 = 1/30."},
{q:"The HCF of 36, 48 and 60 is:",o:["6","12","18","24"],a:1,e:"12."},
{q:"An item marked ₹800 is sold at 15% discount. The selling price is:",o:["₹640","₹660","₹680","₹700"],a:2,e:"800 × 0.85 = ₹680."},
{q:"How many times do the hour and minute hands coincide in a day (24 hours)?",o:["21","22","23","24"],a:1,e:"11 times in 12 hours, so 22."},
{q:"How many odd days are there in 100 years?",o:["1","3","5","0"],a:2,e:"100 years have 24 leap years: 124 odd days, 124 mod 7 = 5."},
{q:"Find the next number: 5, 11, 23, 47, ?",o:["91","94","95","96"],a:2,e:"Each term × 2 + 1."},
{q:"Find the next letter: A, C, F, J, O, ?",o:["S","T","U","V"],a:2,e:"Gaps +2, +3, +4, +5, +6: O + 6 = U."},
{q:"If MADHYA is written as NBEIZB, how is PRADESH written?",o:["QSBEFTI","QSBDFTI","OQZCDRG","QSBEFSI"],a:0,e:"Each letter moves one step forward."},
{q:"Doctor : Hospital :: Teacher : ?",o:["Book","School","Student","Class test"],a:1,e:"Place of work."},
{q:"A is B's sister. C is B's mother. D is C's father. What is A to D?",o:["Daughter","Granddaughter","Niece","Sister"],a:1,e:"A is C's daughter, and C is D's daughter."},
{q:"Facing north, you turn 90° clockwise, then 180°, then 90° anticlockwise. Which way do you face?",o:["North","East","South","West"],a:2,e:"North → East → West → South."},
{q:"A, B, C, D and E sit in a row facing north. C is in the middle, A is just left of C, E is at the right end, and B is not at an end. Who is at the left end?",o:["A","B","D","E"],a:2,e:"Order from left: D, A, C, B, E."},
{q:"Statements: All teachers are graduates. No graduate is illiterate. Conclusion: No teacher is illiterate.",o:["Follows","Does not follow","Partly follows","Data inadequate"],a:0,e:"Teachers are inside graduates, and no graduate is illiterate."},
{q:"Two fair coins are tossed. The chance of at least one head is:",o:["1/4","1/2","3/4","1"],a:2,e:"1 − 1/4 = 3/4."},
{q:"In an exam, 40% failed in Hindi, 30% in English and 15% in both. What percent passed both?",o:["35%","40%","45%","55%"],a:2,e:"Failed at least one: 40 + 30 − 15 = 55%. Passed both: 45%."},
{q:"A person offers you a gift to move his file faster. You should:",o:["Accept it quietly","Refuse politely and process the file by the rules","Delay his file as a lesson","Accept and share it with staff"],a:1,e:"Refuse, stay courteous and follow due process."},
{q:"During a fever outbreak, villagers refuse a vaccine because of rumours. The best step is to:",o:["Force them","Leave the village","Work with local leaders and ASHA workers to explain and then vaccinate","Wait for the outbreak to end"],a:2,e:"Trusted local voices build confidence; the lawful, humane, practical option."},
{q:"Passage: \"Digital payments reached villages fast, but many users still fall for fraud calls. Banks send alerts, yet people act on them only when someone they trust explains the risk.\" The author's main point is:",o:["Digital payments failed","Trusted local explanation is needed to make alerts work","Banks send no alerts","Villagers do not use phones"],a:1,e:"Alerts work only when a trusted person explains them."},
{q:"From the same passage, which statement is true?",o:["Digital payments did not reach villages","Fraud calls are a problem for many users","Banks have stopped alerts","Trust does not matter"],a:1,e:"Many users still fall for fraud calls."},
{q:"गद्यांश: \"शिक्षा का उद्देश्य केवल नौकरी पाना नहीं, बल्कि सोचने और समझने की क्षमता बढ़ाना है।\" लेखक के अनुसार शिक्षा का मुख्य उद्देश्य है:",o:["केवल नौकरी पाना","परीक्षा पास करना","सोचने-समझने की क्षमता बढ़ाना","धन कमाना"],a:2,e:"गद्यांश स्पष्ट कहता है: सोचने और समझने की क्षमता बढ़ाना।"}
]}
];
// Place the right answer at a set, varied position so answers spread across (a)-(d).
(function(){
  var k=0;
  CSAT_TESTS.forEach(function(t){t.questions.forEach(function(q,i){
    var right=q.o[q.a], rest=q.o.filter(function(x,j){return j!==q.a});
    if(i%2)rest.reverse();
    var pos=(i*7+k+1)%4; rest.splice(pos,0,right); q.o=rest; q.a=pos;
  });k++});
})();
