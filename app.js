// Konfigurasi Supabase tetap di sini: jangan ubah URL/key yang telah Anda pasang.
const SUPABASE_URL="https://kbctgifiumfjzaoefyqd.supabase.co", SUPABASE_ANON_KEY="sb_publishable_PCnqYdqfmWSurwe0VL4CpA_OSsiCdbd";
const configured=!SUPABASE_URL.includes("PASTE_")&&!SUPABASE_ANON_KEY.includes("PASTE_");
const sb=configured?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
let draft=null,lastLog=null,lastDiceId=null;
let room=null,me=null,channel=null,players=[],state=null,adult=false,gameType="snake",host=false,selectedChar="🐸",busy=false,answering=false,shownCardId=null,shownAnnounceId=null;
const CHARS=["🐸","🐼","🦊","🐵","🐰","🐲","🐥","🐙","🐯","🦁","🐨","🐻","🐻‍❄️","🐮","🐷","🐭","🐹","🐱","🐶","🐺","🦝","🦄","🐴","🦓","🦒","🦔","🐢","🐍","🦎","🐊","🦖","🦕","🐳","🐬","🦈","🐠","🐡","🦀","🦞","🦋","🐝","🐞","🦉","🦅","🦜","🦩","🦚","🐧","🐤","🦢","🦭","🐘","🦛","🦏","🦘","🦥","🦦","🦫","🐿️","🌵","🍄","🌈","⭐","🌙","🔥","⚡","🎮","👾","🤖","👻","💀","🎃","😎","🥷","🧙","🧛","🧟","🦸","🦹","🧑‍🚀","🧑‍🎤","🧑‍🎨","🧑‍🍳","🧑‍🔬","🧑‍💻","🧑‍🚒","🧑‍🎓","🧑‍⚖️","🧑‍🌾","🧑‍🏫","🧑‍🔧","🧑‍🚴","🧑‍🎮","👑","💎","🎯","🚀","🏆","🧸","🍀","🌻","🍉","🍓","🍒","🥑","🧋","🍕","🍩","🧁","🎵","🎸","🎧","📚","🛸","🏹","🦾","🧿","🪄","💫","🪷","🦜","🪼","🐾","🦇","🪻","🪸"];
CHARS.push(..."🐉 🐈‍⬛ 🦤 🦣 🦆 🦃 🐓 🐣 🦗 🪳 🕷️ 🦂 🐌 🪱 🦟 🪰 🪲 🦐 🦑 🦪 🪇 🪁 🎲 🧩 🎭 🎨 🎹 🎤 🎻 🎺 🥁 🪘 🎙️ 📷 💡 🪐 ☄️ 🌟 🌤️ 🌊 ❄️ ☃️ 🌪️ 🌱 🌳 🌴 🌾 🌷 🌹 🌸 🌼 🪴 🧃 🍿 🍔 🌮 🍟 🍜 🍣 🍰 🍪 🍫 🍦 🥤 🧉 🍵 🥨 🧀 🥞 🧇 🍯 🫐 🥝 🍍 🥥 🥭 🍋 🍑 🍌 🍇 🥕 🌽 🥦 🍆 🫑 🥔 🧄 🧅 🧊 🛹 🚲 🛵 🚗 🚕 🚙 🚌 🚎 🚓 🚑 🚒 🚜 🚂 🚁 ✈️ 🚤 ⛵ 🚢 🗼 🏰 🏯 🏟️ 🎡 🎢 🏖️ 🏕️ ⛺ 🏔️ 🌋 🏝️ 🏜️ 🏠 🏢 🏫 🏥 🏪 🏭 🗽 🗿 🎪 🎠 🎟️ 🪅 🪩 🪆 🧵 🧶 🪡 🧢 👒 🎩 🪖 ⛑️ 🦺 🥽 🕶️ 👓 🧤 🧣 🧥 👗 👘 🥻 🩱 🩳 👔 👕 👚 👟 🥾 🛼 🩰 🧑‍🦽 🧑‍🦼 🧑‍🦯 🧑‍🍼 🧑‍🦳 🧑‍🦱 🧑‍🦰 🧑‍🦲 🧑‍🦻 🧑‍⚕️ 🧑‍✈️ 🧑‍🏭 🧑‍💼 🧑‍🏋️ 🧑‍🤸 🧑‍🏄 🧑‍🧗 🧑‍⛷️ 🧑‍🎿 🧑‍🤿 🧑‍🚣 🧑‍🛼 🧑‍🏌️ 🧑‍🎾 🧑‍🏀 🧑‍⚽ 🧑‍🏈 🧑‍🏉 🧑‍🎳 🧑‍🎬 🧑‍🎼 🧑‍🎧 🧑‍📷 🧑‍📚 🧑‍💡 🧑‍🔮 🧑‍🪄 🧑‍🧿 🧑‍🐉 🧑‍🦋 🧑‍🐾 🧑‍🌈 🧑‍🔥 🧑‍⚡ 🧑‍🌙 🧑‍⭐ 🧑‍💎 🧑‍🏆".split(" "));
const $=id=>document.getElementById(id),delay=ms=>new Promise(r=>setTimeout(r,ms));
// ===== Efek suara (Web Audio, disintesis langsung; tidak perlu file audio) =====
const SFX=(()=>{
 let ctx=null,on=localStorage.getItem("playroom-sfx")!=="off";
 const AC=window.AudioContext||window.webkitAudioContext;
 function audio(){if(!AC)return null;if(!ctx)ctx=new AC();if(ctx.state==="suspended")ctx.resume();return ctx}
 function tone(freq,at,dur,type,vol,slideTo){
  const c=audio();if(!c)return;const t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(freq,t);if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+0.05);
 }
 function noise(at,dur,vol){
  const c=audio();if(!c)return;const t=c.currentTime+at,len=Math.floor(c.sampleRate*dur),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  src.buffer=buf;f.type="bandpass";f.frequency.value=1800;g.gain.value=vol;
  src.connect(f);f.connect(g);g.connect(c.destination);src.start(t);
 }
 const SOUNDS={
  click:()=>tone(880,0,.05,"triangle",.05),
  tick:()=>tone(620,0,.035,"square",.03),
  roll:()=>{for(let i=0;i<7;i++)noise(i*.085,.07,.18)},
  ding:()=>{tone(784,0,.28,"sine",.18);tone(1175,.09,.4,"sine",.14)},
  correct:()=>[523,659,784].forEach((f,i)=>tone(f,i*.09,.25,"triangle",.16)),
  wrong:()=>{tone(320,0,.22,"sawtooth",.07,190);tone(200,.18,.3,"sawtooth",.07,130)},
  ladder:()=>[392,494,587,784].forEach((f,i)=>tone(f,i*.08,.22,"triangle",.16)),
  snake:()=>tone(560,0,.7,"sawtooth",.07,120),
  win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.32,"triangle",.18)),
  draw:()=>{tone(440,0,.3,"sine",.14);tone(440,.25,.3,"sine",.12)}
 };
 return{
  on:()=>on,
  unlock(){audio()},
  toggle(){on=!on;localStorage.setItem("playroom-sfx",on?"on":"off");return on},
  play(name){if(!on||!SOUNDS[name])return;try{SOUNDS[name]()}catch(e){}}
 };
})();
function soundForLog(l){
 if(l.startsWith("🎲"))SFX.play("roll");
 else if(l.startsWith("✅"))SFX.play("correct");
 else if(l.startsWith("❌"))SFX.play("wrong");
 else if(l.startsWith("🏆"))SFX.play("win");
 else if(l.startsWith("🔄"))SFX.play("tick");
}
function syncSfxBtn(){const b=$("sfx");if(b)b.textContent=SFX.on()?"🔊":"🔇"}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const DICE=["","⚀","⚁","⚂","⚃","⚄","⚅"];
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function diceFace(v){const on=PIPS[v]||[];return `<span class="pipgrid ${v?"":"blank"}">${Array.from({length:9},(_,i)=>`<i class="${on.includes(i)?"on":""}"></i>`).join("")}</span>`}
const LETTERS=["A","B","C","D"];
const POOLS={quiz:()=>BANK.quiz,challenge:()=>BANK.challenge,adult:()=>BANK.adult,pairs:()=>BANK.pairs||BANK.adult};
const MAX_PLAYERS={snake:4,ttt:2,hangman:6};
const DECK_OF={quiz:"quizDeck",challenge:"challengeDeck",adult:"adultDeck",pairs:"pairDeck"};
const DEFAULT_PCT=65,PCT_MIN=30,PCT_MAX=70,ENDPOINTS=28;
function randCode(){return Math.random().toString(36).substring(2,8).toUpperCase()}
function randomChar(){return CHARS[Math.floor(Math.random()*CHARS.length)]}
function filterChars(q){q=q.trim();return CHARS.filter(c=>!q||c.includes(q))}
function show(id){$("home").classList.toggle("hidden",id!=="home");$("room").classList.toggle("hidden",id!=="room")}
function modal(title,html){$("modtitle").textContent=title;$("modbody").innerHTML=html;$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
$("modalclose").onclick=closeModal;
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function getNick(){return $("nickname").value.trim()||"Player"}
function layoutOf(){return state?.layout||{quiz:[],challenge:[],ladders:{},snakes:{}}}
function eventKind(n){const L=layoutOf();return L.quiz.includes(n)?"quiz":L.challenge.includes(n)?"challenge":null}
function challengePool(){return !adult?"challenge":state.challengeMode==="pairs"?"pairs":"adult"}
function playerById(id){return players.find(p=>p.id===id)}
function nickOf(id){return playerById(id)?.nick||"Pemain"}
function currentTurnId(){if(!players.length||!state)return null;const idx=gameType==="ttt"?(state.tttTurn||0):(state.turn||0);return players[idx%players.length]?.id||null}
function canRoll(){return !!state?.started&&!state.activeCard&&!busy&&currentTurnId()===me?.id}
function advanceTurn(){state.turn=((state.turn||0)+1)%players.length}
function nextTTT(){state.tttTurn=((state.tttTurn||0)+1)%players.length}
function newCard(f){return{id:uid(),...f}}
function winningLine(b){return[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].find(a=>a.every(i=>b[i]&&b[i]===b[a[0]]))||null}
function boardNumbers(){let out=[];for(let row=9;row>=0;row--){let base=row*10+1,nums=Array.from({length:10},(_,i)=>base+i);if(row%2===1)nums.reverse();out.push(...nums);}return out}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function cardIdentity(card){
 const raw=typeof card==="string"?card:(card?.q||"");
 return String(raw).normalize("NFKC").toLocaleLowerCase("id").replace(/\s+/g," ").trim();
}
function initSessionDecks(){
 state.quizDeck=shuffle(BANK.quiz.map((_,i)=>i));
 state.challengeDeck=shuffle(BANK.challenge.map((_,i)=>i));
 state.adultDeck=shuffle(BANK.adult.map((_,i)=>i));
 state.pairDeck=shuffle((BANK.pairs||BANK.adult).map((_,i)=>i));
 state.drawHistory={quizDeck:[],challengeDeck:[],adultDeck:[],pairDeck:[]};
}
function draw(deckKey,pool,playerId=me?.id){
 if(!Array.isArray(pool)||!pool.length)throw new Error("Kumpulan kartu kosong: "+deckKey);
 const history=state.drawHistory||(state.drawHistory={});
 const used=Array.isArray(history[deckKey])?history[deckKey]:[];
 const usedSet=new Set(used);
 let deck=Array.isArray(state[deckKey])?state[deckKey].filter(i=>Number.isInteger(i)&&i>=0&&i<pool.length):[];
 deck=deck.filter(i=>!usedSet.has(cardIdentity(pool[i])));
 if(!deck.length){
  let fresh=pool.map((_,i)=>i).filter(i=>!usedSet.has(cardIdentity(pool[i])));
  if(!fresh.length){
   const last=used[used.length-1];
   fresh=pool.map((_,i)=>i).filter(i=>cardIdentity(pool[i])!==last);
   if(!fresh.length)fresh=pool.map((_,i)=>i);
   history[deckKey]=[];
  }
  deck=shuffle(fresh);
 }
 const idx=deck.pop();
 state[deckKey]=deck;
 const identity=cardIdentity(pool[idx]);
 history[deckKey]=history[deckKey]||[];
 history[deckKey].push(identity);
 state.lastDraw={deck:deckKey,playerId:playerId||null,index:idx,identity};
 return pool[idx];
}

// ===== Kartu aktif: disimpan di state agar terlihat oleh SEMUA pemain =====
function drawCard(kind,purpose,ownerId,extra={}){
 if(kind==="quiz"){draw("quizDeck",BANK.quiz,ownerId);return newCard({kind,pool:"quiz",idx:state.lastDraw.index,ownerId,purpose,...extra});}
 const pool=challengePool();
 draw(DECK_OF[pool],POOLS[pool](),ownerId);
 return newCard({kind:"challenge",pool,idx:state.lastDraw.index,ownerId,purpose,...extra});
}
function cardTitle(c){
 if(c.kind==="quiz")return c.purpose==="ttt"?"🧠 Quiz gate":"🧠 Soal kotak";
 return({challenge:"🎯 Tantangan",adult:"🔥 Tantangan 21+",pairs:"💞 Tantangan pasangan 21+"})[c.pool]||"🎯 Tantangan";
}

function cardHtml(c,inModal=false){
 const mine=c.ownerId===me?.id,who=escapeHtml(nickOf(c.ownerId)),owner=playerById(c.ownerId);
 const head=inModal?"":`<div class="card-head"><span class="chip">${cardTitle(c)}</span><span class="owner">${escapeHtml(owner?.character||"🎮")} ${who}</span></div>`;
 const note=mine?`<p class="card-note mine">🎯 Giliranmu! Hanya kamu yang bisa menjawab.</p>`:`<p class="card-note wait">⏳ Menunggu <b>${who}</b> menjawab. Semua pemain bisa melihat kartu ini.</p>`;
 const force=!mine&&host?`<button class="secondary force-skip" type="button">⏩ Host: lewati kartu</button>`:"";
 if(c.kind==="quiz"){
  const q=BANK.quiz[c.idx];
  const opts=q.a.map((a,i)=>mine
   ?`<button class="answer" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span>${escapeHtml(a)}</span></button>`
   :`<div class="option"><span class="letter">${LETTERS[i]}</span><span>${escapeHtml(a)}</span></div>`).join("");
  return `<div class="qcard ${inModal?"in-modal":""}">${head}<h3 class="qtext">${escapeHtml(q.q)}</h3><div class="options">${opts}</div>${note}${force}</div>`;
 }
 const text=POOLS[c.pool]()[c.idx];
 const acts=mine?`<div class="acts"><button data-act="done">✅ Saya lakukan</button><button data-act="swap" class="secondary">🔄 Ganti kartu</button><button data-act="skip" class="secondary">⏭ Lewati</button></div><p class="card-note">Tantangan sukarela, boleh dilewati tanpa penalti.</p>`:"";
 return `<div class="qcard challenge ${inModal?"in-modal":""}">${head}<div class="challenge-text">${escapeHtml(text)}</div>${acts}${note}${force}</div>`;
}
function bindCard(root){
 if(!root)return;
 root.querySelectorAll(".answer").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i));
 root.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>answerChallenge(b.dataset.act));
 root.querySelectorAll(".force-skip").forEach(b=>b.onclick=forceSkip);
}
// Sinkronkan modal ke semua pemain: kartu baru / pengumuman tampil sekali per id.
function syncModals(){
 const c=state?.activeCard;
 if(c){if(c.id!==shownCardId){shownCardId=c.id;SFX.play("ding");modal(cardTitle(c),cardHtml(c,true));bindCard($("modbody"));}return;}
 if(shownCardId){shownCardId=null;closeModal();}
 const a=state?.announce;
 if(a&&a.id!==shownAnnounceId){
  shownAnnounceId=a.id;
  if(a.emoji==="🪜")SFX.play("ladder");else if(a.emoji==="🐍")SFX.play("snake");else if(a.emoji==="🤝")SFX.play("draw");
  modal(a.title,`<div class="result-pop"><div class="result-emoji">${escapeHtml(a.emoji||"🎉")}</div><p>${escapeHtml(a.body)}</p><button id="annClose" type="button">Lanjut</button></div>`);
  $("annClose").onclick=closeModal;
 }
}

// ===== Lobby =====

function updatePlayers(){
 $("players").innerHTML=players.map((p,i)=>{
  const turn=!!state?.started&&currentTurnId()===p.id;
  let st,cls="";
  if(state?.started){st=turn?"Giliran":"Bermain";cls=turn?"live":"";}
  else st=state?.ready?.[p.id]?"Siap":"Belum siap";
  const sym=gameType==="ttt"&&state?.symbols?.[p.id]?`<b class="sym ${state.symbols[p.id]==="X"?"x":"o"}">${state.symbols[p.id]}</b>`:"";
  return `<div class="player ${turn?"turn":""}"><span class="token">${escapeHtml(p.character||"🎮")}</span><div class="player-meta"><b>${escapeHtml(p.nick)}${p.id===me?.id?' <i class="you">kamu</i>':""}</b><span class="pstate ${cls}">${i===0?"Host · ":""}${st}</span></div>${sym}</div>`;
 }).join("");
}
function renderCharacters(){
 const box=$("characterPicker");
 box.innerHTML=`<div class="character-tools"><input id="charSearch" placeholder="Cari emoji / karakter…"><button id="randomChar" class="secondary" type="button">🎲 Acak</button></div><div id="charGrid" class="character-grid"></div>`;
 const search=$("charSearch");
 const paint=()=>{const grid=$("charGrid");grid.innerHTML=filterChars(search.value).map(c=>`<button type="button" class="char-option ${c===selectedChar?"selected":""}" data-char="${c}">${c}</button>`).join("");grid.querySelectorAll(".char-option").forEach(b=>b.onclick=()=>{selectedChar=b.dataset.char;paint();});};
 search.oninput=paint;
 $("randomChar").onclick=()=>{selectedChar=randomChar();paint();};
 paint();
}
renderCharacters();
$("pairmode").onchange=()=>{if($("pairmode").checked)$("adultmode").checked=true;};
// ===== Layout papan: dibuat host saat game dimulai, disimpan di state (sama untuk semua pemain) =====
function shuffleArr(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a}
function genLayout(pct){
 const events=Math.max(PCT_MIN,Math.min(PCT_MAX,Math.round(pct)));
 for(let attempt=0;attempt<500;attempt++){
  const used=new Set([1,100]),ladders={},snakes={};let ok=true;
  for(let k=0;k<7&&ok;k++){
   let placed=false;
   for(let t=0;t<2000&&!placed;t++){
    const b=2+Math.floor(Math.random()*87),top=b+8+Math.floor(Math.random()*23);
    if(top<=99&&!used.has(b)&&!used.has(top)){ladders[b]=top;used.add(b);used.add(top);placed=true;}
   }
   ok=placed;
  }
  for(let k=0;k<7&&ok;k++){
   let placed=false;
   for(let t=0;t<2000&&!placed;t++){
    const h=10+Math.floor(Math.random()*90),tail=h-(8+Math.floor(Math.random()*33));
    if(tail>=2&&h<=99&&!used.has(h)&&!used.has(tail)){snakes[h]=tail;used.add(h);used.add(tail);placed=true;}
   }
   ok=placed;
  }
  if(!ok)continue;
  const free=[];for(let n=2;n<=99;n++)if(!used.has(n))free.push(n);
  const ev=shuffleArr(shuffleArr(free)).slice(0,events);
  const half=Math.ceil(events/2);
  return{quiz:ev.slice(0,half).sort((x,y)=>x-y),challenge:ev.slice(half).sort((x,y)=>x-y),ladders,snakes};
 }
 throw new Error("Layout papan gagal dibuat");
}
function settingsNow(){
 return{theme:state.theme||"cerah",game:state.game||gameType,adult:!!adult,pair:state.challengeMode==="pairs",
  pct:state.settings?.eventPct??DEFAULT_PCT,sym:state.symbols?.[me.id]||"X"};
}
function collectDraft(){
 if(!host||!$("setGame"))return;
 draft={theme:$("setTheme")?.value||draft?.theme||"cerah",game:$("setGame").value,adult:$("setAdult").checked,pair:$("setPair").checked,
  pct:+($("setPct")?.value)||draft?.pct||DEFAULT_PCT,sym:$("setSym")?.value||draft?.sym||"X"};
}
async function saveSettings(){
 const d=draft;
 const game=d.game,adultOn=!!d.adult,pairOn=adultOn&&!!d.pair;
 const pct=Math.max(PCT_MIN,Math.min(PCT_MAX,Math.round(d.pct)));
 if(game==="ttt"&&players.length>2)return alert(`Tic Tac Toe hanya untuk 2 pemain, room ini berisi ${players.length} pemain.`);
 if(game==="snake"&&players.length>4)return alert("Ular Tangga maksimal 4 pemain.");
 if(game==="hangman"&&players.length>6)return alert("Tebak Kata maksimal 6 pemain.");
 state.game=game;
 state.theme=d.theme||"cerah";
 state.challengeMode=pairOn?"pairs":"general";
 state.settings={...(state.settings||{}),eventPct:pct};
 if(game==="ttt"){
  state.symbols={};
  const other=players.find(p=>p.id!==me.id);
  state.symbols[me.id]=d.sym;
  if(other)state.symbols[other.id]=d.sym==="X"?"O":"X";
 }
 const {error}=await sb.from("rooms").update({game,adult_mode:adultOn,state}).eq("code",room);
 if(error)return alert("Pengaturan gagal disimpan: "+error.message);
 gameType=game;adult=adultOn;draft=null;
 render();
}
function renderLobby(){
 const prevNick=$("lobbyNick")?.value;
 const ready=!!state.ready?.[me.id],readyCount=players.filter(p=>state.ready?.[p.id]).length;
 const winner=state.winner?nickOf(state.winner):null;
 if(!host)draft=null;
 if(host&&!draft)draft=settingsNow();
 const d=host?draft:settingsNow(),pct=d.pct,quizN=Math.ceil(pct/2),chalN=pct-quizN,plainN=100-pct-ENDPOINTS;
 const gameName=d.game==="ttt"?"⭕ Tic Tac Toe":d.game==="hangman"?"🔤 Tebak Kata":"🐍 Ular Tangga";
 const summary=`${gameName}${d.game==="snake"?` • ${pct}% kotak soal & tantangan`:""}${d.adult?" • 🔥 21+":""}${d.pair&&d.adult?" • 💞 pasangan":""}`;
 const settingsHtml=host
  ?`<div class="settings-card"><div class="settings-head"><h3>⚙️ Pengaturan room</h3><span class="muted small">Bisa diubah sebelum game dimulai</span></div>
   <label class="field">Tema tampilan<select id="setTheme"><option value="cerah" ${d.theme==="cerah"?"selected":""}>☀️ Cerah</option><option value="senja" ${d.theme==="senja"?"selected":""}>🌅 Senja (hangat)</option><option value="malam" ${d.theme==="malam"?"selected":""}>🌙 Malam (gelap)</option></select></label>
   <label class="field">Jenis game<select id="setGame"><option value="snake" ${d.game==="snake"?"selected":""}>🐍 Ular Tangga</option><option value="ttt" ${d.game==="ttt"?"selected":""}>⭕ Tic Tac Toe</option><option value="hangman" ${d.game==="hangman"?"selected":""}>🔤 Tebak Kata</option></select></label>
   <label class="check"><input type="checkbox" id="setAdult" ${d.adult?"checked":""}><span><b>Mode tantangan 21+</b><small>Tantangan dewasa ringan, sukarela, bisa dilewati.</small></span></label>
   <label class="check"><input type="checkbox" id="setPair" ${d.pair?"checked":""}><span><b>Mode pasangan 21+</b><small>Hanya aktif jika mode 21+ menyala.</small></span></label>
   ${d.game==="snake"?`<div class="pct-box"><label class="field">Kotak soal & tantangan: <b id="pctLabel">${pct}%</b><input type="range" id="setPct" min="${PCT_MIN}" max="${PCT_MAX}" step="1" value="${pct}"></label>
    <div class="layout-preview"><span>🧠 ${quizN} soal</span><span>🎯 ${chalN} tantangan</span><span>🪜🐍 ${ENDPOINTS} tangga/ular</span><span>⬜ ${plainN} biasa</span></div></div>`:""}
   ${d.game==="ttt"?`<label class="field">Simbol host<select id="setSym"><option value="X" ${d.sym==="X"?"selected":""}>X (emas)</option><option value="O" ${d.sym==="O"?"selected":""}>O (pink)</option></select></label>`:""}
   <button id="saveSettings" type="button">💾 Terapkan pengaturan</button></div>`
  :`<div class="settings-card"><div class="settings-head"><h3>⚙️ Pengaturan room</h3></div><p class="summary">${escapeHtml(summary)}</p></div>`;
 $("game").innerHTML=`${winner?`<div class="winner-banner">🏆 ${escapeHtml(winner)} menang! Host bisa mengubah pengaturan lalu mulai ronde baru.</div>`:""}
 ${settingsHtml}
 <div class="lobby-edit"><h3>✏️ Profil & kesiapan</h3>
  <label class="field">Nama pemain<input id="lobbyNick" maxlength="18" value="${escapeHtml(prevNick??me.nick)}"></label>
  <div class="field-label">Karakter pion</div>
  <div class="character-tools"><input id="lobbyCharSearch" placeholder="Cari emoji / karakter…"><button id="lobbyRandom" class="secondary" type="button">🎲 Acak</button></div>
  <div id="lobbyCharacterPicker" class="character-grid"></div>
  <div class="row lobby-buttons"><button id="saveProfile" type="button">💾 Simpan profil</button><button id="readyToggle" type="button" class="${ready?"ready-on":"secondary"}">${ready?"✅ Saya siap":"🙋 Tandai siap"}</button></div>
 </div>
 <div class="waiting"><p>${host?"Anda host — mulai saat pemain siap.":"Menunggu host memulai game."}</p><p><b>${readyCount}/${players.length}</b> pemain siap</p></div>`;
 if(host){
  $("setGame").onchange=()=>{collectDraft();render();};
  $("setTheme").onchange=()=>{collectDraft();applyTheme(draft.theme);};
  $("setAdult").onchange=()=>{collectDraft();if(!draft.adult)draft.pair=false;render();};
  $("setPair").onchange=collectDraft;
  if($("setPct"))$("setPct").oninput=()=>{$("pctLabel").textContent=$("setPct").value+"%";collectDraft();};
  if($("setSym"))$("setSym").onchange=collectDraft;
  $("saveSettings").onclick=()=>{collectDraft();saveSettings();};
 }
 const search=$("lobbyCharSearch");
 const paint=()=>{const pk=$("lobbyCharacterPicker");pk.innerHTML=filterChars(search.value).map(c=>`<button type="button" class="char-option ${c===me.character?"selected":""}" data-char="${c}">${c}</button>`).join("");pk.querySelectorAll(".char-option").forEach(b=>b.onclick=()=>{me.character=b.dataset.char;paint();});};
 search.oninput=paint;paint();
 $("lobbyRandom").onclick=()=>{me.character=randomChar();paint();};
 $("saveProfile").onclick=async()=>{
  const nick=$("lobbyNick").value.trim()||"Player";
  const {error}=await sb.from("room_players").update({nickname:nick,character:me.character}).eq("room_code",room).eq("player_id",me.id);
  if(error)return alert("Profil gagal diperbarui: "+error.message);
  me.nick=nick;await loadPlayers();render();
 };
 $("readyToggle").onclick=async()=>{state.ready={...(state.ready||{}),[me.id]:!ready};await saveState();render();};
}

// ===== Room & jaringan =====
function newRoomState(){
 return{game:gameType,started:false,turn:0,positions:{},ttt:Array(9).fill(""),tttTurn:0,symbols:{},winner:null,winningLine:[],tttResult:null,
  challengeMode:$("pairmode").checked&&adult?"pairs":"general",ready:{},activeCard:null,announce:null,log:"",drawHistory:{},settings:{eventPct:DEFAULT_PCT}};
}
async function loadPlayers(){
 const {data}=await sb.from("room_players").select("*").eq("room_code",room);
 players=(data||[]).map(p=>({id:p.player_id,nick:p.nickname,character:p.character||"🎮"}));
 const own=players.find(p=>p.id===me?.id);if(own&&me){me.nick=own.nick;me.character=own.character;}
}
function subscribe(){
 if(channel)sb.removeChannel(channel);
 channel=sb.channel("room-"+room)
  .on("postgres_changes",{event:"*",schema:"public",table:"rooms",filter:"code=eq."+room},payload=>{
   if(payload.new?.state){state=payload.new.state;adult=payload.new.adult_mode;gameType=payload.new.game;render();}
  })
  .on("postgres_changes",{event:"*",schema:"public",table:"room_players",filter:"room_code=eq."+room},async()=>{await loadPlayers();render();})
  .subscribe();
}
async function createRoom(){
 if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");
 me={id:uid(),nick:getNick(),character:selectedChar};
 adult=$("adultmode").checked;gameType=$("gameselect").value;room=randCode();host=true;
 state=newRoomState();initSessionDecks();
 const {error}=await sb.from("rooms").insert({code:room,host_id:me.id,game:gameType,adult_mode:adult,state});
 if(error){room=null;return alert(error.message);}
 await joinCommon(true);
}
async function joinRoom(){
 if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");
 const code=$("roomcode").value.trim().toUpperCase();if(!code)return alert("Masukkan kode room");
 me={id:uid(),nick:getNick(),character:selectedChar};host=false;
 const {data,error}=await sb.from("rooms").select("*").eq("code",code).single();
 if(error)return alert("Room tidak ditemukan: "+error.message);
 room=code;adult=data.adult_mode;gameType=data.game;
 await joinCommon(false);
}
async function joinCommon(created){
 const {data:rd,error:rerr}=await sb.from("rooms").select("*").eq("code",room).single();
 if(rerr)return alert(rerr.message);
 state=rd.state;adult=rd.adult_mode;gameType=rd.game;
 await loadPlayers();
 if(players.length>=(MAX_PLAYERS[gameType]||4)&&!players.some(p=>p.id===me.id))return alert("Room penuh.");
 if(!players.some(p=>p.id===me.id)){
  const {error}=await sb.from("room_players").insert({room_code:room,player_id:me.id,nickname:me.nick,character:me.character});
  if(error)return alert(error.message);
 }
 await loadPlayers();
 state.symbols=state.symbols||{};
 if(gameType==="ttt"){
  if(created)state.symbols[me.id]="X";
  else{const other=players.find(p=>p.id!==me.id);if(other){const pref=$("symbolChoice").value;state.symbols[me.id]=pref;state.symbols[other.id]=pref==="X"?"O":"X";}}
  await saveState();
 }
 show("room");$("codeDisplay").textContent=room;$("connection").textContent="🟢 Online • "+room;
 lastLog=null;subscribe();render();
}
async function saveState(){const {error}=await sb.from("rooms").update({state}).eq("code",room);if(error)alert(error.message)}
$("create").onclick=createRoom;$("join").onclick=joinRoom;
$("stop").onclick=stopGame;
$("sfx").onclick=()=>{SFX.toggle();syncSfxBtn();SFX.play("click");};
syncSfxBtn();
document.addEventListener("pointerdown",()=>SFX.unlock(),{once:true});
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("button"))SFX.play("click")});
$("copy").onclick=()=>{const url=location.href.split("?")[0]+"?room="+room;navigator.clipboard.writeText(url).then(()=>alert("Link undangan disalin: "+url));};
$("leave").onclick=async()=>{
 if(channel)await sb.removeChannel(channel);
 if(me&&room)await sb.from("room_players").delete().eq("room_code",room).eq("player_id",me.id);
 room=null;me=null;players=[];state=null;channel=null;shownCardId=null;shownAnnounceId=null;lastLog=null;closeModal();show("home");$("connection").textContent="Keluar dari room";
};
$("start").onclick=async()=>{
 if(!host)return alert("Host yang memulai game.");
 if(players.length<2)return alert("Minimal 2 pemain.");
 const notReady=players.filter(p=>!state.ready?.[p.id]);
 if(notReady.length&&!confirm(`${notReady.length} pemain belum siap. Mulai tetap?`))return;
 state.started=true;state.ready={};state.winner=null;state.winningLine=[];state.tttResult=null;state.activeCard=null;state.announce=null;
 state.log="Game dimulai! Semoga seru 🎉";state.game=gameType;
 if(gameType==="snake")state.layout=genLayout(state.settings?.eventPct??DEFAULT_PCT);
 if(gameType==="snake"){state.positions={};players.forEach(p=>state.positions[p.id]=0);state.turn=0;}
 else if(gameType==="ttt"){state.ttt=Array(9).fill("");state.tttTurn=0;state.tttMarks={};}
 else{newHangman({});}
 initSessionDecks();await saveState();render();
};
function applyTheme(t){document.body.dataset.theme=t||"cerah"}
function render(){
 if(!room||!state||!me)return;
 applyTheme(state.theme);
 gameType=state.game||gameType;
 if(state.log!==lastLog){if(lastLog!==null&&state.log)soundForLog(state.log);lastLog=state.log;}
 updatePlayers();
 const playing=state.started||(gameType==="ttt"&&!!state.tttResult);
 $("start").disabled=!host||state.started;
 $("start").textContent=state.started?"Game berlangsung":"▶ Mulai game";
 $("stop").classList.toggle("hidden",!(host&&state.started));
 if(!playing)renderLobby();
 else if(gameType==="snake")renderSnake();
 else if(gameType==="hangman")renderHangman();
 else renderTTT();
 syncModals();
}

async function stopGame(){
 if(!host)return alert("Hanya host yang bisa menghentikan game.");
 if(!state.started)return;
 if(!confirm("Hentikan permainan dan kembali ke menu room? Posisi dan kartu akan direset."))return;
 state.started=false;state.activeCard=null;state.announce=null;state.winner=null;state.winningLine=[];state.tttResult=null;
 state.positions={};state.turn=0;state.tttTurn=0;state.ttt=Array(9).fill("");state.tttMarks={};state.dice=null;state.layout=null;state.hm=null;
 state.log="⏹ Game dihentikan host. Kembali ke menu room.";
 busy=false;answering=false;draft=null;
 await saveState();render();
}

// ===== Tebak Kata: giliran menebak huruf, nyawa bersama 6, poin per huruf benar =====
function newHangman(scores){
 const pick=BANK.words[Math.floor(Math.random()*BANK.words.length)];
 const sc={};players.forEach(p=>sc[p.id]=(scores&&scores[p.id])||0);
 state.hm={word:pick.w,hint:pick.h,guessed:[],lives:6,scores:sc,over:false,result:null,round:((state.hm?.round)||0)+1};
 state.turn=0;state.started=true;
}
async function guessLetter(ch){
 const hm=state.hm;
 if(!hm||hm.over||answering||busy||currentTurnId()!==me?.id||hm.guessed.includes(ch))return;
 answering=true;
 try{
  hm.guessed.push(ch);
  const count=[...hm.word].filter(x=>x===ch).length;
  if(count){hm.scores[me.id]=(hm.scores[me.id]||0)+count;state.log=`✅ ${me.nick} menebak "${ch}" (+${count} poin)`;}
  else{hm.lives--;state.log=`❌ ${me.nick} salah menebak "${ch}". Nyawa tersisa ${hm.lives}.`;}
  const solved=[...hm.word].every(x=>hm.guessed.includes(x));
  if(solved){hm.over=true;hm.result="win";state.log=`🏆 Kata "${hm.word}" terbongkar!`;}
  else if(hm.lives<=0){hm.over=true;hm.result="lose";state.log=`💀 Nyawa habis. Kata yang benar: ${hm.word}.`;}
  else state.turn=(state.turn+1)%players.length;
  await saveState();
 }finally{answering=false;render();}
}
async function skipHmTurn(){
 if(!host||!state.hm||state.hm.over||answering)return;
 answering=true;
 try{state.turn=(state.turn+1)%players.length;state.log=`⏩ Host melewati giliran ${nickOf(currentTurnId())}.`;await saveState();}
 finally{answering=false;render();}
}
async function nextHmRound(){
 if(!host||!state.hm||!state.hm.over)return;
 newHangman(state.hm.scores);
 state.log="Ronde baru dimulai!";
 await saveState();render();
}
function renderHangman(){
 const hm=state.hm;
 if(!hm){$("game").innerHTML="";return;}
 const turn=playerById(currentTurnId());
 const mine=!hm.over&&turn?.id===me.id;
 const shown=[...hm.word].map(ch=>({ch:hm.guessed.includes(ch)||hm.over?ch:"",miss:hm.over&&!hm.guessed.includes(ch)}));
 const word=shown.map(x=>`<span class="hm-slot ${x.ch?"open":""} ${x.miss?"reveal":""}">${x.ch}</span>`).join("");
 const lives=Array.from({length:6},(_,i)=>`<i class="life ${i<hm.lives?"on":""}"></i>`).join("");
 const keys="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(ch=>{
  const used=hm.guessed.includes(ch);
  return `<button type="button" class="key ${used?(hm.word.includes(ch)?"hit":"miss"):""}" data-ch="${ch}" ${used||!mine?"disabled":""}>${ch}</button>`;
 }).join("");
 const scores=players.map(p=>`<div class="score ${p.id===turn?.id&&!hm.over?"turn":""}"><span>${escapeHtml(p.character||"🎮")}</span><b>${escapeHtml(p.nick)}</b><small>${hm.scores[p.id]||0} poin</small></div>`).join("");
 const status=hm.over?(hm.result==="win"?"🏆 Kata terbongkar!":"💀 Nyawa habis"):(mine?"Giliranmu: pilih satu huruf.":`Menunggu ${escapeHtml(turn?.nick||"")} menebak.`);
 $("game").innerHTML=`
  <div class="turnbar"><div><span class="eyebrow">RONDE ${hm.round||1}</span><h3>${escapeHtml(turn?.character||"")} ${escapeHtml(hm.over?"Ronde selesai":turn?.nick||"")}</h3></div>
  <div class="legend"><span>💡 ${escapeHtml(hm.hint)}</span></div></div>
  <div class="hm-word">${word}</div>
  <div class="hm-meta"><div class="hm-lives" title="Nyawa bersama">${lives}</div><span class="hm-status">${status}</span></div>
  <div class="keyboard">${keys}</div>
  <div class="log">${escapeHtml(state.log||"")}</div>
  <div class="row hm-actions">
   ${hm.over&&host?`<button id="nexthm" type="button">▶ Ronde berikutnya</button>`:""}
   ${!hm.over&&host&&turn&&turn.id!==me.id?`<button id="hmskip" class="secondary force-skip" type="button">⏩ Host: lewati giliran</button>`:""}
  </div>
  <div class="scores">${scores}</div>`;
 document.querySelectorAll(".key").forEach(b=>b.onclick=()=>guessLetter(b.dataset.ch));
 if($("nexthm"))$("nexthm").onclick=nextHmRound;
 if($("hmskip"))$("hmskip").onclick=skipHmTurn;
}

// ===== Ular Tangga =====
function renderSnake(){
 const turn=playerById(currentTurnId()),turnId=turn?.id;
 const mode=adult?(state.challengeMode==="pairs"?"pairs":"adult"):"general";
 const cells=boardNumbers().map(n=>{
  let cls="cell",tag="";
  const ev=eventKind(n);
  if(ev==="quiz"){cls+=" quiz";tag="🧠";}
  if(ev==="challenge"){cls+=" challenge "+mode;tag=mode==="pairs"?"💞":mode==="adult"?"🔥":"🎯";}
  if(layoutOf().ladders[n]){cls+=" ladder";tag="🪜";}
  if(layoutOf().snakes[n]){cls+=" snake";tag="🐍";}
  if(n===100){cls+=" finish";tag="🏁";}
  const occ=players.filter(p=>(state.positions?.[p.id]||0)===n).map(p=>`<span class="pip" title="${escapeHtml(p.nick)}">${escapeHtml(p.character||"🎮")}</span>`).join("");
  return `<div class="${cls}" id="cell-${n}"><span class="number">${n}</span><span class="tag">${tag}</span><span class="pips">${occ}</span></div>`;
 }).join("");
 const spin=!!state.dice&&state.dice.id!==lastDiceId;if(spin)lastDiceId=state.dice.id;
 const label=state.activeCard?"Menunggu jawaban…":canRoll()?"🎲 Lempar dadu":`Giliran ${escapeHtml(turn?.nick||"")}`;
 $("game").innerHTML=`
  <div class="turnbar"><div><span class="eyebrow">GILIRAN</span><h3>${escapeHtml(turn?.character||"")} ${escapeHtml(turn?.nick||"")}</h3></div>
  <div class="legend"><span>🧠 Soal</span><span>${mode==="general"?"🎯 Tantangan":mode==="pairs"?"💞 Pasangan 21+":"🔥 Tantangan 21+"}</span><span>🪜 Tangga</span><span>🐍 Ular</span></div></div>
  <div class="board">${cells}</div>
  <div class="dicewrap"><div id="diceface" class="dice ${spin?"rolling":""}">${diceFace(state.dice?.value)}</div><div class="dice-side"><button id="dice" type="button" ${canRoll()?"":"disabled"}>${label}</button><div class="log">${escapeHtml(state.log||"Lempar dadu untuk mulai!")}</div></div></div>
  <div id="cardSlot">${state.activeCard?cardHtml(state.activeCard):""}</div>
  <div class="scores">${players.map(p=>`<div class="score ${p.id===turnId?"turn":""}"><span>${escapeHtml(p.character||"🎮")}</span><b>${escapeHtml(p.nick)}</b><small>kotak ${state.positions?.[p.id]||0}</small></div>`).join("")}</div>`;
 const d=$("dice");if(d)d.onclick=roll;
 bindCard($("cardSlot"));
}
async function walk(from,to){
 if(from===to)return;
 const step=to>from?1:-1;
 for(let s=from+step;;s+=step){
  state.positions[me.id]=s;SFX.play("tick");await saveState();renderSnake();await delay(200);
  if(s===to)break;
 }
}
async function jumpTo(t){state.positions[me.id]=t;await saveState();renderSnake();await delay(450);}
function setWinner(id){
 state.winner=id;state.started=false;state.activeCard=null;state.positions[id]=100;
 state.log=`🏆 ${nickOf(id)} menang!`;
 state.announce={id:uid(),title:"🏆 Pemenang!",emoji:"🏆",body:`${nickOf(id)} berhasil mencapai kotak 100! 🎉`};
}

async function roll(){
 if(!canRoll())return;
 busy=true;
 const btn=$("dice");if(btn)btn.disabled=true;
 const result=1+Math.floor(Math.random()*6);
 const old=Number(state.positions?.[me.id]||0),raw=old+result,dest=raw>100?200-raw:raw;
 state.dice={id:uid(),value:result,by:me.id};   // hasil dadu ikut tersimpan sampai pion selesai
 state.log=`🎲 ${me.nick} melempar ${result}`+(raw>100?` — memantul ke ${dest}`:"");
 await saveState();renderSnake();
 await delay(720);
 if(raw>100){await walk(old,100);await walk(100,dest);}
 else await walk(old,dest);
 if(dest===100){setWinner(me.id);await saveState();busy=false;render();return;}
 await resolveLanding(dest);
}
async function resolveLanding(pos){
 let at=pos,note="",emoji="",title="";
 if(layoutOf().ladders[at]){emoji="🪜";title="Naik tangga!";note=`Pion naik dari kotak ${at} ke kotak ${layoutOf().ladders[at]}.`;at=layoutOf().ladders[at];await jumpTo(at);}
 else if(layoutOf().snakes[at]){emoji="🐍";title="Terkena ular!";note=`Pion turun dari kotak ${at} ke kotak ${layoutOf().snakes[at]}.`;at=layoutOf().snakes[at];await jumpTo(at);}
 state.positions[me.id]=at;
 const kind=eventKind(at);
 if(kind){
  state.activeCard=drawCard(kind,"snake",me.id);
  state.announce=null;
  state.log=`${me.nick} di kotak ${at} — ${kind==="quiz"?"jawab soal":"lakukan tantangan"}!`;
 }else{
  if(note)state.announce={id:uid(),title,emoji,body:note};
  state.log=`${me.nick} berhenti di kotak ${at}.`;
  advanceTurn();
 }
 await saveState();busy=false;render();
}
// Jawaban kuis: hanya pemilik kartu (giliran) yang bisa memanggil ini.

async function answerQuiz(choice){
 const c=state.activeCard;
 if(answering||!c||c.kind!=="quiz"||c.ownerId!==me?.id)return;
 answering=true;
 try{
  const ok=choice===BANK.quiz[c.idx].correct;
  state.activeCard=null;
  if(c.purpose==="snake"){
   const pos=Number(state.positions[me.id]||0);
   const np=ok?Math.min(100,pos+2):Math.max(0,pos-1);
   state.positions[me.id]=np;
   state.log=ok?`✅ ${me.nick} benar! Maju 2 kotak ke ${np}.`:`❌ ${me.nick} salah. Mundur 1 kotak ke ${np}.`;
   if(np===100)setWinner(me.id);else advanceTurn();
  }else{
   if(ok){
    const sym=state.symbols?.[me.id]||"X";
    state.tttMarks=state.tttMarks||{};
    state.ttt[c.cell]=sym;
    const marks=[...(state.tttMarks[me.id]||[]),c.cell];
    const line=winningLine(state.ttt);
    if(line){
     state.tttMarks[me.id]=marks;
     state.log=`✅ ${me.nick} benar dan menaruh ${sym}.`;
     finishTTT(line,me.id);
    }else{
     let note="";
     if(marks.length>3){const old=marks.shift();state.ttt[old]="";note=` Tanda tertua di kotak ${old+1} terganti.`;}
     state.tttMarks[me.id]=marks;
     state.log=`✅ ${me.nick} benar dan menaruh ${sym}.${note}`;
     nextTTT();
    }
   }else{state.log=`❌ ${me.nick} salah jawab. Giliran berpindah.`;nextTTT();}
  }
  await saveState();
 }finally{answering=false;render();}
}
// Tantangan: "done" / "skip" menutup kartu; "swap" hanya mengganti kartu (belum dijawab).
async function answerChallenge(act){
 const c=state.activeCard;
 if(answering||!c||c.kind!=="challenge"||c.ownerId!==me?.id)return;
 answering=true;
 try{
  if(act==="swap"){
   draw(DECK_OF[c.pool],POOLS[c.pool](),me.id);
   c.idx=state.lastDraw.index;c.id=uid();   // id baru → kartu tampil ulang untuk semua pemain
   c.swaps=(c.swaps||0)+1;
   state.log=`🔄 ${me.nick} mengganti kartu tantangan.`;
   await saveState();return;
  }
  const done=act==="done";
  state.activeCard=null;
  state.log=done?`✅ ${me.nick} melakukan tantangannya!`:`⏭ ${me.nick} melewati tantangan (tanpa penalti).`;
  if(c.purpose==="snake"){if(state.started&&!state.winner)advanceTurn();}
  else if(state.tttResult)state.tttResult.challengeStatus=done?"done":"skipped";
  await saveState();
 }finally{answering=false;render();}
}
// Host dapat melewati kartu jika pemilik kartu tidak aktif/keluar.
async function forceSkip(){
 const c=state.activeCard;
 if(!host||!c||answering)return;
 answering=true;
 try{
  state.activeCard=null;
  state.log=`⏩ Host melewati kartu ${nickOf(c.ownerId)}.`;
  if(c.purpose==="snake"){if(state.started&&!state.winner)advanceTurn();}
  else if(c.kind==="quiz")nextTTT();
  else if(state.tttResult)state.tttResult.challengeStatus="skipped";
  await saveState();
 }finally{answering=false;render();}
}

// ===== Tic Tac Toe =====
function finishTTT(line,winnerId){
 state.started=false;state.winningLine=line||[];
 if(!line){
  state.winner=null;state.tttResult={tie:true};state.log="🤝 Seri!";
  state.announce={id:uid(),title:"🤝 Seri",emoji:"🤝",body:"Pertandingan seri! Tidak ada pemain yang kalah."};
  return;
 }
 const loser=players.find(p=>p.id!==winnerId);
 state.winner=winnerId;
 const useChallenge=adult&&!!loser;
 state.tttResult={winnerId,loserId:loser?.id||null,winnerName:nickOf(winnerId),loserName:loser?nickOf(loser.id):"",challengeStatus:useChallenge?"pending":"disabled"};
 state.log=`🏆 ${nickOf(winnerId)} memenangkan permainan.`;
 if(useChallenge)state.activeCard=drawCard("challenge","ttt",loser.id);
 else state.announce={id:uid(),title:"🏆 Pemenang!",emoji:"🏆",body:`${nickOf(winnerId)} menang! Mode tantangan 21+ tidak aktif.`};
}

function renderTTT(){
 const turn=playerById(currentTurnId()),sym=state.symbols?.[turn?.id]||"X";
 const wins=state.winningLine||[],r=state.tttResult;
 const live=state.started&&!state.activeCard&&turn?.id===me.id;
 const mine=(state.tttMarks?.[turn?.id])||[],oldest=mine.length>=3?mine[0]:-1;
 let banner="";
 if(!state.started&&r){
  banner=r.tie?`<div class="winner-banner">🤝 Seri</div>`
   :`<div class="winner-banner">🏆 ${escapeHtml(r.winnerName)} menang!${r.challengeStatus==="pending"?` Menunggu ${escapeHtml(r.loserName)} menjawab tantangan.`:r.challengeStatus==="done"?" Tantangan selesai.":r.challengeStatus==="skipped"?" Tantangan dilewati.":""}</div>`;
 }
 const cells=state.ttt.map((v,i)=>`<button type="button" class="tcell ${v==="X"?"x":v==="O"?"o":""} ${wins.includes(i)?"win":""} ${i===oldest?"out":""}" data-i="${i}" ${live&&!v?"":"disabled"}>${v}</button>`).join("");
 const info=mine.length>=3?`Tanda ${sym} sudah 3. Jawaban benar berikutnya akan mengganti tanda tertua (bergaris).`:`Tanda ${sym} ${escapeHtml(turn?.nick||"")}: ${mine.length}/3`;
 $("game").innerHTML=`${banner}
  <div class="turnbar"><div><span class="eyebrow">GILIRAN</span><h3>${escapeHtml(turn?.character||"")} ${escapeHtml(turn?.nick||"")} <span class="sym ${sym==="X"?"x":"o"}">${sym}</span></h3></div>
  <div class="legend"><span>🧠 Jawab soal untuk memasang ${sym}</span><span>Maks. 3 tanda</span></div></div>
  <div class="ttt-wrap"><div class="ttt">${cells}</div><p class="ttt-info">${info}</p></div>
  <div class="log">${escapeHtml(state.log||"")}</div>
  <div id="cardSlot">${state.activeCard?cardHtml(state.activeCard):""}</div>
  ${!state.started&&host?`<div class="row"><button id="resettt" class="secondary" type="button">🔁 Rematch</button></div>`:""}`;
 document.querySelectorAll(".tcell").forEach(b=>b.onclick=()=>gate(+b.dataset.i));
 bindCard($("cardSlot"));
 if($("resettt"))$("resettt").onclick=resetTTT;
}
// Pemain giliran memilih kotak → kartu soal dibuat dan tampil untuk semua pemain.
async function gate(i){
 if(busy||answering||!state.started||state.activeCard||state.ttt[i]||currentTurnId()!==me?.id)return;
 busy=true;
 try{
  state.activeCard=drawCard("quiz","ttt",me.id,{cell:i});
  state.log=`${me.nick} memilih kotak ${i+1} — jawab soal dulu!`;
  await saveState();
 }finally{busy=false;render();}
}
async function resetTTT(){
 if(!host)return alert("Host saja.");
 state.ttt=Array(9).fill("");state.tttMarks={};state.tttTurn=0;state.started=true;state.winner=null;state.winningLine=[];
 state.tttResult=null;state.activeCard=null;state.announce=null;state.log="Rematch dimulai!";
 await saveState();render();
}

// ===== Start-up =====
if(new URLSearchParams(location.search).get("room"))$("roomcode").value=new URLSearchParams(location.search).get("room");
