// Shared by practice, right-or-wrong, the daily plan and the last-week page: loads the site's question banks and works out weak chapters.
var BANK=(function(){
  var FILES=["assets/gs-data.js","assets/full-gs-data.js","assets/full-gs2-data.js","assets/full-gs3-data.js","assets/pyq-real.js","assets/csat-data.js","assets/full-csat-data.js","assets/full-csat2-data.js","assets/pyq-csat.js","assets/csat-drills.js"];
  var VARS=["GS_TESTS","FULL_GS","FULL_GS2","FULL_GS3","PYQ_REAL","CSAT_TESTS","FULL_CSAT","FULL_CSAT2","PYQ_CSAT","CSAT_DRILLS"];
  var V="20261231a",state=0,wait=[];
  function load(cb){if(state===2)return cb();wait.push(cb);if(state)return;state=1;var left=FILES.length;
    FILES.forEach(function(f,i){if(window[VARS[i]]){if(--left===0)done();return}var s=document.createElement("script");s.src=f+"?v="+V;s.onload=s.onerror=function(){if(--left===0)done()};document.body.appendChild(s)});
    function done(){state=2;var w=wait;wait=[];w.forEach(function(f){f()})}}
  function all(){var seen={},out=[];VARS.forEach(function(v){(window[v]||[]).forEach(function(t){t.questions.forEach(function(q){var k=q.q;if(seen[k])return;seen[k]=1;
    out.push({q:q,t:q.t||t.topic||"other",src:t.title,srch:t.titleh||t.title,real:v==="PYQ_REAL"||v==="PYQ_CSAT"})})})});return out}
  var UNIT={hist:"u1","mp-hist":"u2","mp-culture":"u2",geo:"u3","mp-geo":"u4",polity:"u5",economy:"u6","mp-econ":"u6",science:"u7",env:"u7",current:"u8",tech:"u9","mp-tribe":"u10"};
  var REV={tech:"ict",current:"ca","mp-culture":"mp-hist"};
  function unit(t){return /^csat/.test(t)?"csat":UNIT[t]||""}
  function rev(t){return /^csat/.test(t)?"csat":REV[t]||t}
  // per chapter: answers in the last 40 saved papers, and open mistakes
  function weak(){
    var h=[];try{h=JSON.parse(localStorage.getItem("hist")||"[]")}catch(e){}
    var R={},answered=0;h.slice(-40).forEach(function(x){if(!x.tp)return;for(var k in x.tp){var v=x.tp[k];if(!R[k])R[k]={t:k,right:0,asked:0,miss:0};R[k].right+=v[0];R[k].asked+=v[1];answered+=v[1]}});
    var m={};try{m=MB.all()}catch(e){}for(var k in m){var t=m[k].t||"other";if(!R[t])R[t]={t:t,right:0,asked:0,miss:0};R[t].miss++}
    var out=Object.keys(R).map(function(k){var r=R[k];r.acc=r.asked?r.right/r.asked:null;
      // lower is weaker: accuracy, pulled down a little by open mistakes
      r.score=r.asked>=5?r.acc-Math.min(.2,r.miss*.01):null;return r});
    out.sort(function(a,b){if(a.score===null&&b.score===null)return b.miss-a.miss;if(a.score===null)return 1;if(b.score===null)return -1;return a.score-b.score});
    return {list:out,answered:answered,papers:h.length}
  }
  return {load:load,all:all,weak:weak,unit:unit,rev:rev};
})();
