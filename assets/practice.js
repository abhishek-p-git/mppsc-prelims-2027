// Practice by chapter: every question on the site sorted by chapter, weakest chapters first.
(function(){
  var root=document.getElementById("pq"),run=document.getElementById("pq-run");
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function pick(a,n){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a.slice(0,n)}
  var P={};
  function draw(){
    var W=BANK.weak(),by={};W.list.forEach(function(r){by[r.t]=r});
    var codes=Object.keys(TOPICS).filter(function(k){return P[k]&&P[k].length});
    codes.sort(function(a,b){var x=by[a],y=by[b];var sx=x&&x.score!==null?x.score:9,sy=y&&y.score!==null?y.score:9;return sx-sy||((y?y.miss:0)-(x?x.miss:0))});
    var h='<p class="small muted">'+(W.answered?L("Worked out from your last "+Math.min(W.papers,40)+" saved tests and quizzes ("+W.answered+" answers) and your mistake book. Chapters with fewer than 5 answers come last.","आपके पिछले "+Math.min(W.papers,40)+" सहेजे गए टेस्ट और क्विज़ ("+W.answered+" उत्तर) और ग़लतियों की कॉपी से। 5 से कम उत्तर वाले अध्याय अंत में हैं।"):L("Take a few tests or practice rounds and this list will put your weakest chapters first.","कुछ टेस्ट या अभ्यास करें, फिर यह सूची आपके सबसे कमज़ोर अध्याय पहले दिखाएगी।"))+'</p><div class="pq-list">';
    codes.forEach(function(k,i){var r=by[k],n=P[k].length,real=P[k].filter(function(x){return x.real}).length,nm=TOPICS[k];
      var stat=r&&r.asked?L(Math.round(r.acc*100)+"% right ("+r.right+" of "+r.asked+")",Math.round(r.acc*100)+"% सही ("+r.asked+" में से "+r.right+")"):L("Not tried yet","अभी नहीं किया");
      var weakTag=r&&r.score!==null&&i<3&&r.acc<.6?' <span class="pill red">'+L("Weak","कमज़ोर")+'</span>':'';
      h+='<div class="card pq" id="t-'+k+'"><h3>'+L(nm[0],nm[1])+weakTag+'</h3><p class="small muted">'+L(n+" questions, "+real+" of them from real MPPSC papers",n+" प्रश्न, जिनमें "+real+" असली एमपीपीएससी प्रश्नपत्रों से")+'</p>'+
        '<p class="small">'+stat+(r&&r.miss?' · '+L(r.miss+" in your mistake book",r.miss+" ग़लतियों की कॉपी में"):'')+'</p>'+
        '<p class="pq-b"><button class="btn" data-go="'+k+'" data-n="15">'+L("Practise 15","15 का अभ्यास")+'</button> <button class="btn ghost" data-go="'+k+'" data-n="30">'+L("30 questions","30 प्रश्न")+'</button>'+(real?' <button class="btn ghost" data-go="'+k+'" data-n="15" data-real="1">'+L("Real ones only","केवल असली")+'</button>':'')+'</p>'+
        '<p class="small">'+(BANK.unit(k)?'<a href="notes.html#'+BANK.unit(k)+'">'+L("Notes","नोट्स")+'</a> · ':'')+'<a href="revision.html#'+BANK.rev(k)+'">'+L("Revision sheet","रिवीज़न शीट")+'</a></p></div>'});
    root.innerHTML=h+'</div>';
    root.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){go(b.dataset.go,+b.dataset.n,!!b.dataset.real)}});
  }
  function go(k,n,real){
    var pool=P[k].filter(function(x){return !real||x.real}),m={};try{m=MB.all()}catch(e){}
    // questions in the mistake book first, then the rest at random
    var a=pool.filter(function(x){return m[MB.id(x.q)]}),b=pool.filter(function(x){return !m[MB.id(x.q)]});
    var qs=pick(a,n).concat(pick(b,n)).slice(0,n).map(function(x){var q={};for(var y in x.q)q[y]=x.q[y];q.t=x.t;return q});
    var nm=TOPICS[k];
    runQuizPage([{id:"chapter-"+k,title:"Chapter practice: "+nm[0],titleh:"अध्याय अभ्यास: "+nm[1],desc:qs.length+" questions"+(real?" from real MPPSC papers":"")+", mistakes first.",desch:qs.length+" प्रश्न"+(real?" असली एमपीपीएससी प्रश्नपत्रों से":"")+", ग़लत हुए प्रश्न पहले।",minutes:Math.ceil(qs.length*1.2),questions:qs}],"pq-run",{onSubmit:function(){setTimeout(draw,0)}});
    run.scrollIntoView({behavior:"smooth"});
  }
  root.innerHTML='<p class="small muted">'+L("Loading questions…","प्रश्न लोड हो रहे हैं…")+'</p>';
  BANK.load(function(){BANK.all().forEach(function(x){(P[x.t]=P[x.t]||[]).push(x)});draw();
    var m=location.hash.match(/t=([\w-]+)/);if(m&&P[m[1]])go(m[1],15,false)});
})();
