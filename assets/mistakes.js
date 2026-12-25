// Mistake book page: lists saved wrong answers from localStorage "mistakes" and runs them as a practice set.
(function(){
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function E(en,hi){return hi&&hi!==en?L(esc(en),esc(hi)):esc(en)}
  var T=(typeof TOPICS!=="undefined")?TOPICS:{};
  function tn(k){var n=T[k];return n?L(esc(n[0]),esc(n[1])):L("Other","अन्य")}
  var sum=document.getElementById("mb-sum"),list=document.getElementById("mb-list"),quiz=document.getElementById("quiz");
  function entries(){var d=MB.all();return Object.keys(d).map(function(k){var m=d[k];m.k=k;return m}).sort(function(a,b){return (b.n||1)-(a.n||1)||(b.last>a.last?1:-1)})}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
  function practise(topic){
    var es=entries().filter(function(m){return !topic||m.t===topic});
    if(!es.length)return;
    var qs=shuffle(es).slice(0,25).map(function(m){return {q:m.q,qh:m.qh,o:m.o,oh:m.oh,a:m.a,e:m.e,eh:m.eh,t:m.t}});
    var test={id:"mistakes",title:"Mistake book practice",titleh:"ग़लतियों की कॉपी अभ्यास",desc:qs.length+" saved questions, instant answers.",desch:qs.length+" सहेजे प्रश्न, तुरंत उत्तर।",minutes:qs.length,questions:qs};
    sum.innerHTML="";list.innerHTML="";
    runQuizPage([test],"quiz",{noHist:true});
    var b=quiz.querySelector("[data-p]"); if(b)b.click();
    var back=document.getElementById("back"); if(back)back.onclick=function(){render()};
    window.scrollTo(0,0);
  }
  function render(){
    quiz.innerHTML="";
    var es=entries(),st=MB.stat(),cleared=st.cleared||0;
    var by={};es.forEach(function(m){var k=m.t||"other";by[k]=(by[k]||0)+1});
    var h='<div class="stats"><div class="card"><div class="stat">'+es.length+'</div><span class="small">'+L("Saved to practise","अभ्यास के लिए सहेजे")+'</span></div><div class="card"><div class="stat" style="color:var(--green)">'+cleared+'</div><span class="small">'+L("Cleared by a right answer","सही उत्तर से हटाए गए")+'</span></div></div>';
    if(!es.length){
      h+='<div class="card" style="margin-top:16px"><p>'+L("Your mistake book is empty. Take any test and the questions you get wrong will appear here.","आपकी ग़लतियों की कॉपी ख़ाली है। कोई भी टेस्ट दें, जो प्रश्न ग़लत होंगे वे यहाँ दिखेंगे।")+'</p><p><a class="btn" href="daily.html">'+L("Today's daily quiz","आज का दैनिक क्विज़")+'</a> <a class="btn ghost" href="full-mocks.html">'+L("Full mocks","पूर्ण मॉक")+'</a></p></div>';
      sum.innerHTML=h;list.innerHTML="";return;
    }
    h+='<div class="card" style="margin-top:16px"><p><button class="btn" data-pr="">'+L("Practise my mistakes","मेरी ग़लतियों का अभ्यास करें")+'</button> <span class="small muted">'+L("Up to 25 at a time, instant answers.","एक बार में अधिकतम 25, तुरंत उत्तर।")+'</span></p><p class="small" style="margin:10px 0 6px">'+L("Or practise one topic:","या एक विषय का अभ्यास करें:")+'</p><div class="chips">';
    Object.keys(by).sort(function(a,b){return by[b]-by[a]}).forEach(function(k){h+='<button class="chip" data-pr="'+esc(k==="other"?"":k)+'">'+tn(k)+' <span class="muted">'+by[k]+'</span></button>'});
    h+='</div></div>';
    sum.innerHTML=h;
    sum.querySelectorAll("[data-pr]").forEach(function(b){b.onclick=function(){practise(b.getAttribute("data-pr"))}});
    var o='<h2 style="margin-top:26px">'+L("Saved questions","सहेजे प्रश्न")+'</h2><p class="small muted">'+L("Most-missed first. Your last pick is in red, the right answer in green.","सबसे ज़्यादा ग़लत पहले। आपका पिछला चुना उत्तर लाल, सही उत्तर हरा।")+'</p>';
    es.forEach(function(m){
      o+='<div class="q revealed"><div class="qn">'+tn(m.t)+(m.n>1?' · <span class="pill red">'+L("Missed "+m.n+" times",m.n+" बार ग़लत")+'</span>':'')+' · <span class="muted small">'+E(m.s,m.sh)+'</span></div><div class="qt">'+E(m.q,m.qh)+'</div>';
      (m.o||[]).forEach(function(op,j){var cls=j===m.a?" correct":(j===m.p?" wrong":"");o+='<div class="opt'+cls+'"><span>('+"abcd"[j]+') '+E(op,m.oh&&m.oh[j])+'</span></div>'});
      o+='<div class="exp" style="display:block"><b>'+L("Answer","उत्तर")+': ('+"abcd"[m.a]+')</b> '+E(m.e,m.eh)+'</div><p style="margin-top:8px"><button class="btn ghost" data-rm="'+m.k+'">'+L("I know this now, remove","अब याद है, हटाएँ")+'</button></p></div>';
    });
    o+='<p style="margin-top:20px"><button class="btn ghost" id="mb-clear">'+L("Empty the mistake book","ग़लतियों की कॉपी ख़ाली करें")+'</button></p>';
    list.innerHTML=o;
    list.querySelectorAll("[data-rm]").forEach(function(b){b.onclick=function(){MB.remove(b.getAttribute("data-rm"));render()}});
    document.getElementById("mb-clear").onclick=function(){var l=document.documentElement.getAttribute("data-lang");
      if(confirm(l==="hi"?"सभी सहेजे प्रश्न हटाएँ? यह वापस नहीं होगा।":"Remove every saved question? This can't be undone.")){MB.clear();render()}};
  }
  render();
})();
