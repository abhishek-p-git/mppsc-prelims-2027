// Shared: nav, theme toggle, countdown, checklists saved in this browser
(function(){
  var root=document.documentElement, lang=localStorage.getItem("lang")||"both";
  root.setAttribute("data-lang",lang);
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  window.L=L;
  var groups=[
    ["study","Study","पढ़ाई",[["search.html","Search the site","साइट में खोजें"],["plan.html","Plan","योजना"],["sprint.html","Revision sprint and today's plan","रिवीज़न योजना और आज की योजना"],["lastweek.html","Last week: most asked topics","अंतिम सप्ताह: सबसे ज़्यादा पूछे गए"],["revision.html","Revision sheets","रिवीज़न शीट"],["notes.html","Syllabus notes","पाठ्यक्रम नोट्स"],["facts.html","Fact bank","तथ्य बैंक"],["gk-oneliners.html","Static GK one-liners","स्थिर जीके एक-पंक्ति"],["schedule.html","Daily schedule","दैनिक समय-सारिणी"],["mp-gk.html","MP GK","मध्य प्रदेश जीके"],["mp-deep.html","MP in depth","म.प्र. विस्तार से"],["atlas.html","Map atlas: MP, India, world","मानचित्र एटलस: म.प्र., भारत, विश्व"],["maps.html","MP district map quiz","म.प्र. ज़िला मानचित्र क्विज़"],["schemes.html","Government schemes","सरकारी योजनाएँ"],["static-gk.html","Static GK","स्थिर जीके"],["ncert.html","NCERT notes","एनसीईआरटी नोट्स"],["csat.html","CSAT tricks","सीसैट ट्रिक्स"],["expected.html","Expected topics","संभावित टॉपिक"],["flashcards.html","Flashcards","फ्लैशकार्ड"]]],
    ["practice","Practice","अभ्यास",[["daily.html","Daily quiz and tracker","दैनिक क्विज़ और ट्रैकर"],["gs-tests.html","GS tests","सामान्य अध्ययन टेस्ट"],["mock-tests.html","CSAT mocks","सीसैट मॉक"],["full-mocks.html","Full-length mocks","पूर्ण मॉक टेस्ट"],["past-papers.html","Past papers","पिछले प्रश्नपत्र"],["practice.html","Practice by chapter","अध्याय-वार अभ्यास"],["truefalse.html","Right or wrong","सही या ग़लत"],["csat-drills.html","CSAT topic drills","सीसैट विषय-वार अभ्यास"],["mistakes.html","Mistake book","ग़लतियों की कॉपी"],["backup.html","Back up progress","प्रगति का बैकअप"]]],
    ["news","News","समाचार",[["current-affairs.html","Current affairs","करेंट अफेयर्स"],["mp-2026.html","MP 2026 in review","म.प्र. 2026 की समीक्षा"],["ca-oneliners.html","Current affairs one-liners","करेंट अफेयर्स एक-पंक्ति"],["weekly.html","Weekly current affairs and quiz","साप्ताहिक करेंट अफेयर्स और क्विज़"],["exam-updates.html","Exam updates","परीक्षा अपडेट"],["hindu.html","The Hindu and editorials","द हिंदू और संपादकीय"]]]
  ];
  var here=location.pathname.split("/").pop()||"index.html";
  var nav=document.createElement("nav");nav.className="nav";
  var links='<a href="index.html"'+(here==="index.html"?' class="on"':'')+'>'+L("Home","होम")+'</a>'+
    '<a href="daily.html"'+(here==="daily.html"?' class="on"':'')+'>'+L("Daily quiz","दैनिक क्विज़")+'</a>'+
    groups.map(function(g){var on=g[3].some(function(p){return p[0]===here});return '<button class="grp'+(on?' on':'')+'" data-g="'+g[0]+'" aria-expanded="false">'+L(g[1],g[2])+' <span aria-hidden="true">▾</span></button>'}).join("");
  var panels=groups.map(function(g){return '<div class="menu" id="menu-'+g[0]+'" hidden><div class="menu-in">'+g[3].map(function(p){return '<a href="'+p[0]+'"'+(p[0]===here?' class="on"':'')+'>'+L(p[1],p[2])+'</a>'}).join("")+'</div></div>'}).join("");
  nav.innerHTML='<div class="nav-in"><a class="brand" href="index.html">MPPSC <span>Prelims 2027</span></a><div class="links">'+links+'</div><div class="lang" role="group" aria-label="Language / भाषा"><button data-l="en">EN</button><button data-l="hi" lang="hi">हिन्दी</button><button data-l="both">EN + हिं</button></div><button class="theme" id="themeBtn" aria-label="Switch light or dark">◐</button></div>'+panels;
  document.body.insertBefore(nav,document.body.firstChild);
  /* Keep --navh equal to the header's real height (it is taller on phones and in Hindi), so sticky bars sit just under it. */
  (function(){function setH(){document.documentElement.style.setProperty("--navh",nav.offsetHeight+"px");}
    setH();window.addEventListener("resize",setH);window.addEventListener("load",setH);
    if(window.ResizeObserver)new ResizeObserver(setH).observe(nav);})();
  nav.querySelectorAll(".grp").forEach(function(b){b.onclick=function(e){e.stopPropagation();var m=document.getElementById("menu-"+b.dataset.g),open=m.hidden;
    nav.querySelectorAll(".menu").forEach(function(x){x.hidden=true});nav.querySelectorAll(".grp").forEach(function(x){x.setAttribute("aria-expanded","false")});
    if(open){m.hidden=false;b.setAttribute("aria-expanded","true")}}});
  document.addEventListener("click",function(e){if(!nav.contains(e.target)){nav.querySelectorAll(".menu").forEach(function(x){x.hidden=true});nav.querySelectorAll(".grp").forEach(function(x){x.setAttribute("aria-expanded","false")})}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")nav.querySelectorAll(".menu").forEach(function(x){x.hidden=true})});
  nav.querySelectorAll(".lang button").forEach(function(b){
    b.classList.toggle("on",b.dataset.l===lang);
    b.onclick=function(){lang=b.dataset.l;root.setAttribute("data-lang",lang);localStorage.setItem("lang",lang);
      nav.querySelectorAll(".lang button").forEach(function(x){x.classList.toggle("on",x===b)})};
  });
  var saved=localStorage.getItem("theme");if(saved)document.documentElement.setAttribute("data-theme",saved);
  document.getElementById("themeBtn").onclick=function(){
    var cur=document.documentElement.getAttribute("data-theme");
    var dark=cur?cur==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
    var next=dark?"light":"dark";document.documentElement.setAttribute("data-theme",next);localStorage.setItem("theme",next);
  };
  var f=document.createElement("footer");
  f.innerHTML=L('MPPSC State Service Prelims 2027 · Personal study site · Prelims on Sunday 7 February 2027 (Advertisement 15/2026, as reported on 24 Dec 2026). Always check mppsc.mp.gov.in for the official notice.','एमपीपीएससी राज्य सेवा प्रारंभिक परीक्षा 2027 · निजी अध्ययन साइट · प्रारंभिक परीक्षा रविवार 7 फ़रवरी 2027 (विज्ञापन 15/2026, 24 दिसंबर 2026 की रिपोर्टों के अनुसार)। आधिकारिक सूचना के लिए हमेशा mppsc.mp.gov.in देखें।');
  document.body.appendChild(f);
  // Countdown
  var cd=document.getElementById("countdown");
  if(cd){var target=new Date("2027-02-07T10:30:00+05:30");
    function tick(){var ms=target-new Date();if(ms<0)ms=0;var d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;
      cd.innerHTML='<div><b>'+d+'</b><span>'+L("days","दिन")+'</span></div><div><b>'+h+'</b><span>'+L("hours","घंटे")+'</span></div><div><b>'+m+'</b><span>'+L("minutes","मिनट")+'</span></div>';}
    tick();setInterval(tick,30000);}
  // Checklists persist
  document.querySelectorAll(".check input[type=checkbox]").forEach(function(cb,i){
    var key="chk:"+here+":"+(cb.id||i);cb.checked=localStorage.getItem(key)==="1";
    var li=cb.closest("li");if(li)li.classList.toggle("done",cb.checked);
    cb.addEventListener("change",function(){localStorage.setItem(key,cb.checked?"1":"0");if(li)li.classList.toggle("done",cb.checked);});
  });
})();

/* Filter bar: a Filters button opens the subject chips. Open by default on wide screens, closed on phones;
   on a phone, picking a chip closes the panel and jumps to the top of the list. */
(function(){
  var bar=document.querySelector(".fbar"); if(!bar)return;
  var tog=bar.querySelector(".ftog"),panel=bar.querySelector(".fpanel"),sel=bar.querySelector(".fsel"); if(!tog||!panel)return;
  var narrow=window.matchMedia?window.matchMedia("(max-width: 760px)"):{matches:false};
  function setOpen(o){if(o)panel.removeAttribute("hidden");else panel.setAttribute("hidden","");tog.setAttribute("aria-expanded",o?"true":"false");}
  setOpen(false);
  tog.addEventListener("click",function(){setOpen(panel.hasAttribute("hidden"));});
  function navh(){return parseInt(getComputedStyle(document.documentElement).getPropertyValue("--navh"))||56;}
  function label(){var on=bar.querySelector(".chip.on");if(!sel)return;
    if(!on||on.dataset.s==="all"){sel.innerHTML="";return;}
    var c=on.cloneNode(true);[].forEach.call(c.querySelectorAll(".muted"),function(x){x.remove();});sel.innerHTML=": "+c.innerHTML;}
  function toList(){var first=document.querySelector(".fsec:not(.hide)")||document.querySelector(".facts-l");if(!first)return;
    var y=first.getBoundingClientRect().top+window.scrollY-bar.offsetHeight-navh()-8;
    window.scrollTo(0,Math.max(0,y));}
  [].forEach.call(bar.querySelectorAll(".chip"),function(c){c.addEventListener("click",function(){label();setOpen(false);toList();});});
  label();
})();
if("serviceWorker" in navigator&&location.protocol==="https:"){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}
