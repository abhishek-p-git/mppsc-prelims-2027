// Short quiz at the end of each notes unit: 10 random questions on that unit's topics, drawn from the site's checked question banks.
(function(){
  var MAP={u1:["hist"],u2:["mp-hist","mp-culture"],u3:["geo"],u4:["mp-geo"],u5:["polity"],u6:["economy","mp-econ"],u7:["science","env"],u8:["current"],u9:["tech"],u10:["mp-tribe"],csat:["csat-quant","csat-reason","csat-read","csat-decide","csat-di"]};
  var FILES=["assets/gs-data.js","assets/full-gs-data.js","assets/full-gs2-data.js","assets/full-gs3-data.js","assets/pyq-real.js","assets/csat-data.js","assets/full-csat-data.js","assets/full-csat2-data.js","assets/pyq-csat.js","assets/csat-drills.js"];
  var VARS=["GS_TESTS","FULL_GS","FULL_GS2","FULL_GS3","PYQ_REAL","CSAT_TESTS","FULL_CSAT","FULL_CSAT2","PYQ_CSAT","CSAT_DRILLS"];
  var loaded=null;
  function load(cb){if(loaded)return cb();var left=FILES.length;FILES.forEach(function(f){var s=document.createElement("script");s.src=f;s.onload=s.onerror=function(){if(--left===0){loaded=true;cb()}};document.body.appendChild(s)})}
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function pool(topics){var seen={},out=[];VARS.forEach(function(v){(window[v]||[]).forEach(function(t){t.questions.forEach(function(q){var tp=q.t||t.topic;if(topics.indexOf(tp)<0)return;var k=q.q;if(seen[k])return;seen[k]=1;out.push(q)})})});return out}
  function pick(a,n){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a.slice(0,n)}
  [].forEach.call(document.querySelectorAll("[data-uq]"),function(b){
    b.addEventListener("click",function(){
      var u=b.getAttribute("data-uq"),root=document.getElementById("uq-"+u),h=b.closest("section").querySelector("h2");
      [].forEach.call(document.querySelectorAll('[id^="uq-"]'),function(x){if(x!==root)x.innerHTML=''});
      root.innerHTML='<p class="small muted">'+L("Loading questions…","प्रश्न लोड हो रहे हैं…")+'</p>';
      load(function(){
        var qs=pick(pool(MAP[u]||[]),10);
        if(!qs.length){root.innerHTML='<p class="small">'+L("No questions for this unit yet.","इस इकाई के लिए अभी प्रश्न नहीं हैं।")+'</p>';return}
        var en=h.querySelector('[lang=en]').textContent,hi=h.querySelector('[lang=hi]').textContent;
        runQuizPage([{id:"unitq-"+u,title:"Quick quiz: "+en,titleh:"त्वरित क्विज़: "+hi,desc:qs.length+" random questions from this site's tests and real past papers. A new set each time.",desch:"इस साइट के टेस्ट और असली पिछले प्रश्नपत्रों से "+qs.length+" यादृच्छिक प्रश्न। हर बार नया सेट।",minutes:Math.max(5,Math.round(qs.length*1.2)),questions:qs}],"uq-"+u);
        var st=root.querySelector("[data-i]");if(st)st.click();
      });
    });
  });
})();
