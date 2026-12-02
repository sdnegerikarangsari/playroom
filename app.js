// Konfigurasi Supabase tetap di sini: jangan ubah URL/key yang telah Anda pasang.
const SUPABASE_URL="https://kbctgifiumfjzaoefyqd.supabase.co", SUPABASE_ANON_KEY="sb_publishable_PCnqYdqfmWSurwe0VL4CpA_OSsiCdbd";
const configured=!SUPABASE_URL.includes("PASTE_")&&!SUPABASE_ANON_KEY.includes("PASTE_");
const sb=configured&&typeof supabase!=="undefined"?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
let draft=null,lastLog=null,lastDiceId=null;
let solo=false,room=null,me=null,channel=null,players=[],state=null,adult=false,gameType="snake",host=false,selectedChar="🐸",busy=false,answering=false,shownCardId=null,shownAnnounceId=null;
const CHARS=["🐸","🐼","🦊","🐵","🐰","🐲","🐥","🐙","🐯","🦁","🐨","🐻","🐻‍❄️","🐮","🐷","🐭","🐹","🐱","🐶","🐺","🦝","🦄","🐴","🦓","🦒","🦔","🐢","🐍","🦎","🐊","🦖","🦕","🐳","🐬","🦈","🐠","🐡","🦀","🦞","🦋","🐝","🐞","🦉","🦅","🦜","🦩","🦚","🐧","🐤","🦢","🦭","🐘","🦛","🦏","🦘","🦥","🦦","🦫","🐿️","🌵","🍄","🌈","⭐","🌙","🔥","⚡","🎮","👾","🤖","👻","💀","🎃","😎","🥷","🧙","🧛","🧟","🦸","🦹","🧑‍🚀","🧑‍🎤","🧑‍🎨","🧑‍🍳","🧑‍🔬","🧑‍💻","🧑‍🚒","🧑‍🎓","🧑‍⚖️","🧑‍🌾","🧑‍🏫","🧑‍🔧","🧑‍🚴","🧑‍🎮","👑","💎","🎯","🚀","🏆","🧸","🍀","🌻","🍉","🍓","🍒","🥑","🧋","🍕","🍩","🧁","🎵","🎸","🎧","📚","🛸","🏹","🦾","🧿","🪄","💫","🪷","🦜","🪼","🐾","🦇","🪻","🪸"];
CHARS.push(..."🐉 🐈‍⬛ 🦤 🦣 🦆 🦃 🐓 🐣 🦗 🪳 🕷️ 🦂 🐌 🪱 🦟 🪰 🪲 🦐 🦑 🦪 🪇 🪁 🎲 🧩 🎭 🎨 🎹 🎤 🎻 🎺 🥁 🪘 🎙️ 📷 💡 🪐 ☄️ 🌟 🌤️ 🌊 ❄️ ☃️ 🌪️ 🌱 🌳 🌴 🌾 🌷 🌹 🌸 🌼 🪴 🧃 🍿 🍔 🌮 🍟 🍜 🍣 🍰 🍪 🍫 🍦 🥤 🧉 🍵 🥨 🧀 🥞 🧇 🍯 🫐 🥝 🍍 🥥 🥭 🍋 🍑 🍌 🍇 🥕 🌽 🥦 🍆 🫑 🥔 🧄 🧅 🧊 🛹 🚲 🛵 🚗 🚕 🚙 🚌 🚎 🚓 🚑 🚒 🚜 🚂 🚁 ✈️ 🚤 ⛵ 🚢 🗼 🏰 🏯 🏟️ 🎡 🎢 🏖️ 🏕️ ⛺ 🏔️ 🌋 🏝️ 🏜️ 🏠 🏢 🏫 🏥 🏪 🏭 🗽 🗿 🎪 🎠 🎟️ 🪅 🪩 🪆 🧵 🧶 🪡 🧢 👒 🎩 🪖 ⛑️ 🦺 🥽 🕶️ 👓 🧤 🧣 🧥 👗 👘 🥻 🩱 🩳 👔 👕 👚 👟 🥾 🛼 🩰 🧑‍🦽 🧑‍🦼 🧑‍🦯 🧑‍🍼 🧑‍🦳 🧑‍🦱 🧑‍🦰 🧑‍🦲 🧑‍🦻 🧑‍⚕️ 🧑‍✈️ 🧑‍🏭 🧑‍💼 🧑‍🏋️ 🧑‍🤸 🧑‍🏄 🧑‍🧗 🧑‍⛷️ 🧑‍🎿 🧑‍🤿 🧑‍🚣 🧑‍🛼 🧑‍🏌️ 🧑‍🎾 🧑‍🏀 🧑‍⚽ 🧑‍🏈 🧑‍🏉 🧑‍🎳 🧑‍🎬 🧑‍🎼 🧑‍🎧 🧑‍📷 🧑‍📚 🧑‍💡 🧑‍🔮 🧑‍🪄 🧑‍🧿 🧑‍🐉 🧑‍🦋 🧑‍🐾 🧑‍🌈 🧑‍🔥 🧑‍⚡ 🧑‍🌙 🧑‍⭐ 🧑‍💎 🧑‍🏆".split(" "));
(function cleanChars(){
 const strip=x=>x.replace(/\uFE0F/g,"");
 const okZwj=new Set("🐻‍❄ 🐈‍⬛ 🧑‍🚀 🧑‍🎤 🧑‍🎨 🧑‍🍳 🧑‍🔬 🧑‍💻 🧑‍🚒 🧑‍🎓 🧑‍⚖ 🧑‍🌾 🧑‍🏫 🧑‍🔧 🧑‍⚕ 🧑‍✈ 🧑‍🏭 🧑‍💼 🧑‍🎄 🧑‍🦽 🧑‍🦼 🧑‍🦯 🧑‍🍼 🧑‍🦳 🧑‍🦱 🧑‍🦰 🧑‍🦲".split(" ").map(strip));
 const seen=new Set();
 let out=CHARS.filter(c=>{if(seen.has(c))return false;seen.add(c);return !c.includes("\u200d")||okZwj.has(strip(c))});
 try{ // buang karakter yang di perangkat ini tampil sebagai lebih dari satu gambar
  const cv=document.createElement("canvas").getContext("2d");
  cv.font="40px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
  const ref=cv.measureText("🐸").width;
  if(ref>0){const f=out.filter(c=>cv.measureText(c).width<=ref*1.3);if(f.length>40)out=f}
 }catch(e){}
 CHARS.length=0;CHARS.push(...out);
})();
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
  roll:()=>{for(let i=0;i<13;i++)noise(i*.09,.07,.18-i*.008)},
  ding:()=>{tone(784,0,.28,"sine",.18);tone(1175,.09,.4,"sine",.14)},
  correct:()=>[523,659,784].forEach((f,i)=>tone(f,i*.09,.25,"triangle",.16)),
  wrong:()=>{tone(320,0,.22,"sawtooth",.07,190);tone(200,.18,.3,"sawtooth",.07,130)},
  ladder:()=>[392,494,587,784].forEach((f,i)=>tone(f,i*.08,.22,"triangle",.16)),
  snake:()=>tone(560,0,.7,"sawtooth",.07,120),
  win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.32,"triangle",.18)),
  draw:()=>{tone(440,0,.3,"sine",.14);tone(440,.25,.3,"sine",.12)}
 };
 return{
  audio,on:()=>on,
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
 else if(l.startsWith("💥"))SFX.play("ding");
}

// ===== Themesong: musik latar prosedural per tema (tanpa file audio) =====
const MUSIC=(()=>{
 const KEY="playroom-music",hz=n=>440*Math.pow(2,(n-69)/12);
 let on=localStorage.getItem(KEY)!=="off",vol=Math.min(1,Math.max(0,parseFloat(localStorage.getItem(KEY+"-vol")||"0.5")));
 let ctx=null,bus=null,master=null,noiseBuf=null,timer=null,step=0,nextT=0,theme="cerah",want="cerah";
 const CH=[[0,4,7],[0,3,7],[0,4,7,11],[0,3,7,10],[0,4,7,10]];
 const T={
  cerah:{bpm:112,pad:"triangle",arp:2,mel:30,drum:1,scale:[0,2,4,7,9],key:72,prog:[[48,0],[43,0],[45,1],[41,0]]},
  senja:{bpm:90,pad:"sine",arp:2,mel:24,drum:1,scale:[0,2,4,7,9],key:72,prog:[[41,2],[43,4],[40,3],[45,3]]},
  malam:{bpm:78,pad:"sine",arp:4,mel:20,drum:2,scale:[0,3,5,7,10],key:69,prog:[[45,3],[41,2],[48,2],[43,4]]},
  sensual:{bpm:66,pad:"sine",arp:4,mel:16,drum:3,scale:[0,2,4,7,9],key:67,prog:[[50,3],[43,4],[48,2],[45,3]]}
 };
 function setup(){
  ctx=SFX.audio();if(!ctx)return false;
  if(!master){
   master=ctx.createGain();master.gain.value=vol*.6;master.connect(ctx.destination);
   bus=ctx.createGain();bus.connect(master);
   const dl=ctx.createDelay(1),fb=ctx.createGain(),lp=ctx.createBiquadFilter(),wet=ctx.createGain();
   dl.delayTime.value=.36;fb.gain.value=.32;lp.type="lowpass";lp.frequency.value=2200;wet.gain.value=.35;
   bus.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(master);
   noiseBuf=ctx.createBuffer(1,ctx.sampleRate*.3,ctx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  }
  return true;
 }
 function tone(f,t,dur,type,v,atk){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+atk);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.05);
 }
 function kick(t,v){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);g.connect(master);o.start(t);o.stop(t+.25);}
 function hiss(t,v,freq,dur){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noiseBuf;f.type="bandpass";f.frequency.value=freq;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);}
 function sched(i,t){
  const c=T[theme],spb=60/c.bpm,sd=spb/4,bar=Math.floor(i/16),s=i%16,[root,q]=c.prog[bar%4],iv=CH[q];
  const sw=(c.drum===3&&s%2===1)?sd*.2:0;
  if(s===0)iv.forEach(x=>tone(hz(root+12+x),t,spb*3.9,c.pad,.075,.35));
  if(s===0||s===8)tone(hz(root),t,spb*1.7,"sine",.2,.02);
  if(s%c.arp===0){const k=(s/c.arp+bar)%iv.length;tone(hz(root+24+iv[k]),t+sw,sd*c.arp*.95,"triangle",.06,.01);}
  const r=((i*2654435761)>>>0)%100;
  if(s%2===0&&r<c.mel){const sc=c.scale;tone(hz(c.key+sc[(r*7+bar)%sc.length]+(r%3===0?12:0)),t,sd*3.2,"sine",.09,.02);}
  if(c.drum===1){if(s===0||s===8)kick(t,.3);if(s%4===2)hiss(t,.05,7000,.05);if(s===4||s===12)hiss(t,.07,1800,.12);}
  else if(c.drum===2){if(s===0||s===10)kick(t,.26);if(s%2===0)hiss(t,.03,8000,.04);if(s===8)hiss(t,.06,2200,.1);}
  else{if(s===0)kick(t,.16);if(s===4||s===12)hiss(t+sw,.04,5000,.18);}
 }
 function tick(){
  if(!ctx)return;
  if(nextT<ctx.currentTime-.5)nextT=ctx.currentTime+.05;
  while(nextT<ctx.currentTime+.4){
   if(step%16===0&&theme!==want){theme=want;}
   sched(step,nextT);nextT+=60/T[theme].bpm/4;step=(step+1)%64;
  }
 }
 function start(){
  if(!on||timer||!setup())return;
  if(ctx.state==="suspended")ctx.resume();
  master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(vol*.6,ctx.currentTime,.3);
  nextT=ctx.currentTime+.1;timer=setInterval(tick,40);
 }
 function stop(){if(timer){clearInterval(timer);timer=null}if(master)master.gain.setTargetAtTime(0,ctx.currentTime,.1);}
 document.addEventListener("visibilitychange",()=>{if(document.hidden){if(timer){clearInterval(timer);timer=null}}else start()});
 return{
  on:()=>on,vol:()=>vol,start,stop,
  toggle(){on=!on;localStorage.setItem(KEY,on?"on":"off");on?start():stop();return on},
  setVol(v){vol=Math.min(1,Math.max(0,v));localStorage.setItem(KEY+"-vol",String(vol));if(master)master.gain.setTargetAtTime(vol*.6,ctx.currentTime,.05)},
  setTheme(t){if(!T[t])t="cerah";want=t;if(!timer)theme=t},
  playing:()=>!!timer
 };
})();
function syncMusicBtn(){const b=$("music");if(b){b.textContent="🎵";b.classList.toggle("off",!MUSIC.on());b.title=MUSIC.on()?"Matikan musik":"Nyalakan musik"}const v=$("musicVol");if(v)v.value=MUSIC.vol()}
function syncSfxBtn(){const b=$("sfx");if(b)b.textContent=SFX.on()?"🔊":"🔇"}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
let diceAnimUntil=0,diceTimer=null;const DICE_MS=1250;
function startDiceAnim(){
 diceAnimUntil=Date.now()+DICE_MS;clearInterval(diceTimer);
 diceTimer=setInterval(()=>{
  if(Date.now()<diceAnimUntil)return;
  clearInterval(diceTimer);diceTimer=null;
  const el=$("diceface");if(el){el.classList.remove("rolling");el.classList.add("landed");el.style.animationDelay=""}
 },85);
}
const DICE=["","⚀","⚁","⚂","⚃","⚄","⚅"];
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function diceCube(v){
 const [x,y]=DICE_ROT[v]||[0,0],faces={1:"front",6:"back",3:"right",4:"left",2:"top",5:"bottom"};
 return `<div class="d3-in" style="transform:rotateX(${x}deg) rotateY(${y}deg)">${Object.entries(faces).map(([n,f])=>`<div class="face ${f}">${Array.from({length:9},(_,i)=>`<i class="${PIPS[n].includes(i)?"p":""}"></i>`).join("")}</div>`).join("")}</div>`;
}
function diceFace(v){const on=PIPS[v]||[];return `<span class="pipgrid ${v?"":"blank"}">${Array.from({length:9},(_,i)=>`<i class="${on.includes(i)?"on":""}"></i>`).join("")}</span>`}
const LETTERS=["A","B","C","D"];
const POOLS={quiz:()=>BANK.quiz,challenge:()=>BANK.challenge,adult:()=>BANK.adult,pairs:()=>BANK.pairs||BANK.adult};
const GAMES=[
 {id:"snake",icon:"🐍",name:"Ular Tangga",desc:"2–4 pemain • soal, tantangan, tangga & ular",max:4},
 {id:"ttt",icon:"⭕",name:"Tic Tac Toe",desc:"2 pemain • jawab soal dulu sebelum memasang X/O",max:2},
  {id:"c4",icon:"🔴",name:"Empat Berderet",desc:"2 pemain • jatuhkan bidak, sejajarkan empat • yang kalah kena tantangan 21+",max:2},
 {id:"memory",icon:"🃏",name:"Kartu Memori",desc:"2–6 pemain • cocokkan pasangan emoji (bergambar sensual di mode 21+) • skor terendah kena tantangan",max:6},
 {id:"perang",icon:"🎯",name:"Perang Artileri",desc:"2 pemain • bergiliran • bidik, tembak, hancurkan lawan • yang terkena kena tantangan 21+",max:2},
 {id:"guess",icon:"🔢",name:"Tebak Angka",desc:"2–6 pemain • cari angka rahasia 1–100 • pemberi jalan kemenangan kena tantangan 21+",max:6}
];
const isBot=id=>String(id||"").startsWith("bot-");
const GAME_BY=Object.fromEntries(GAMES.map(g=>[g.id,g])),MAX_PLAYERS=Object.fromEntries(GAMES.map(g=>[g.id,g.max]));
// Jika constraint database lama belum diperbarui, jenis game asli disimpan di state dan kolom game diisi nilai lama.
let legacyDb=false;const LEGACY_GAMES=["snake","ttt"];
async function writeRoom(fields){
 if(solo)return{error:null};
 let r=await sb.from("rooms").update(fields).eq("code",room);
 if(r.error&&/game_check/.test(r.error.message)&&fields.game&&!LEGACY_GAMES.includes(fields.game)){legacyDb=true;r=await sb.from("rooms").update({...fields,game:"snake"}).eq("code",room);}
 return r;
}
const DECK_OF={quiz:"quizDeck",challenge:"challengeDeck",adult:"adultDeck",pairs:"pairDeck"};
const CH_MIN=10,CH_MAX=90,DEFAULT_CH=50,DEFAULT_PCT=65,PCT_MIN=30,PCT_MAX=70,ENDPOINTS=28;
function randCode(){return Math.random().toString(36).substring(2,8).toUpperCase()}
function randomChar(){return CHARS[Math.floor(Math.random()*CHARS.length)]}
function filterChars(q){q=q.trim();return CHARS.filter(c=>!q||c.includes(q))}
function show(id){if(id==="room")secretRoom=false;document.body.classList.toggle("view-home",id==="home");$("home").classList.toggle("hidden",id!=="home");$("room").classList.toggle("hidden",id!=="room");applySecret()}
function modal(title,html){$("modtitle").textContent=title;$("modbody").innerHTML=html;$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
$("modalclose").onclick=closeModal;
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function getNick(){return $("nickname").value.trim()||"Player"}
const SN=()=>state?.layout?.n||100;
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
function boardSide(){return Math.round(Math.sqrt(SN()))}
function boardNumbers(){const side=boardSide();let out=[];for(let row=side-1;row>=0;row--){let base=row*side+1,nums=Array.from({length:side},(_,i)=>base+i);if(row%2===1)nums.reverse();out.push(...nums);}return out}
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
function cardSlotHtml(){
 const c=state?.activeCard;if(!c)return"";
 if(solo&&isBot(c.ownerId))return `<p class="card-note wait">🤖 ${escapeHtml(nickOf(c.ownerId))} sedang menyelesaikan kartunya…</p>`;
 return cardHtml(c);
}
const OBEY_CMDS=["Tirukan suara hewan pilihan pemenang selama 10 detik.","Ceritakan satu hal paling lucu yang pernah kamu alami.","Joget bebas selama 15 detik.","Puji pemenang dengan tiga kalimat yang tulus.","Nyanyikan satu bait lagu favoritmu.","Bicara dengan gaya presenter berita selama 30 detik.","Lakukan 10 kali squat sambil menghitung keras-keras.","Buat satu pantun untuk pemenang.","Beri pemenang tepuk tangan meriah dan ucapan selamat dengan gaya paling dramatis.","Peragakan sebuah kata tanpa suara sampai pemenang bisa menebaknya."];
const randomObey=()=>OBEY_CMDS[Math.floor(Math.random()*OBEY_CMDS.length)];
function cardTitle(c){
 const st=c.stage?` (${c.stage}/${c.total||2})`:"";
 if(c.kind==="obey")return"👑 Turuti pemenang"+st;
 return cardTitle0(c)+(c.kind==="challenge"?st:"");
}
function cardTitle0(c){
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
 if(c.kind==="obey"){
  const wn=escapeHtml(nickOf(c.winnerId)),botW=isBot(c.winnerId),ow=escapeHtml(nickOf(c.ownerId));
  const body=botW?`<div class="challenge-text">👑 ${wn} memerintahkan: <b>${escapeHtml(c.cmd||"")}</b></div>`
   :`<div class="challenge-text">👑 <b>${wn}</b> sang pemenang memberi satu perintah untuk <b>${ow}</b>. Pemenang menyebutkan perintahnya, lalu ${ow} menurutinya — pilih yang ringan, aman, dan disepakati bersama.</div>`;
  const acts=mine?`<div class="acts"><button data-act="done">✅ Sudah kulakukan</button>${botW?`<button data-act="swap" class="secondary">🔄 Ganti perintah</button>`:""}<button data-act="skip" class="secondary">⏭ Lewati</button></div><p class="card-note">Semua perintah bersifat sukarela dan boleh dilewati.</p>`:"";
  return `<div class="qcard challenge ${inModal?"in-modal":""}">${head}${body}${acts}${note}${force}</div>`;
 }
 const text=POOLS[c.pool]()[c.idx];
 const stageNote=c.stage===1?`<p class="card-note">Langkah 1 dari 2 — setelah ini kamu harus menuruti perintah pemenang.</p>`:"";
 const acts=mine?`<div class="acts"><button data-act="done">✅ Saya lakukan</button><button data-act="swap" class="secondary">🔄 Ganti kartu</button><button data-act="skip" class="secondary">⏭ Lewati</button></div><p class="card-note">Tantangan sukarela, boleh dilewati tanpa penalti.</p>`:"";
 return `<div class="qcard challenge ${inModal?"in-modal":""}">${head}<div class="challenge-text">${escapeHtml(text)}</div>${acts}${stageNote}${note}${force}</div>`;
}
function bindCard(root){
 if(!root)return;
 root.querySelectorAll(".answer").forEach(b=>b.onclick=()=>answerQuiz(+b.dataset.i));
 root.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>answerChallenge(b.dataset.act));
 root.querySelectorAll(".force-skip").forEach(b=>b.onclick=forceSkip);
}
// Sinkronkan modal ke semua pemain: kartu baru / pengumuman tampil sekali per id.
function pwBusyAnim(){return state?.game==="perang"&&!!state.pw&&(!!pwc.anim||(!!state.pw.shot&&pwc.lastSid!==state.pw.shot.id&&Date.now()-state.pw.shot.t<8000))}
function syncModals(){
 const c=state?.activeCard;
 if(c&&solo&&isBot(c.ownerId)){if(shownCardId){shownCardId=null;closeModal()}return}   // kartu bot diselesaikan diam-diam
 if(pwBusyAnim())return;   // Perang: tunggu animasi tembakan selesai dulu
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
  const bt=isBot(p.id)?' <i class="you">bot</i>':"";
  const sym=gameType==="ttt"&&state?.symbols?.[p.id]?`<b class="sym ${state.symbols[p.id]==="X"?"x":"o"}">${state.symbols[p.id]}</b>`:"";
  return `<div class="player ${turn?"turn":""}"><span class="token">${escapeHtml(p.character||"🎮")}</span><div class="player-meta"><b>${escapeHtml(p.nick)}${p.id===me?.id?' <i class="you">kamu</i>':""}${bt}</b><span class="pstate ${cls}">${i===0?(solo?"":"Host · "):""}${st}</span></div>${sym}</div>`;
 }).join("");
}
function renderCharacters(){
 const box=$("characterPicker");
 box.innerHTML=`<div class="character-tools"><input id="charSearch" placeholder="Cari emoji / karakter…"><button id="randomChar" class="secondary" type="button">🎲 Acak</button></div><div id="charGrid" class="character-grid"></div>`;
 const search=$("charSearch");
 const paint=()=>{const grid=$("charGrid");grid.innerHTML=filterChars(search.value).map(c=>`<button type="button" class="char-option ${c===selectedChar?"selected":""}" data-char="${c}">${c}</button>`).join("");grid.querySelectorAll(".char-option").forEach(b=>b.onclick=()=>{selectedChar=b.dataset.char;paint();paintMascot();});};
 search.oninput=paint;
 $("randomChar").onclick=()=>{selectedChar=randomChar();paint();paintMascot();};
 paint();
}
renderCharacters();
$("gameselect").innerHTML=GAMES.map(g=>`<option value="${g.id}">${g.icon} ${g.name}</option>`).join("");
// ===== Beranda: kartu game isometrik, carousel, dadu 3D, maskot =====
const GAME_LOOK={
 snake:{tag:"#22c55e",edge:"#b45309",en:"Ular Tangga",pub:"2–4 pemain • tangga, ular, soal & tantangan"},
 ttt:{tag:"#ff3d9a",edge:"#9d174d",en:"Tic Tac Toe",pub:"2 pemain • jawab soal, lalu pasang X/O"},
 c4:{tag:"#ef4444",edge:"#1e3a8a",en:"Empat Berderet",pub:"2 pemain • jatuhkan bidak, sejajarkan empat"},
 memory:{tag:"#f5b400",edge:"#6d28d9",en:"Kartu Memori",pub:"2–6 pemain • cocokkan pasangan emoji"},
 perang:{tag:"#f97316",edge:"#7c2d12",en:"Perang Artileri",pub:"2 pemain • bidik, tembak, hancurkan lawan"},
 guess:{tag:"#8b5cf6",edge:"#4c1d95",en:"Tebak Angka",pub:"2–6 pemain • cari angka rahasia 1–100"}
};
const GAME_ART={
 snake:()=>{let t="";const cs=["#bbf7d0","#fef9c3","#bfdbfe","#fecdd3"];for(let r=0;r<5;r++)for(let c=0;c<5;c++)t+=`<rect x="${c*40}" y="${r*40}" width="40" height="40" fill="${cs[(r*2+c)%4]}"/>`;
  return `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fde68a"/>${t}
  <g stroke="#92400e" stroke-width="5" stroke-linecap="round"><path d="M34 176L76 56"/><path d="M58 182L100 62"/><path d="M42 150L66 158M50 126L74 134M58 102L82 110M66 78L90 86"/></g>
  <path d="M150 178C196 146 112 122 156 84S132 40 152 26" fill="none" stroke="#15803d" stroke-width="14" stroke-linecap="round"/>
  <circle cx="152" cy="24" r="12" fill="#16a34a"/><circle cx="148" cy="21" r="2.6" fill="#fff"/><circle cx="157" cy="21" r="2.6" fill="#fff"/>
  <circle cx="112" cy="150" r="10" fill="#ef4444" stroke="#fff" stroke-width="3"/><circle cx="84" cy="40" r="10" fill="#3b82f6" stroke="#fff" stroke-width="3"/></svg>`},
 ttt:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff7ed"/><g stroke="#fb923c" stroke-width="7" stroke-linecap="round"><path d="M67 18V182M133 18V182M18 67H182M18 133H182"/></g>
  <g stroke="#e0a100" stroke-width="12" stroke-linecap="round"><path d="M30 30L56 56M56 30L30 56"/><path d="M96 96L122 122M122 96L96 122"/><path d="M144 30L170 56M170 30L144 56"/></g>
  <g fill="none" stroke="#ec4899" stroke-width="11"><circle cx="100" cy="43" r="15"/><circle cx="43" cy="100" r="15"/><circle cx="43" cy="157" r="15"/></g></svg>`,
 c4:()=>{const col=["#ef4444","#facc15"];let t="";const grid=[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,1,0,0,0],[0,0,0,1,0,0],[0,1,0,0,1,0]];
  for(let r=0;r<5;r++)for(let c=0;c<6;c++){const g=[".",".",".",".","."];const f=[["","","","","",""],["","","","","",""],["","","r","","",""],["","","y","r","",""],["","y","r","y","r",""]][r][c];t+=`<circle cx="${25+c*30}" cy="${30+r*35}" r="12.5" fill="${f==="r"?col[0]:f==="y"?col[1]:"#dbeafe"}" stroke="${f?"#fff":"#93c5fd"}" stroke-width="2.4"/>`}
  return `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#2563eb"/>${t}</svg>`},
 memory:()=>{let t="";const f={0:"🐶",4:"🍎",8:"⭐"};for(let i=0;i<9;i++){const x=18+(i%3)*57,y=18+Math.floor(i/3)*57;
   t+=f[i]?`<rect x="${x}" y="${y}" width="48" height="48" rx="10" fill="#fff"/><text x="${x+24}" y="${y+34}" font-size="28" text-anchor="middle">${f[i]}</text>`:`<rect x="${x}" y="${y}" width="48" height="48" rx="10" fill="#7c3aed"/><text x="${x+24}" y="${y+33}" font-size="24" font-weight="900" fill="#ddd6fe" text-anchor="middle">?</text>`}
  return `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#ede9fe"/>${t}</svg>`},
 perang:()=>`<svg viewBox="0 0 200 200"><defs><linearGradient id="skp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs><rect width="200" height="200" fill="url(#skp)"/>
  <circle cx="160" cy="36" r="16" fill="#fef08a"/><path d="M0 150Q50 108 96 150T200 142V200H0Z" fill="#65a30d"/><path d="M0 170Q60 140 110 172T200 168V200H0Z" fill="#78350f"/>
  <path d="M40 128Q100 20 160 126" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>
  <text x="40" y="132" font-size="30" text-anchor="middle">🐸</text><text x="160" y="130" font-size="30" text-anchor="middle">🐸</text><text x="166" y="104" font-size="30" text-anchor="middle">💥</text></svg>`,
 guess:()=>`<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#f5f3ff"/><text x="100" y="104" font-size="104" font-weight="900" fill="#8b5cf6" text-anchor="middle">?</text>
  <g font-weight="900" font-size="22" text-anchor="middle"><rect x="14" y="138" width="50" height="42" rx="12" fill="#ddd6fe"/><text x="39" y="166" fill="#5b21b6">42</text><rect x="75" y="138" width="50" height="42" rx="12" fill="#c4b5fd"/><text x="100" y="166" fill="#5b21b6">58</text><rect x="136" y="138" width="50" height="42" rx="12" fill="#a78bfa"/><text x="161" y="166" fill="#fff">73</text></g>
  <text x="30" y="40" font-size="22">🔼</text><text x="170" y="40" font-size="22" text-anchor="end">🔽</text></svg>`
};
const DICE_ROT={1:[0,0],2:[-90,0],3:[0,-90],4:[0,90],5:[90,0],6:[0,180]};
let diceVal=[5,3],diceSpin=[0,0];
function buildCube(el,seed){
 const faces={1:"front",6:"back",3:"right",4:"left",2:"top",5:"bottom"};
 el.innerHTML=Object.entries(faces).map(([v,f])=>`<div class="face ${f}">${Array.from({length:9},(_,i)=>`<i class="${PIPS[v].includes(i)?"p":""}"></i>`).join("")}</div>`).join("");
 setCube(el,seed,0);
}
function setCube(el,v,spins){const [x,y]=DICE_ROT[v];el.style.transform=`rotateX(${x-spins*360}deg) rotateY(${y+spins*360}deg)`}
function rollHero(){
 const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);
 diceSpin=[diceSpin[0]+2+Math.floor(Math.random()*2),diceSpin[1]+2+Math.floor(Math.random()*2)];
 const sc=document.querySelector(".dice-pair");sc.classList.remove("toss");void sc.offsetWidth;sc.classList.add("toss");
 const c1=$("cube1"),c2=$("cube2");c1.classList.add("rolling");c2.classList.add("rolling");
 setCube(c1,a,diceSpin[0]);setCube(c2,b,diceSpin[1]);
 try{SFX.play("roll")}catch(e){}
 const msg=a+b===12?"🎉 Dobel enam! Luar biasa!":a===b?`✨ Kembar ${a}! Jalan lagi!`:a+b>=9?`🔥 Total ${a+b} — mantap!`:`🎲 Total ${a+b}. Coba lagi!`;
 $("rollResult").textContent="Melempar…";
 setTimeout(()=>{$("rollResult").textContent=msg;try{SFX.play(a===b?"win":"ding")}catch(e){}},1150);
}
function markGame(){const v=$("gameselect")?.value;document.querySelectorAll(".gcard").forEach(c=>{const on=c.dataset.g===v;c.classList.toggle("on",on);const b=c.querySelector(".pick");if(b)b.textContent=on?"✓ Dipilih":"Pilih game"})}
function paintGames(){
 $("gamesList").innerHTML=GAMES.map(g=>{const L=GAME_LOOK[g.id]||{};return `<article class="gcard" data-g="${g.id}" style="--tag:${L.tag};--edge:${L.edge}" tabindex="0">
  <span class="gtag">${g.name}</span>
  <div class="iso"><div class="iso-board">${GAME_ART[g.id]?GAME_ART[g.id]():""}</div></div>
  <p class="gdesc">${secretOn?g.desc:(L.pub||g.desc)}</p>
  <button type="button" class="pick">Pilih game</button></article>`}).join("");
 document.querySelectorAll(".gcard").forEach(c=>{
  const pick=()=>{$("gameselect").value=c.dataset.g;$("gameselect").onchange();try{SFX.play("click")}catch(e){}
   const m=$("mulai");if(m)m.scrollIntoView({behavior:"smooth",block:"start"})};
  c.onclick=pick;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick()}};
 });
 $("gameDots").innerHTML=GAMES.map((g,i)=>`<button type="button" class="dot" data-i="${i}" aria-label="${g.name}"></button>`).join("");
 $("gameDots").querySelectorAll(".dot").forEach(d=>d.onclick=()=>{const c=document.querySelectorAll(".gcard")[+d.dataset.i];c&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})});
 markGame();syncDots();
}
function syncDots(){
 const tr=$("gamesList"),cards=[...tr.children];if(!cards.length)return;
 const mid=tr.scrollLeft+tr.clientWidth/2;let best=0,bd=1e9;
 cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}});
 document.querySelectorAll("#gameDots .dot").forEach((d,i)=>d.classList.toggle("on",i===best));
}
function initLanding(){
 const tr=$("gamesList"),step=()=>(tr.firstElementChild?.offsetWidth||260)+16;
 $("carPrev").onclick=()=>tr.scrollBy({left:-step(),behavior:"smooth"});
 $("carNext").onclick=()=>tr.scrollBy({left:step(),behavior:"smooth"});
 tr.addEventListener("scroll",()=>requestAnimationFrame(syncDots),{passive:true});
 // geser dengan mouse (desktop)
 let down=false,sx=0,sl=0,moved=false;
 tr.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft});
 window.addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>6){moved=true;tr.classList.add("drag")}tr.scrollLeft=sl-dx});
 window.addEventListener("pointerup",()=>{down=false;tr.classList.remove("drag")});
 tr.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
 buildCube($("cube1"),diceVal[0]);buildCube($("cube2"),diceVal[1]);
 $("rollHero").onclick=rollHero;
 document.querySelectorAll(".dice-pair .cube").forEach(c=>c.onclick=rollHero);
 document.querySelectorAll(".navlinks a").forEach(a=>a.onclick=e=>{const id=a.getAttribute("href").slice(1),t=document.getElementById(id);if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth",block:"start"});document.querySelectorAll(".navlinks a").forEach(x=>x.classList.toggle("on",x===a))}});
 paintMascot();
}
function paintMascot(){const m=$("mascotFace");if(m)m.textContent=selectedChar}

// Mode 21+ disamarkan: tersembunyi sampai ikon dadu di pojok kiri atas diketuk 5 kali (ketuk 5 kali lagi untuk menyembunyikan).
let secretOn=false,secretRoom=false;   // tidak disimpan: tiap kunjungan mulai dalam keadaan tersembunyi
const PUBLIC_DESC={c4:"2 pemain • jatuhkan bidak, sejajarkan empat",memory:"2–6 pemain • cocokkan pasangan emoji",perang:"2 pemain • bergiliran • bidik, tembak, hancurkan lawan",guess:"2–6 pemain • cari angka rahasia 1–100"};
function applySecret(){
 document.body.classList.toggle("adult-ok",secretOn);
 const bi=document.querySelector(".brandicon");if(bi)bi.textContent=(room?secretRoom:secretOn)?"🌹":"🎲";
 if(!secretOn){$("adultmode").checked=false;$("pairmode").checked=false;if($("themeselect").value==="sensual"){$("themeselect").value="cerah";if(!room)applyTheme("cerah")}}
 paintGames();
}
{let taps=0,tm=null;const bi=document.querySelector(".brandicon");
 if(bi){bi.style.cursor="default";bi.onclick=()=>{
  taps++;clearTimeout(tm);tm=setTimeout(()=>taps=0,2500);
  if(taps>=5){taps=0;if(room&&state){secretRoom=!secretRoom;applySecret();render()}else{secretOn=!secretOn;applySecret()}}}}}
applySecret();
$("themeselect").onchange=()=>applyTheme($("themeselect").value);
function syncBotCount(){const g=GAME_BY[$("gameselect").value]||GAMES[0],sel=$("botcount"),cur=Math.min(+sel.value||1,g.max-1);
 sel.innerHTML=Array.from({length:g.max-1},(_,i)=>`<option value="${i+1}">🤖 ${i+1} bot</option>`).join("");sel.value=String(cur);sel.disabled=g.max<=2}
$("gameselect").onchange=()=>{syncBotCount();markGame()};

$("pairmode").onchange=()=>{if($("pairmode").checked){$("adultmode").checked=true;if($("themeselect").value==="cerah"){$("themeselect").value="sensual";applyTheme("sensual");}}};
// ===== Layout papan: dibuat host saat game dimulai, disimpan di state (sama untuk semua pemain) =====
function shuffleArr(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a}
const BOARD_SIZES=[{n:36,label:"6×6 • 36 kotak (cepat)"},{n:64,label:"8×8 • 64 kotak (sedang)"},{n:100,label:"10×10 • 100 kotak (klasik)"}];
function genLayout(pct,n=100,chPct=DEFAULT_CH){
 n=BOARD_SIZES.some(b=>b.n===n)?n:100;
 const events=Math.max(1,Math.round(Math.max(PCT_MIN,Math.min(PCT_MAX,Math.round(pct)))*n/100));
 const per=Math.round(n*.07),minJ=Math.max(3,Math.round(n*.08)),span=Math.max(4,Math.round(n*.23));
 for(let attempt=0;attempt<800;attempt++){
  const used=new Set([1,n]),ladders={},snakes={};let ok=true;
  for(let k=0;k<per&&ok;k++){
   let placed=false;
   for(let t=0;t<2000&&!placed;t++){
    const b=2+Math.floor(Math.random()*(n-minJ-3)),top=b+minJ+Math.floor(Math.random()*span);
    if(top<=n-1&&!used.has(b)&&!used.has(top)){ladders[b]=top;used.add(b);used.add(top);placed=true;}
   }
   ok=placed;
  }
  for(let k=0;k<per&&ok;k++){
   let placed=false;
   for(let t=0;t<2000&&!placed;t++){
    const lo=Math.max(minJ+2,Math.round(n*.1)),h=lo+Math.floor(Math.random()*(n-1-lo+1)),tail=h-(minJ+Math.floor(Math.random()*(span+10)));
    if(tail>=2&&h<=n-1&&!used.has(h)&&!used.has(tail)){snakes[h]=tail;used.add(h);used.add(tail);placed=true;}
   }
   ok=placed;
  }
  if(!ok)continue;
  const free=[];for(let q=2;q<=n-1;q++)if(!used.has(q))free.push(q);
  const ev=shuffleArr(shuffleArr(free)).slice(0,events);
  const chN=Math.max(0,Math.min(events,Math.round(events*Math.max(CH_MIN,Math.min(CH_MAX,chPct))/100))),half=events-chN;
  return{n,quiz:ev.slice(0,half).sort((x,y)=>x-y),challenge:ev.slice(half).sort((x,y)=>x-y),ladders,snakes};
 }
 throw new Error("Layout papan gagal dibuat");
}
function chancePct(){const st=state?.settings||{};return !adult?DEFAULT_CH:state.challengeMode==="pairs"?(st.chPair??DEFAULT_CH):(st.chAdult??DEFAULT_CH)}
function settingsNow(){
 return{arena:state.settings?.arena??0,theme:state.theme||"cerah",game:GAME_BY[state.game]?state.game:(GAME_BY[gameType]?gameType:"snake"),adult:!!adult,pair:state.challengeMode==="pairs",
  pct:state.settings?.eventPct??DEFAULT_PCT,cells:state.settings?.cells||100,chAdult:state.settings?.chAdult??DEFAULT_CH,chPair:state.settings?.chPair??DEFAULT_CH,sym:state.symbols?.[me.id]||"X",first:state.settings?.first||"random",bots:Math.max(1,players.length-1),botLv:state.settings?.bot||"normal"};
}
function collectDraft(){
 if(!host||!$("setGame"))return;
 draft={arena:$("setArena")?.value??draft?.arena??0,theme:$("setTheme")?.value||draft?.theme||"cerah",game:$("setGame").value,adult:$("setAdult").checked,pair:$("setPair").checked,
  pct:+($("setPct")?.value)||draft?.pct||DEFAULT_PCT,cells:+($("setCells")?.value)||draft?.cells||100,chAdult:+($("setChAdult")?.value)||draft?.chAdult||DEFAULT_CH,chPair:+($("setChPair")?.value)||draft?.chPair||DEFAULT_CH,sym:$("setSym")?.value||draft?.sym||"X",first:$("setFirst")?.value||draft?.first||"random",bots:+($("setBots")?.value)||draft?.bots||1,botLv:$("setBotLv")?.value||draft?.botLv||"normal"};
}
async function saveSettings(){
 const d=draft;
 const game=d.game,adultOn=!!d.adult,pairOn=adultOn&&!!d.pair;
 const pct=Math.max(PCT_MIN,Math.min(PCT_MAX,Math.round(d.pct)));
 const G0=GAME_BY[game];if(!solo&&G0&&players.length>G0.max)return alert(`${G0.name} maksimal ${G0.max} pemain, room ini berisi ${players.length} pemain.`);
 state.game=game;
 state.theme=d.theme||"cerah";
 state.challengeMode=pairOn?"pairs":"general";
 state.settings={...(state.settings||{}),eventPct:pct,chAdult:Math.max(CH_MIN,Math.min(CH_MAX,Math.round(d.chAdult||DEFAULT_CH))),chPair:Math.max(CH_MIN,Math.min(CH_MAX,Math.round(d.chPair||DEFAULT_CH))),cells:BOARD_SIZES.some(b=>b.n===+d.cells)?+d.cells:100,first:d.first||"random",arena:Number(d.arena)||0};
 if(solo){syncBots(Math.max(1,Math.min((G0?.max||2)-1,Number(d.bots)||1)));state.settings.bot=d.botLv||"normal";if(!players.some(p=>p.id===d.first))state.settings.first="random"}
 if(game==="ttt"){
  state.symbols={};
  const other=players.find(p=>p.id!==me.id);
  state.symbols[me.id]=d.sym;
  if(other)state.symbols[other.id]=d.sym==="X"?"O":"X";
 }
 const {error}=await writeRoom({game,adult_mode:adultOn,state});
 if(error)return alert("Pengaturan gagal disimpan: "+error.message);
 gameType=game;adult=adultOn;draft=null;
 render();return true;
}
const GAME_HOW={
 snake:["Lempar dadu dan maju sebanyak angka yang keluar.","Tangga membawamu naik, ular menurunkanmu.","Kotak soal & tantangan: jawab atau lakukan untuk lanjut.","Yang pertama sampai kotak 100 menang."],
 ttt:["Jawab soal dengan benar dulu sebelum memasang tanda.","Setiap pemain hanya punya 3 tanda; yang tertua hilang.","Sejajarkan tiga tanda untuk menang."],
 c4:["Jatuhkan bidak ke kolom pilihanmu secara bergiliran.","Sejajarkan empat bidak: mendatar, menurun, atau diagonal."],
 memory:["Buka dua kartu per giliran dan cocokkan pasangannya.","Pasangan cocok = poin dan giliran lanjut.","Skor tertinggi di akhir ronde menang."],
 perang:["Ketuk atau geser medan untuk membidik, atur angin.","Pilih senjata: Bom, Pantul, atau Mega (sekali pakai).","Tiap giliran 30 detik; habiskan HP lawan."],
 guess:["Tebak angka rahasia 1–100 secara bergiliran.","Petunjuk lebih besar/kecil mempersempit rentang.","Jangan jadi yang membuka jalan bagi lawan!"]
};
function lobbyInfo(G,d,readyCount){
 const rp=players.length?Math.round(readyCount/players.length*100):0,L=GAME_LOOK[G.id]||{};
 const desc=(secretRoom||d.adult)?G.desc:(L.pub||G.desc);
 return `<aside class="info-card" style="--tag:${L.tag||"#6366f1"}">
  <div class="info-top"><div class="info-icon">${G.icon}</div><div><h3>${G.name}</h3><p>${escapeHtml(desc)}</p></div></div>
  <div class="chips"><span>👥 ${players.length}/${G.max} pemain</span>${solo?`<span>🤖 ${(BOT_LEVELS[d.botLv||"normal"]||BOT_LEVELS.normal).label}</span>`:""}<span>${host?"👑 Kamu host":"🙋 Pemain"}</span></div>
  <div class="how"><b>Cara main</b><ol>${(GAME_HOW[G.id]||[]).map(x=>`<li>${x}</li>`).join("")}</ol></div>
  <div class="ready-meter"><div class="bar"><i style="width:${rp}%"></i></div><small><b>${readyCount}/${players.length}</b> pemain siap</small></div>
  <p class="hint">${host?"Anda host — mulai saat pemain siap.":"Menunggu host memulai game."}</p>
 </aside>`;
}
function renderLobby(){
 const prevNick=$("lobbyNick")?.value;
 const ready=!!state.ready?.[me.id],readyCount=players.filter(p=>state.ready?.[p.id]).length;
 const winner=state.winner?nickOf(state.winner):null;
 if(!host)draft=null;
 if(host&&!draft)draft=settingsNow();
 const d=host?draft:settingsNow(),pct=d.pct,cellsN=BOARD_SIZES.some(b=>b.n===+d.cells)?+d.cells:100,evN=Math.max(1,Math.round(pct*cellsN/100)),chRate=!d.adult?DEFAULT_CH:d.pair?(d.chPair||DEFAULT_CH):(d.chAdult||DEFAULT_CH),chalN=Math.round(evN*chRate/100),quizN=evN-chalN,laddN=Math.round(cellsN*.07)*2,plainN=Math.max(0,cellsN-2-evN-laddN);
 const G=GAME_BY[d.game]||GAMES[0],gameName=G.icon+" "+G.name;
 const fp=playerById(d.first),summary=`${gameName} • giliran pertama: ${fp?fp.nick:"acak"}${d.game==="snake"?` • ${pct}% kotak soal & tantangan • ${cellsN} kotak`:""}${d.adult?" • 🔥 21+":""}${d.pair&&d.adult?" • 💞 pasangan":""}`;
 const settingsHtml=host
  ?`<div class="settings-card"><div class="settings-head"><h3>⚙️ Pengaturan room</h3><span class="muted small">Bisa diubah sebelum game dimulai</span></div>
   <label class="field">Tema tampilan<select id="setTheme"><option value="cerah" ${d.theme==="cerah"?"selected":""}>☀️ Cerah</option><option value="senja" ${d.theme==="senja"?"selected":""}>🌅 Senja (hangat)</option><option value="malam" ${d.theme==="malam"?"selected":""}>🌙 Malam (gelap)</option><option value="sensual" ${d.theme==="sensual"?"selected":""} ${secretRoom||d.theme==="sensual"?"":"hidden"}>🌹 Sensual (romantis)</option></select></label>
   <label class="field">Jenis game<select id="setGame">${GAMES.map(g=>`<option value="${g.id}" ${d.game===g.id?"selected":""}>${g.icon} ${g.name}</option>`).join("")}</select></label>
   ${solo?`<label class="field">Jumlah bot<select id="setBots">${Array.from({length:Math.max(1,G.max-1)},(_,i)=>`<option value="${i+1}" ${Math.min(Math.max(1,d.bots||1),Math.max(1,G.max-1))===i+1?"selected":""}>🤖 ${i+1} bot</option>`).join("")}</select></label>
   <label class="field">Level bot<select id="setBotLv">${Object.entries(BOT_LEVELS).map(([k,v])=>`<option value="${k}" ${(d.botLv||"normal")===k?"selected":""}>${v.label}</option>`).join("")}</select></label>`:""}
   <label class="field">Giliran pertama<select id="setFirst"><option value="random" ${d.first==="random"||!d.first?"selected":""}>🎲 Acak saat game dimulai</option>${players.map(p=>`<option value="${p.id}" ${d.first===p.id?"selected":""}>${escapeHtml(p.character||"🎮")} ${escapeHtml(p.nick)} jalan duluan</option>`).join("")}</select></label>
   <label class="check" ${secretRoom||d.adult?"":"hidden"}><input type="checkbox" id="setAdult" ${d.adult?"checked":""}><span><b>Mode tantangan 21+</b><small>Tantangan dewasa ringan, sukarela, bisa dilewati.</small></span></label>
   <label class="check" ${secretRoom||d.adult?"":"hidden"}><input type="checkbox" id="setPair" ${d.pair?"checked":""}><span><b>Mode pasangan 21+</b><small>Hanya aktif jika mode 21+ menyala.</small></span></label>
   ${d.game==="snake"?`<label class="field">Jumlah kotak papan<select id="setCells">${BOARD_SIZES.map(b=>`<option value="${b.n}" ${cellsN===b.n?"selected":""}>${b.label}</option>`).join("")}</select></label>
   <div class="pct-box"><label class="field">Kotak soal & tantangan: <b id="pctLabel">${pct}%</b><input type="range" id="setPct" min="${PCT_MIN}" max="${PCT_MAX}" step="1" value="${pct}"></label>
    ${d.adult?`<label class="field">${d.pair?"💞 Porsi tantangan pasangan (LDR)":"🔥 Porsi tantangan 21+"}: <b id="chLabel">${chRate}%</b> dari kotak soal & tantangan<input type="range" id="${d.pair?"setChPair":"setChAdult"}" min="${CH_MIN}" max="${CH_MAX}" step="5" value="${chRate}"></label>`:""}
    <div class="layout-preview"><span>🧠 ${quizN} soal</span><span>🎯 ${chalN} tantangan</span><span>🪜🐍 ${laddN} tangga/ular</span><span>⬜ ${plainN} biasa</span></div></div>`:""}
   ${d.game==="perang"?`<label class="field">Arena<select id="setArena">${PETA.map((a,i)=>`<option value="${i}" ${Number(d.arena)===i?"selected":""}>${a.nama}</option>`).join("")}</select></label>`:""}
   ${d.game==="ttt"?`<label class="field">Simbol host<select id="setSym"><option value="X" ${d.sym==="X"?"selected":""}>X (emas)</option><option value="O" ${d.sym==="O"?"selected":""}>O (pink)</option></select></label>`:""}
   ${legacyDb?`<p class="muted small">⚠️ Database belum memakai <code>update_games.sql</code>; game tetap berjalan, tetapi jalankan SQL itu sekali di Supabase.</p>`:""}
   <button id="saveSettings" type="button">💾 Terapkan pengaturan</button></div>`
  :`<div class="settings-card"><div class="settings-head"><h3>⚙️ Pengaturan room</h3></div><p class="summary">${escapeHtml(summary)}</p></div>`;
 $("game").innerHTML=`${winner?`<div class="winner-banner">🏆 ${escapeHtml(winner)} menang! Host bisa mengubah pengaturan lalu mulai ronde baru.</div>`:""}
 <div class="lobby-grid">${settingsHtml}
 <div class="lobby-edit"><h3>✏️ Profil & kesiapan</h3>
  <label class="field">Nama pemain<input id="lobbyNick" maxlength="18" value="${escapeHtml(prevNick??me.nick)}"></label>
  <div class="field-label">Karakter pion</div>
  <div class="character-tools"><input id="lobbyCharSearch" placeholder="Cari emoji / karakter…"><button id="lobbyRandom" class="secondary" type="button">🎲 Acak</button></div>
  <div id="lobbyCharacterPicker" class="character-grid"></div>
  <div class="row lobby-buttons"><button id="saveProfile" type="button">💾 Simpan profil</button><button id="readyToggle" type="button" class="${ready?"ready-on":"secondary"}">${ready?"✅ Saya siap":"🙋 Tandai siap"}</button></div>
 </div>
 ${lobbyInfo(G,d,readyCount)}</div>`;
 if(host){
  $("setGame").onchange=()=>{collectDraft();render();};
  $("setTheme").onchange=()=>{collectDraft();applyTheme(draft.theme);};
  $("setAdult").onchange=()=>{collectDraft();if(!draft.adult)draft.pair=false;render();};
  $("setPair").onchange=()=>{collectDraft();if(draft.pair&&draft.theme==="cerah"){draft.theme="sensual";$("setTheme").value="sensual";applyTheme("sensual");}};
  if($("setCells"))$("setCells").onchange=()=>{collectDraft();render();};
  ["setChAdult","setChPair"].forEach(i=>{const el=$(i);if(!el)return;el.oninput=()=>{$("chLabel").textContent=el.value+"%";collectDraft()};el.onchange=()=>{collectDraft();render()}});
  if($("setPct"))$("setPct").oninput=()=>{$("pctLabel").textContent=$("setPct").value+"%";collectDraft();};
  if($("setSym"))$("setSym").onchange=collectDraft;
  $("setFirst").onchange=collectDraft;
  if($("setBots"))$("setBots").onchange=collectDraft;
  if($("setBotLv"))$("setBotLv").onchange=collectDraft;
  $("saveSettings").onclick=()=>{collectDraft();saveSettings();};
 }
 const search=$("lobbyCharSearch");
 const paint=()=>{const pk=$("lobbyCharacterPicker");pk.innerHTML=filterChars(search.value).map(c=>`<button type="button" class="char-option ${c===me.character?"selected":""}" data-char="${c}">${c}</button>`).join("");pk.querySelectorAll(".char-option").forEach(b=>b.onclick=()=>{me.character=b.dataset.char;paint();});};
 search.oninput=paint;paint();
 $("lobbyRandom").onclick=()=>{me.character=randomChar();paint();};
 $("saveProfile").onclick=async()=>{
  const nick=$("lobbyNick").value.trim()||"Player";
  if(solo){me.nick=nick;render();return}
  const {error}=await sb.from("room_players").update({nickname:nick,character:me.character}).eq("room_code",room).eq("player_id",me.id);
  if(error)return alert("Profil gagal diperbarui: "+error.message);
  me.nick=nick;await loadPlayers();render();
 };
 $("readyToggle").onclick=async()=>{state.ready={...(state.ready||{}),[me.id]:!ready};await saveState();render();};
}

// ===== Room & jaringan =====
function newRoomState(){
 return{game:gameType,started:false,turn:0,positions:{},ttt:Array(9).fill(""),tttTurn:0,symbols:{},winner:null,winningLine:[],tttResult:null,
  challengeMode:$("pairmode").checked&&adult?"pairs":"general",theme:$("themeselect").value||"cerah",ready:{},activeCard:null,announce:null,log:"",drawHistory:{},settings:{eventPct:DEFAULT_PCT,cells:100}};
}
async function loadPlayers(){
 if(solo)return;
 const {data}=await sb.from("room_players").select("*").eq("room_code",room);
 players=(data||[]).map(p=>({id:p.player_id,nick:p.nickname,character:p.character||"🎮"}));
 const own=players.find(p=>p.id===me?.id);if(own&&me){me.nick=own.nick;me.character=own.character;}
}
function subscribe(){
 if(solo)return;
 if(channel)sb.removeChannel(channel);
 channel=sb.channel("room-"+room)
  .on("postgres_changes",{event:"*",schema:"public",table:"rooms",filter:"code=eq."+room},payload=>{
   if(payload.new?.state){state=payload.new.state;adult=payload.new.adult_mode;gameType=payload.new.state.game||payload.new.game;render();}
  })
  .on("postgres_changes",{event:"*",schema:"public",table:"room_players",filter:"room_code=eq."+room},async()=>{await loadPlayers();render();})
  .subscribe();
}
async function createRoom(){
 if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");
 me={id:uid(),nick:getNick(),character:selectedChar};
 adult=$("adultmode").checked;gameType=$("gameselect").value;room=randCode();host=true;
 state=newRoomState();initSessionDecks();
 let {error}=await sb.from("rooms").insert({code:room,host_id:me.id,game:gameType,adult_mode:adult,state});
 if(error&&/game_check/.test(error.message)&&!LEGACY_GAMES.includes(gameType)){legacyDb=true;({error}=await sb.from("rooms").insert({code:room,host_id:me.id,game:"snake",adult_mode:adult,state}));}
 if(error){room=null;return alert(error.message);}
 await joinCommon(true);
}
async function joinRoom(){
 if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");
 const code=$("roomcode").value.trim().toUpperCase();if(!code)return alert("Masukkan kode room");
 me={id:uid(),nick:getNick(),character:selectedChar};host=false;
 const {data,error}=await sb.from("rooms").select("*").eq("code",code).single();
 if(error)return alert("Room tidak ditemukan: "+error.message);
 room=code;adult=data.adult_mode;gameType=data.state?.game||data.game;
 await joinCommon(false);
}
async function joinCommon(created){
 const {data:rd,error:rerr}=await sb.from("rooms").select("*").eq("code",room).single();
 if(rerr)return alert(rerr.message);
 state=rd.state;adult=rd.adult_mode;gameType=rd.state?.game||rd.game;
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
async function startSolo(){
 const g=GAME_BY[$("gameselect").value]||GAMES[0];
 me={id:uid(),nick:getNick(),character:selectedChar};
 adult=$("adultmode").checked;gameType=g.id;room="BOT"+randCode().slice(0,3);host=true;solo=true;
 state=newRoomState();initSessionDecks();
 state.settings.bot=$("botlevel").value||"normal";
 players=[me];
 syncBots(Math.max(1,Math.min(g.max-1,+$("botcount").value||1)));
 if(gameType==="ttt"){const pref=$("symbolChoice").value,bot=players[1];state.symbols={[me.id]:pref,[bot.id]:pref==="X"?"O":"X"}}
 show("room");$("codeDisplay").textContent="SOLO";$("connection").textContent="🤖 Solo • lawan bot";
 $("copy").style.display="none";
 lastLog=null;botMemo={round:-1,seen:{}};botStart();render();
}
async function saveState(){if(solo)return;const {error}=await sb.from("rooms").update({state}).eq("code",room);if(error)alert(error.message)}
$("create").onclick=createRoom;$("join").onclick=joinRoom;$("solo").onclick=startSolo;
$("stop").onclick=stopGame;
$("sfx").onclick=()=>{SFX.toggle();syncSfxBtn();SFX.play("click");};
syncSfxBtn();syncMusicBtn();
$("music").onclick=()=>{SFX.unlock();MUSIC.toggle();syncMusicBtn();};
$("musicVol").oninput=()=>{SFX.unlock();MUSIC.setVol(+$("musicVol").value);if(MUSIC.on()&&!MUSIC.playing())MUSIC.start();};
document.addEventListener("pointerdown",()=>{SFX.unlock();MUSIC.start()},{once:true});
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("button"))SFX.play("click")});
$("copy").onclick=()=>{const url=location.href.split("?")[0]+"?room="+room;navigator.clipboard.writeText(url).then(()=>alert("Link undangan disalin: "+url));};
$("leave").onclick=async()=>{
 if(solo){botStop();solo=false;$("copy").style.display="";}
 if(channel)await sb.removeChannel(channel);
 if(me&&room&&sb)await sb.from("room_players").delete().eq("room_code",room).eq("player_id",me.id);
 room=null;me=null;players=[];state=null;channel=null;shownCardId=null;shownAnnounceId=null;lastLog=null;closeModal();show("home");applyTheme($("themeselect").value);$("connection").textContent="Keluar dari room";
};
$("start").onclick=async()=>{
 if(!host)return alert("Host yang memulai game.");
 if(players.length<2)return alert("Minimal 2 pemain.");
 if(draft){collectDraft();if(!await saveSettings())return;}
 const notReady=players.filter(p=>!state.ready?.[p.id]);
 if(!solo&&notReady.length&&!confirm(`${notReady.length} pemain belum siap. Mulai tetap?`))return;
 state.started=true;state.ready={};state.winner=null;state.winningLine=[];state.tttResult=null;state.activeCard=null;state.announce=null;
 state.log="Game dimulai! Semoga seru 🎉";state.game=gameType;
 if(gameType==="snake")state.layout=genLayout(state.settings?.eventPct??DEFAULT_PCT,state.settings?.cells||100,chancePct());
 if(gameType==="snake"){state.positions={};players.forEach(p=>state.positions[p.id]=0);state.turn=0;}
 else if(gameType==="ttt"){state.ttt=Array(9).fill("");state.tttTurn=0;state.tttMarks={};}
 else if(gameType==="c4")newC4();
 else if(gameType==="memory")newMemory({});
 else if(gameType==="guess")newGuess({});
 else if(gameType==="perang")newPerang({});
 {const fi0=players.findIndex(p=>p.id===state.settings?.first),isRnd=fi0<0,fi=isRnd?Math.floor(Math.random()*players.length):fi0;
  if(gameType==="ttt")state.tttTurn=fi;else state.turn=fi;
  state.announce={id:uid(),title:"🎲 Giliran pertama",emoji:"🎲",body:`${players[fi].nick} jalan lebih dulu${isRnd?" (hasil undian acak)":" (ditentukan host)"}.`};}
 initSessionDecks();await saveState();render();
};
function applyTheme(t){document.body.dataset.theme=t||"cerah";MUSIC.setTheme(t||"cerah")}
function render(){
 if(!room||!state||!me)return;
 applyTheme(state.theme);
 gameType=GAME_BY[state.game]?state.game:(GAME_BY[gameType]?gameType:"snake");
 if(state.log!==lastLog){if(lastLog!==null&&state.log)soundForLog(state.log);lastLog=state.log;}
 updatePlayers();
 const playing=state.started||(gameType==="ttt"&&!!state.tttResult);
 $("start").disabled=!host||state.started;
 {const G=GAME_BY[(host&&draft?.game)||gameType];$("start").textContent=state.started?"Game berlangsung":"▶ Mulai "+(G?G.name:"game");}
 $("stop").classList.toggle("hidden",!(host&&state.started));
 const RENDER={snake:renderSnake,c4:renderC4,memory:renderMemory,guess:renderGuess,ttt:renderTTT,perang:renderPerang};
 if(!playing)renderLobby();else(RENDER[gameType]||renderTTT)();
 if($("cardSlot"))bindCard($("cardSlot"));
 syncModals();
}

async function stopGame(){
 if(!host)return alert("Hanya host yang bisa menghentikan game.");
 if(!state.started)return;
 if(!confirm("Hentikan permainan dan kembali ke menu room? Posisi dan kartu akan direset."))return;
 state.started=false;state.activeCard=null;state.announce=null;state.winner=null;state.winningLine=[];state.tttResult=null;
 state.positions={};state.turn=0;state.tttTurn=0;state.ttt=Array(9).fill("");state.tttMarks={};state.dice=null;state.layout=null;state.c4=null;state.mem=null;state.gs=null;state.pw=null;
 state.log="⏹ Game dihentikan host. Kembali ke menu room.";
 busy=false;answering=false;draft=null;
 await saveState();render();
}

// ===== Perang Artileri: 2 pemain bergiliran, medan bisa hancur (lihat panduan-game-perang.md) =====
const PW={W:800,H:400,S:3,HP:100,TURN:30000,LANGKAH:100};
const SENJATA={bomb:{label:"💣 Bom",r:42,d:35},pantul:{label:"🏀 Pantul",r:34,d:30,bounces:3},mega:{label:"💥 Mega (sekali)",r:75,d:55}};
// Arena 0–2: dibuat ulang untuk game ini; 3–6: sesuai panduan (Hutan, Luar Angkasa, Gurun, Gunung Api).
const PETA=[
 {nama:"🏔️ Bukit Merah",langit:["#ffd6a5","#fff1e0"],bukit:["#e6a57e","#c97f5f"],isi:["#9b6a45","#4b2f1f"],tepi:"#7bbf5a",batu:"#7a5a3c",
  bentuk:[[[-40,250],[120,220],[220,300],[260,440],[-40,440]],[[840,250],[680,220],[580,300],[540,440],[840,440]],[[320,300],[360,270],[400,290],[440,270],[480,300],[400,340]]]},
 {nama:"🏖️ Pantai",langit:["#7dd3fc","#e0f7ff"],bukit:["#38bdf8","#0ea5e9"],isi:["#f5d08a","#c8934a"],tepi:"#fde68a",batu:"#c39a5b",
  bentuk:[[[-40,280],[150,270],[230,320],[240,440],[-40,440]],[[840,280],[650,270],[570,320],[560,440],[840,440]],[[370,300],[400,160],[430,300],[410,440],[390,440]]]},
 {nama:"❄️ Salju",langit:["#cfe8ff","#f8fbff"],bukit:["#bfdcf5","#9ec4e6"],isi:["#e6f0fa","#9fb4c7"],tepi:"#ffffff",batu:"#b6c6d6",
  bentuk:[[[-40,270],[100,240],[200,280],[260,420],[-40,440]],[[160,330],[250,300],[330,250],[420,250],[500,300],[600,340],[600,440],[160,440]],[[840,270],[700,240],[620,300],[580,440],[840,440]]]},
 // 🌳 Hutan: pohon raksasa di tengah
 {nama:"🌳 Hutan",langit:["#7fd0c4","#e8f7c8"],bukit:["#4f9a68","#2f6e4a"],isi:["#8a5a32","#3f2615"],tepi:"#6fbf3f",batu:"#a87a4c",
  bentuk:[[[-40,300],[90,290],[200,320],[190,440],[-40,440]],[[840,300],[710,290],[600,320],[610,440],[840,440]],[[375,200],[400,190],[425,200],[435,330],[480,440],[320,440],[365,330]],[[300,170],[345,120],[400,105],[460,120],[500,170],[400,205]],[[205,262],[245,252],[295,262],[250,285]],[[505,262],[555,252],[595,262],[550,285]]]},
 // 🚀 Luar angkasa: asteroid melayang
 {nama:"🚀 Luar Angkasa",langit:["#05030f","#2a1650"],bukit:["#1d1038","#120a26"],isi:["#8d86a8","#3d3857"],tepi:"#c9c3e6",batu:"#6a6488",
  bentuk:[[[-30,280],[60,265],[150,285],[120,345],[40,365],[-30,340]],[[830,280],[740,265],[650,285],[680,345],[760,365],[830,340]],[[210,330],[260,305],[315,330],[265,370]],[[485,330],[540,305],[590,330],[535,370]],[[345,230],[400,200],[455,230],[430,285],[370,285]],[[170,170],[215,155],[250,175],[210,200]],[[550,170],[585,155],[630,175],[590,200]]]},
 // 🏜️ Gurun: dua piramida pasir
 {nama:"🏜️ Gurun",langit:["#f59a52","#ffe6a8"],bukit:["#dc9a55","#bf7a3e"],isi:["#e8b462","#96602c"],tepi:"#ffe29a",batu:"#c98c45",
  bentuk:[[[-40,320],[120,315],[200,260],[240,215],[280,260],[360,350],[400,365],[440,350],[520,260],[560,215],[600,260],[680,315],[840,320],[840,440],[-40,440]]]},
 // 🌋 Gunung api: kawah dalam dan pijakan kecil
 {nama:"🌋 Gunung Api",langit:["#2a0a0a","#e0561f"],bukit:["#5a1a10","#35100b"],isi:["#4a3b3b","#1c1414"],tepi:"#ff7a2f",batu:"#6b5555",
  bentuk:[[[-40,240],[90,235],[170,290],[200,440],[-40,440]],[[840,240],[710,235],[630,290],[600,440],[840,440]],[[255,310],[290,300],[325,312],[310,345],[270,345]],[[370,260],[400,250],[430,260],[420,295],[380,295]],[[475,310],[510,300],[545,312],[530,345],[490,345]]]}
];
function pwPath(x,pts){
 const n=pts.length,mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 x.beginPath();const m0=mid(pts[n-1],pts[0]);x.moveTo(m0[0],m0[1]);
 pts.forEach((q,i)=>{const m=mid(q,pts[(i+1)%n]);x.quadraticCurveTo(q[0],q[1],m[0],m[1])});
 x.closePath();
}
// Kawah berbentuk tak beraturan (bukan lingkaran sempurna). Bentuknya ditentukan oleh posisi ledakan,
// sehingga sama untuk semua pemain dan sama antara tampilan dengan peta tabrakan.
function pwRad(cx,cy,r,th){
 const h=Math.sin(cx*12.9898+cy*78.233)*43758.5453,ph=(h-Math.floor(h))*6.2832;
 return r*(1+.13*Math.sin(3*th+ph)+.08*Math.sin(5*th+ph*2.3)+.05*Math.sin(9*th+ph*4.1));
}
function pwBlob(x,cx,cy,r){
 x.beginPath();
 for(let i=0;i<=56;i++){const th=i/56*Math.PI*2,rr=pwRad(cx,cy,r,th);const px=cx+Math.cos(th)*rr,py=cy+Math.sin(th)*rr;i?x.lineTo(px,py):x.moveTo(px,py)}
 x.closePath();
}
function pwCarve(m,cx,cy,r){
 const R=r*1.3;
 for(let y=Math.max(0,Math.floor(cy-R));y<=Math.min(PW.H-1,Math.ceil(cy+R));y++)
  for(let x=Math.max(0,Math.floor(cx-R));x<=Math.min(PW.W-1,Math.ceil(cx+R));x++){
   const dx=x-cx,dy=y-cy,rr=pwRad(cx,cy,r,Math.atan2(dy,dx));
   if(dx*dx+dy*dy<=rr*rr)m[y*PW.W+x]=0;
  }
}
// Peta tabrakan dibaca dari bentuk arena, lalu dilubangi oleh setiap kawah.
function pwMask(arena,craters){
 const k=document.createElement("canvas");k.width=PW.W;k.height=PW.H;
 const kx=k.getContext("2d",{willReadFrequently:true});
 PETA[arena].bentuk.forEach(b=>{pwPath(kx,b);kx.fill()});
 const d=kx.getImageData(0,0,PW.W,PW.H).data,m=new Uint8Array(PW.W*PW.H);
 for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>127?1:0;
 craters.forEach(c=>pwCarve(m,c.x,c.y,c.r));
 return m;
}
// Gambar medan. Kawah bernomor sid yang sedang dianimasikan belum ditampilkan (muncul setelah ledakan).
function pwTerrain(arena,craters,skipSid){
 const t=document.createElement("canvas");t.width=PW.W*PW.S;t.height=PW.H*PW.S;
 const x=t.getContext("2d");x.setTransform(PW.S,0,0,PW.S,0,0);
 const a=PETA[arena];
 a.bentuk.forEach(b=>{
  x.save();pwPath(x,b);x.fillStyle=a.tepi;x.fill();x.clip();
  const atas=Math.min(...b.map(q=>q[1])),g=x.createLinearGradient(0,atas,0,Math.min(PW.H,atas+150));
  g.addColorStop(0,a.isi[0]);g.addColorStop(1,a.isi[1]);
  x.translate(0,9);pwPath(x,b);x.fillStyle=g;x.fill();x.translate(0,-9);
  const kiri=Math.min(...b.map(q=>q[0])),lebar=Math.max(...b.map(q=>q[0]))-kiri,bawah=Math.min(PW.H,Math.max(...b.map(q=>q[1])));
  for(let i=0;i<lebar*(bawah-atas)/900;i++){
   const px=kiri+Math.random()*lebar,py=atas+18+Math.random()*(bawah-atas),rr=2+Math.random()*7;
   x.beginPath();x.ellipse(px,py,rr,rr*.75,Math.random()*3,0,7);x.fillStyle="#0003";x.fill();
   x.beginPath();x.ellipse(px-1,py-1,rr*.7,rr*.5,0,0,7);x.fillStyle=a.batu+"99";x.fill();
  }
  x.restore();
  pwPath(x,b);x.strokeStyle="#0007";x.lineWidth=2;x.stroke();
 });
 const aktif=craters.filter(c=>c.sid!==skipSid);
 x.save();x.globalCompositeOperation="destination-out";
 aktif.forEach(c=>{pwBlob(x,c.x,c.y,c.r);x.fill()});
 x.restore();
 // Tepi gosong: hanya menempel di sisi tanah yang tersisa (source-atop), tanpa garis lingkaran.
 x.save();x.globalCompositeOperation="source-atop";x.lineJoin="round";
 aktif.forEach(c=>{pwBlob(x,c.x,c.y,c.r);x.strokeStyle="rgba(25,12,5,.22)";x.lineWidth=7;x.stroke();x.strokeStyle="rgba(25,12,5,.30)";x.lineWidth=3;x.stroke()});
 x.restore();
 return t;
}
const pwc={key:null,mask:null,tkey:null,terr:null,anim:null,raf:false,lastSid:null,turnKey:null,p:[],langkah:0,bidik:null,
 held:{l:false,r:false},fire:false,drag:false,weapon:"bomb",lastSync:0,syncDirty:false};
function pwEnsure(){
 const pw=state?.pw;if(!pw)return;
 const last=pw.craters.length?pw.craters[pw.craters.length-1].sid:"";
 const key=pw.arena+"|"+pw.craters.length+"|"+last;
 if(pwc.key!==key){pwc.mask=pwMask(pw.arena,pw.craters);pwc.key=key;pwc.tkey=null;}
 const sk=pwc.anim&&pwc.anim.stage==="fly"?pwc.anim.sid:null,tkey=key+"|"+sk;
 if(pwc.tkey!==tkey){pwc.terr=pwTerrain(pw.arena,pw.craters,sk);pwc.tkey=tkey;}
}
function pwPadat(x,y){
 const xi=Math.floor(x),yi=Math.floor(y);
 if(!pwc.mask||xi<0||xi>=PW.W||yi<0||yi>=PW.H)return false;
 return pwc.mask[yi*PW.W+xi]===1;
}
function pwDiTanah(o){return pwPadat(o.x-6,o.y+1)||pwPadat(o.x,o.y+1)||pwPadat(o.x+6,o.y+1)}
function pwFisika(o){
 if(o.hp<=0)return;
 if(o.vy>=0&&pwDiTanah(o)){o.vy=0;o.vx=0;return}
 o.vy=Math.min(o.vy+.18,6);
 const nx=o.x+o.vx;
 if(nx>8&&nx<PW.W-8&&!pwPadat(nx,o.y-8))o.x=nx;
 const n=Math.ceil(Math.abs(o.vy));
 for(let i=0;i<n;i++){
  const ny=o.y+Math.sign(o.vy);
  if(o.vy<0&&pwPadat(o.x,ny-22)){o.vy=0;break}
  if(o.vy>0&&pwDiTanah(o)){o.vy=0;break}
  o.y=ny;
 }
 if(o.y>PW.H+30)o.hp=0;
}
function pwJalan(o,arah){
 if(pwc.langkah<=0||!pwDiTanah(o))return;
 const x=o.x+arah*1.2;
 if(x<8||x>PW.W-8)return;
 for(let naik=0;naik<=7;naik++){
  if(!pwPadat(x,o.y-naik)&&!pwPadat(x,o.y-naik-16)){o.x=x;o.y-=naik;pwc.langkah-=1.2;return}
 }
}
function pwLompat(o){
 if(!pwDiTanah(o)||pwc.langkah<25)return;
 pwc.langkah-=25;o.vy=-4;o.vx=(pwc.bidik.x<o.x?-1:1)*1.7;o.y-=2;
}
function pwArah(o,bd=pwc.bidik){
 const dx=bd.x-o.x,dy=bd.y-(o.y-14),j=Math.hypot(dx,dy)||1;
 const v=Math.max(3,Math.min(11,j/18));
 return{x:o.x+dx/j*18,y:o.y-14+dy/j*18,vx:dx/j*v,vy:dy/j*v};
}
function pwWind(){return Math.round(Math.random()*6-3)}
// Simulasi lintasan peluru (dijalankan oleh penembak; hasilnya disimpan dan diputar ulang oleh semua pemain).
// Lintasan murni (tidak mengubah HP). keep=false dipakai bot saat mencari bidikan terbaik.
function pwTrace(si,wk,bd,keep=true){
 const pw=state.pw,b=pwArah(pwc.p[si],bd);
 const path=keep?[[+b.x.toFixed(1),+b.y.toFixed(1)]]:null;
 let bounce=0,boom=null;
 outer:
 for(let f=0;f<1200;f++){
  for(let n=0;n<4;n++){
   b.vy+=.15/4;b.vx+=pw.wind*.006/4;
   const x=b.x+b.vx/4,y=b.y+b.vy/4;
   if(pwc.p.some((q,i)=>q.hp>0&&(i!==si||f>20)&&Math.hypot(q.x-x,q.y-10-y)<12)){boom={x,y};break outer}
   if(pwPadat(x,y)){
    if(wk==="pantul"&&bounce<SENJATA.pantul.bounces){
     bounce++;
     if(!pwPadat(x,b.y))b.vy*=-.65;else if(!pwPadat(b.x,y))b.vx*=-.65;else{b.vx*=-.65;b.vy*=-.65}
     continue;
    }
    boom={x,y};break outer;
   }
   b.x=x;b.y=y;
   if(x<-50||x>PW.W+50||y>PW.H)break outer;
  }
  if(keep)path.push([+b.x.toFixed(1),+b.y.toFixed(1)]);
 }
 if(boom&&keep)path.push([+boom.x.toFixed(1),+boom.y.toFixed(1)]);
 return{path,boom};
}
function pwSimulasi(si,wk){
 const s=SENJATA[wk],{path,boom}=pwTrace(si,wk,pwc.bidik,true);
 const hits=[];
 if(boom){
  pwc.p.forEach((q,i)=>{
   const j=Math.hypot(q.x-boom.x,q.y-10-boom.y);
   if(q.hp>0&&j<s.r+10){
    const d=Math.round(s.d*(1-j/(s.r+10)*.6));
    q.hp=Math.max(0,q.hp-d);hits.push({i,d});
    q.vy=-3;q.vx=(q.x<boom.x?-1:1)*2;q.y-=2;
   }
  });
 }
 return{path,boom:boom?{x:+boom.x.toFixed(1),y:+boom.y.toFixed(1),r:s.r}:null,hits};
}
function pwMyTurnRaw(){
 return !!state?.started&&state.game==="perang"&&!!state.pw&&!state.pw.over&&currentTurnId()===me?.id;
}
function pwTurnKey(){return `${state.pw.round}|${state.turn}|${state.pw.turnEnd}`}
function pwMyTurn(){return pwMyTurnRaw()&&!state.activeCard}
function pwCanFire(){return pwMyTurn()&&!pwc.anim&&!pwc.fire&&pwc.turnKey===pwTurnKey()}
function pwWeaponSel(){return pwc.weapon}
// Bagian ini menyinkronkan posisi saat pemain bergerak, agar lawan ikut melihat langkahnya.
function pwSyncPos(force){
 const now=Date.now();
 if(!pwc.syncDirty||(!force&&now-pwc.lastSync<250))return;
 pwc.syncDirty=false;pwc.lastSync=now;
 const i=state.pw.ids.indexOf(me.id),q=pwc.p[i];
 if(q){state.pw.pos[me.id]={x:+q.x.toFixed(2),y:+q.y.toFixed(2)};saveState();}
}
function pwFinish(){
 const pw=state.pw,alive=pw.ids.filter(id=>pw.hp[id]>0);
 if(alive.length===2)return false;
 pw.over=true;pw.winner=alive.length===1?alive[0]:null;
 if(pw.winner)pw.scores[pw.winner]=(pw.scores[pw.winner]||0)+1;
 state.log=pw.winner?`🏆 ${nickOf(pw.winner)} menang ronde ini!`:"🤝 Seri, keduanya kalah.";
 state.announce={id:uid(),title:pw.winner?"🏆 Pemenang!":"🤝 Seri",emoji:pw.winner?"🏆":"🤝",body:pw.winner?`${nickOf(pw.winner)} tetap berdiri, ${nickOf(pw.ids.find(id=>id!==pw.winner))} kalah.`:"Keduanya jatuh bersamaan."};
 return true;
}
async function pwFire(who=me,wk0){
 if(who.id===me.id){if(!pwCanFire())return}
 else if(pwc.fire||pwc.anim||!state?.pw||state.pw.over||currentTurnId()!==who.id)return;
 pwc.fire=true;
 try{
  const pw=state.pw,wk=wk0||pwc.weapon,si=pw.ids.indexOf(who.id),s=SENJATA[wk];
  if(wk==="mega"){if(!pw.mega[who.id]){pwc.fire=false;return}pw.mega[who.id]=false}
  const before={pos:{},hp:{}};pw.ids.forEach((id,i)=>{const q=pwc.p[i];before.pos[id]={x:+q.x.toFixed(1),y:+q.y.toFixed(1)};before.hp[id]=q.hp});
  const res=pwSimulasi(si,wk);
  const sid=uid();pwc.lastSid=sid;
  if(res.boom){pwCarve(pwc.mask,res.boom.x,res.boom.y,res.boom.r);pw.craters.push({x:res.boom.x,y:res.boom.y,r:res.boom.r,sid})}
  pwc.p.forEach((q,i)=>{
   // settle: jatuhkan karakter yang terdorong atau kehilangan pijakan
   for(let k=0;k<600;k++){pwFisika(q);if(q.hp<=0||(pwDiTanah(q)&&q.vy===0))break}
   pw.hp[pw.ids[i]]=q.hp;pw.pos[pw.ids[i]]={x:+q.x.toFixed(2),y:+q.y.toFixed(2)};
  });
  const victim=res.hits.length?pw.ids[res.hits[0].i]:null;
  const dmg=res.hits.map(h=>`${nickOf(pw.ids[h.i])} -${h.d}`).join(", ");
  state.log=`💥 ${who.nick} menembak dengan ${s.label}${res.hits.length?` — ${dmg}`:res.boom?" — meleset, medan berlubang":" — tembakan keluar medan"}.`;
  pw.shot={id:sid,by:who.id,w:wk,path:res.path,boom:res.boom,before,t:Date.now()};
  pw.wind=pwWind();pwc.syncDirty=false;
  const logTembak=state.log;
  if(!pwFinish()){
   state.turn=(state.turn+1)%players.length;
   pw.turnEnd=Date.now()+PW.TURN+2400;   // tambahan waktu agar animasi tembakan tidak memotong giliran
   if(victim)dealLoserChallenge("perang",victim,who.id);
  }else state.log=logTembak+" "+state.log;
  pwPlay(pw.shot);
  await saveState();
 }finally{pwc.fire=false;render()}
}
function pwPlay(shot){
 pwc.anim={sid:shot.id,path:shot.path,i:0,stage:"fly",f:0,boom:shot.boom,before:shot.before};
 pwc.tkey=null;
}
async function pwJump(){if(!pwCanFire())return;pwLompat(pwc.p[state.pw.ids.indexOf(me.id)])}
async function pwSkipTurn(){
 if(!host||!state.pw||state.pw.over)return;
 state.turn=(state.turn+1)%players.length;state.pw.turnEnd=Date.now()+PW.TURN;state.pw.wind=pwWind();
 state.log=`⏩ Host melewati giliran ${nickOf(currentTurnId())}.`;
 await saveState();render();
}
async function nextPerang(){
 if(!host||!state.pw?.over||state.activeCard)return;
 newPerang(state.pw.scores);state.turn=(state.turn+1)%players.length;state.log="Ronde baru: medan baru!";
 await saveState();render();
}
function newPerang(scores){
 const ids=players.slice(0,2).map(p=>p.id),sc={},hp={},pos={},mega={};
 ids.forEach((id,i)=>{sc[id]=(scores?.[id])||0;hp[id]=PW.HP;mega[id]=true;pos[id]={x:i?PW.W-60:60,y:0}});
 const arena=Math.max(0,Math.min(PETA.length-1,Number(state.settings?.arena)||0));
 state.pw={arena,ids,hp,pos,mega,scores:sc,wind:pwWind(),craters:[],shot:null,over:false,winner:null,
  round:(state.pw?.round||0)+1,turnEnd:Date.now()+PW.TURN};
 pwc.key=null;pwc.tkey=null;pwEnsure();
 ids.forEach(id=>{const q={x:pos[id].x,y:0,vx:0,vy:0,hp:PW.HP};for(let k=0;k<800;k++){pwFisika(q);if(pwDiTanah(q)&&q.vy===0)break}pos[id]={x:+q.x.toFixed(2),y:+q.y.toFixed(2)}});
 pwc.turnKey=null;
}
// Loop animasi & logika lokal (60 kali per detik).
function pwStep(){
 if(state?.game!=="perang"||!state?.pw)return;
 pwEnsure();
 const pw=state.pw,a=pwc.anim;
 // Lawan memutar ulang lintasan tembakan yang baru terjadi (tembakan sendiri sudah diputar saat menembak).
 if(pw.shot&&pwc.lastSid!==pw.shot.id){if(pw.shot.by!==me.id&&Date.now()-pw.shot.t<8000)pwPlay(pw.shot);pwc.lastSid=pw.shot.id}
 if(a){
  a.f++;
  if(a.stage==="fly"){if(a.i<a.path.length-1)a.i++;else{a.stage="boom";a.f=0;SFX.play("ding")}}
  else if(a.f>46){pwc.anim=null;pwc.tkey=null;syncModals();render()}
 }
 if(pwMyTurnRaw()){
  const key=pwTurnKey(),myI=pw.ids.indexOf(me.id);
  if(pwc.turnKey!==key){
   pwc.turnKey=key;
   pwc.p=pw.ids.map(id=>({id,x:pw.pos[id].x,y:pw.pos[id].y,vx:0,vy:0,hp:pw.hp[id]}));
   pwc.langkah=PW.LANGKAH;pwc.bidik={x:pwc.p[1-myI].x,y:pwc.p[1-myI].y};pwc.fire=false;
  }
  if(!pwc.anim&&!pwc.fire){
   const q=pwc.p[myI];
   const before=q.x+","+q.y;
   if(pwc.held.l)pwJalan(q,-1);
   if(pwc.held.r)pwJalan(q,1);
   pwc.p.forEach(pwFisika);
   if(before!==q.x+","+q.y)pwc.syncDirty=true;
   pwSyncPos(false);
   if(q.hp<=0||pwc.p.some(o=>o.hp<=0)){
    pw.hp[me.id]=q.hp;pwc.p.forEach(o=>pw.hp[o.id]=o.hp);
    pwFinish();state.log=`💀 ${me.nick} jatuh ke jurang!`;saveState();render();return;
   }
   if(Date.now()>=pw.turnEnd)pwFire();
  }
 }
}
const pwEase=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
// Selama tembakan terbang, pemain tetap di tempat lama; setelah ledakan baru bergeser halus & HP turun perlahan.
function pwAnimState(){
 const pw=state.pw,a=pwc.anim;if(a&&a.before)return a;
 const sh=pw.shot;if(sh&&sh.before&&pwc.lastSid!==sh.id&&Date.now()-sh.t<8000)return{before:sh.before,stage:"fly",f:0};
 return null;
}
function pwShownHp(id){const A=pwAnimState();return Math.round(A?.before?A.before.hp[id]:state.pw.hp[id])}
function pwPos(i){
 const pw=state.pw,id=pw.ids[i],A=pwAnimState();
 if(A&&A.before&&A.before.pos[id]){
  const b=A.before.pos[id],hb=A.before.hp[id],n=pw.pos[id],hn=pw.hp[id];
  if(A.stage==="fly")return{x:b.x,y:b.y,hp:hb};
  const e=pwEase(Math.min(1,Math.max(0,(A.f-3)/36)));
  return{x:b.x+(n.x-b.x)*e,y:b.y+(n.y-b.y)*e,hp:hb+(hn-hb)*e};
 }
 if(pwMyTurnRaw()&&!pwc.anim&&pwc.turnKey===pwTurnKey()&&pw.ids[i]===me.id&&pwc.p[i])return{x:pwc.p[i].x,y:pwc.p[i].y,hp:pw.hp[id]};
 return{x:pw.pos[id].x,y:pw.pos[id].y,hp:pw.hp[id]};
}
function pwDraw(){
 const cv=$("pwCanvas");if(!cv||!state?.pw||!pwc.terr)return;
 if(cv.width!==PW.W*PW.S){cv.width=PW.W*PW.S;cv.height=PW.H*PW.S}
 const x=cv.getContext("2d"),S=PW.S,pw=state.pw,a=PETA[pw.arena];
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.setTransform(S,0,0,S,0,0);
 const g=x.createLinearGradient(0,0,0,PW.H);g.addColorStop(0,a.langit[0]);g.addColorStop(1,a.langit[1]);
 x.fillStyle=g;x.fillRect(0,0,PW.W,PW.H);
 x.fillStyle=a.bukit[0];x.beginPath();x.ellipse(200,420,320,120,0,0,Math.PI*2);x.fill();
 x.fillStyle=a.bukit[1];x.beginPath();x.ellipse(620,430,300,110,0,0,Math.PI*2);x.fill();
 x.drawImage(pwc.terr,0,0,PW.W,PW.H);
 pw.ids.forEach((id,i)=>{
  const q=pwPos(i),pl=playerById(id);
  if(q.hp<=0)return;
  const A=pwAnimState(),dm=A&&A.stage==="boom"&&A.before?Math.round(A.before.hp[id]-pw.hp[id]):0;
  const shake=dm>0&&A.f<16?Math.sin(A.f*2.4)*3:0;
  x.font="26px serif";x.textAlign="center";x.textBaseline="alphabetic";x.fillText(pl?.character||"🎮",q.x+shake,q.y-18);
  if(dm>0){const t=Math.min(1,A.f/40);x.save();x.globalAlpha=1-t*.7;x.fillStyle="#ff4d4d";x.strokeStyle="#fff";x.lineWidth=3;x.font="bold 17px sans-serif";x.strokeText("-"+dm,q.x,q.y-50-t*24);x.fillText("-"+dm,q.x,q.y-50-t*24);x.restore()}
  x.fillStyle="#0007";x.fillRect(q.x-20,q.y-42,40,5);
  x.fillStyle=i===0?"#22c55e":"#f472b6";x.fillRect(q.x-20,q.y-42,40*q.hp/PW.HP,5);
 });
 if(pwMyTurn()&&!pwc.anim&&pwc.p.length){
  const o=pwc.p[pw.ids.indexOf(me.id)];
  x.setLineDash([4,4]);x.strokeStyle="#fff";x.lineWidth=1.2;x.beginPath();x.moveTo(o.x,o.y-14);x.lineTo(pwc.bidik.x,pwc.bidik.y);x.stroke();x.setLineDash([]);
  x.fillStyle="#fff";x.beginPath();x.arc(pwc.bidik.x,pwc.bidik.y,3,0,Math.PI*2);x.fill();
 }
 const an=pwc.anim;
 if(an&&an.stage==="fly"){const p=an.path[Math.min(an.i,an.path.length-1)];x.fillStyle="#111";x.beginPath();x.arc(p[0],p[1],3,0,Math.PI*2);x.fill()}
 if(an&&an.stage==="boom"&&an.boom){const t=Math.min(1,an.f/24);const R=an.boom.r*(.55+t*.55),gr=x.createRadialGradient(an.boom.x,an.boom.y,0,an.boom.x,an.boom.y,R);gr.addColorStop(0,"rgba(255,250,200,.95)");gr.addColorStop(.35,"rgba(255,170,30,.8)");gr.addColorStop(1,"rgba(200,60,10,0)");x.globalAlpha=1-t*.85;x.fillStyle=gr;x.beginPath();x.arc(an.boom.x,an.boom.y,R,0,Math.PI*2);x.fill();x.globalAlpha=1}
 x.fillStyle="#fff";x.font="bold 14px sans-serif";x.textAlign="center";
 x.fillText(`🌬️ ${pw.wind>0?"→":pw.wind<0?"←":"•"} ${Math.abs(pw.wind)}`,PW.W/2,18);
 const mine=pwMyTurn(),fireOk=pwCanFire();
 for(const id of ["pwL","pwJ","pwR","pwWeapon"]){const e=$(id);if(e)e.disabled=!mine}
 const fb=$("pwFire");if(fb)fb.disabled=!fireOk;
 const tm=$("pwTimer");
 if(tm)tm.textContent=pw.over?"—":(pwMyTurn()?"⏱ ":"⏳ ")+Math.max(0,Math.ceil((pw.turnEnd-Date.now())/1000))+" dtk";
}
function pwFrame(){
 if(state?.game!=="perang"||!state?.pw){pwc.raf=false;return}
 pwStep();pwDraw();requestAnimationFrame(pwFrame);
}
function pwStartLoop(){if(!pwc.raf){pwc.raf=true;requestAnimationFrame(pwFrame)}}
function renderPerang(){
 const pw=state.pw;if(!pw){$("game").innerHTML="";return}
 pwEnsure();pwStartLoop();
 const turn=playerById(currentTurnId()),mine=pwMyTurn();
 const sc=pw.ids.map(id=>`<div class="score ${!pw.over&&id===turn?.id?"turn":""}"><span>${escapeHtml(playerById(id)?.character||"🎮")}</span><b>${escapeHtml(nickOf(id))}</b><small>${pwShownHp(id)} HP · ${pw.scores[id]||0} menang</small></div>`).join("");
 const opts=Object.entries(SENJATA).map(([k,v])=>`<option value="${k}" ${k===pwc.weapon?"selected":""} ${k==="mega"&&!pw.mega[me.id]?"disabled":""}>${v.label}</option>`).join("");
 const status=pw.over?`🏆 ${pw.winner?escapeHtml(nickOf(pw.winner))+" menang!":"Seri!"}`
  :state.activeCard?"Selesaikan tantangan dulu sebelum giliran berikutnya.":mine?"Giliranmu: ketuk medan untuk membidik, lalu tembak.":`Menunggu ${escapeHtml(turn?.nick||"")} menembak.`;
 const skip=!pw.over&&host&&!mine&&Date.now()>pw.turnEnd+4000?`<button id="pwSkip" class="secondary force-skip" type="button">⏩ Host: lewati giliran</button>`:"";
 const actions=pw.over&&host?`<button id="pwNext" type="button">▶ Ronde berikutnya</button>`:skip;
 $("game").innerHTML=`<div class="game-layout"><div class="game-main">
  <div class="pw-stage"><canvas id="pwCanvas" class="pw-canvas"></canvas></div>
  <div class="pw-controls">
   <button id="pwL" class="pw-btn" type="button" ${mine?"":"disabled"}>◀</button>
   <button id="pwJ" class="pw-btn" type="button" ${mine?"":"disabled"}>⤒</button>
   <button id="pwR" class="pw-btn" type="button" ${mine?"":"disabled"}>▶</button>
   <select id="pwWeapon" ${mine?"":"disabled"}>${opts}</select>
   <button id="pwFire" type="button" ${pwCanFire()?"":"disabled"}>🎯 Tembak</button>
  </div>
  <p class="pw-hint">Ketuk/geser medan untuk membidik • A/D atau ◀ ▶ untuk jalan • Spasi lompat • F atau Enter tembak</p>
 </div>${sidePanel(`RONDE ${pw.round}`,turn,`<div class="pw-timer" id="pwTimer"></div><p class="summary">${status}</p>`,sc,actions)}</div>`;
 const cv=$("pwCanvas");
 const aim=e=>{const r=cv.getBoundingClientRect();pwc.bidik={x:(e.clientX-r.left)/r.width*PW.W,y:(e.clientY-r.top)/r.height*PW.H}};
 cv.onpointerdown=e=>{if(pwMyTurn()){pwc.drag=true;aim(e);cv.setPointerCapture?.(e.pointerId)}};
 cv.onpointermove=e=>{if(pwc.drag&&pwMyTurn())aim(e)};
 cv.onpointerup=()=>{pwc.drag=false};
 const hold=(id,k)=>{const b=$(id);if(!b)return;b.onpointerdown=()=>{pwc.held[k]=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>{pwc.held[k]=false}};
 hold("pwL","l");hold("pwR","r");
 if($("pwJ"))$("pwJ").onclick=pwJump;
 if($("pwFire"))$("pwFire").onclick=()=>pwFire();
 if($("pwWeapon"))$("pwWeapon").onchange=e=>{pwc.weapon=e.target.value};
 if($("pwNext"))$("pwNext").onclick=nextPerang;
 if($("pwSkip"))$("pwSkip").onclick=pwSkipTurn;
 pwDraw();
}
// Pintasan keyboard (hanya berpengaruh saat giliran pemain di game ini).
if(typeof window!=="undefined"&&window.addEventListener){
 window.addEventListener("keydown",e=>{
  if(state?.game!=="perang"||!pwMyTurn()||e.target.tagName==="INPUT"||e.target.tagName==="SELECT")return;
  if(e.key==="a"||e.key==="ArrowLeft"){pwc.held.l=true;e.preventDefault()}
  else if(e.key==="d"||e.key==="ArrowRight"){pwc.held.r=true;e.preventDefault()}
  else if(e.key===" "){pwJump();e.preventDefault()}
  else if(e.key==="f"||e.key==="Enter"){pwFire();e.preventDefault()}
 });
 window.addEventListener("keyup",e=>{if(e.key==="a"||e.key==="ArrowLeft")pwc.held.l=false;if(e.key==="d"||e.key==="ArrowRight")pwc.held.r=false});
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
  if(n===SN()){cls+=" finish";tag="🏁";}
  const occ=players.filter(p=>(state.positions?.[p.id]||0)===n).map(p=>`<span class="pip" title="${escapeHtml(p.nick)}">${escapeHtml(p.character||"🎮")}</span>`).join("");
  return `<div class="${cls}" id="cell-${n}"><span class="number">${n}</span><span class="tag">${tag}</span><span class="pips">${occ}</span></div>`;
 }).join("");
 const spin=!!state.dice&&state.dice.id!==lastDiceId;if(spin){lastDiceId=state.dice.id;startDiceAnim();}
 const animating=Date.now()<diceAnimUntil,elapsed=((DICE_MS-(diceAnimUntil-Date.now()))/1000).toFixed(2);
 const label=state.activeCard?"Menunggu jawaban…":canRoll()?"🎲 Lempar dadu":`Giliran ${escapeHtml(turn?.nick||"")}`;
 $("game").innerHTML=`<div class="game-layout"><div class="game-main"><div class="board" style="grid-template-columns:repeat(${boardSide()},minmax(0,1fr))">${cells}</div></div><div class="game-side">
  <div class="turnbar"><div><span class="eyebrow">GILIRAN</span><h3>${escapeHtml(turn?.character||"")} ${escapeHtml(turn?.nick||"")}</h3></div>
  <div class="legend"><span>🧠 Soal</span><span>${mode==="general"?"🎯 Tantangan":mode==="pairs"?"💞 Pasangan 21+":"🔥 Tantangan 21+"}</span><span>🪜 Tangga</span><span>🐍 Ular</span></div></div>
  <div class="dicewrap"><div class="dicestage"><div id="diceface" class="d3 ${animating?"rolling":""}" ${animating?`style="animation-delay:-${elapsed}s"`:""}>${diceCube(state.dice?.value||1)}</div><div class="diceshadow ${animating?"rolling":""}"></div></div><div class="dice-side"><button id="dice" type="button" ${canRoll()?"":"disabled"}>${label}</button><div class="log">${escapeHtml(state.log||"Lempar dadu untuk mulai!")}</div></div></div>
  <div id="cardSlot">${cardSlotHtml()}</div>
  <div class="scores">${players.map(p=>`<div class="score ${p.id===turnId?"turn":""}"><span>${escapeHtml(p.character||"🎮")}</span><b>${escapeHtml(p.nick)}</b><small>kotak ${state.positions?.[p.id]||0}</small></div>`).join("")}</div></div></div>`;
 const d=$("dice");if(d)d.onclick=()=>roll();
 bindCard($("cardSlot"));
}
async function walk(from,to,who=me){
 if(from===to)return;
 const step=to>from?1:-1;
 for(let s=from+step;;s+=step){
  state.positions[who.id]=s;SFX.play("tick");await saveState();renderSnake();await delay(200);
  if(s===to)break;
 }
}
async function jumpTo(t,who=me){state.positions[who.id]=t;await saveState();renderSnake();await delay(450);}
function setWinner(id){
 state.winner=id;state.started=false;state.activeCard=null;state.positions[id]=SN();
 state.log=`🏆 ${nickOf(id)} menang!`;
 state.announce={id:uid(),title:"🏆 Pemenang!",emoji:"🏆",body:`${nickOf(id)} berhasil mencapai kotak ${SN()}! 🎉`};
 const losers=players.filter(p=>p.id!==id);
 if(losers.length){const low=Math.min(...losers.map(p=>state.positions[p.id]||0)),pool=losers.filter(p=>(state.positions[p.id]||0)===low);dealLoserChallenge("snake-end",pool[Math.floor(Math.random()*pool.length)].id,id)}
}

async function roll(who=me){
 if(!(state?.started&&!state.activeCard&&!busy&&currentTurnId()===who.id))return;
 busy=true;
 const btn=$("dice");if(btn)btn.disabled=true;
 const result=1+Math.floor(Math.random()*6);
 const old=Number(state.positions?.[who.id]||0),raw=old+result,dest=raw>SN()?2*SN()-raw:raw;
 state.dice={id:uid(),value:result,by:who.id};   // hasil dadu ikut tersimpan sampai pion selesai
 state.log=`🎲 ${who.nick} melempar ${result}`+(raw>SN()?` — memantul ke ${dest}`:"");
 await saveState();renderSnake();
 await delay(DICE_MS+100);
 if(raw>SN()){await walk(old,SN(),who);await walk(SN(),dest,who);}
 else await walk(old,dest,who);
 if(dest===SN()){setWinner(who.id);await saveState();busy=false;render();return;}
 await resolveLanding(dest,who);
}
async function resolveLanding(pos,who=me){
 let at=pos,note="",emoji="",title="";
 if(layoutOf().ladders[at]){emoji="🪜";title="Naik tangga!";note=`Pion naik dari kotak ${at} ke kotak ${layoutOf().ladders[at]}.`;at=layoutOf().ladders[at];await jumpTo(at,who);}
 else if(layoutOf().snakes[at]){emoji="🐍";title="Terkena ular!";note=`Pion turun dari kotak ${at} ke kotak ${layoutOf().snakes[at]}.`;at=layoutOf().snakes[at];await jumpTo(at,who);}
 state.positions[who.id]=at;
 const kind=eventKind(at);
 if(kind){
  state.activeCard=drawCard(kind,"snake",who.id);
  state.announce=null;
  state.log=`${who.nick} di kotak ${at} — ${kind==="quiz"?"jawab soal":"lakukan tantangan"}!`;
 }else{
  if(note)state.announce={id:uid(),title,emoji,body:note};
  state.log=`${who.nick} berhenti di kotak ${at}.`;
  advanceTurn();
 }
 await saveState();busy=false;render();
}
// Jawaban kuis: hanya pemilik kartu (giliran) yang bisa memanggil ini.

async function answerQuiz(choice,who=me){
 const c=state.activeCard;
 if(answering||!c||c.kind!=="quiz"||c.ownerId!==who?.id)return;
 answering=true;
 try{
  const ok=choice===BANK.quiz[c.idx].correct;
  state.activeCard=null;
  if(c.purpose==="snake"){
   const pos=Number(state.positions[who.id]||0);
   const np=ok?Math.min(SN(),pos+2):Math.max(0,pos-1);
   state.positions[who.id]=np;
   state.log=ok?`✅ ${who.nick} benar! Maju 2 kotak ke ${np}.`:`❌ ${who.nick} salah. Mundur 1 kotak ke ${np}.`;
   if(np===SN())setWinner(who.id);else advanceTurn();
  }else{
   if(ok){
    const sym=state.symbols?.[who.id]||"X";
    state.tttMarks=state.tttMarks||{};
    state.ttt[c.cell]=sym;
    const marks=[...(state.tttMarks[who.id]||[]),c.cell];
    const line=winningLine(state.ttt);
    if(line){
     state.tttMarks[who.id]=marks;
     state.log=`✅ ${who.nick} benar dan menaruh ${sym}.`;
     finishTTT(line,who.id);
    }else{
     let note="";
     if(marks.length>3){const old=marks.shift();state.ttt[old]="";note=` Tanda tertua di kotak ${old+1} terganti.`;}
     state.tttMarks[who.id]=marks;
     state.log=`✅ ${who.nick} benar dan menaruh ${sym}.${note}`;
     nextTTT();
    }
   }else{state.log=`❌ ${who.nick} salah jawab. Giliran berpindah.`;nextTTT();}
  }
  await saveState();
 }finally{answering=false;render();}
}
// Tantangan: "done" / "skip" menutup kartu; "swap" hanya mengganti kartu (belum dijawab).
async function answerChallenge(act,who=me){
 const c=state.activeCard;
 if(answering||!c||(c.kind!=="challenge"&&c.kind!=="obey")||c.ownerId!==who?.id)return;
 answering=true;
 try{
  if(act==="swap"){
   if(c.kind==="obey"){c.cmd=randomObey();c.id=uid();state.log=`🔄 ${who.nick} meminta perintah lain.`;await saveState();return}
   draw(DECK_OF[c.pool],POOLS[c.pool](),who.id);
   c.idx=state.lastDraw.index;c.id=uid();   // id baru → kartu tampil ulang untuk semua pemain
   c.swaps=(c.swaps||0)+1;
   state.log=`🔄 ${who.nick} mengganti kartu tantangan.`;
   await saveState();return;
  }
  const done=act==="done";
  state.activeCard=null;
  if(c.stage===1){   // langkah 1 (buka kartu) selesai → langkah 2: turuti pemenang
   state.activeCard=newCard({kind:"obey",pool:"obey",ownerId:c.ownerId,winnerId:c.winnerId,purpose:c.purpose,stage:2,total:2,cmd:isBot(c.winnerId)?randomObey():""});
   state.log=(done?`✅ ${who.nick} melakukan kartunya!`:`⏭ ${who.nick} melewati kartunya.`)+` Selanjutnya: turuti ${nickOf(c.winnerId)}.`;
   await saveState();return;
  }
  state.log=done?`✅ ${who.nick} melakukan tantangannya!`:`⏭ ${who.nick} melewati tantangan (tanpa penalti).`;
  if(c.purpose==="snake"){if(state.started&&!state.winner)advanceTurn();}
  else if(c.purpose==="ttt"&&state.tttResult)state.tttResult.challengeStatus=done?"done":"skipped";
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
  else if(c.purpose==="ttt"){if(c.kind==="quiz")nextTTT();else if(state.tttResult)state.tttResult.challengeStatus="skipped";}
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
 const useChallenge=!!loser;
 state.tttResult={winnerId,loserId:loser?.id||null,winnerName:nickOf(winnerId),loserName:loser?nickOf(loser.id):"",challengeStatus:useChallenge?"pending":"disabled"};
 state.log=`🏆 ${nickOf(winnerId)} memenangkan permainan.`;
 if(useChallenge)dealLoserChallenge("ttt",loser.id,winnerId);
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
 $("game").innerHTML=`${banner}<div class="game-layout compact"><div class="game-main"><div class="ttt-wrap"><div class="ttt">${cells}</div><p class="ttt-info">${info}</p></div></div><div class="game-side">
  <div class="turnbar"><div><span class="eyebrow">GILIRAN</span><h3>${escapeHtml(turn?.character||"")} ${escapeHtml(turn?.nick||"")} <span class="sym ${sym==="X"?"x":"o"}">${sym}</span></h3></div>
  <div class="legend"><span>🧠 Jawab soal untuk memasang ${sym}</span><span>Maks. 3 tanda</span></div></div>
  <div class="log">${escapeHtml(state.log||"")}</div>
  <div id="cardSlot">${cardSlotHtml()}</div>
  ${!state.started&&host?`<div class="row"><button id="resettt" class="secondary" type="button">🔁 Rematch</button></div>`:""}</div></div>`;
 document.querySelectorAll(".tcell").forEach(b=>b.onclick=()=>gate(+b.dataset.i));
 bindCard($("cardSlot"));
 if($("resettt"))$("resettt").onclick=resetTTT;
}
// Pemain giliran memilih kotak → kartu soal dibuat dan tampil untuk semua pemain.
async function gate(i,who=me){
 if(busy||answering||!state.started||state.activeCard||state.ttt[i]||currentTurnId()!==who?.id)return;
 busy=true;
 try{
  state.activeCard=drawCard("quiz","ttt",who.id,{cell:i});
  state.log=`${who.nick} memilih kotak ${i+1} — jawab soal dulu!`;
  await saveState();
 }finally{busy=false;render();}
}
async function resetTTT(){
 if(!host)return alert("Host saja.");
 state.ttt=Array(9).fill("");state.tttMarks={};state.tttTurn=0;state.started=true;state.winner=null;state.winningLine=[];
 state.tttResult=null;state.activeCard=null;state.announce=null;state.log="Rematch dimulai!";
 await saveState();render();
}

// Pemain yang kalah di akhir ronde menerima tantangan (umum / 21+ / pasangan sesuai mode room); hanya aktif di mode 21+.
// Yang kalah mendapat DUA tantangan berurutan: (1) buka kartu tantangan, (2) turuti perintah pemenang.
function dealLoserChallenge(purpose,loserId,winnerId){
 if(!loserId)return false;
 const winner=winnerId||state.winner||players.find(p=>p.id!==loserId)?.id;
 state.activeCard=drawCard("challenge",purpose,loserId,{stage:1,total:2,winnerId:winner});
 state.log+=` 🎯 ${nickOf(loserId)} kalah: buka kartu (1/2), lalu turuti ${nickOf(winner)} (2/2).`;
 return true;
}
// ===== Panel samping umum untuk game baru =====
function sidePanel(eyebrow,turn,extra,scores,actions){
 return `<div class="game-side"><div class="turnbar"><div><span class="eyebrow">${eyebrow}</span><h3>${escapeHtml(turn?.character||"")} ${escapeHtml(turn?.nick||"")}</h3></div></div>${extra||""}<div class="log">${escapeHtml(state.log||"")}</div><div id="cardSlot">${cardSlotHtml()}</div>${actions?`<div class="row hm-actions">${actions}</div>`:""}<div class="scores">${scores}</div></div>`;
}
const PCOL=["#e0457b","#f0b429","#12b3a6","#5b5ce6","#f97316","#84cc16"];
// ===== Empat Berderet =====
const C4W=7,C4H=6;
function newC4(){
 const prev=state.c4||{};
 state.c4={b:Array(C4W*C4H).fill(-1),p:players.slice(0,2).map(p=>p.id),over:false,win:[],result:null,winner:null,last:-1,round:(prev.round||0)+1,scores:prev.scores||{}};
 state.turn=(state.c4.round-1)%2;state.started=true;
}
function c4Win(b,i,v){
 const r0=Math.floor(i/C4W),c0=i%C4W;
 for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){
  const cells=[i];
  for(const sg of [1,-1]){let r=r0+dr*sg,c=c0+dc*sg;while(r>=0&&r<C4H&&c>=0&&c<C4W&&b[r*C4W+c]===v){cells.push(r*C4W+c);r+=dr*sg;c+=dc*sg}}
  if(cells.length>=4)return cells;
 }
 return null;
}
async function c4Drop(col,who=me){
 const g=state.c4;
 if(!g||g.over||busy||currentTurnId()!==who?.id)return;
 const side=g.p.indexOf(who.id);if(side<0)return;
 let row=-1;for(let r=C4H-1;r>=0;r--)if(g.b[r*C4W+col]<0){row=r;break}
 if(row<0)return;
 busy=true;
 try{
  const i=row*C4W+col;g.b[i]=side;g.last=i;
  const w=c4Win(g.b,i,side);
  if(w){g.over=true;g.win=w;g.result="win";g.winner=who.id;g.scores[who.id]=(g.scores[who.id]||0)+1;state.log=`🏆 ${who.nick} berhasil menyejajarkan empat!`;SFX.play("win");dealLoserChallenge("c4",g.p.find(id=>id!==who.id),who.id);}
  else if(g.b.every(x=>x>=0)){g.over=true;g.result="draw";state.log="🤝 Papan penuh, seri!";}
  else{state.turn=(state.turn+1)%players.length;state.log=`${who.nick} menjatuhkan bidak di kolom ${col+1}.`;SFX.play("tick");}
  await saveState();
 }finally{busy=false;render();}
}
async function nextC4(){if(!host||!state.c4?.over||state.activeCard)return;newC4();state.log="Ronde baru dimulai!";await saveState();render();}
function renderC4(){
 const g=state.c4;if(!g){$("game").innerHTML="";return}
 const turn=playerById(currentTurnId()),mine=!g.over&&turn?.id===me.id;
 const cells=g.b.map((v,i)=>`<button type="button" class="c4cell" data-c="${i%C4W}" ${mine?"":"disabled"} aria-label="Kolom ${i%C4W+1}"><span class="disc ${v<0?"":"p"+v} ${g.win.includes(i)?"win":""} ${i===g.last&&!g.over?"last":""}"></span></button>`).join("");
 const sc=g.p.map((id,k)=>`<div class="score ${!g.over&&id===turn?.id?"turn":""}"><span class="dot p${k}"></span><b>${escapeHtml(nickOf(id))}</b><small>${g.scores[id]||0} menang</small></div>`).join("");
 const status=g.over?(g.result==="win"?`🏆 ${escapeHtml(nickOf(g.winner))} menang ronde ini!`:"🤝 Seri"):(mine?"Giliranmu: pilih kolom untuk menjatuhkan bidak.":`Menunggu ${escapeHtml(turn?.nick||"")}…`);
 $("game").innerHTML=`<div class="game-layout compact"><div class="game-main"><div class="c4board">${cells}</div></div>${sidePanel("RONDE "+g.round,turn,`<p class="summary">${status}</p>`,sc,g.over&&host&&!state.activeCard?`<button id="nextc4" type="button">▶ Ronde berikutnya</button>`:"")}</div>`;
 document.querySelectorAll(".c4cell").forEach(b=>b.onclick=()=>c4Drop(+b.dataset.c));
 if($("nextc4"))$("nextc4").onclick=nextC4;
}
// ===== Kartu Memori =====
const MEM_POOL=["🐶","🐱","🦊","🐼","🐸","🦁","🐙","🦋","🍎","🍕","🍩","🍓","🚀","🎲","🎸","⚽","🌈","🔥","🍄","🐢","🌵","🍉","🎧","🧸"];
// Mode 21+: gambar kartu bertema menggoda (emoji sugestif, tidak eksplisit).
const MEM_ADULT=["🍆","🍑","🍒","🍌","💋","👅","😈","🥵","🔥","💦","🍓","👙","🩲","🌶️","🍷","🥂","🕯️","🛏️","⛓️","🎀","👠","💄","😏","😘","🍯"];
function newMemory(scores){
 const pairs=shuffle((adult?MEM_ADULT:MEM_POOL).slice()).slice(0,10),sc={};
 players.forEach(p=>sc[p.id]=(scores&&scores[p.id])||0);
 state.mem={adult:!!adult,cards:shuffle([...pairs,...pairs]),open:[],done:{},scores:sc,over:false,round:(state.mem?.round||0)+1};
 state.turn=0;state.started=true;
}
async function memFlip(i,who=me){
 let m=state.mem;
 if(!m||m.over||busy||currentTurnId()!==who?.id||m.done[i]!=null||m.open.includes(i)||m.open.length>=2)return;
 busy=true;
 try{
  m.open.push(i);SFX.play("tick");await saveState();render();
  if(m.open.length===2){
   const [a,b]=m.open,hit=m.cards[a]===m.cards[b];
   await delay(hit?650:1250);
   m=state.mem;if(!m||m.over)return;
   if(hit){
    m.done[a]=m.done[b]=who.id;m.scores[who.id]=(m.scores[who.id]||0)+1;state.log=`✅ ${who.nick} menemukan pasangan ${m.cards[a]}! Boleh lanjut.`;
    if(Object.keys(m.done).length===m.cards.length){
     m.over=true;const top=Math.max(...Object.values(m.scores)),ws=players.filter(p=>m.scores[p.id]===top);
     state.log=ws.length>1?`🤝 Seri! ${ws.map(p=>p.nick).join(" & ")} sama-sama ${top} pasang.`:`🏆 ${ws[0].nick} menang dengan ${top} pasang!`;
     const low=Math.min(...players.map(p=>m.scores[p.id]||0)),losers=players.filter(p=>(m.scores[p.id]||0)===low);
     if(low<top)dealLoserChallenge("memory",losers[Math.floor(Math.random()*losers.length)].id,ws[0].id);
    }
   }else{state.turn=(state.turn+1)%players.length;state.log=`❌ ${who.nick} belum beruntung. Giliran berikutnya.`;}
   m.open=[];await saveState();
  }
 }finally{busy=false;render();}
}
async function nextMemory(){if(!host||!state.mem?.over||state.activeCard)return;newMemory(state.mem.scores);state.log="Ronde baru dimulai!";await saveState();render();}
async function skipMemTurn(){
 if(!host||!state.mem||state.mem.over||busy)return;
 state.mem.open=[];state.turn=(state.turn+1)%players.length;state.log=`⏩ Host melewati giliran.`;await saveState();render();
}
function renderMemory(){
 const g=state.mem;if(!g){$("game").innerHTML="";return}
 const turn=playerById(currentTurnId()),mine=!g.over&&turn?.id===me.id&&g.open.length<2;
 const idx=id=>Math.max(0,players.findIndex(p=>p.id===id));
 const cells=g.cards.map((c,i)=>{const o=g.done[i],up=o!=null||g.open.includes(i);
  return `<button type="button" class="memcard ${up?"up":""}" ${o!=null?`style="--oc:${PCOL[idx(o)%6]}"`:""} data-i="${i}" ${mine&&!up?"":"disabled"}>${up?c:(g.adult?"🌹":"❔")}</button>`}).join("");
 const sc=players.map(p=>`<div class="score ${!g.over&&p.id===turn?.id?"turn":""}"><span class="dot" style="background:${PCOL[idx(p.id)%6]}"></span><span>${escapeHtml(p.character||"🎮")}</span><b>${escapeHtml(p.nick)}</b><small>${g.scores[p.id]||0} pasang</small></div>`).join("");
 const status=g.over?"Semua pasangan ditemukan!":(turn?.id===me.id?"Giliranmu: buka dua kartu.":`Menunggu ${escapeHtml(turn?.nick||"")}…`);
 $("game").innerHTML=`<div class="game-layout compact"><div class="game-main"><div class="memgrid">${cells}</div></div>${sidePanel("RONDE "+g.round,turn,`<p class="summary">${status}</p>`,sc,(g.over&&host&&!state.activeCard?`<button id="nextmem" type="button">▶ Ronde berikutnya</button>`:"")+(!g.over&&host&&turn&&turn.id!==me.id?`<button id="memskip" class="secondary force-skip" type="button">⏩ Host: lewati giliran</button>`:""))}</div>`;
 document.querySelectorAll(".memcard").forEach(b=>b.onclick=()=>memFlip(+b.dataset.i));
 if($("nextmem"))$("nextmem").onclick=nextMemory;
 if($("memskip"))$("memskip").onclick=skipMemTurn;
}
// ===== Tebak Angka =====
function newGuess(scores){
 const sc={};players.forEach(p=>sc[p.id]=(scores&&scores[p.id])||0);
 state.gs={secret:1+Math.floor(Math.random()*100),lo:1,hi:100,hist:[],scores:sc,over:false,winner:null,round:(state.gs?.round||0)+1};
 state.turn=0;state.started=true;
}
async function submitGuess(nv,who=me){
 const g=state.gs;if(!g||g.over||busy||currentTurnId()!==who?.id)return;
 const n=nv!=null?nv:parseInt($("guessInput").value,10);
 if(!Number.isInteger(n)||n<g.lo||n>g.hi)return alert(`Masukkan angka antara ${g.lo} dan ${g.hi}.`);
 busy=true;
 try{
  g.hist.push({by:who.id,n});
  if(n===g.secret){g.over=true;g.winner=who.id;g.scores[who.id]=(g.scores[who.id]||0)+1;state.log=`🏆 ${who.nick} menebak angka ${n} dengan benar!`;SFX.play("win");dealLoserChallenge("guess",players[(state.turn-1+players.length)%players.length]?.id!==who.id?players[(state.turn-1+players.length)%players.length].id:null,who.id);}
  else{if(n<g.secret)g.lo=n+1;else g.hi=n-1;state.log=`${who.nick} menebak ${n}: ${n<g.secret?"terlalu kecil 🔼":"terlalu besar 🔽"}`;state.turn=(state.turn+1)%players.length;}
  await saveState();
 }finally{busy=false;render();}
}
async function nextGuess(){if(!host||!state.gs?.over||state.activeCard)return;newGuess(state.gs.scores);state.log="Ronde baru dimulai!";await saveState();render();}
async function skipGuessTurn(){if(!host||!state.gs||state.gs.over||busy)return;state.turn=(state.turn+1)%players.length;state.log="⏩ Host melewati giliran.";await saveState();render();}
function renderGuess(){
 const g=state.gs;if(!g){$("game").innerHTML="";return}
 const keep=$("guessInput")?.value||"";
 const turn=playerById(currentTurnId()),mine=!g.over&&turn?.id===me.id;
 const hist=g.hist.slice(-14).reverse().map(h=>`<span class="gchip ${h.n<g.lo?"lo":h.n>g.hi?"hi":""}">${escapeHtml(nickOf(h.by))}: <b>${h.n}</b></span>`).join("")||`<span class="muted small">Belum ada tebakan.</span>`;
 const sc=players.map(p=>`<div class="score ${!g.over&&p.id===turn?.id?"turn":""}"><span>${escapeHtml(p.character||"🎮")}</span><b>${escapeHtml(p.nick)}</b><small>${g.scores[p.id]||0} poin</small></div>`).join("");
 const main=g.over?`<div class="gbig">🎯 ${g.secret}</div><p class="summary">${escapeHtml(nickOf(g.winner))} menebak dengan benar!</p>`
  :`<div class="gbig"><small>Angka rahasia ada di antara</small>${g.lo} – ${g.hi}</div>${mine?`<div class="guess-row"><input id="guessInput" type="number" inputmode="numeric" min="${g.lo}" max="${g.hi}" placeholder="Tebakanmu" value="${escapeHtml(keep)}"><button id="guessBtn" type="button">Tebak</button></div>`:`<p class="summary">Menunggu ${escapeHtml(turn?.nick||"")} menebak…</p>`}`;
 $("game").innerHTML=`<div class="game-layout compact"><div class="game-main"><div class="guess-card">${main}<div class="ghist">${hist}</div></div></div>${sidePanel("RONDE "+g.round,turn,"",sc,(g.over&&host&&!state.activeCard?`<button id="nextguess" type="button">▶ Ronde berikutnya</button>`:"")+(!g.over&&host&&turn&&turn.id!==me.id?`<button id="guessskip" class="secondary force-skip" type="button">⏩ Host: lewati giliran</button>`:""))}</div>`;
 if($("guessBtn")){$("guessBtn").onclick=()=>submitGuess();$("guessInput").onkeydown=e=>{if(e.key==="Enter")submitGuess()};if(keep)$("guessInput").focus();}
 if($("nextguess"))$("nextguess").onclick=nextGuess;
 if($("guessskip"))$("guessskip").onclick=skipGuessTurn;
}

// ===== Mode Solo: lawan Bot (berjalan sepenuhnya di browser, tanpa Supabase) =====
// Bot adalah pemain biasa (id berawalan "bot-") yang aksinya dijalankan oleh host lewat fungsi game yang sama
// dengan pemain manusia, jadi semua aturan, tantangan 21+, skor, dan ronde berulang tetap berlaku.
const BOT_NAMES=["Robi","Bima","Luna","Nala","Kiko","Dodo","Mimi","Rex"];
const BOT_CHARS=["🤖","👾","🦾","🛸","🧿","🦝","🐙","🦊"];
const BOT_LEVELS={easy:{label:"😴 Mudah",quiz:.4,mem:.45,c4d:2,c4r:.3,guess:.2,aim:25,ttt:.5,mega:.15},
 normal:{label:"🙂 Sedang",quiz:.65,mem:.8,c4d:4,c4r:.08,guess:.07,aim:7,ttt:.85,mega:.3},
 hard:{label:"😈 Sulit",quiz:.9,mem:.98,c4d:6,c4r:0,guess:.02,aim:2,ttt:1,mega:.45}};
const botLv=()=>BOT_LEVELS[state?.settings?.bot]||BOT_LEVELS.normal;
let botTimer=null,botBusy=false,botMemo={round:-1,seen:{}};
const botRand=a=>a[Math.floor(Math.random()*a.length)];
function makeBot(n,taken){
 const name=BOT_NAMES.find(x=>!taken.has("Bot "+x))||String(n+1);
 return{id:"bot-"+uid(),nick:"Bot "+name,character:BOT_CHARS[n%BOT_CHARS.length]};
}
// Samakan jumlah bot dengan pilihan host (1 sampai maksimal pemain game dikurangi satu).
function syncBots(n){
 const bots=players.filter(p=>isBot(p.id));
 while(bots.length>n)bots.pop();
 while(bots.length<n)bots.push(makeBot(bots.length,new Set([me.nick,...bots.map(b=>b.nick)])));
 players=[me,...bots];
 state.ready=state.ready||{};players.forEach(p=>{state.ready[p.id]=true});
}
function botStart(){if(!botTimer)botTimer=setInterval(()=>{botTick().catch(e=>console.error("bot:",e))},350)}
function botStop(){clearInterval(botTimer);botTimer=null;botBusy=false}
const botSig=()=>[state.game,state.started,state.turn,state.tttTurn,state.activeCard?.id,state.mem?.open?.length,state.pw?.round,state.pw?.turnEnd,state.c4?.round,state.gs?.round].join("|");
async function botTick(){
 if(!solo||!state||!me||!room)return;
 botWatchMemory();
 if(botBusy||busy||answering)return;
 const c=state.activeCard;let job=null,who=null;
 if(c){
  if(!isBot(c.ownerId))return;
  who=playerById(c.ownerId);job=()=>botCard(c,who);
 }else if(state.started){
  const id=currentTurnId();if(!isBot(id))return;
  who=playerById(id);
  const g=state.game;
  if(g==="snake")job=()=>roll(who);
  else if(g==="ttt")job=()=>gate(botTttCell(who),who);
  else if(g==="c4"){if(state.c4?.over)return;job=()=>c4Drop(botC4Col(who),who)}
  else if(g==="memory"){if(state.mem?.over||state.mem?.open.length>=2)return;job=()=>memFlip(botMemPick(),who)}
  else if(g==="guess"){if(state.gs?.over)return;job=()=>submitGuess(botGuess(),who)}
  else if(g==="perang"){if(state.pw?.over||pwc.anim||pwc.fire)return;job=()=>botPerang(who)}
 }
 if(!who||!job)return;
 botBusy=true;
 try{
  const sig=botSig();
  // Waktu "berpikir" supaya tidak terasa instan; kartu soal diberi waktu lebih lama agar sempat dibaca.
  await delay((c?650:state.game==="memory"&&state.mem?.open.length===1?900:1000)+Math.random()*700);
  if(!solo||!state||botSig()!==sig)return;
  await job();
 }finally{botBusy=false}
}
// ---- Kartu soal & tantangan ----
async function botCard(c,who){
 if(c.kind==="quiz"){
  const q=BANK.quiz[c.idx],ok=Math.random()<botLv().quiz,wrong=q.a.map((_,i)=>i).filter(i=>i!==q.correct);
  return answerQuiz(ok?q.correct:botRand(wrong),who);
 }
 return answerChallenge(Math.random()<.85?"done":"skip",who);
}
// ---- Tic Tac Toe ----
function botTttCell(who){
 const b=state.ttt,mine=state.symbols?.[who.id]||"O",opp=mine==="X"?"O":"X",lv=botLv();
 const empty=b.map((v,i)=>v?-1:i).filter(i=>i>=0);
 const find=sym=>empty.find(i=>{const t=b.slice();t[i]=sym;return !!winningLine(t)});
 const w=find(mine);if(w!=null&&Math.random()<.5+lv.ttt/2)return w;
 const bl=find(opp);if(bl!=null&&Math.random()<lv.ttt)return bl;
 if(Math.random()<(1-lv.ttt)*.6)return botRand(empty);
 if(empty.includes(4))return 4;
 const corners=empty.filter(i=>[0,2,6,8].includes(i));
 return corners.length?botRand(corners):botRand(empty);
}
// ---- Empat Berderet (minimax + alpha-beta) ----
function c4Row(b,c){for(let r=C4H-1;r>=0;r--)if(b[r*C4W+c]<0)return r;return -1}
function c4Eval(b,side){
 let sc=0;
 const win=(r,c,dr,dc)=>{
  let m=0,o=0;
  for(let k=0;k<4;k++){const v=b[(r+dr*k)*C4W+c+dc*k];if(v===side)m++;else if(v>=0)o++}
  if(m&&o)return 0;
  if(m===3)return 6;if(m===2)return 2;if(o===3)return -7;if(o===2)return -2;return 0;
 };
 for(let r=0;r<C4H;r++)for(let c=0;c<C4W;c++){
  if(c+3<C4W)sc+=win(r,c,0,1);
  if(r+3<C4H)sc+=win(r,c,1,0);
  if(r+3<C4H&&c+3<C4W)sc+=win(r,c,1,1);
  if(r+3<C4H&&c-3>=0)sc+=win(r,c,1,-1);
  if(c===3&&b[r*C4W+c]===side)sc+=3;
 }
 return sc;
}
function c4Search(b,depth,alpha,beta,turn,side,last){
 if(last>=0&&c4Win(b,last,1-turn))return (1-turn)===side?100000+depth:-100000-depth;
 if(b.every(x=>x>=0))return 0;
 if(depth===0)return c4Eval(b,side);
 const maxi=turn===side;let best=maxi?-Infinity:Infinity;
 for(const c of [3,2,4,1,5,0,6]){
  const r=c4Row(b,c);if(r<0)continue;
  const i=r*C4W+c;b[i]=turn;
  const v=c4Search(b,depth-1,alpha,beta,1-turn,side,i);
  b[i]=-1;
  if(maxi){if(v>best)best=v;if(best>alpha)alpha=best}else{if(v<best)best=v;if(best<beta)beta=best}
  if(alpha>=beta)break;
 }
 return best;
}
function botC4Col(who){
 const g=state.c4,side=g.p.indexOf(who.id),lv=botLv(),b=g.b.slice();
 const cols=[3,2,4,1,5,0,6].filter(c=>c4Row(b,c)>=0);
 if(Math.random()<lv.c4r)return botRand(cols);
 let best=-Infinity,pick=[];
 for(const c of cols){
  const i=c4Row(b,c)*C4W+c;b[i]=side;
  const v=c4Search(b,lv.c4d-1,-Infinity,Infinity,1-side,side,i);
  b[i]=-1;
  if(v>best){best=v;pick=[c]}else if(v===best)pick.push(c);
 }
 return botRand(pick);
}
// ---- Kartu Memori: bot hanya mengingat kartu yang pernah terbuka (dan bisa lupa) ----
function botWatchMemory(){
 const m=state?.mem;if(state?.game!=="memory"||!m)return;
 if(botMemo.round!==m.round){botMemo={round:m.round,seen:{}}}
 m.open.forEach(i=>{botMemo.seen[i]=m.cards[i]});
 Object.keys(m.done).forEach(i=>delete botMemo.seen[i]);
}
function botMemPick(){
 const m=state.mem,lv=botLv();botWatchMemory();
 const free=m.cards.map((_,i)=>i).filter(i=>m.done[i]==null&&!m.open.includes(i));
 const rem=Object.entries(botMemo.seen).filter(([i])=>free.includes(+i)&&Math.random()<lv.mem).map(([i,v])=>[+i,v]);
 if(m.open.length===1){
  const v=m.cards[m.open[0]],hit=rem.find(([i,x])=>x===v);
  if(hit)return hit[0];
 }else{
  for(const [i,v] of rem){const j=rem.find(([k,x])=>k!==i&&x===v);if(j)return i}
 }
 const unknown=free.filter(i=>!(i in botMemo.seen));
 return botRand(unknown.length?unknown:free);
}
// ---- Tebak Angka: pencarian biner dengan sedikit noise ----
function botGuess(){
 const g=state.gs,lv=botLv(),mid=Math.floor((g.lo+g.hi)/2);
 const n=mid+Math.round((Math.random()-.5)*2*lv.guess*(g.hi-g.lo));
 return Math.max(g.lo,Math.min(g.hi,n));
}
// ---- Perang Artileri: cari sudut & tenaga lewat simulasi lintasan, lalu beri galat sesuai level ----
function pwBotSearch(si,wk){
 const o=pwc.p[si],en=pwc.p[1-si],oy=o.y-14,ex=en.x,ey=en.y-10,R=SENJATA[wk].r;
 let best=null;
 const tryAim=(deg,j)=>{
  const th=deg*Math.PI/180,bid={x:o.x+Math.cos(th)*j,y:oy+Math.sin(th)*j};
  const r=pwTrace(si,wk,bid,false);if(!r.boom)return;
  const dE=Math.hypot(r.boom.x-ex,r.boom.y-ey),dS=Math.hypot(r.boom.x-o.x,r.boom.y-(o.y-10));
  const sc=dE+(dS<R+16?250:0);
  if(!best||sc<best.sc)best={sc,dE,deg,j,bid,boom:r.boom};
 };
 for(let deg=-178;deg<=-2;deg+=2)for(let j=54;j<=198;j+=9)tryAim(deg,j);
 if(best){const d0=best.deg,j0=best.j;for(let d=d0-3;d<=d0+3;d+=.5)for(let j=j0-9;j<=j0+9;j+=1.5)tryAim(d,Math.max(40,Math.min(210,j)))}
 return best;
}
async function botPerang(who){
 const pw=state.pw;if(!pw||pw.over)return;
 pwEnsure();
 const si=pw.ids.indexOf(who.id),lv=botLv();
 pwc.p=pw.ids.map(id=>({id,x:pw.pos[id].x,y:pw.pos[id].y,vx:0,vy:0,hp:pw.hp[id]}));
 let best=pwBotSearch(si,"bomb");
 // Jika belum ada tembakan dekat, coba geser posisi dulu (mendekat, lalu menjauh) dan pakai posisi yang lebih baik.
 if(!best||best.dE>70){
  const o=pwc.p[si],en=pwc.p[1-si],x0=o.x,y0=o.y;
  let moved=false;
  for(const dir of [Math.sign(en.x-o.x)||1,-(Math.sign(en.x-o.x)||1)]){
   pwc.langkah=100;o.x=x0;o.y=y0;o.vx=o.vy=0;
   for(let k=0;k<30;k++)pwJalan(o,dir);
   for(let k=0;k<400;k++){pwFisika(o);if(o.hp<=0||(pwDiTanah(o)&&o.vy===0))break}
   const b2=o.hp>0?pwBotSearch(si,"bomb"):null;
   if(b2&&(!best||b2.sc<best.sc-15)){best=b2;moved=true;break}
  }
  if(!moved){o.x=x0;o.y=y0;o.vx=o.vy=0}   // tetap di tempat; posisi baru (jika ada) tersimpan oleh pwFire
 }
 const o=pwc.p[si];
 // Pilih senjata: Pantul kadang lebih tepat; Mega dipakai sekali saat peluangnya bagus.
 let wk="bomb",pick=best;
 if(pw.mega[who.id]&&(Math.random()<lv.mega||pwc.p[1-si].hp<=55)){const m=pwBotSearch(si,"mega");if(m&&(!pick||m.dE<=pick.dE+8)&&m.dE<60){wk="mega";pick=m}}
 if(wk==="bomb"){const p2=pwBotSearch(si,"pantul");if(p2&&(!pick||p2.dE<pick.dE-12)){wk="pantul";pick=p2}}
 let bid;
 if(pick){
  const e=lv.aim,th=(pick.deg+(Math.random()*2-1)*e)*Math.PI/180,j=pick.j*(1+(Math.random()*2-1)*e*.012);
  bid={x:o.x+Math.cos(th)*j,y:o.y-14+Math.sin(th)*j};
 }else bid={x:o.x+(Math.random()<.5?-80:80),y:o.y-90};
 pwc.bidik=bid;
 await pwFire(who,wk);
}

// ===== Start-up =====
$("botlevel").innerHTML=Object.entries(BOT_LEVELS).map(([k,v])=>`<option value="${k}" ${k==="normal"?"selected":""}>${v.label}</option>`).join("");
syncBotCount();initLanding();
if(new URLSearchParams(location.search).get("room"))$("roomcode").value=new URLSearchParams(location.search).get("room");
