// Flashcard deck: tap to flip, mark Know it / Again. Progress saved in localStorage "flash".
(function(){
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  var root=document.getElementById("cards"); if(!root)return;
  var known={}; try{known=JSON.parse(localStorage.getItem("flash")||"{}")}catch(e){}
  var deck="all", hideKnown=true, order=[], pos=0, flipped=false;
  var all=CARDS.map(function(c,i){return {id:c[0]+i,d:c[0],fe:c[1],fh:c[2],be:c[3],bh:c[4]}});
  function save(){localStorage.setItem("flash",JSON.stringify(known))}
  function inDeck(c){return deck==="all"||c.d===deck}
  function build(shuffle){
    order=all.filter(function(c){return inDeck(c)&&(!hideKnown||!known[c.id])});
    if(shuffle)for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=order[i];order[i]=order[j];order[j]=t}
    pos=0;flipped=false;draw();
  }
  function draw(){
    var total=all.filter(inDeck).length, k=all.filter(function(c){return inDeck(c)&&known[c.id]}).length;
    var h='<div class="row-btns"><div class="seg" role="group">'+
      '<button data-d="all" class="'+(deck==="all"?"on":"")+'">'+L("All","सभी")+'</button>'+
      '<button data-d="mp" class="'+(deck==="mp"?"on":"")+'">'+L("MP GK","म.प्र. सामान्य ज्ञान")+'</button>'+
      '<button data-d="st" class="'+(deck==="st"?"on":"")+'">'+L("Static GK","स्थिर सामान्य ज्ञान")+'</button></div></div>';
    h+='<p class="small muted" style="text-align:center">'+L("Known","याद")+': '+k+' / '+total+' &nbsp;·&nbsp; '+L("Left in this round","इस दौर में बाकी")+': '+Math.max(0,order.length-pos)+'</p>';
    h+='<div class="bar" style="max-width:420px;margin:0 auto 16px"><i class="hi2" style="width:'+(total?Math.round(k/total*100):0)+'%"></i></div>';
    if(pos>=order.length){
      h+='<div class="card flash"><div class="front">'+(order.length?L("Round finished.","यह दौर पूरा हुआ।"):L("You know every card in this deck.","आपको इस डेक के सभी कार्ड याद हैं।"))+'</div><div class="back">'+L("Shuffle for a new round, or show known cards too.","नए दौर के लिए फेंटें, या याद कार्ड भी दिखाएँ।")+'</div></div>';
    } else {
      var c=order[pos];
      h+='<div class="card flash" id="fc" tabindex="0" role="button" aria-label="Flip card"><span class="pill '+(c.d==="mp"?"orange":"blue")+'">'+(c.d==="mp"?L("MP GK","म.प्र."):L("Static GK","स्थिर"))+'</span><div class="front" style="margin-top:12px">'+L(c.fe,c.fh)+'</div>'+
        '<div class="back"'+(flipped?'':' hidden')+'>'+L(c.be,c.bh)+'</div>'+(flipped?'':'<p class="small muted" style="margin-top:14px">'+L("Tap to see the answer","उत्तर देखने के लिए टैप करें")+'</p>')+'</div>';
      h+='<div class="row-btns"><button class="btn ghost" id="again">'+L("Again","फिर से")+'</button><button class="btn" id="know">'+L("I know it","याद है")+'</button></div>';
    }
    h+='<div class="row-btns"><button class="btn ghost" id="shuf">'+L("Shuffle","फेंटें")+'</button><button class="btn ghost" id="hk">'+(hideKnown?L("Show known cards too","याद कार्ड भी दिखाएँ"):L("Hide known cards","याद कार्ड छिपाएँ"))+'</button><button class="btn ghost" id="rst">'+L("Reset progress","प्रगति मिटाएँ")+'</button></div>';
    root.innerHTML=h;
    root.querySelectorAll("[data-d]").forEach(function(b){b.onclick=function(){deck=b.dataset.d;build(true)}});
    var fc=document.getElementById("fc"); if(fc){fc.onclick=function(){flipped=!flipped;draw()};fc.onkeydown=function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();flipped=!flipped;draw()}}}
    var kn=document.getElementById("know"); if(kn)kn.onclick=function(){known[order[pos].id]=1;save();pos++;flipped=false;draw()};
    var ag=document.getElementById("again"); if(ag)ag.onclick=function(){var c=order[pos];order.push(c);pos++;flipped=false;draw()};
    document.getElementById("shuf").onclick=function(){build(true)};
    document.getElementById("hk").onclick=function(){hideKnown=!hideKnown;build(true)};
    document.getElementById("rst").onclick=function(){var l=document.documentElement.getAttribute("data-lang");if(confirm(l==="hi"?"सभी कार्डों की प्रगति मिटाएँ?":"Reset progress on all cards?")){known={};save();build(true)}};
  }
  build(true);
})();
