// Last week before the exam: the subtopics MPPSC asked most often in 2019-2026, counted from the real past questions on the site.
(function(){
  var D=LASTWEEK,root=document.getElementById("lw"),f="all",K="mppsc-lw";
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function S(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return {}}}
  var YRS=Object.keys(D.meta.years);
  function draw(){
    var s=S(),T=D.topics.filter(function(t){return f==="all"||(f==="mp"?/^mp-/.test(t.t):!/^mp-/.test(t.t))}),done=T.filter(function(t){return s[t.k]}).length;
    var h='<div class="chips" id="lw-f">'+[["all","All topics","सभी विषय"],["mp","Madhya Pradesh","मध्य प्रदेश"],["gs","Rest of GS","शेष जीएस"]].map(function(x){return '<button class="chip'+(f===x[0]?' on':'')+'" data-f="'+x[0]+'">'+L(x[1],x[2])+'</button>'}).join("")+'</div>'+
      '<p class="small">'+L(done+" of "+T.length+" topics marked revised.",T.length+" में से "+done+" विषय दोहराए गए।")+'</p>';
    T.forEach(function(t){var i=D.topics.indexOf(t)+1,max=Math.max.apply(null,YRS.map(function(y){return t.y[y]||0}));
      h+='<section class="card lw'+(s[t.k]?' lw-done':'')+'" id="'+t.k+'"><div class="lw-h"><span class="lw-r">'+i+'</span><div><h3>'+L(esc(t.en),esc(t.hi))+'</h3><p class="small muted">'+L(t.n+" questions, asked in "+t.yrs+" of the "+YRS.length+" years",t.n+" प्रश्न, "+YRS.length+" में से "+t.yrs+" वर्षों में पूछा गया")+'</p></div></div>'+
        '<div class="lw-y" aria-hidden="true">'+YRS.map(function(y){var n=t.y[y]||0;return '<span title="'+y+': '+n+'"><i style="height:'+(n?Math.max(4,Math.round(n/max*26)):0)+'px"></i><b>'+y.slice(2)+'</b></span>'}).join("")+'</div>'+
        '<ul class="lw-f">'+t.f.map(function(x){return '<li>'+L(esc(x[0]),esc(x[1]))+'</li>'}).join("")+'</ul>'+
        '<p class="lw-b"><button class="btn" data-q="'+t.k+'">'+L("Practise its "+t.n+" real questions","इसके "+t.n+" असली प्रश्नों का अभ्यास")+'</button> <label class="lw-c"><input type="checkbox" data-k="'+t.k+'"'+(s[t.k]?" checked":"")+'> '+L("Revised","दोहरा लिया")+'</label></p><div id="run-'+t.k+'"></div></section>'});
    root.innerHTML=h;
    root.querySelectorAll("[data-f]").forEach(function(b){b.onclick=function(){f=b.dataset.f;draw()}});
    root.querySelectorAll("[data-k]").forEach(function(c){c.onchange=function(){var s=S();if(c.checked)s[c.dataset.k]=1;else delete s[c.dataset.k];try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}c.closest(".lw").classList.toggle("lw-done",c.checked)}});
    root.querySelectorAll("[data-q]").forEach(function(b){b.onclick=function(){practise(b.dataset.q)}});
  }
  function withPYQ(cb){if(window.PYQ_REAL)return cb();var s=document.createElement("script");s.src="assets/pyq-real.js?v=20261231a";s.onload=cb;document.body.appendChild(s)}
  function practise(k){
    var t=D.topics.filter(function(x){return x.k===k})[0],box=document.getElementById("run-"+k);
    root.querySelectorAll('[id^="run-"]').forEach(function(x){if(x!==box)x.innerHTML=""});
    box.innerHTML='<p class="small muted">'+L("Loading…","लोड हो रहा है…")+'</p>';
    withPYQ(function(){var S={};PYQ_REAL.forEach(function(d){S[d.id]=d});
      var qs=t.q.map(function(r){var a=r.split(":"),d=S[a[0]],q=d&&d.questions[+a[1]];if(!q)return null;var o={};for(var y in q)o[y]=q[y];var yr=a[0].replace(/\D/g,"");o.e=(o.e||"")+" (MPPSC "+yr+")";o.eh=(o.eh||"")+" (एमपीपीएससी "+yr+")";return o}).filter(Boolean);
      runQuizPage([{id:"lw-"+k,title:"Most asked: "+t.en,titleh:"सबसे ज़्यादा पूछा गया: "+t.hi,desc:qs.length+" real MPPSC questions from 2019 to 2026, reworded.",desch:"2019 से 2026 तक के "+qs.length+" असली एमपीपीएससी प्रश्न, नए शब्दों में।",minutes:Math.ceil(qs.length*1.2),questions:qs}],"run-"+k);
      box.scrollIntoView({behavior:"smooth"})});
  }
  draw();
})();
