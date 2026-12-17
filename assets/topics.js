// Topic names for the tracker. Each question carries a topic code in "t".
var TOPICS={
"mp-hist":["MP history and heritage","मध्य प्रदेश इतिहास और धरोहर"],
"mp-geo":["MP geography and resources","मध्य प्रदेश भूगोल और संसाधन"],
"mp-tribe":["MP tribes","मध्य प्रदेश की जनजातियाँ"],
"mp-culture":["MP art, literature and culture","मध्य प्रदेश कला, साहित्य और संस्कृति"],
"mp-econ":["MP economy and schemes","मध्य प्रदेश अर्थव्यवस्था और योजनाएँ"],
"hist":["Indian history","भारतीय इतिहास"],
"geo":["India and world geography","भारत और विश्व भूगोल"],
"polity":["Constitution and polity","संविधान और राजव्यवस्था"],
"economy":["Indian economy","भारतीय अर्थव्यवस्था"],
"science":["Science and health","विज्ञान और स्वास्थ्य"],
"tech":["Computers and IT","कंप्यूटर और सूचना प्रौद्योगिकी"],
"env":["Environment","पर्यावरण"],
"current":["Current affairs","करेंट अफेयर्स"],
"csat-quant":["CSAT numeracy","सीसैट संख्यात्मक योग्यता"],
"csat-reason":["CSAT reasoning","सीसैट तर्कशक्ति"],
"csat-read":["CSAT comprehension","सीसैट बोधगम्यता"],
"csat-decide":["CSAT decision making","सीसैट निर्णय क्षमता"],
"csat-di":["CSAT data interpretation","सीसैट आँकड़ा विश्लेषण"]
};
function topicName(code){var t=TOPICS[code];return t?t:[code||"Other",code||"अन्य"]}
