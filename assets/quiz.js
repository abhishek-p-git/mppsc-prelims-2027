// Quiz engine (each submitted test is saved to localStorage "hist" for the tracker): +3 for correct, -1 for wrong, 0 for unattempted (MPPSC 2027 pattern). English and Hindi.
// Mistake book: every wrong answer is saved in localStorage "mistakes" and stays until you answer it right.
var MB=(function(){
  var K="mistakes";
  function h(str){var x=5381;for(var i=0;i<str.length;i++)x=((x<<5)+x+str.charCodeAt(i))|0;return "m"+(x>>>0).toString(36)}
  function all(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return {}}}
  function save(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
  function id(q){return h(String(q.q)+"|"+(q.o||[]).join("|"))}
  function stat(){try{return JSON.parse(localStorage.getItem("mistakes-stat")||'{"cleared":0}')}catch(e){return {cleared:0}}}
  return {id:id,all:all,stat:stat,
    count:function(){return Object.keys(all()).length},
    wrong:function(q,src,srch,picked){var d=all(),k=id(q),now=new Date().toISOString(),m=d[k];
      if(m){m.n=(m.n||1)+1;m.last=now;m.p=picked;}else{d[k]={q:q.q,qh:q.qh,o:q.o,oh:q.oh,a:q.a,e:q.e||"",eh:q.eh||"",t:q.t||"",s:src||"",sh:srch||"",p:picked,n:1,d:now,last:now};}
      save(d);},
    right:function(q){var d=all(),k=id(q);if(d[k]){delete d[k];save(d);var st=stat();st.cleared=(st.cleared||0)+1;try{localStorage.setItem("mistakes-stat",JSON.stringify(st))}catch(e){}return true}return false},
    remove:function(k){var d=all();delete d[k];save(d)},
    clear:function(){save({})}
  };
})();
function runQuizPage(TESTS, rootId, opts){
  opts=opts||{};
  var root=document.getElementById(rootId), timerId=null;
  function key(t){return "best:"+t.id}
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function L(en,hi){return hi?'<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>':en}
  function E(en,hi){return L(esc(en),hi&&hi!==en?esc(hi):null)}
  function both(en,hi){var l=document.documentElement.getAttribute("data-lang");return l==="hi"?hi:l==="en"?en:en+"\n"+hi}
  function picker(){
    clearInterval(timerId);
    var h='<div class="picker">';
    TESTS.forEach(function(t,i){
      var best=localStorage.getItem(key(t));
      h+='<div class="card"><span class="pill blue">'+t.questions.length+' '+L("questions","प्रश्न")+' · '+t.minutes+' '+L("min","मिनट")+'</span>'+(best?'<span class="pill green">'+L("Best","सर्वश्रेष्ठ")+': '+best+'</span>':'')+
         '<h3 style="margin-top:8px">'+E(t.title,t.titleh)+'</h3><p class="muted small">'+E(t.desc,t.desch)+'</p>'+
         '<button class="btn" data-i="'+i+'">'+L("Start test","टेस्ट शुरू करें")+'</button> <button class="btn ghost" data-p="'+i+'">'+L("Practise (instant answers)","अभ्यास (तुरंत उत्तर)")+'</button></div>';
    });
    root.innerHTML=h+'</div>';
    root.querySelectorAll("[data-i]").forEach(function(b){b.onclick=function(){start(TESTS[+b.dataset.i],false)}});
    root.querySelectorAll("[data-p]").forEach(function(b){b.onclick=function(){start(TESTS[+b.dataset.p],true)}});
  }
  function start(t,practice){
    var ans={}, left=t.minutes*60, done=false;
    var h='<div class="quiz-bar"><b>'+E(t.title,t.titleh)+'</b><span class="timer" id="tm"></span><span id="cnt" class="small muted"></span>'+
      '<span><button class="btn ghost" id="back">'+L("All tests","सभी टेस्ट")+'</button> '+'<button class="btn" id="sub">'+(practice?L("Finish and save","समाप्त कर सहेजें"):L("Submit","जमा करें"))+'</button>'+'</span></div><div id="qs"></div><div id="res"></div>';
    root.innerHTML=h;
    var qs=document.getElementById("qs"), out="";
    t.questions.forEach(function(q,i){
      out+='<div class="q" id="q'+i+'"><div class="qn">'+L("Question "+(i+1),"प्रश्न "+(i+1))+'</div><div class="qt">'+E(q.q,q.qh)+'</div>';
      q.o.forEach(function(o,j){out+='<label class="opt" id="o'+i+'_'+j+'"><input type="radio" name="r'+i+'" value="'+j+'"><span>('+"abcd"[j]+') '+E(o,q.oh&&q.oh[j]!==o?q.oh[j]:null)+'</span></label>'});
      out+='<div class="exp"><b>'+L("Answer","उत्तर")+': ('+"abcd"[q.a]+')</b> '+E(q.e||"",q.eh)+'</div></div>';
    });
    qs.innerHTML=out;
    function count(){document.getElementById("cnt").innerHTML=Object.keys(ans).length+"/"+t.questions.length+" "+L("answered","हल किए")}
    count();
    qs.querySelectorAll("input[type=radio]").forEach(function(r){r.onchange=function(){
      if(done)return; var i=+r.name.slice(1); ans[i]=+r.value; count();
      if(practice){mark(i); qs.querySelectorAll('input[name=r'+i+']').forEach(function(x){x.disabled=true}); book(i);}
    }});
    var booked={};
    function book(i){if(booked[i]||ans[i]===undefined)return;booked[i]=1;var q=t.questions[i];
      try{if(ans[i]===q.a){if(MB.right(q)&&opts.onCleared)opts.onCleared(q)}else MB.wrong(q,t.title,t.titleh,ans[i]);}catch(e){}}
    function mark(i){var q=t.questions[i],el=document.getElementById("q"+i);el.classList.add("revealed");
      document.getElementById("o"+i+"_"+q.a).classList.add("correct");
      if(ans[i]!==undefined&&ans[i]!==q.a)document.getElementById("o"+i+"_"+ans[i]).classList.add("wrong");}
    document.getElementById("back").onclick=function(){if(done||confirm(both("Leave this test? Your answers will be lost.","टेस्ट छोड़ें? आपके उत्तर मिट जाएँगे।")))picker()};
    var tm=document.getElementById("tm");
    function tick(){if(practice){tm.innerHTML=L("Practice","अभ्यास");return}var m=Math.floor(left/60),s=left%60;tm.textContent=m+":"+(s<10?"0":"")+s;if(left<=0){submit();return}left--;}
    tick(); if(!practice)timerId=setInterval(tick,1000);
    document.getElementById("sub").onclick=function(){if(practice||confirm(both("Submit the test now?","टेस्ट अभी जमा करें?")))submit()};
    function topicTable(tp){
      if(!tp)return "";var ks=Object.keys(tp);if(ks.length<2)return "";
      var T=(typeof TOPICS!=="undefined")?TOPICS:{};
      ks.sort(function(a,b){var x=tp[a],y=tp[b];return (x[0]/x[2])-(y[0]/y[2])||(y[2]-x[2])});
      var rows=ks.map(function(k,i){var v=tp[k],nm=T[k]||[k,k],wr=v[1]-v[0],net=3*v[0]-wr,acc=v[1]?Math.round(v[0]/v[1]*100):0,weak=i<3&&v[0]<v[2];
        return '<tr'+(weak?' class="weak"':'')+'><td>'+L(esc(nm[0]),esc(nm[1]))+(weak?' <span class="pill red">'+L("Revise","दोहराएँ")+'</span>':'')+'</td><td>'+v[0]+' / '+v[2]+'</td><td>'+(v[2]-v[1])+'</td><td>'+acc+'%</td><td>'+(net>0?'+':'')+net+'</td></tr>'}).join("");
      return '<h3 style="margin-top:22px">'+L("Topic-wise result, weakest first","विषय-वार परिणाम, सबसे कमज़ोर पहले")+'</h3><div class="table-wrap"><table class="tbl"><thead><tr><th>'+L("Topic","विषय")+'</th><th>'+L("Right / asked","सही / पूछे")+'</th><th>'+L("Skipped","छोड़े")+'</th><th>'+L("Accuracy","सटीकता")+'</th><th>'+L("Marks","अंक")+'</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
        '<p class="small muted">'+L("Start your next revision with the topics marked Revise. The revision sheets page has one page for each.","अगला रिवीज़न “दोहराएँ” वाले विषयों से शुरू करें। रिवीज़न शीट पेज पर हर विषय का एक पेज है।")+' <a href="revision.html">'+L("Open revision sheets","रिवीज़न शीट खोलें")+'</a></p>';
    }
    function submit(){
      if(done)return; done=true; clearInterval(timerId);
      var c=0,w=0; t.questions.forEach(function(q,i){if(ans[i]===undefined)return; if(ans[i]===q.a)c++; else w++; });
      t.questions.forEach(function(q,i){mark(i);book(i)});
      qs.querySelectorAll("input").forEach(function(x){x.disabled=true});
      var n=t.questions.length, score=3*c-w, max=3*n, pct=Math.round(score/max*1000)/10;
      var best=parseInt(localStorage.getItem(key(t)),10); if(isNaN(best))best=-1e9; if(score>best)localStorage.setItem(key(t),score+"/"+max);
      var accuracy=(c+w)?Math.round(c/(c+w)*100):0;
      try{var tp={};t.questions.forEach(function(q,i){var k=q.t||t.topic||"other";if(!tp[k])tp[k]=[0,0,0];tp[k][2]++;if(ans[i]!==undefined){tp[k][1]++;if(ans[i]===q.a)tp[k][0]++;}});
        if(!opts.noHist){var hist=JSON.parse(localStorage.getItem("hist")||"[]");
        hist.push({id:t.id,ti:t.title,th:t.titleh||"",d:new Date().toISOString(),s:score,m:max,c:c,w:w,n:n,p:practice?1:0,tp:tp});
        if(hist.length>600)hist=hist.slice(-600);localStorage.setItem("hist",JSON.stringify(hist));}}catch(e){}
      if(opts.onSubmit)try{opts.onSubmit()}catch(e){}
      var verdict=pct>=40?'<span class="pill green">'+L("Above the 40% qualifying line","40% क्वालिफाइंग रेखा से ऊपर")+'</span>':'<span class="pill red">'+L("Below the 40% qualifying line","40% क्वालिफाइंग रेखा से नीचे")+'</span>';
      var isCsat=/csat|gat|aptitude/i.test((t.id||"")+" "+(t.title||""));
      if(!isCsat)verdict+=' '+(pct>=75?'<span class="pill green">'+L("At or above the UR target of 75%","अनारक्षित लक्ष्य 75% या उससे ऊपर")+'</span>':'<span class="pill orange">'+L("Below the UR target of 75%","अनारक्षित लक्ष्य 75% से नीचे")+'</span>')+'<p class="small muted" style="margin-top:6px">'+L("The 75% target (225 of 300) is an estimate based on past unreserved cut-offs, not an official figure.","75% लक्ष्य (300 में 225) पिछले अनारक्षित कट-ऑफ़ पर आधारित अनुमान है, आधिकारिक आँकड़ा नहीं।")+' <a href="exam-updates.html#cutoff">'+L("Cut-offs","कट-ऑफ़")+'</a></p>';
      document.getElementById("sub").disabled=true;
      document.getElementById("res").innerHTML='<div class="card result" style="margin-top:20px"><p class="eyebrow">'+L("Your result","आपका परिणाम")+'</p><div class="stat">'+score+' / '+max+'</div><p class="muted">'+pct+'%</p>'+verdict+
        '<div class="stats" style="margin-top:16px"><div class="card"><div class="stat" style="font-size:32px;color:var(--green)">'+c+'</div><span class="small">'+L("Correct","सही")+' (+'+(3*c)+')</span></div><div class="card"><div class="stat" style="font-size:32px;color:var(--red)">'+w+'</div><span class="small">'+L("Wrong","गलत")+' (−'+w+')</span></div><div class="card"><div class="stat" style="font-size:32px">'+(n-c-w)+'</div><span class="small">'+L("Skipped","छोड़े")+' (0)</span></div><div class="card"><div class="stat" style="font-size:32px">'+accuracy+'%</div><span class="small">'+L("Accuracy","सटीकता")+'</span></div></div>'+
        topicTable(tp)+(w?'<p class="small" style="margin-top:14px">'+L("Your "+w+" wrong answers are saved in your mistake book. They come back there until you get each one right.","आपके "+w+" ग़लत उत्तर आपकी ग़लतियों की कॉपी में सहेजे गए हैं। हर एक सही होने तक वे वहाँ लौटते रहेंगे।")+' <a href="mistakes.html">'+L("Open mistake book","ग़लतियों की कॉपी खोलें")+'</a></p>':'')+
        '<p class="small muted" style="margin-top:14px">'+L("Rule of thumb under −1 marking: if you can cut one option, guessing is worth it on average (3 × 1/3 − 1 × 2/3 = +0.33). With zero idea, a pure guess averages 0, so skip.","−1 अंकन में मोटा नियम: एक विकल्प काट सकें तो अनुमान औसतन फायदेमंद है (3 × 1/3 − 1 × 2/3 = +0.33)। बिल्कुल पता न हो तो अंधा अनुमान औसतन 0 देता है, इसलिए छोड़ दें।")+'</p><button class="btn" onclick="scrollTo(0,0)">'+L("Review answers above","ऊपर उत्तर देखें")+'</button></div>';
      document.getElementById("res").scrollIntoView({behavior:"smooth"});
    }
  }
  if(opts.onlyStart&&TESTS.length===1){picker();}else picker();
}
