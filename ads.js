/* Fake ads. Every product, doctor and website here is made up. */
(function(){
  var ADS={
    cream:{brand:"Cheeks",line:"Butt cream for that ass-whoopin.",sub:"Extra strength. Rated for losses up to 60 points.",cta:"Soothe my ass",
      art:'<svg viewBox="0 0 120 150"><path d="M30 18h60l-6 96H36z" fill="#fff"/><path d="M30 18h60l-1 12H31z" fill="#d8e9f5"/><rect x="42" y="114" width="36" height="22" rx="4" fill="#d6336c"/><path d="M60 50c-20-14-27 6-23 19 4 12 18 12 23 1 5 11 19 11 23-1 4-13-3-33-23-19z" fill="#f5a9b8"/><path d="M60 50v20" stroke="#d6336c" stroke-width="3" stroke-linecap="round"/><path d="M42 95h36" stroke="#d6336c" stroke-width="5"/></svg>',
      hit:["Sold out. OneSillyBannana bought the warehouse.","Your order has been upgraded to the bucket.","Side effects include sitting down again.","We've seen your matchup. Order two."]},
    lube:{brand:"Slip 'n' Cry",line:"The waiver wire is going to fuck you. Be ready.",sub:"Water-based. Tear-compatible. 64 oz.",cta:"Get the big bottle",
      art:'<svg viewBox="0 0 120 150"><rect x="48" y="8" width="24" height="16" rx="3" fill="#ffe066"/><path d="M52 24h16v14H52z" fill="#b197fc"/><path d="M34 56c0-12 10-18 18-18h16c8 0 18 6 18 18v76a8 8 0 0 1-8 8H42a8 8 0 0 1-8-8z" fill="#d0bfff"/><rect x="34" y="70" width="52" height="44" fill="#fff"/><path d="M60 76c9 12 13 17 13 23a13 13 0 0 1-26 0c0-6 4-11 13-23z" fill="#7048e8"/></svg>',
      hit:["Added to cart. It slid back out.","Ships in a plain box labeled NOT LUBE.","rtmcruise spent all $200 of FAAB on this.","Buy it before Tuesday's waivers run, not after."]},
    tissue:{brand:"Sob Story",line:"Tissues. For crying. Sure, let's say crying.",sub:"Three-ply, because one of you had 28.96 on the bench.",cta:"I need a moment",
      art:'<svg viewBox="0 0 120 150"><path d="M38 72c4-34 12-20 18-46 8 16 14 4 22 22 4 9 2 16 6 24z" fill="#fff"/><path d="M14 70h92v62H14z" fill="#1c7ed6"/><path d="M14 70h92v14H14z" fill="#1864ab"/><ellipse cx="60" cy="72" rx="28" ry="6" fill="#0b3a66"/><path d="M42 104v6M78 104v6" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M46 124q14-12 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
      hit:["We're not asking what they're for.","Family size. You live alone with your lineup.","Now in Monday Night strength.","There, there. Now blow."]},
    book:{brand:"New bestseller",line:"It's Not You, It's Your FLEX",sub:"By Dr. Chad Winless, PhD (pending). 400 pages, no answers.",cta:"Read a free chapter",
      art:'<svg viewBox="0 0 120 150"><path d="M20 14h74a6 6 0 0 1 6 6v112H26a6 6 0 0 1-6-6z" fill="#e8590c"/><path d="M20 126a6 6 0 0 1 6-6h74v16H26a6 6 0 0 1-6-6z" fill="#fff4e6"/><path d="M32 30h54M32 42h40" stroke="#fff" stroke-width="7"/><circle cx="60" cy="80" r="21" fill="#ffd8a8"/><path d="M52 75h.1M68 75h.1" stroke="#5c2a06" stroke-width="6" stroke-linecap="round"/><path d="M50 91q10-9 20 0" fill="none" stroke="#5c2a06" stroke-width="4" stroke-linecap="round"/></svg>',
      hit:["Chapter 1: It's you.","Chapter 7: Accepting that you started Croskey-Merritt.","Chapter 12: Forgiving the kicker you don't have.","The last page is just a mirror."]},
    therapy:{brand:"BenchHelp",line:"Talk to a licensed stranger about your lineup.",sub:"First session free. The other nine hundred are not.",cta:"Match me",
      art:'<svg viewBox="0 0 120 150"><path d="M14 74c0-10 14-10 14 0v18h64V60c0-12 16-12 16 0v52H14z" fill="#2b8a3e"/><path d="M20 112v14M102 112v14" stroke="#5c3b1e" stroke-width="7" stroke-linecap="round"/><path d="M26 18h58a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H56L42 64V52H26a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#fff"/><path d="M38 36h.1M55 36h.1M72 36h.1" stroke="#2b8a3e" stroke-width="8" stroke-linecap="round"/></svg>',
      hit:["Your therapist saw your roster and now needs a therapist.","And how did 1.4 points make you feel?","You've been matched with ChuckJ10's bench. It has a lot to say.","Let's unpack that. Actually, let's not. That's a lot of baggage."]},
    advice:{brand:"LineupWizardz",line:"Win your league with ONE weird trick!",sub:"Our experts are 100% confident and 40% correct.",cta:"Get my free advice",
      art:'<svg viewBox="0 0 120 150"><path d="M60 6l30 62H30z" fill="#1864ab"/><path d="M58 30l3 7 7 .5-5.500 4.500 2 7-6.500-4-6.500 4 2-7-5.500-4.500 7-.5z" fill="#ffd43b"/><ellipse cx="60" cy="69" rx="42" ry="8" fill="#0b3a66"/><circle cx="60" cy="86" r="19" fill="#ffd8a8"/><path d="M41 90c0 34 10 50 19 54 9-4 19-20 19-54-8 9-30 9-38 0z" fill="#fff"/><path d="M53 83h.1M67 83h.1" stroke="#222" stroke-width="5" stroke-linecap="round"/></svg>'}};
  var DISS=["Get better, nerd.","Try scoring more points.","Have you tried not sucking?","Skill issue.","Start better players, dumbass.","Our expert advice: quit.","You googled this? Embarrassing.","Your league voted. It's you.","Delete the app.","We ran the numbers. Lol.","Trade your whole team. Then yourself.","Even the bye week beat you.","No algorithm can fix this.","Take up knitting."];
  var FONTS=["Creepster","Bangers","Press Start 2P","Rye","UnifrakturMaguntia","Monoton","Permanent Marker","Comic Neue","Bungee Shade","Special Elite","Lobster","Fascinate Inline","Black Ops One","Eater"];
  var INK=[["#ffe600","#d6002a"],["#0a0a0a","#39ff14"],["#1b1bff","#fff"],["#ff7ad9","#250030"],["#fff","#0a0a0a"],["#ff6a00","#120600"],["#00d9c0","#06231f"]];
  var shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;};
  var deal=function(src){var d=[],last;return function(){if(!d.length){d=shuffle(src);if(d.length>1&&d[0]===last) d.push(d.shift());}return last=d.shift();};};
  var nextAd=deal(Object.keys(ADS)),nextDiss=deal(DISS),nextFont=deal(FONTS),nextInk=deal(INK),nextHit={},shown=[];
  Object.keys(ADS).forEach(function(k){if(ADS[k].hit) nextHit[k]=deal(ADS[k].hit);});
  function ad(k){var a=ADS[k],b=document.createElement("button");b.type="button";b.className="ad ad-"+k;b.dataset.ad=k;
    b.innerHTML='<span class="ad-tag">Advertisement</span><span class="ad-art" aria-hidden="true">'+a.art.replace(/\.500/g,".5")+'</span><span class="ad-tx"><span class="ad-br">'+a.brand+'</span><b>'+a.line+'</b><span class="ad-sub">'+a.sub+'</span><span class="ad-cta">'+a.cta+'</span></span>';return b;}
  /* put ads between sections, or in the middle of a story */
  function place(page,view,keep){
    var secs=[].slice.call(page.children).filter(function(x){return x.classList.contains("sec")||x.classList.contains("pe");}),spots=[];
    if(page.querySelector(".gm")) return;
    var story=page.querySelector(".prose");
    if(view==="home") spots=[1,3,6].map(function(i){return secs[i];});
    else if(view==="bracket") spots=[secs[1],secs[3]];
    else if(story&&/^(story|col|where|recap)$/.test(view)){var p=story.querySelectorAll("p");spots=[p[Math.min(1,p.length-1)]];}
    else spots=[secs[secs.length>1?0:secs.length-1]];
    spots=spots.filter(Boolean);
    if(!keep||shown.length!==spots.length){shown=spots.map(function(){return nextAd();});if(view==="home"&&shown.indexOf("advice")<0) shown[0]="advice";}
    spots.forEach(function(s,i){s.insertAdjacentElement("afterend",ad(shown[i]));});}
  var dlg=document.createElement("dialog");dlg.className="adlg";dlg.innerHTML='<div class="adlg-in"><p></p><button type="button">Fine</button></div>';document.body.appendChild(dlg);
  var link=null;
  function open(k){var p=dlg.querySelector("p"),b=dlg.querySelector("button");
    dlg.classList.toggle("diss",k==="advice");
    if(k==="advice"){if(!link){link=document.createElement("link");link.rel="stylesheet";link.href="https://fonts.googleapis.com/css2?"+FONTS.map(function(f){return "family="+f.replace(/ /g,"+");}).join("&")+"&display=swap";document.head.appendChild(link);}
      var f=nextFont(),c=nextInk();p.textContent=nextDiss();p.style.fontFamily='"'+f+'", cursive';p.classList.toggle("wide",/Press Start|Monoton|Bungee|Black Ops|Fascinate/.test(f));dlg.style.background=c[0];dlg.style.color=c[1];b.textContent="Thanks, I guess";}
    else{p.textContent=nextHit[k]();p.style.fontFamily="";p.className="";dlg.style.background="";dlg.style.color="";b.textContent="Fine";}
    if(!dlg.open) dlg.showModal();}
  document.addEventListener("click",function(e){var a=e.target.closest(".ad");if(a) open(a.dataset.ad);});
  dlg.addEventListener("click",function(){dlg.close();});
  window.addEventListener("hashchange",function(){if(dlg.open) dlg.close();});
  window.ANAds={place:place};
})();
