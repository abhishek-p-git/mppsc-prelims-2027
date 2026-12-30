// Real MPPSC questions placed at the end of each notes unit, newest paper first. Loads the past papers only when opened.
(function(){
  var MAP={"u1": ["hist"], "u2": ["mp-hist", "mp-culture"], "u3": ["geo"], "u4": ["mp-geo"], "u5": ["polity"], "u6": ["economy", "mp-econ"], "u7": ["science", "env"], "u8": ["current"], "u9": ["tech"], "u10": ["mp-tribe"], "csat": ["csat-quant", "csat-reason", "csat-read", "csat-decide", "csat-di"]},N={"u1": 67, "u2": 70, "u3": 58, "u4": 51, "u5": 90, "u6": 61, "u7": 62, "u8": 28, "u9": 71, "u10": 25, "csat": 79};
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function esc(s){return String(s==null?"":s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function E(en,hi){return hi&&hi!==en?L(esc(en),esc(hi)):esc(en)}
  var state=0,wait=[];
  function load(cb){if(state===2)return cb();wait.push(cb);if(state)return;state=1;var left=2;["assets/pyq-real.js","assets/pyq-csat.js"].forEach(function(f){var s=document.createElement("script");s.src=f+"?v=20261231a";s.onload=s.onerror=function(){if(--left===0){state=2;wait.forEach(function(g){g()})}};document.body.appendChild(s)})}
  [].forEach.call(document.querySelectorAll("[data-uq]"),function(b){
    var u=b.getAttribute("data-uq");if(!N[u])return;var root=document.getElementById("uq-"+u);if(!root)return;
    var d=document.createElement("details");d.className="pyqn";d.innerHTML='<summary>'+L("Real MPPSC questions on this unit ("+N[u]+"), newest first","इस इकाई पर असली एमपीपीएससी प्रश्न ("+N[u]+"), नए पहले")+'</summary><div class="pyqn-l"></div>';
    root.parentNode.insertBefore(d,root.nextSibling);
    d.addEventListener("toggle",function(){if(!d.open||d.dataset.done)return;d.dataset.done=1;var box=d.querySelector(".pyqn-l");box.innerHTML='<p class="small muted">'+L("Loading…","लोड हो रहा है…")+'</p>';
      load(function(){var h="",n=0;(window.PYQ_REAL||[]).concat(window.PYQ_CSAT||[]).slice().sort(function(a,b){return b.id<a.id?-1:1}).forEach(function(t){var yr=(t.id.match(/\d{4}/)||[""])[0];
        t.questions.forEach(function(q){var tp=q.t||t.topic;if(MAP[u].indexOf(tp)<0)return;n++;
          h+='<div class="pq1"><p><span class="pill blue">'+yr+'</span> '+E(q.q,q.qh)+'</p><ol type="a">'+q.o.map(function(o,j){return '<li>'+E(o,q.oh&&q.oh[j])+'</li>'}).join("")+'</ol><details><summary class="small">'+L("Show the answer","उत्तर देखें")+'</summary><p class="small"><b>('+"abcd"[q.a]+') '+E(q.o[q.a],q.oh&&q.oh[q.a])+'.</b> '+E(q.e,q.eh)+'</p></details></div>'})});
        box.innerHTML=h||'<p class="small">'+L("None yet.","अभी कोई नहीं।")+'</p>'})});
  });
})();
