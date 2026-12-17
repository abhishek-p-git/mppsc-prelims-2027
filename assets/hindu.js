(function(){
  var box=document.getElementById('eds'); if(!box) return;
  var E=(window.EDITORIALS||[]);
  function sp(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+(hi||en)+'</span>';}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  if(!E.length){
    box.innerHTML='<div class="card"><p class="muted">'+sp('No editorial summaries yet. They will appear here once Abhishek chooses where they come from.','अभी कोई संपादकीय सारांश नहीं है। अभिषेक स्रोत तय करेंगे, उसके बाद ये यहाँ दिखेंगे।')+'</p></div>';
    return;
  }
  box.innerHTML=E.map(function(e){
    var tn=(window.topicName&&e.topic)?topicName(e.topic):[e.topic||'',e.topic||''];
    return '<details><summary><span><span class="pill blue">'+esc(e.date)+'</span> '+sp(esc(e.title),esc(e.titleh))+'</span></summary>'+
      (e.topic?'<p><span class="pill">'+sp(esc(tn[0]),esc(tn[1]))+'</span></p>':'')+
      '<p>'+sp(esc(e.summary),esc(e.summaryh))+'</p>'+
      '<ul class="facts">'+(e.points||[]).map(function(p){return '<li>'+sp(esc(p[0]),esc(p[1]))+'</li>';}).join('')+'</ul>'+
      (e.src&&/^https:\/\//.test(e.src)?'<p class="small"><a href="'+esc(e.src)+'" target="_blank" rel="noopener">'+sp('Read the original','मूल पढ़ें')+'</a></p>':'')+
      '</details>';
  }).join('');
})();
