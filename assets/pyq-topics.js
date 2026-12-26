// Real past-paper questions regrouped by topic, built in the browser from PYQ_REAL (needs topics.js and pyq-real.js first).
var PYQ_BY_TOPIC=(function(){
  var order=["mp-hist","mp-culture","mp-tribe","mp-geo","mp-econ","hist","geo","polity","economy","science","env","tech","current"];
  var by={};
  PYQ_REAL.forEach(function(t){
    var y=(t.id.match(/\d{4}/)||[""])[0];
    t.questions.forEach(function(q){
      var c={};for(var k in q)c[k]=q[k];
      c.e=(q.e||"")+" (MPPSC "+y+")"; c.eh=(q.eh||q.e||"")+" (एमपीपीएससी "+y+")";
      (by[q.t]=by[q.t]||[]).push(c);
    });
  });
  return order.filter(function(k){return by[k]&&TOPICS[k]}).map(function(k){
    var n=by[k].length, nm=TOPICS[k];
    return {id:"pyqtopic-"+k,title:"Real questions: "+nm[0],titleh:"असली प्रश्न: "+nm[1],
      desc:n+" questions from the 2019 to 2026 papers, newest first. Each answer shows its year.",
      desch:"2019 से 2026 के प्रश्नपत्रों के "+n+" प्रश्न, नए पहले। हर उत्तर के साथ उसका वर्ष दिया है।",
      minutes:Math.max(10,Math.round(n*1.2)),questions:by[k]};
  });
})();
