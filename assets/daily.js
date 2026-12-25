// Daily quiz (10 questions picked by date) and the progress tracker, which reads localStorage "hist".
(function(){
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function pad(n){return (n<10?"0":"")+n}
  function dayKey(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
  function rng(seed){var h=1779033703^seed.length;for(var i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19}
    return function(){h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
  function pool(list){var a=[];list.forEach(function(ts){(ts||[]).forEach(function(t){t.questions.forEach(function(q){a.push(q)})})});return a}
  function pick(a,k,r){var c=a.slice(),o=[];while(o.length<k&&c.length){o.push(c.splice(Math.floor(r()*c.length),1)[0])}return o}
  var today=dayKey(new Date());
  var r=rng("mppsc-"+today);
  var gs=pool([window.GS_TESTS,window.PYQ_TESTS,window.PYQ_REAL,window.FULL_GS]);
  var cs=pool([window.CSAT_TESTS,window.FULL_CSAT]);
  var qs=pick(gs,7,r).concat(pick(cs,3,r));
  var test={id:"daily-"+today,title:"Daily quiz · "+today,titleh:"दैनिक क्विज़ · "+today,
    desc:"7 GS and 3 CSAT questions picked for today from every test on this site. A new set appears each day.",
    desch:"इस साइट के सभी टेस्ट से आज के लिए चुने गए 7 सामान्य अध्ययन और 3 सीसैट प्रश्न। हर दिन नया सेट आता है।",
    minutes:12,questions:qs};

  function hist(){try{return JSON.parse(localStorage.getItem("hist")||"[]")}catch(e){return []}}
  function streak(h){
    var days={};h.forEach(function(x){days[dayKey(new Date(x.d))]=1});
    var d=new Date(),n=0; if(!days[dayKey(d)])d.setDate(d.getDate()-1);
    while(days[dayKey(d)]){n++;d.setDate(d.getDate()-1)} return n}
  function chart(pts){
    if(pts.length<2)return '<p class="small muted">'+L("Take at least two tests to see your score line.","स्कोर रेखा देखने के लिए कम से कम दो टेस्ट दें।")+'</p>';
    var W=640,H=220,pl=34,pr=10,pt=12,pb=26,n=pts.length;
    function x(i){return pl+(W-pl-pr)*(n===1?0:i/(n-1))} function y(v){var c=Math.max(0,Math.min(100,v));return pt+(H-pt-pb)*(1-c/100)}
    var s='<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Score per cent over recent tests">';
    [0,40,60,80,100].forEach(function(v){s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="var(--line)" '+(v===40?'stroke-dasharray="4 4"':'')+'/><text x="'+(pl-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'%</text>'});
    var d=pts.map(function(p,i){return (i?"L":"M")+x(i).toFixed(1)+" "+y(p).toFixed(1)}).join(" ");
    s+='<path d="'+d+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    pts.forEach(function(p,i){s+='<circle cx="'+x(i).toFixed(1)+'" cy="'+y(p).toFixed(1)+'" r="3.5" fill="var(--accent)"><title>'+p+'%</title></circle>'});
    s+='<text x="'+x(0)+'" y="'+(H-6)+'">'+1+'</text><text x="'+x(n-1)+'" y="'+(H-6)+'" text-anchor="end">'+n+'</text></svg>';
    return s}
  function render(){
    var el=document.getElementById("tracker"); if(!el)return;
    var h=hist();
    if(!h.length){el.innerHTML='<div class="card"><p>'+L("No tests saved yet. Finish today's quiz, or any test on this site, and your progress shows here.","अभी कोई टेस्ट सहेजा नहीं गया। आज का क्विज़ या इस साइट का कोई भी टेस्ट पूरा करें, आपकी प्रगति यहाँ दिखेगी।")+'</p></div>';return}
    var pct=h.map(function(x){return Math.round(x.s/x.m*1000)/10});
    var avg=Math.round(pct.reduce(function(a,b){return a+b},0)/pct.length*10)/10, best=Math.max.apply(null,pct);
    var did=h.some(function(x){return x.id===test.id});
    var out='<div class="stats"><div class="card"><div class="stat">'+h.length+'</div><span class="small">'+L("Tests finished","पूरे किए टेस्ट")+'</span></div>'+
      '<div class="card"><div class="stat">'+avg+'%</div><span class="small">'+L("Average score","औसत स्कोर")+'</span></div>'+
      '<div class="card"><div class="stat">'+best+'%</div><span class="small">'+L("Best score","सर्वश्रेष्ठ स्कोर")+'</span></div>'+
      '<div class="card"><div class="stat">'+streak(h)+'</div><span class="small">'+L("Day streak","लगातार दिन")+'</span></div></div>';
    out+='<p class="small" style="margin-top:10px">'+(did?'<span class="pill green">'+L("Today's quiz done","आज का क्विज़ पूरा")+'</span>':'<span class="pill orange">'+L("Today's quiz not done yet","आज का क्विज़ अभी बाकी")+'</span>')+'</p>';
    out+='<h3 style="margin-top:24px">'+L("Score per cent, last 30 tests","स्कोर प्रतिशत, पिछले 30 टेस्ट")+'</h3><p class="small muted">'+L("The dashed line is the 40% qualifying mark.","बिंदीदार रेखा 40% क्वालिफ़ाइंग अंक है।")+'</p><div class="card">'+chart(pct.slice(-30))+'</div>';
    var agg={}; h.forEach(function(x){Object.keys(x.tp||{}).forEach(function(k){var v=x.tp[k];if(!agg[k])agg[k]=[0,0,0];agg[k][0]+=v[0];agg[k][1]+=v[1];agg[k][2]+=v[2]})});
    var rows=Object.keys(agg).filter(function(k){return agg[k][1]>0}).map(function(k){return {k:k,acc:Math.round(agg[k][0]/agg[k][1]*100),r:agg[k][0],a:agg[k][1]}});
    rows.sort(function(a,b){return a.acc-b.acc||b.a-a.a});
    out+='<h3 style="margin-top:24px">'+L("Accuracy by topic, weakest first","विषय-वार सटीकता, सबसे कमज़ोर पहले")+'</h3><p class="small muted">'+L("Right answers out of attempted ones. Revise the red topics first.","हल किए प्रश्नों में से सही उत्तर। पहले लाल विषय दोहराएँ।")+'</p><div class="card">';
    if(!rows.length)out+='<p class="small muted">'+L("Attempt some questions to see topic accuracy.","विषय-वार सटीकता देखने के लिए कुछ प्रश्न हल करें।")+'</p>';
    rows.forEach(function(x){var n=topicName(x.k),cls=x.acc<50?"lo":x.acc<75?"mid":"hi2";
      out+='<div class="bar-row"><span>'+L(n[0],n[1])+' <span class="small muted">('+x.r+'/'+x.a+')</span></span><div class="bar"><i class="'+cls+'" style="width:'+Math.max(2,x.acc)+'%"></i></div><b>'+x.acc+'%</b></div>'});
    out+='</div>';
    out+='<h3 style="margin-top:24px">'+L("Recent tests","हाल के टेस्ट")+'</h3><div class="tbl-wrap"><table class="t"><tr><th>'+L("Date","तिथि")+'</th><th>'+L("Test","टेस्ट")+'</th><th>'+L("Score","स्कोर")+'</th><th>'+L("Right / wrong","सही / गलत")+'</th></tr>';
    h.slice(-10).reverse().forEach(function(x){var d=new Date(x.d);
      out+='<tr><td>'+pad(d.getDate())+'-'+pad(d.getMonth()+1)+'-'+d.getFullYear()+'</td><td>'+L(x.ti,x.th||x.ti)+(x.p?' <span class="pill purple">'+L("practice","अभ्यास")+'</span>':'')+'</td><td>'+x.s+'/'+x.m+'</td><td>'+x.c+' / '+x.w+'</td></tr>'});
    out+='</table></div><p style="margin-top:16px"><button class="btn ghost" id="resetHist">'+L("Clear my history","मेरा इतिहास मिटाएँ")+'</button></p>';
    el.innerHTML=out;
    document.getElementById("resetHist").onclick=function(){
      var l=document.documentElement.getAttribute("data-lang");
      var msg=l==="hi"?"इस डिवाइस से सारा टेस्ट इतिहास मिटाएँ?":"Clear all test history on this device?";
      if(confirm(msg)){localStorage.removeItem("hist");render()}};
  }
  window.renderTracker=render;
  document.addEventListener("DOMContentLoaded",function(){});
  runQuizPage([test],"quiz",{onSubmit:render});
  render();
})();
