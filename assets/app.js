// Shared: nav, theme toggle, countdown, checklists saved in this browser
(function(){
  var root=document.documentElement, lang=localStorage.getItem("lang")||"both";
  root.setAttribute("data-lang",lang);
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  window.L=L;
  var pages=[["index.html","Home","होम"],["plan.html","Plan","योजना"],["schedule.html","Daily schedule","दैनिक समय-सारिणी"],["mp-gk.html","MP GK","मध्य प्रदेश जीके"],["static-gk.html","Static GK","स्थिर जीके"],["current-affairs.html","Current affairs","करेंट अफेयर्स"],["csat.html","CSAT","सीसैट"],["expected.html","Expected topics","संभावित टॉपिक"],["gs-tests.html","GS tests","सामान्य अध्ययन टेस्ट"],["mock-tests.html","CSAT mocks","सीसैट मॉक"]];
  var here=location.pathname.split("/").pop()||"index.html";
  var nav=document.createElement("nav");nav.className="nav";
  var links=pages.map(function(p){return '<a href="'+p[0]+'"'+(p[0]===here?' class="on"':'')+'>'+L(p[1],p[2])+'</a>'}).join("");
  nav.innerHTML='<div class="nav-in"><a class="brand" href="index.html">MPPSC <span>Prelims 2027</span></a><div class="links">'+links+'</div><div class="lang" role="group" aria-label="Language / भाषा"><button data-l="en">EN</button><button data-l="hi" lang="hi">हिन्दी</button><button data-l="both">EN + हिं</button></div><button class="theme" id="themeBtn" aria-label="Switch light or dark">◐</button></div>';
  document.body.insertBefore(nav,document.body.firstChild);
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
  f.innerHTML=L('MPPSC State Service Prelims 2027 · Personal study site · Exam date is tentative (MPPSC calendar, 20 Nov 2026). Always check mppsc.mp.gov.in for the official notice.','एमपीपीएससी राज्य सेवा प्रारंभिक परीक्षा 2027 · निजी अध्ययन साइट · परीक्षा तिथि संभावित है (एमपीपीएससी कैलेंडर, 20 नवंबर 2026)। आधिकारिक सूचना के लिए हमेशा mppsc.mp.gov.in देखें।');
  document.body.appendChild(f);
  // Countdown
  var cd=document.getElementById("countdown");
  if(cd){var target=new Date("2027-01-24T10:00:00+05:30");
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
