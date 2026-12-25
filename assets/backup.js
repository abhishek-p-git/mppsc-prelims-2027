// Progress backup: export and restore everything this site keeps in localStorage on this device.
(function(){
  function L(en,hi){return '<span class="en" lang="en">'+en+'</span><span class="hi" lang="hi">'+hi+'</span>'}
  function dump(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o}
  function stamp(){var d=new Date();function p(n){return(n<10?"0":"")+n}return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())}
  function payload(){return JSON.stringify({site:"mppsc-prelims-2027",saved:new Date().toISOString(),data:dump()})}
  var box=document.getElementById("bk");if(!box)return;
  var n=localStorage.length,hist=[];try{hist=JSON.parse(localStorage.getItem("hist")||"[]")}catch(e){}
  var mist=0;try{mist=Object.keys(JSON.parse(localStorage.getItem("mistakes")||"{}")).length}catch(e){}
  document.getElementById("bk-sum").innerHTML=L("On this device: "+n+" saved items, "+hist.length+" test results, "+mist+" questions in the mistake book.","इस डिवाइस पर: "+n+" सहेजी गई चीज़ें, "+hist.length+" टेस्ट परिणाम, ग़लतियों की कॉपी में "+mist+" प्रश्न।");
  var msg=document.getElementById("bk-msg");
  function say(en,hi,ok){msg.innerHTML='<span class="pill '+(ok?'green':'red')+'">'+L(en,hi)+'</span>'}
  document.getElementById("bk-dl").onclick=function(){
    var b=new Blob([payload()],{type:"application/json"}),a=document.createElement("a");
    a.href=URL.createObjectURL(b);a.download="mppsc-progress-"+stamp()+".json";document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);
    say("Backup file saved. Keep it in Files, Drive or email.","बैकअप फ़ाइल सहेजी गई। इसे फ़ाइल्स, ड्राइव या ईमेल में रखें।",true)};
  document.getElementById("bk-copy").onclick=function(){
    var t=document.getElementById("bk-text");t.value=payload();t.select();
    var done=function(){say("Backup text copied. Paste it into Notes or a message to yourself.","बैकअप टेक्स्ट कॉपी हुआ। इसे नोट्स या अपने आप को भेजे संदेश में पेस्ट करें।",true)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).then(done,function(){document.execCommand("copy");done()});else{document.execCommand("copy");done()}};
  function restore(text){
    var j;try{j=JSON.parse(text)}catch(e){return say("That is not a backup from this site.","यह इस साइट का बैकअप नहीं है।",false)}
    if(!j||j.site!=="mppsc-prelims-2027"||typeof j.data!=="object")return say("That is not a backup from this site.","यह इस साइट का बैकअप नहीं है।",false);
    if(!confirm("Restore progress saved on "+String(j.saved).slice(0,10)+"? It replaces the same items on this device."))return;
    var c=0;Object.keys(j.data).forEach(function(k){if(typeof j.data[k]==="string"){localStorage.setItem(k,j.data[k]);c++}});
    say("Restored "+c+" items. Reloading…",c+" चीज़ें बहाल हुईं। पेज दोबारा खुल रहा है…",true);setTimeout(function(){location.reload()},1200)}
  document.getElementById("bk-file").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){restore(r.result)};r.readAsText(f)};
  document.getElementById("bk-paste").onclick=function(){restore(document.getElementById("bk-text").value.trim())};
})();
