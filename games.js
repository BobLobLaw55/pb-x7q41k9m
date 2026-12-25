/* Three "easy" games nobody can win. Tic Tac Toe is perfect play, Connect 4 gets a stat correction, Snake's last W runs away. */
(function(root){
  var pick=function(a){return a[Math.floor(Math.random()*a.length)];};
  /* ---- tic tac toe: 1 = you, 2 = house ---- */
  var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function tWin(b){for(var i=0;i<8;i++){var l=LINES[i];if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]]) return {who:b[l[0]],cells:l};}return null;}
  var full=function(b){return b.indexOf(0)<0;};
  function mini(b,who,d){var w=tWin(b);if(w) return w.who===2?10-d:d-10;if(full(b)) return 0;
    var best=who===2?-99:99;for(var i=0;i<9;i++) if(!b[i]){b[i]=who;var s=mini(b,3-who,d+1);b[i]=0;best=who===2?Math.max(best,s):Math.min(best,s);}return best;}
  function tMove(b){var best=-99,m=[];for(var i=0;i<9;i++) if(!b[i]){b[i]=2;var s=mini(b,1,1);b[i]=0;if(s>best){best=s;m=[i];}else if(s===best) m.push(i);}return pick(m);}
  /* ---- connect 4: board[col + row*7], row 0 on top ---- */
  var QUADS=[];
  for(var r=0;r<6;r++) for(var c=0;c<7;c++) [[1,0],[0,1],[1,1],[-1,1]].forEach(function(d){var x=c+d[0]*3,y=r+d[1]*3;if(x>=0&&x<7&&y<6) QUADS.push([0,1,2,3].map(function(k){return c+d[0]*k+(r+d[1]*k)*7;}));});
  function cFour(b,who){for(var i=0;i<QUADS.length;i++){var q=QUADS[i];if(b[q[0]]===who&&b[q[1]]===who&&b[q[2]]===who&&b[q[3]]===who) return q;}return null;}
  function drop(b,col){for(var y=5;y>=0;y--) if(!b[col+y*7]) return col+y*7;return -1;}
  function cEval(b){var s=0;QUADS.forEach(function(q){var me=0,you=0;q.forEach(function(i){if(b[i]===2) me++;else if(b[i]===1) you++;});if(me&&!you) s+=[0,1,8,40][me];else if(you&&!me) s-=[0,1,9,60][you];});return s;}
  function cSearch(b,depth,who,al,be){if(cFour(b,3-who)) return who===2?-10000-depth:10000+depth;if(full(b)) return 0;if(!depth) return cEval(b);
    var ord=[3,2,4,1,5,0,6];for(var k=0;k<7;k++){var i=drop(b,ord[k]);if(i<0) continue;b[i]=who;var s=cSearch(b,depth-1,3-who,al,be);b[i]=0;if(who===2) al=Math.max(al,s);else be=Math.min(be,s);if(al>=be) break;}return who===2?al:be;}
  function cMove(b,depth){var best=-1e9,m=3;[3,2,4,1,5,0,6].forEach(function(c){var i=drop(b,c);if(i<0) return;b[i]=2;var s=cSearch(b,depth||4,1,-1e9,1e9);b[i]=0;if(s>best){best=s;m=c;}});return m;}
  /* any four you make loses a disc until it isn't four anymore */
  function correct(b){var hit=[],q;while((q=cFour(b,1))){var i=pick(q);b[i]=2;hit.push(i);}return hit;}
  /* ---- snake ---- */
  var N=15,NEED=10;
  function sNew(){var s={body:[[7,9],[7,10],[7,11]],dir:[0,-1],q:[],got:0,dodge:0,over:null};s.w=sSpot(s);return s;}
  function sSpot(s,far){var o=[];for(var x=0;x<N;x++) for(var y=0;y<N;y++) if(!s.body.some(function(p){return p[0]===x&&p[1]===y;})&&(!far||Math.abs(x-s.body[0][0])+Math.abs(y-s.body[0][1])>6)) o.push([x,y]);return o.length?pick(o):(far?sSpot(s):[-1,-1]);}
  function sTurn(s,d){var l=s.q.length?s.q[s.q.length-1]:s.dir;if(s.q.length<2&&(d[0]!==-l[0]||d[1]!==-l[1])&&(d[0]!==l[0]||d[1]!==l[1])) s.q.push(d);}
  function sStep(s){if(s.over) return "";if(s.q.length) s.dir=s.q.shift();
    var h=[s.body[0][0]+s.dir[0],s.body[0][1]+s.dir[1]],ev="";
    if(s.got===NEED-1&&Math.abs(h[0]-s.w[0])+Math.abs(h[1]-s.w[1])<=1){s.dodge++;if(s.dodge>6){s.over="gone";return "over";}s.w=sSpot(s,true);ev="dodge";}
    var eat=h[0]===s.w[0]&&h[1]===s.w[1];
    if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N){s.over="wall";return "over";}
    if(s.body.slice(0,eat?undefined:-1).some(function(p){return p[0]===h[0]&&p[1]===h[1];})){s.over="self";return "over";}
    s.body.unshift(h);if(eat){s.got++;s.w=sSpot(s);ev="eat";}else s.body.pop();return ev;}
  root.ANLogic={tWin:tWin,tMove:tMove,full:full,cFour:cFour,drop:drop,cMove:cMove,correct:correct,sNew:sNew,sStep:sStep,sTurn:sTurn,NEED:NEED,N:N};
  if(typeof document==="undefined") return;

  /* ---- page ---- */
  var LIST=[
    {k:"tictactoe",t:"Tic Tac Toe",d:"You go first. A child could win this.",art:"<b>X</b><b>O</b><b>X</b>"},
    {k:"connect4",t:"Connect 4",d:"Line up four. You have started worse things on purpose.",art:"<i></i><i class=y></i><i></i><i class=y></i>"},
    {k:"snake",t:"Snake",d:"Collect ten W's. That's nine more than you're used to.",art:"<s></s><s></s><s></s><b>W</b>"},
    {k:"words",t:"Pigskin Peep Show",d:"Five letters, six peeks. Every word is football. Get in, get out.",art:"<u>B</u><u class=y>L</u><u class=z>I</u><u>T</u><u>Z</u>"}];
  var LOSE=["You lost. Again. It's kind of your thing.","That's another L. Frame it.","Beaten by a web page. Tell your league.","Have you considered a bye week?","Somewhere, OneSillyBannana is nodding.","Your bench would have won that.","Set a better lineup next time."];
  var TIE=["It's a tie. Ties go to the higher seed, and that isn't you.","A tie. The commish wins those. That's not a rule, it's just how it goes.","Tied. The computer advances."];
  var CORR=["Stat correction. One of your discs was reviewed and it's mine now.","That's not four. Sleeper just updated the scoring.","The commissioners vetoed that disc.","Under review... overturned."];
  var DODGE=["The last W wants out. It has requested a trade.","So close. It moved.","The W saw your record and left.","Swing and a miss.","It's not you. It's definitely you.","The W has blocked your number."];
  function losses(add){var n=0;try{n=parseInt(localStorage.getItem("anal-Ls")||"0",10)||0;if(add){n++;localStorage.setItem("anal-Ls",n);}}catch(e){}return n;}
  function rec(){var e=document.getElementById("gm-rec");if(e) e.textContent="Your record: 0\u2011"+losses();}
  function page(k){
    var g=LIST.filter(function(x){return x.k===k;})[0];
    if(!g) return '<div class="sec"><h1>Bored of losing?</h1><p class="dek">Win some of these easy games.</p><div class="gms">'+LIST.map(function(x){return '<a class="gmc" href="#games-'+x.k+'"><span class="gm-art" aria-hidden="true">'+x.art+'</span><h3>'+x.t+'</h3><p>'+x.d+'</p></a>';}).join("")+'</div><p class="gm-rec" id="gm-rec"></p></div>';
    return '<div class="sec gm"><a class="back" href="#games">← All the easy games</a><h1>'+g.t+'</h1><p class="gm-say" id="gm-say" role="status">'+g.d+'</p><div id="gm-board"></div><div class="gm-foot"><button type="button" class="gm-btn" id="gm-new">Start over</button><span class="gm-rec" id="gm-rec"></span></div></div>';}
  var run=0;
  function start(k){var id=++run;rec();var B=document.getElementById("gm-board");if(!B) return;
    var ctx={B:B,on:function(){return id===run&&B.isConnected&&!B.closest(".page").hidden;},
      say:function(t){document.getElementById("gm-say").textContent=t;},
      end:function(t,tie){this.say(t);if(!tie) losses(true);rec();document.getElementById("gm-new").textContent="Lose again";}};
    document.getElementById("gm-new").onclick=function(){this.textContent="Start over";start(k);var f=k!=="snake"&&B.querySelector("button");if(f) f.focus({preventScroll:true});};
    ({tictactoe:ttt,connect4:c4,snake:snake,words:words})[k](ctx);}
  function ttt(x){
    var b=[0,0,0,0,0,0,0,0,0],busy=false;x.say("You're X. Go ahead.");
    x.B.innerHTML='<div class="ttt">'+b.map(function(_,i){return '<button type="button" data-i="'+i+'"></button>';}).join("")+'</div>';
    var cells=[].slice.call(x.B.querySelectorAll("button"));
    function draw(){var w=tWin(b);cells.forEach(function(c,i){c.textContent=["","X","O"][b[i]];c.className=["","x","o"][b[i]]+(w&&w.cells.indexOf(i)>=0?" hit":"");c.setAttribute("aria-label","Row "+(Math.floor(i/3)+1)+", column "+(i%3+1)+": "+["empty","X","O"][b[i]]);});
      if(w){busy=true;x.end(pick(LOSE));return true;}if(full(b)){busy=true;x.end(pick(TIE),true);return true;}}
    draw();
    x.B.firstChild.onclick=function(e){var c=e.target.closest("button");if(!c||busy||b[+c.dataset.i]) return;b[+c.dataset.i]=1;busy=true;if(draw()) return;x.say(pick(["Interesting choice.","Bold. Wrong, but bold.","Hmm. Sure.","You practiced that?"]));
      setTimeout(function(){if(!x.on()) return;b[tMove(b)]=2;busy=false;draw();},420);};}
  function c4(x){
    var b=[];for(var i=0;i<42;i++) b.push(0);var busy=false;x.say("You're pink. Tap a column.");
    var h='<div class="c4">';for(var c=0;c<7;c++){h+='<button type="button" data-c="'+c+'" aria-label="Drop in column '+(c+1)+'">';for(var y=0;y<6;y++) h+='<i data-i="'+(c+y*7)+'"></i>';h+='</button>';}
    x.B.innerHTML=h+'</div>';var D=[];x.B.querySelectorAll("i").forEach(function(e){D[+e.dataset.i]=e;});
    function draw(last,flip){var q=cFour(b,2);D.forEach(function(e,i){e.className=["","you","cpu"][b[i]]+(i===last?" new":"")+(flip&&flip.indexOf(i)>=0?" flip":"")+(q&&q.indexOf(i)>=0?" hit":"");});
      if(q){busy=true;x.end(pick(LOSE));return true;}if(full(b)){busy=true;x.end(pick(TIE),true);return true;}}
    function house(){if(!x.on()) return;var i=drop(b,cMove(b));b[i]=2;busy=false;draw(i);}
    x.B.firstChild.onclick=function(e){var t=e.target.closest("button");if(!t||busy) return;var i=drop(b,+t.dataset.c);if(i<0) return;b[i]=1;busy=true;
      if(cFour(b,1)){D[i].className="you new";x.say("Wait. Is that four?");setTimeout(function(){if(!x.on()) return;var f=correct(b);if(draw(-1,f)) return;x.say(pick(CORR));setTimeout(house,1300);},1100);return;}
      if(draw(i)) return;setTimeout(house,450);};}
  function snake(x){
    var s=sNew(),live=false,cell=24,last=0;
    x.B.innerHTML='<canvas class="snk" width="'+N*cell*2+'" height="'+N*cell*2+'" role="img" aria-label="Snake board"></canvas><p class="snk-n" id="snk-n"></p><div class="pad"><button type="button" data-d="0,-1" aria-label="Up">▲</button><button type="button" data-d="-1,0" aria-label="Left">◀</button><button type="button" data-d="1,0" aria-label="Right">▶</button><button type="button" data-d="0,1" aria-label="Down">▼</button></div>';
    var cv=x.B.querySelector("canvas"),g=cv.getContext("2d");g.scale(2,2);x.say("Swipe, tap the arrows or use your keyboard. Ten W's and you win.");
    function draw(){g.fillStyle="#0b0b0d";g.fillRect(0,0,N*cell,N*cell);g.fillStyle="#141417";for(var i=0;i<N;i++) for(var j=i%2;j<N;j+=2) g.fillRect(i*cell,j*cell,cell,cell);
      g.font="800 21px Inter, sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#5fe3a8";g.fillText("W",(s.w[0]+.5)*cell,(s.w[1]+.55)*cell);
      s.body.forEach(function(p,i){g.fillStyle=s.over?"#55555f":i?"#ff2d6f":"#ff9000";g.beginPath();g.rect(p[0]*cell+1.5,p[1]*cell+1.5,cell-3,cell-3);g.fill();});
      document.getElementById("snk-n").textContent=s.got+" of "+NEED+" W's";}
    function go(d){if(!x.on()||s.over) return;sTurn(s,d);if(!live){live=true;last=0;requestAnimationFrame(tick);}}
    function tick(t){if(!x.on()){document.removeEventListener("keydown",key);return;}if(!last) last=t;
      if(t-last>=Math.max(95,170-s.got*7)){last=t;var ev=sStep(s);draw();
        if(ev==="eat"&&s.got===NEED-1) x.say("One more W. You've got this.");else if(ev==="eat") x.say(pick(["Nice.","Look at you go.","Is this what winning feels like?","Don't get used to it."]));else if(ev==="dodge") x.say(DODGE[(s.dodge-1)%DODGE.length]);
        if(s.over){x.end(s.over==="gone"?"The last W has signed with another team. You finish with "+s.got+".":s.over==="wall"?"Straight into the wall, like your season. "+s.got+" of "+NEED+".":"You beat yourself. Nobody is surprised. "+s.got+" of "+NEED+".");return;}}
      requestAnimationFrame(tick);}
    var K={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
    function key(e){if(!x.on()){document.removeEventListener("keydown",key);return;}var d=K[e.key];if(d&&!e.metaKey&&!e.ctrlKey){e.preventDefault();go(d);}}
    document.addEventListener("keydown",key);
    x.B.querySelector(".pad").addEventListener("pointerdown",function(e){var p=e.target.closest("button");if(p) go(p.dataset.d.split(",").map(Number));});
    x.B.querySelector(".pad").addEventListener("click",function(e){var p=e.target.closest("button");if(p&&e.detail===0) go(p.dataset.d.split(",").map(Number));});
    var o=null;cv.addEventListener("pointerdown",function(e){o=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);});
    cv.addEventListener("pointermove",function(e){if(!o) return;var dx=e.clientX-o[0],dy=e.clientY-o[1];if(Math.max(Math.abs(dx),Math.abs(dy))<22) return;go(Math.abs(dx)>Math.abs(dy)?[dx>0?1:-1,0]:[0,dy>0?1:-1]);o=[e.clientX,e.clientY];});
    ["pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(){o=null;});});
    draw();}
  /* ---- football word game: five letters, six guesses, every answer is football ----
     Shared code from the league-sites hub (games/wordgame.js); WG holds this site's name and lines.
     The answer list lives in words.js, built from games/football-words.json. */
  var WG={"hello": "Guess the football word. Five letters, six peeks. Type or tap.", "daily": "Today's word. Same one for the whole league. New one at midnight Eastern.", "practice": "Practice word. Doesn't count, like your bench.", "back": "Welcome back. The word didn't go anywhere. Neither did your season.", "short": ["Five letters. Count them.", "That's not five. You'd know if you read the rules."], "bad": ["Not a word. Unlike your lineup, it has to be real.", "We checked. That's not a word.", "Made-up words don't score. Ask your projections."], "miss": ["Cold.", "Not even close. Classic.", "Bold guess. Wrong, but bold.", "That one went straight to the bench."], "close": ["Warm. Don't choke.", "Getting close. That's usually when you blow it.", "Almost. Your specialty."], "win": [["First try? Somebody peeked."], ["Two tries. Who are you?"], ["Three tries. A W. Frame it, it won't happen again."], ["Four tries. A win is a win. You'd know, you rarely get one."], ["Five tries. Ugly, but it counts."], ["Last peek. You squeaked it out. Doesn't go on your record."]], "lose": ["Six peeks and nothing.", "Out of tries. Very on brand.", "That's another L."], "reveal": "The word was {w}.", "key": "anal-words"};
  var WL=null,wAgain=false;
  function wReady(){var F=root.FootballWords;if(!F) return null;if(!F.ok){var m={};F.allowed.forEach(function(w){m[w]=1;});F.ok=m;}return WL=F;}
  function wLoad(cb){if(WL||wReady()) return cb(WL);
    var s=document.createElement("script");s.src="words.js";s.onload=function(){cb(wReady());};s.onerror=function(){cb(null);};document.head.appendChild(s);}
  function wDay(){try{return new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York"}).format(new Date());}catch(e){return new Date().toISOString().slice(0,10);}}
  function wScore(g,a){var r=[0,0,0,0,0],left={},i;for(i=0;i<5;i++){if(g[i]===a[i]) r[i]=2;else left[a[i]]=(left[a[i]]||0)+1;}
    for(i=0;i<5;i++) if(!r[i]&&left[g[i]]){r[i]=1;left[g[i]]--;}return r;}
  function wOrder(list){var a=list.slice(),h=7;for(var i=a.length-1;i>0;i--){h=(h*1103515245+12345)%2147483648;var j=h%(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function words(x){
    x.say(WG.hello);
    wLoad(function(L){if(!x.on()) return;
      if(!L||!L.ok){x.say("The word list didn't load. Try again in a minute.");return;}
      var day=wDay(),n=Math.floor((Date.parse(day)-Date.parse("2026-12-25"))/864e5),order=wOrder(L.answers),key=WG.key+"-"+day;
      var saved=null;try{saved=JSON.parse(localStorage.getItem(key)||"null");}catch(e){}
      var daily=!(wAgain&&saved&&saved.done);wAgain=false;
      var ans=daily?order[((n%order.length)+order.length)%order.length]:pick(L.answers);
      var rows=daily&&saved&&saved.g?saved.g.slice(0,6):[],cur="",done=false,busy=false;
      var NAMES=["not in the word","in the word, wrong spot","right spot"];
      var h='<p class="wg-day">'+(daily?WG.daily:WG.practice)+'</p><div class="wg" role="grid" aria-label="Guesses">';
      for(var r=0;r<6;r++){h+='<div class="wg-r" role="row">';for(var c=0;c<5;c++) h+='<i role="gridcell"></i>';h+='</div>';}
      h+='</div><div class="wg-kb">'+["qwertyuiop","asdfghjkl","+zxcvbnm-"].map(function(row){return '<div>'+row.split("").map(function(k){
        if(k==="+") return '<button type="button" class="wg-wide" data-k="enter">Enter</button>';
        if(k==="-") return '<button type="button" class="wg-wide" data-k="back" aria-label="Delete">⌫</button>';
        return '<button type="button" data-k="'+k+'">'+k+'</button>';}).join("")+'</div>';}).join("")+'</div>';
      x.B.innerHTML=h;
      /* on a phone, bring the whole board and keyboard into view, above the tab bar */
      try{var top=x.B.getBoundingClientRect().top,tb=document.getElementById("tabbar"),room=window.innerHeight-(tb?tb.getBoundingClientRect().height+12:0);
        if(top+x.B.offsetHeight>room&&top>0) window.scrollBy(0,Math.min(top-8,top+x.B.offsetHeight-room));}catch(e){}
      var R=[].slice.call(x.B.querySelectorAll(".wg-r")),KB={};
      [].slice.call(x.B.querySelectorAll(".wg-kb button")).forEach(function(b){KB[b.dataset.k]=b;});
      function paint(i,g,sc){var cells=R[i].children;for(var c=0;c<5;c++){var t=cells[c];t.textContent=g[c]||"";
          t.className=sc?["x","n","h"][sc[c]]:(g[c]?"f":"");t.setAttribute("aria-label",g[c]?g[c].toUpperCase()+(sc?", "+NAMES[sc[c]]:""):"empty");
          if(sc){var kb=KB[g[c]];if(kb){var was=+(kb.dataset.s||-1);if(sc[c]>was){kb.dataset.s=sc[c];kb.className=["x","n","h"][sc[c]];}}}}}
      function save(){if(!daily) return;try{localStorage.setItem(key,JSON.stringify({g:rows,done:done}));}catch(e){}}
      function finish(win,replay){done=true;save();var again=document.getElementById("gm-new");
        if(win){var m=pick(WG.win[Math.min(rows.length,6)-1]||WG.win[5]);if(replay) x.say(m);else x.end(m,true);}
        else{var m2=pick(WG.lose)+" "+WG.reveal.replace("{w}",ans.toUpperCase());if(replay) x.say(m2);else x.end(m2);}
        again.textContent="Practice word";again.onclick=function(){wAgain=true;this.textContent="Start over";start("words");};}
      rows.forEach(function(g,i){paint(i,g,wScore(g,ans));});
      if(rows.length&&rows[rows.length-1]===ans) finish(true,true);else if(rows.length>=6) finish(false,true);
      else if(rows.length) x.say(WG.back);
      else x.say(WG.hello);
      function bump(msg){x.say(msg);var row=R[rows.length];row.classList.remove("no");void row.offsetWidth;row.classList.add("no");}
      function press(k){if(done||busy||!x.on()) return;
        if(k==="back"){cur=cur.slice(0,-1);paint(rows.length,cur);return;}
        if(k==="enter"){if(cur.length<5) return bump(pick(WG.short));
          if(!L.ok[cur]) return bump(pick(WG.bad));
          rows.push(cur);var sc=wScore(cur,ans);paint(rows.length-1,cur,sc);var g=cur;cur="";save();
          if(g===ans) return finish(true);if(rows.length>=6) return finish(false);
          x.say(pick(sc.reduce(function(a,b){return a+b;},0)>=6?WG.close:WG.miss));return;}
        if(/^[a-z]$/.test(k)&&cur.length<5){cur+=k;paint(rows.length,cur);}}
      x.B.querySelector(".wg-kb").addEventListener("click",function(e){var b=e.target.closest("button");if(b){press(b.dataset.k);}});
      function onKey(e){if(!x.on()){document.removeEventListener("keydown",onKey);return;}
        if(e.metaKey||e.ctrlKey||e.altKey) return;var t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA")) return;
        var k=e.key==="Enter"?"enter":e.key==="Backspace"?"back":(e.key||"").toLowerCase();
        if(k==="enter"||k==="back"||/^[a-z]$/.test(k)){if(k==="enter"&&t&&t.tagName==="BUTTON"&&!t.closest(".wg-kb")) return;e.preventDefault();press(k);}}
      document.addEventListener("keydown",onKey);
    });}
  /* ---- end football word game ---- */
  root.ANGames={page:page,start:start,rec:rec,stop:function(){run++;},
    tease:function(){return '<a class="gm-tease" href="#games"><span><b>Bored of losing?</b> Win some of these easy games.</span><em>Play</em></a>';}};
})(typeof window==="undefined"?globalThis:window);
