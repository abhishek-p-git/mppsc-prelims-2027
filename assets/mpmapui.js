// MP map page: explore layers and a tap-to-locate quiz. Uses MPMAP (district shapes) and MPLAYERS.
(function(){
  var M=MPMAP,LY=MPLAYERS,NS="http://www.w3.org/2000/svg";
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function lang(){return document.documentElement.getAttribute("data-lang")||"both"}
  function nm(o){var l=lang();return l==="hi"?o.h:l==="en"?o.n:o.n+" · "+o.h}
  function xy(p){return [((p[1]-M.lon0)*M.c*M.k),((M.lat0-p[0])*M.k)]}
  var wrap=document.getElementById("mapwrap"),info=document.getElementById("mapinfo"),qbox=document.getElementById("mapquiz");
  var svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 "+M.w+" "+M.h);svg.setAttribute("class","mpsvg");svg.setAttribute("role","img");svg.setAttribute("aria-label","Map of Madhya Pradesh");
  wrap.appendChild(svg);
  function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
  var gD=el("g",{"class":"g-d"}),gR=el("g",{"class":"g-r"}),gP=el("g",{"class":"g-p"}),gL=el("g",{"class":"g-l"});
  var byName={};
  M.districts.forEach(function(d){var p=el("path",{d:d.d,"class":"dist","data-n":d.n},gD);byName[d.n]=p;p._d=d;});
  var layer="districts",quiz=null;
  function clear(g){while(g.firstChild)g.removeChild(g.firstChild)}
  function labels(){clear(gL);if(quiz)return;
    if(layer==="districts"||layer==="tribes")M.districts.forEach(function(d){var t=el("text",{x:d.c[0],y:d.c[1],"class":"dl"},gL);t.textContent=lang()==="hi"?d.h:d.n;});
  }
  function drawRivers(show){clear(gR);if(!show)return;
    LY.rivers.forEach(function(r,i){var pts=r.pts.map(xy).map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1)}).join(" L");
      el("path",{d:"M"+pts,"class":"riv"},gR);var hit=el("path",{d:"M"+pts,"class":"riv-hit","data-i":i},gR);hit._r=r;
      if(!quiz){var m=xy(r.pts[Math.floor(r.pts.length/2)]);var t=el("text",{x:m[0]+4,y:m[1]-4,"class":"rl"},gR);t.textContent=nm(r);}
    });}
  function drawPoints(list,show){clear(gP);if(!show)return;
    list.forEach(function(o,i){var c=xy(o.p);var g=el("g",{"class":"pt","data-i":i},gP);g._o=o;
      el("circle",{cx:c[0],cy:c[1],r:14,"class":"pt-hit"},g);el("circle",{cx:c[0],cy:c[1],r:6,"class":"pt-dot"},g);
      if(!quiz){var t=el("text",{x:c[0]+9,y:c[1]+4,"class":"pl"},g);t.textContent=nm(o);}
    });}
  function tint(){M.districts.forEach(function(d){byName[d.n].setAttribute("class","dist")});
    if(layer==="tribes"&&!quiz&&curTribe!=null){LY.tribes[curTribe].d.forEach(function(n){byName[n].setAttribute("class","dist tr")})}}
  var curTribe=0;
  function show(msg){if(quiz){var f=document.getElementById("qfb");if(f){f.innerHTML=msg;return}}info.innerHTML=msg}
  function render(){
    drawRivers(layer==="rivers");drawPoints(layer==="parks"?LY.parks:layer==="places"?LY.places:[],layer==="parks"||layer==="places");tint();labels();
    var tb=document.getElementById("tribebtns");tb.style.display=(layer==="tribes"&&!quiz)?"":"none";
  }
  // explore taps
  svg.addEventListener("click",function(e){
    var t=e.target;
    if(quiz){answer(t);return}
    var g=t.closest&&t.closest(".pt");
    if(g&&g._o){show('<b>'+nm(g._o)+'</b><br/>'+L(g._o.i,g._o.ih));return}
    if(t._r){show('<b>'+nm(t._r)+'</b><br/>'+L(t._r.i,t._r.ih));return}
    if(t._d){var d=t._d,tr=LY.tribes.filter(function(x){return x.d.indexOf(d.n)>=0}).map(nm);
      show('<b>'+nm(d)+'</b>'+(layer==="tribes"?'<br/>'+L("Main tribal groups: ","मुख्य जनजातियाँ: ")+(tr.length?tr.join(", "):L("none of the groups on this map","इस मानचित्र के समूहों में से कोई नहीं")):''));
      [].forEach.call(gD.querySelectorAll(".sel"),function(x){x.classList.remove("sel")});t.classList.add("sel");}
  });
  [].forEach.call(document.querySelectorAll("[data-layer]"),function(b){b.onclick=function(){
    if(quiz)return;layer=b.getAttribute("data-layer");
    [].forEach.call(document.querySelectorAll("[data-layer]"),function(x){x.classList.toggle("on",x===b)});
    show(L({districts:"Tap any district to see its name.",rivers:"Approximate river courses. Tap a river.",parks:"Tap a dot for the park or reserve.",places:"Tap a dot for the place.",tribes:"Pick a tribe to shade its main districts, or tap a district."}[layer],{districts:"नाम देखने के लिए किसी भी ज़िले पर टैप करें।",rivers:"नदियों का अनुमानित मार्ग। किसी नदी पर टैप करें।",parks:"उद्यान या रिज़र्व के लिए बिंदु पर टैप करें।",places:"स्थान के लिए बिंदु पर टैप करें।",tribes:"किसी जनजाति के मुख्य ज़िले देखने के लिए उसे चुनें, या किसी ज़िले पर टैप करें।"}[layer]));
    render();}});
  var tb=document.getElementById("tribebtns");
  LY.tribes.forEach(function(t,i){var b=document.createElement("button");b.className="chip"+(i===0?" on":"");b.innerHTML=L(t.n,t.h);b.onclick=function(){curTribe=i;[].forEach.call(tb.children,function(x){x.classList.toggle("on",x===b)});tint();show('<b>'+nm(t)+'</b><br/>'+L(t.i,t.ih))};tb.appendChild(b)});
  // zoom
  var z=1;function zoom(d){z=Math.max(1,Math.min(3,z+d));svg.style.width=(z*100)+"%";document.getElementById("zl").textContent=z+"×"}
  document.getElementById("zin").onclick=function(){zoom(1)};document.getElementById("zout").onclick=function(){zoom(-1)};
  // quiz
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
  function makeQs(kind){
    if(kind==="districts")return shuffle(M.districts.slice()).slice(0,10).map(function(d){return {k:"d",ok:[d.n],t:d}});
    if(kind==="rivers")return shuffle(LY.rivers.slice()).slice(0,8).map(function(r){return {k:"r",ok:[r.n],t:r}});
    if(kind==="parks"||kind==="places"){var l=LY[kind];return shuffle(l.slice()).slice(0,10).map(function(o){return {k:"p",ok:[o.n],t:o}})}
    if(kind==="tribes")return shuffle(LY.tribes.slice()).map(function(t){return {k:"d",ok:t.d,t:t,any:1}});
  }
  function startQuiz(){var kind=layer;quiz={kind:kind,qs:makeQs(kind),i:0,right:0,lock:false};render();ask();info.innerHTML="";
    try{var y=document.getElementById("maptools").getBoundingClientRect().top+window.scrollY-(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--navh"))||56)-6;window.scrollTo(0,Math.max(0,y))}catch(e){}
    document.getElementById("qstart").style.display="none";document.getElementById("qstop").style.display="";}
  function stopQuiz(){quiz=null;render();qbox.innerHTML="";document.getElementById("qstart").style.display="";document.getElementById("qstop").style.display="none";
    [].forEach.call(svg.querySelectorAll(".ok,.bad"),function(x){x.classList.remove("ok");x.classList.remove("bad")});show("")}
  function ask(){var q=quiz.qs[quiz.i];quiz.lock=false;
    [].forEach.call(svg.querySelectorAll(".ok,.bad,.sel"),function(x){x.classList.remove("ok");x.classList.remove("bad");x.classList.remove("sel")});
    var what=q.any?L("Tap a district where the "+q.t.n+" live","वह ज़िला टैप करें जहाँ "+q.t.h+" रहते हैं"):L("Tap "+q.t.n,q.t.h+" पर टैप करें");
    qbox.innerHTML='<div class="mq"><span class="pill blue">'+(quiz.i+1)+' / '+quiz.qs.length+'</span> <span class="pill green">✓ '+quiz.right+'</span> <b>'+what+'</b><div id="qfb" class="small"></div></div>';}
  function mark(q,good,t){
    if(q.k==="d"){q.ok.forEach(function(n){byName[n].classList.add("ok")});if(!good&&t&&t._d)t.classList.add("bad")}
    if(q.k==="p"){[].forEach.call(gP.querySelectorAll(".pt"),function(g){if(g._o===q.t)g.classList.add("ok");if(!good&&t&&t.closest&&t.closest(".pt")===g)g.classList.add("bad")})}
    if(q.k==="r"){[].forEach.call(gR.querySelectorAll(".riv-hit"),function(h){if(h._r===q.t){h.classList.add("ok");h.previousSibling.classList.add("ok")}})}
  }
  function answer(t){if(!quiz||quiz.lock)return;var q=quiz.qs[quiz.i],good=false,hitAny=false;
    if(q.k==="d"&&t._d){hitAny=true;good=q.ok.indexOf(t._d.n)>=0}
    if(q.k==="p"){var g=t.closest&&t.closest(".pt");if(g){hitAny=true;good=g._o===q.t}}
    if(q.k==="r"&&t._r){hitAny=true;good=t._r===q.t}
    if(!hitAny)return;
    quiz.lock=true;if(good)quiz.right++;mark(q,good,t);
    var got=q.k==="d"&&t._d?nm(t._d):q.k==="p"?nm(t.closest(".pt")._o):q.k==="r"?nm(t._r):"";
    show((good?'<span class="pill green">'+L("Right","सही")+'</span> ':'<span class="pill red">'+L("Not quite","सही नहीं")+'</span> '+L("You tapped ","आपने टैप किया: ")+got+'. ')+'<b>'+nm(q.t)+'</b>: '+L(q.t.i||(q.any?"":"Shown in green."),q.t.ih||(q.any?"":"हरे रंग में दिखाया गया।"))+
      ' <button class="btn" id="qnext">'+(quiz.i+1<quiz.qs.length?L("Next","अगला"):L("See score","स्कोर देखें"))+'</button>');
    document.getElementById("qnext").onclick=function(){quiz.i++;if(quiz.i<quiz.qs.length)ask();else done()};
  }
  function done(){var r=quiz.right,n=quiz.qs.length;qbox.innerHTML='<div class="mq"><b>'+L("Round over: "+r+" of "+n+" right.","राउंड पूरा: "+n+" में से "+r+" सही।")+'</b><div id="qfb" class="small"></div></div>';
    show('<button class="btn" id="qagain">'+L("Play again","फिर खेलें")+'</button>');
    document.getElementById("qagain").onclick=function(){var k=quiz.kind;quiz=null;layer=k;startQuiz()};}
  document.getElementById("qstart").onclick=startQuiz;document.getElementById("qstop").onclick=stopQuiz;
  document.addEventListener("langchange",function(){render()});
  var mo=new MutationObserver(function(){render()});mo.observe(document.documentElement,{attributes:true,attributeFilter:["data-lang"]});
  render();show(L("Tap any district to see its name.","नाम देखने के लिए किसी भी ज़िले पर टैप करें।"));
})();
