// Right or wrong: a question with one answer; say whether the answer is right. Built from the site's GS questions.
// Spaced repetition in localStorage "mppsc-tf" = {id: {b: box 0-4, due: "YYYY-MM-DD"}}: right moves a card on (back in 1, 3, 7, 21, then 45 days), wrong sends it back to tomorrow.
(function(){
  var K="mppsc-tf",GAP=[1,3,7,21,45],root=document.getElementById("tf"),chips=document.getElementById("tf-c"),stat=document.getElementById("tf-s");
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function esc(s){return String(s==null?"":s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function E(en,hi){return hi&&hi!==en?L(esc(en),esc(hi)):esc(en)}
  function S(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return {}}}
  function keep(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
  function day(n){var d=new Date();d.setDate(d.getDate()+(n||0));return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  var BAD=/\bNOT\b|\bnot\b|incorrect|wrong|false|untrue|नहीं|गलत|ग़लत|असत्य/, OPT=/^(both|all|none|neither|only|\(?[1-4a-d]\)?\s*(,|and|&|और)|[1-4a-d]\s*,)/i;
  var ALL=[],BY={},topic="all",R=null;
  function build(){
    BANK.all().forEach(function(x){
      if(/^csat/.test(x.t))return;var q=x.q;
      if(BAD.test(q.q)||BAD.test(q.qh||""))return;
      if(q.o.some(function(o){return OPT.test(o)||o.length>90}))return;
      var it={id:MB.id(q),q:q,t:x.t,real:x.real,src:x.src,srch:x.srch};ALL.push(it);BY[it.id]=it});
  }
  function pool(){return ALL.filter(function(x){return topic==="all"||x.t===topic})}
  function counts(){var s=S(),t=day(),p=pool();return {due:p.filter(function(x){return s[x.id]&&s[x.id].due<=t}).length,seen:p.filter(function(x){return s[x.id]}).length,learnt:p.filter(function(x){return s[x.id]&&s[x.id].b>=3}).length,n:p.length}}
  function drawChips(){
    var codes=Object.keys(TOPICS).filter(function(k){return ALL.some(function(x){return x.t===k})});
    chips.innerHTML=['all'].concat(codes).map(function(k){var nm=k==="all"?["All chapters","सभी अध्याय"]:TOPICS[k];return '<button class="chip'+(k===topic?' on':'')+'" data-t="'+k+'">'+L(nm[0],nm[1])+'</button>'}).join("");
    chips.querySelectorAll("button").forEach(function(b){b.onclick=function(){topic=b.dataset.t;R=null;drawChips();home()}});
  }
  function home(){
    var c=counts();
    stat.innerHTML=L(c.due+" due today · "+c.seen+" of "+c.n+" seen · "+c.learnt+" well known",c.due+" आज दोहराने हैं · "+c.n+" में से "+c.seen+" देखे · "+c.learnt+" अच्छी तरह याद");
    root.innerHTML='<div class="card"><p>'+(c.due?L("Start with the "+c.due+" cards that are due today, then new ones.","पहले आज दोहराने वाले "+c.due+" कार्ड, फिर नए।"):L("Nothing is due today in this chapter. A round of new cards is ready.","इस अध्याय में आज कुछ दोहराना नहीं है। नए कार्डों का दौर तैयार है।"))+'</p><button class="btn" id="tf-go">'+L("Start 20 cards","20 कार्ड शुरू करें")+'</button></div>';
    document.getElementById("tf-go").onclick=start;
  }
  function start(){
    var s=S(),t=day(),p=pool();
    var due=shuffle(p.filter(function(x){return s[x.id]&&s[x.id].due<=t})),fresh=shuffle(p.filter(function(x){return !s[x.id]}));
    var list=due.concat(fresh).slice(0,20);
    if(!list.length){root.innerHTML='<p>'+L("You have seen every card here and none is due. Come back tomorrow.","आप यहाँ के सभी कार्ड देख चुके हैं और कोई दोहराना बाकी नहीं। कल आएँ।")+'</p>';return}
    R={L:list.map(function(x){var q=x.q,yes=Math.random()<.5,w=yes?q.a:shuffle([0,1,2,3].filter(function(i){return i!==q.a}))[0];return {x:x,o:w,yes:w===q.a}}),i:0,ok:0,miss:[]};show();
  }
  function show(){
    var c=R.L[R.i],q=c.x.q;
    root.innerHTML='<div class="card tf-card"><p class="small muted">'+(R.i+1)+' / '+R.L.length+(c.x.real?' · '+E(c.x.src,c.x.srch):'')+'</p><p class="tf-q">'+E(q.q,q.qh)+'</p><p class="tf-a"><span class="small muted">'+L("Answer given:","दिया गया उत्तर:")+'</span> <b>'+E(q.o[c.o],q.oh&&q.oh[c.o])+'</b></p>'+
      '<div class="tf-b"><button class="btn" data-a="1">'+L("Right","सही")+'</button><button class="btn" data-a="0">'+L("Wrong","ग़लत")+'</button></div><div id="tf-r"></div></div>';
    root.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){answer(b.dataset.a==="1")}});
  }
  function answer(said){
    var c=R.L[R.i],q=c.x.q,ok=said===c.yes,s=S(),e=s[c.x.id]||{b:-1};
    if(ok){R.ok++;e.b=Math.min(4,e.b+1);e.due=day(GAP[e.b])}else{R.miss.push(c);e.b=0;e.due=day(1)}
    s[c.x.id]=e;keep(s);
    root.querySelectorAll("[data-a]").forEach(function(b){b.disabled=true;if((b.dataset.a==="1")===said)b.classList.add(ok?"ok":"no")});
    document.getElementById("tf-r").innerHTML='<p class="tf-res '+(ok?'ok':'no')+'"><b>'+(ok?L("Correct.","सही।"):L("Not quite.","ऐसा नहीं।"))+'</b> '+(c.yes?L("That answer is right.","वह उत्तर सही है।"):L("The right answer is: ","सही उत्तर है: ")+'<b>'+E(q.o[q.a],q.oh&&q.oh[q.a])+'</b>')+'</p><p class="small">'+E(q.e||"",q.eh)+'</p>'+
      '<p class="small muted">'+(ok&&GAP[e.b]>1?L("Back in "+GAP[e.b]+" days.",GAP[e.b]+" दिन बाद फिर।"):L("Back tomorrow.","कल फिर।"))+'</p><button class="btn" id="tf-n">'+(R.i+1<R.L.length?L("Next","अगला"):L("See the result","परिणाम देखें"))+'</button>';
    var n=document.getElementById("tf-n");n.onclick=next;try{n.focus({preventScroll:true})}catch(x){}
  }
  function next(){
    R.i++;if(R.i<R.L.length)return show();
    var m=R.miss;root.innerHTML='<div class="card"><p class="stat" style="font-size:34px">'+R.ok+' / '+R.L.length+'</p><p>'+L("The ones you missed come back tomorrow.","जो छूटे वे कल लौटेंगे।")+'</p><button class="btn" id="tf-again">'+L("20 more","20 और")+'</button></div>'+
      (m.length?'<h3>'+L("Read these again","इन्हें फिर पढ़ें")+'</h3>'+m.map(function(c){var q=c.x.q;return '<div class="card tf-card"><p>'+E(q.q,q.qh)+'</p><p><b>'+E(q.o[q.a],q.oh&&q.oh[q.a])+'</b></p><p class="small">'+E(q.e||"",q.eh)+'</p></div>'}).join(""):"");
    R=null;document.getElementById("tf-again").onclick=start;home2();
  }
  function home2(){var c=counts();stat.innerHTML=L(c.due+" due today · "+c.seen+" of "+c.n+" seen · "+c.learnt+" well known",c.due+" आज दोहराने हैं · "+c.n+" में से "+c.seen+" देखे · "+c.learnt+" अच्छी तरह याद")}
  window.TF_TEST={state:function(){return R}};
  root.innerHTML='<p class="small muted">'+L("Loading…","लोड हो रहा है…")+'</p>';
  BANK.load(function(){build();drawChips();home()});
})();
