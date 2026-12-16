// Shared: nav, theme toggle, countdown, checklists saved in this browser
(function(){
  var pages=[["index.html","Home"],["plan.html","Plan"],["schedule.html","Daily schedule"],["mp-gk.html","MP GK"],["static-gk.html","Static GK"],["current-affairs.html","Current affairs"],["csat.html","CSAT"],["expected.html","Expected topics"],["gs-tests.html","GS tests"],["mock-tests.html","CSAT mocks"]];
  var here=location.pathname.split("/").pop()||"index.html";
  var nav=document.createElement("nav");nav.className="nav";
  var links=pages.map(function(p){return '<a href="'+p[0]+'"'+(p[0]===here?' class="on"':'')+'>'+p[1]+'</a>'}).join("");
  nav.innerHTML='<div class="nav-in"><a class="brand" href="index.html">MPPSC <span>Prelims 2027</span></a><div class="links">'+links+'</div><button class="theme" id="themeBtn" aria-label="Switch light or dark">◐</button></div>';
  document.body.insertBefore(nav,document.body.firstChild);
  var saved=localStorage.getItem("theme");if(saved)document.documentElement.setAttribute("data-theme",saved);
  document.getElementById("themeBtn").onclick=function(){
    var cur=document.documentElement.getAttribute("data-theme");
    var dark=cur?cur==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
    var next=dark?"light":"dark";document.documentElement.setAttribute("data-theme",next);localStorage.setItem("theme",next);
  };
  var f=document.createElement("footer");
  f.innerHTML='MPPSC State Service Prelims 2027 · Personal study site · Exam date is tentative (MPPSC calendar, 20 Nov 2026). Always check <span>mppsc.mp.gov.in</span> for the official notice.';
  document.body.appendChild(f);
  // Countdown
  var cd=document.getElementById("countdown");
  if(cd){var target=new Date("2027-01-24T10:00:00+05:30");
    function tick(){var ms=target-new Date();if(ms<0)ms=0;var d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;
      cd.innerHTML='<div><b>'+d+'</b><span>days</span></div><div><b>'+h+'</b><span>hours</span></div><div><b>'+m+'</b><span>minutes</span></div>';}
    tick();setInterval(tick,30000);}
  // Checklists persist
  document.querySelectorAll(".check input[type=checkbox]").forEach(function(cb,i){
    var key="chk:"+here+":"+(cb.id||i);cb.checked=localStorage.getItem(key)==="1";
    var li=cb.closest("li");if(li)li.classList.toggle("done",cb.checked);
    cb.addEventListener("change",function(){localStorage.setItem(key,cb.checked?"1":"0");if(li)li.classList.toggle("done",cb.checked);});
  });
})();
