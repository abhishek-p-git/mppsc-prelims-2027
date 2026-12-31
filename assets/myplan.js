// Today's plan on the sprint page: the weakest chapters first (from saved results and the mistake book), then the sprint's own plan for the day.
(function(){
  var box=document.getElementById("today");if(!box)return;
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  var start=new Date(2026,11,24),now=new Date(),n=Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate())-start)/864e5)+1;
  if(n>45){box.innerHTML='';return}
  var day=Math.max(1,Math.min(44,n)),cb=document.getElementById("d"+day),row=cb&&cb.closest("tr");
  var W=BANK.weak(),weak=W.list.filter(function(r){return r.score!==null&&TOPICS[r.t]}),enough=W.answered>=40&&weak.length>=2,miss=0;try{miss=MB.count()}catch(e){}
  var h='<div class="card today"><p class="eyebrow">'+L("Today's plan","आज की योजना")+'</p><h2>'+(n<1?L("The sprint starts on 24 December","योजना 24 दिसंबर से शुरू"):L("Day "+day+" of 44","44 में से दिन "+day))+'</h2><ol class="td">',i=1;
  if(enough){
    weak.slice(0,3).forEach(function(r){var nm=TOPICS[r.t];h+='<li><b>'+L(nm[0],nm[1])+'</b> <span class="small muted">'+L(Math.round(r.acc*100)+"% right so far",Math.round(r.acc*100)+"% सही अब तक")+'</span><br><a class="btn" href="practice.html#t='+r.t+'">'+L("Practise 15","15 का अभ्यास")+'</a> <a class="small" href="revision.html#'+BANK.rev(r.t)+'">'+L("Revision sheet","रिवीज़न शीट")+'</a></li>'});
  }
  if(miss)h+='<li><b>'+L("Mistake book","ग़लतियों की कॉपी")+'</b> <span class="small muted">'+L(miss+(miss==1?" question waiting":" questions waiting"),miss+" प्रश्न बाकी")+'</span> <a class="small" href="mistakes.html">'+L("Open","खोलें")+'</a></li>';
  if(row){var c=row.cells,t=[1,2,3].map(function(k){return c[k]?c[k].innerHTML:""}).filter(Boolean);
    h+='<li><b>'+L(enough||miss?"Then the sprint's plan for today":"The sprint's plan for today",enough||miss?"फिर आज की योजना":"आज की योजना")+'</b><ul>'+t.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'+
      '<label class="td-c"><input type="checkbox" id="td-c"'+(cb.checked?" checked":"")+'> '+L("Day "+day+" done","दिन "+day+" पूरा")+'</label></li>'}
  h+='</ol>';
  if(!enough)h+='<p class="small muted">'+L("Your weakest chapters will show here once you have about 40 answers saved ("+W.answered+" so far). Any test, mock or chapter practice counts.","लगभग 40 उत्तर सहेजे जाने पर आपके सबसे कमज़ोर अध्याय यहाँ दिखेंगे (अब तक "+W.answered+")। कोई भी टेस्ट, मॉक या अध्याय अभ्यास गिना जाता है।")+' <a href="practice.html">'+L("Practice by chapter","अध्याय-वार अभ्यास")+'</a></p>';
  else h+='<p class="small muted">'+L("Weak chapters come from your last "+Math.min(W.papers,40)+" saved tests and quizzes and your mistake book.","कमज़ोर अध्याय आपके पिछले "+Math.min(W.papers,40)+" सहेजे टेस्ट और क्विज़ तथा ग़लतियों की कॉपी से।")+'</p>';
  if(n>=38)h+='<p class="small"><a href="lastweek.html">'+L("Last week: the topics MPPSC asks most often →","अंतिम सप्ताह: एमपीपीएससी के सबसे ज़्यादा पूछे गए विषय →")+'</a></p>';
  box.innerHTML=h+'</div>';
  var mine=document.getElementById("td-c");if(mine)mine.onchange=function(){if(cb.checked!==mine.checked)cb.click()};
  if(cb)cb.addEventListener("change",function(){if(mine)mine.checked=cb.checked});
})();
