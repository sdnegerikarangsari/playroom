// Konfigurasi Supabase tetap di sini: jangan ubah URL/key yang telah Anda pasang.
const SUPABASE_URL="https://kbctgifiumfjzaoefyqd.supabase.co", SUPABASE_ANON_KEY="sb_publishable_PCnqYdqfmWSurwe0VL4CpA_OSsiCdbd";
const configured=!SUPABASE_URL.includes("PASTE_")&&!SUPABASE_ANON_KEY.includes("PASTE_");
const sb=configured?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
let room=null,me=null,channel=null,players=[],state=null,adult=false,gameType="snake",host=false,selectedChar="🐸",busy=false,lastTTTOutcomeKey=null;
const CHARS=["🐸","🐼","🦊","🐵","🐰","🐲","🐥","🐙","🐯","🦁","🐨","🐻","🐻‍❄️","🐮","🐷","🐭","🐹","🐱","🐶","🐺","🦝","🦄","🐴","🦓","🦒","🦔","🐢","🐍","🦎","🐊","🦖","🦕","🐳","🐬","🦈","🐠","🐡","🦀","🦞","🦋","🐝","🐞","🦉","🦅","🦜","🦩","🦚","🐧","🐤","🦢","🦭","🐘","🦛","🦏","🦘","🦥","🦦","🦫","🐿️","🌵","🍄","🌈","⭐","🌙","🔥","⚡","🎮","👾","🤖","👻","💀","🎃","😎","🥷","🧙","🧛","🧟","🦸","🦹","🧑‍🚀","🧑‍🎤","🧑‍🎨","🧑‍🍳","🧑‍🔬","🧑‍💻","🧑‍🚒","🧑‍🎓","🧑‍⚖️","🧑‍🌾","🧑‍🏫","🧑‍🔧","🧑‍🚴","🧑‍🎮","👑","💎","🎯","🚀","🏆","🧸","🍀","🌻","🍉","🍓","🍒","🥑","🧋","🍕","🍩","🧁","🎵","🎸","🎧","📚","🛸","🏹","🦾","🧿","🪄","💫","🪷","🦜","🪼","🐾","🦇","🪻","🪸"];
CHARS.push(..."🐉 🐈‍⬛ 🦤 🦣 🦆 🦃 🐓 🐣 🦗 🪳 🕷️ 🦂 🐌 🪱 🦟 🪰 🪲 🦐 🦑 🦪 🪇 🪁 🎲 🧩 🎭 🎨 🎹 🎤 🎻 🎺 🥁 🪘 🎙️ 📷 💡 🪐 ☄️ 🌟 🌤️ 🌊 ❄️ ☃️ 🌪️ 🌱 🌳 🌴 🌾 🌷 🌹 🌸 🌼 🪴 🧃 🍿 🍔 🌮 🍟 🍜 🍣 🍰 🍪 🍫 🍦 🥤 🧉 🍵 🥨 🧀 🥞 🧇 🍯 🫐 🥝 🍍 🥥 🥭 🍋 🍑 🍌 🍇 🥕 🌽 🥦 🍆 🫑 🥔 🧄 🧅 🧊 🛹 🚲 🛵 🚗 🚕 🚙 🚌 🚎 🚓 🚑 🚒 🚜 🚂 🚁 ✈️ 🚤 ⛵ 🚢 🗼 🏰 🏯 🏟️ 🎡 🎢 🏖️ 🏕️ ⛺ 🏔️ 🌋 🏝️ 🏜️ 🏠 🏢 🏫 🏥 🏪 🏭 🗽 🗿 🎪 🎠 🎟️ 🪅 🪩 🪆 🧵 🧶 🪡 🧢 👒 🎩 🪖 ⛑️ 🦺 🥽 🕶️ 👓 🧤 🧣 🧥 👗 👘 🥻 🩱 🩳 👔 👕 👚 👟 🥾 🛼 🩰 🧑‍🦽 🧑‍🦼 🧑‍🦯 🧑‍🍼 🧑‍🦳 🧑‍🦱 🧑‍🦰 🧑‍🦲 🧑‍🦻 🧑‍⚕️ 🧑‍✈️ 🧑‍🏭 🧑‍💼 🧑‍🏋️ 🧑‍🤸 🧑‍🏄 🧑‍🧗 🧑‍⛷️ 🧑‍🎿 🧑‍🤿 🧑‍🚣 🧑‍🛼 🧑‍🏌️ 🧑‍🎾 🧑‍🏀 🧑‍⚽ 🧑‍🏈 🧑‍🏉 🧑‍🎳 🧑‍🎬 🧑‍🎼 🧑‍🎧 🧑‍📷 🧑‍📚 🧑‍💡 🧑‍🔮 🧑‍🪄 🧑‍🧿 🧑‍🐉 🧑‍🦋 🧑‍🐾 🧑‍🌈 🧑‍🔥 🧑‍⚡ 🧑‍🌙 🧑‍⭐ 🧑‍💎 🧑‍🏆".split(" "));
const $=id=>document.getElementById(id),delay=ms=>new Promise(r=>setTimeout(r,ms));
function randCode(){return Math.random().toString(36).substring(2,8).toUpperCase()}
function show(id){$("home").classList.toggle("hidden",id!=="home");$("room").classList.toggle("hidden",id!=="room")}
function modal(title,html){$("modtitle").textContent=title;$("modbody").innerHTML=html;$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
$("modalclose").onclick=closeModal;
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function getNick(){return $("nickname").value.trim()||"Player"}
function renderCharacters(){
 const box=$("characterPicker");box.innerHTML=`<div class="character-tools"><input id="charSearch" placeholder="Cari emoji / karakter…"><button id="randomChar" class="secondary" type="button">🎲 Acak</button></div><div id="charGrid" class="character-grid"></div>`;
 const grid=$("charGrid"),search=$("charSearch");const draw=()=>{grid.innerHTML=CHARS.filter(c=>!search.value.trim()||c.includes(search.value.trim())).map(c=>`<button class="char-option ${c===selectedChar?"selected":""}" data-char="${c}">${c}</button>`).join("");grid.querySelectorAll(".char-option").forEach(b=>b.onclick=()=>{selectedChar=b.dataset.char;draw();});};search.oninput=draw;$('randomChar').onclick=()=>{selectedChar=CHARS[Math.floor(Math.random()*CHARS.length)];draw();};draw();
}
renderCharacters();
$("pairmode").onchange=()=>{if($("pairmode").checked){$("adultmode").checked=true;}};
function renderLobbyProfile(){
 const box=$("game"),ready=!!state?.ready?.[me.id];
 box.innerHTML=`<div class="lobby-edit"><h3>✏️ Lobby — Profil & kesiapan</h3><p>Profil masih dapat diubah selama host belum memulai.</p><label>Nama pemain <input id="lobbyNick" maxlength="18" value="${escapeHtml(me?.nick||"Player")}"></label><label>Karakter pion</label><div class="character-tools"><input id="lobbyCharSearch" placeholder="Cari emoji / karakter…"><button id="lobbyRandom" class="secondary">🎲 Acak</button></div><div id="lobbyCharacterPicker" class="character-picker character-grid"></div><div class="row lobby-buttons"><button id="saveProfile">💾 Simpan profil</button><button id="readyToggle" class="${ready?"ready-on":"secondary"}">${ready?"✅ Saya siap":"🙋 Tandai siap"}</button></div></div><div class="waiting"><p>Room siap! ${host?"Anda host, mulai saat pemain siap.":"Menunggu host memulai."}</p><p><b>${players.filter(p=>state?.ready?.[p.id]).length}/${players.length}</b> pemain siap</p>${adult?"<span class='badge'>🔥 Mode 21+ aktif</span>":""}</div>`;
 const picker=$("lobbyCharacterPicker"),search=$("lobbyCharSearch");const draw=()=>{picker.innerHTML=CHARS.filter(c=>!search.value.trim()||c.includes(search.value.trim())).map(c=>`<button class="char-option ${c===me.character?"selected":""}" data-char="${c}">${c}</button>`).join("");picker.querySelectorAll(".char-option").forEach(b=>b.onclick=()=>{me.character=b.dataset.char;draw();});};search.oninput=draw;draw();$("lobbyRandom").onclick=()=>{me.character=CHARS[Math.floor(Math.random()*CHARS.length)];draw();};
 $("saveProfile").onclick=async()=>{const nick=$("lobbyNick").value.trim()||"Player";const {error}=await sb.from("room_players").update({nickname:nick,character:me.character}).eq("room_code",room).eq("player_id",me.id);if(error){alert("Profil gagal diperbarui: "+error.message);return;}me.nick=nick;players=players.map(p=>p.id===me.id?{...p,nick,character:me.character}:p);updatePlayers();renderLobbyProfile();};
 $("readyToggle").onclick=async()=>{state.ready=state.ready||{};state.ready[me.id]=!state.ready[me.id];await saveState();renderLobbyProfile();updatePlayers();};
}
function updatePlayers(){ $("players").innerHTML=players.map((p,i)=>`<div class="player"><span class="token">${p.character||"🎮"}</span><span class="player-meta"><b>${escapeHtml(p.nick)}</b><small>${p.id===me?.id?"Anda • ":""}${i===0?"👑 Host • ":""}${!state?.started?(state?.ready?.[p.id]?"✅ Siap":"⏳ Belum siap"):"🎲 Bermain"}</small></span>${gameType==="ttt"&&state?.symbols?.[p.id]?`<b class="${state.symbols[p.id]==="X"?"x":"o"}"> ${state.symbols[p.id]}</b>`:""}</div>`).join("");}
async function createRoom(){if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");me={id:crypto.randomUUID(),nick:getNick(),character:selectedChar};adult=$("adultmode").checked;gameType=$("gameselect").value;room=randCode();host=true;state={game:gameType,started:false,turn:0,positions:{},ttt:Array(9).fill(""),tttTurn:0,symbols:{},winner:null,challenge:null,challengeMode:$("pairmode")?.checked?"pairs":"general",ready:{}};const {error}=await sb.from("rooms").insert({code:room,host_id:me.id,game:gameType,adult_mode:adult,state:state});if(error)return alert(error.message);await joinCommon(true);}
async function joinRoom(){if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");const code=$("roomcode").value.trim().toUpperCase();if(!code)return alert("Masukkan kode room");me={id:crypto.randomUUID(),nick:getNick(),character:selectedChar};room=code;host=false;const {data,error}=await sb.from("rooms").select("*").eq("code",room).single();if(error)return alert("Room tidak ditemukan: "+error.message);adult=data.adult_mode;gameType=data.game;state=data.state;await joinCommon(false);}
async function joinCommon(created){let {data:rd,error:rerr}=await sb.from("rooms").select("*").eq("code",room).single();if(rerr)return alert(rerr.message);state=rd.state;adult=rd.adult_mode;gameType=rd.game;let {data:existing}=await sb.from("room_players").select("*").eq("room_code",room);players=(existing||[]).map(p=>({id:p.player_id,nick:p.nickname,character:p.character||"🎮"}));if(players.length>=(gameType==="ttt"?2:4)&&!players.some(p=>p.id===me.id))return alert("Room penuh.");if(!players.some(p=>p.id===me.id)){const {error}=await sb.from("room_players").insert({room_code:room,player_id:me.id,nickname:me.nick,character:me.character});if(error){alert(error.message);return;}players.push({id:me.id,nick:me.nick,character:me.character});}
if(gameType==="ttt"){state.symbols=state.symbols||{};let first=players[0]?.id;let preferred=created?"X":($("symbolChoice")?.value||"O");players.forEach((p,i)=>{if(!state.symbols[p.id])state.symbols[p.id]=i===0?(state.symbols[first]||preferred):(state.symbols[first]==="X"?"O":"X")});if(players.length===2){state.symbols[players[0].id]=state.symbols[players[0].id]||"X";state.symbols[players[1].id]=state.symbols[players[0].id]==="X"?"O":"X";}await saveState();}
show("room");$("codeDisplay").textContent=room;$("connection").textContent="🟢 Online • "+room;updatePlayers();render();channel=sb.channel("room-"+room).on("postgres_changes",{event:"*",schema:"public",table:"rooms",filter:"code=eq."+room},payload=>{if(payload.new){state=payload.new.state;adult=payload.new.adult_mode;gameType=payload.new.game;render();}}).on("postgres_changes",{event:"*",schema:"public",table:"room_players",filter:"room_code=eq."+room},async()=>{let {data}=await sb.from("room_players").select("*").eq("room_code",room);players=(data||[]).map(p=>({id:p.player_id,nick:p.nickname,character:p.character||"🎮"}));const own=players.find(p=>p.id===me?.id);if(own){me.nick=own.nick;me.character=own.character;}updatePlayers();if(!state.started)renderLobbyProfile();}).subscribe();}
async function saveState(){const {error}=await sb.from("rooms").update({state}).eq("code",room);if(error)alert(error.message)}
$("create").onclick=createRoom;$("join").onclick=joinRoom;
$("copy").onclick=()=>{const url=location.href.split("?")[0]+"?room="+room;navigator.clipboard.writeText(url).then(()=>alert("Link undangan disalin: "+url));};
$("leave").onclick=async()=>{if(channel)await sb.removeChannel(channel);if(me&&room)await sb.from("room_players").delete().eq("room_code",room).eq("player_id",me.id);room=null;me=null;show("home");$("connection").textContent="Keluar dari room";};
$("start").onclick=async()=>{if(!host)return alert("Host yang memulai game.");if(players.length<(gameType==="ttt"?2:2))return alert("Minimal 2 pemain.");const notReady=players.filter(p=>!state?.ready?.[p.id]);if(notReady.length&&!confirm(`${notReady.length} pemain belum siap. Mulai tetap?`))return;if(gameType==="snake"){state.positions={};players.forEach(p=>state.positions[p.id]=0);state.turn=0;}else{state.ttt=Array(9).fill("");state.tttTurn=0;}state.started=true;state.ready={};state.winner=null;state.challenge=null;state.tttResult=null;lastTTTOutcomeKey=null;initSessionDecks();await saveState();render();};
function render(){if(!room)return;updatePlayers();$("start").disabled=!host;$("start").textContent=state.started?"Game berlangsung":"Mulai game";gameType=state.game;if(!state.started){if(gameType==="ttt"&&state.tttResult){renderTTT();return;}renderLobbyProfile();return;}if(gameType==="snake")renderSnake();else renderTTT();}
function activePlayer(){return players[(state.turn||0)%players.length]}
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
// Peta papan 10x10 klasik. Angka di kiri adalah kotak awal; nilai adalah kotak tujuan.
const QUIZ_SQUARES=[8,17,29,43,57,68,82,94];
// Sebaran kotak tantangan dibuat lebih merata di sepanjang papan.
const ADULT_SQUARES=[5,14,23,27,36,42,52,59,73,79,84,89,92,96];
const LADDERS={3:22,11:26,20:38,34:55,47:66,63:81,71:91};
const SNAKES={16:6,31:14,49:28,62:19,87:24,95:56,99:78};
function boardNumbers(){let out=[];for(let row=9;row>=0;row--){let base=row*10+1,nums=Array.from({length:10},(_,i)=>base+i);if(row%2===1)nums.reverse();out.push(...nums);}return out;}
function renderSnake(){let cells=[];for(let n of boardNumbers()){let cls="cell",tag="";if(QUIZ_SQUARES.includes(n)){cls+=" event";tag="🧠"}if(LADDERS[n]){cls+=" ladder";tag="🪜"}if(SNAKES[n]){cls+=" snake";tag="🐍"}if(ADULT_SQUARES.includes(n)&&adult){cls+=" adult-event";tag=state.challengeMode==="pairs"?"💞":"🔥"}let occupants=players.filter(p=>(state.positions?.[p.id]||0)===n).map(p=>p.character||"🎮").join("");cells.push(`<div class="cell ${cls}" id="cell-${n}"><span class="number">${n}</span><span class="board-label">${tag}</span><span class="pips">${occupants}</span></div>`)}let active=activePlayer();$("game").innerHTML=`<h3>🐍 Ular Tangga</h3><p>Giliran: <b>${escapeHtml(active?.nick||"")}</b> ${active?.character||""}</p><div class="board">${cells.join("")}</div><div class="dicewrap"><div id="diceface" class="dice">🎲</div><button id="dice" ${active?.id!==me.id||busy?"disabled":""}>Lempar dadu</button><span id="moveNote" class="move-note"></span></div><p>${players.map(p=>`${p.character||"🎮"} ${escapeHtml(p.nick)}: ${state.positions?.[p.id]||0}`).join(" • ")}</p><p class="muted">🧠 Quiz • 🪜 Tangga • 🐍 Ular ${adult?(state.challengeMode==="pairs"?"• 💞 Tantangan pasangan 21+":"• 🔥 Tantangan 21+"):""}</p>`;const dice=$("dice");if(dice)dice.onclick=roll;}
async function roll(){
 if(busy||!state?.started||activePlayer()?.id!==me.id)return;
 busy=true;const btn=$("dice"),face=$("diceface");if(btn)btn.disabled=true;
 const result=1+Math.floor(Math.random()*6);
 if(face){face.textContent="⚀";face.classList.remove("rolling");void face.offsetWidth;face.classList.add("rolling");}
 await delay(720);if(face)face.textContent=["","⚀","⚁","⚂","⚃","⚄","⚅"][result];
 const old=Number(state.positions?.[me.id]||0);
 // Jika dadu melewati 100, pion maju sampai 100 lalu memantul mundur.
 const raw=old+result;
 let dest=raw;
 if(raw>100){
   const bounceTo=200-raw;
   await animateToken(old,100);
   await animateBackward(100,bounceTo);
   dest=bounceTo;
   modal("🎲 Melewati angka 100",`Dadu menunjukkan ${result}. Pion maju sampai 100 lalu kembali ke kotak ${dest}.`);
   await delay(650);closeModal();
 }else{
   await animateToken(old,dest);
 }
 if(dest===100){state.winner=me.id;state.started=false;await saveState();busy=false;render();modal("🏆 Pemenang!",`<div class="challenge-card">${escapeHtml(me.nick)} berhasil mencapai kotak 100! 🎉</div><button id="done">Tutup</button>`);$("done").onclick=closeModal;return;}
 await resolveSnakeLanding(dest);
}
async function animateToken(from,to){
 for(let step=from+1;step<=to;step++){
   state.positions[me.id]=step;await saveState();renderSnake();
   const cell=$("cell-"+step);if(cell){cell.classList.add("step-highlight");}
   await delay(220);
 }
}
async function animateBackward(from,to){
 for(let step=from-1;step>=to;step--){
   state.positions[me.id]=step;await saveState();renderSnake();
   const cell=$("cell-"+step);if(cell)cell.classList.add("step-highlight");
   await delay(220);
 }
}
async function resolveSnakeLanding(pos){
 // Resolusi berulang menjaga efek ular/tangga selalu dijalankan bila kotak tujuan juga khusus.
 let finalPos=pos,guard=0;
 while(guard++<3){
   if(LADDERS[finalPos]){
     const target=LADDERS[finalPos];modal("🪜 Naik tangga!",`Pion naik dari kotak ${finalPos} ke kotak ${target}.`);
     await delay(650);closeModal();await animateJump(target);finalPos=target;continue;
   }
   if(SNAKES[finalPos]){
     const target=SNAKES[finalPos];modal("🐍 Terkena ular!",`Pion turun dari kotak ${finalPos} ke kotak ${target}.`);
     await delay(650);closeModal();await animateJump(target);finalPos=target;continue;
   }
   break;
 }
 state.positions[me.id]=finalPos;await saveState();renderSnake();
 if(ADULT_SQUARES.includes(finalPos)&&adult){busy=false;render();await showChallenge(true);return;}
 if(QUIZ_SQUARES.includes(finalPos)){busy=false;render();quizSnake();return;}
 await finishSnakeTurn();
}
async function animateJump(target){
 state.positions[me.id]=target;await saveState();renderSnake();
 const cell=$("cell-"+target);if(cell)cell.classList.add("step-highlight");await delay(500);
}
async function finishSnakeTurn(){state.turn=(state.turn+1)%players.length;await saveState();busy=false;render();}

async function quizSnake(){let q=draw("quizDeck",BANK.quiz);await saveState();modal("🧠 Quiz kotak",`<p>${escapeHtml(q.q)}</p>${q.a.map((a,i)=>`<button class="answer" data-i="${i}">${escapeHtml(a)}</button>`).join("")}`);document.querySelectorAll(".answer").forEach(b=>b.onclick=async()=>{let ok=+b.dataset.i===q.correct;closeModal();if(ok)state.positions[me.id]=Math.min(100,(state.positions[me.id]||0)+2);else state.positions[me.id]=Math.max(0,(state.positions[me.id]||0)-1);state.turn=(state.turn+1)%players.length;await saveState();render();});}
async function showChallenge(isSquare=false,loser=null){
 if(!adult)return;
 const isPairs=state.challengeMode==="pairs";
 const pool=isPairs?(BANK.pairs||BANK.adult):(BANK.adult||[]);
 const deckKey=isPairs?"pairDeck":"adultDeck";
 const title=isPairs?"💞 Tantangan Pasangan 21+":"🔥 Tantangan 21+";
 const who=loser||me?.nick||"Pemain";
 const c=draw(deckKey,pool);
 await saveState();
 modal(isSquare?title:title,`<p>${escapeHtml(who)}, kartu tantangan:</p><div class="challenge-card">${escapeHtml(c)}</div><p><small>Semua tantangan bersifat sukarela. Skip kapan saja tanpa penalti.</small></p><div class="row"><button id="acceptchallenge">Saya pilih tantangan</button><button id="skipchallenge" class="secondary">Skip / ganti</button></div>`);
 $("acceptchallenge").onclick=()=>{modal("Pilihan pemain",`<div class="challenge-card">${escapeHtml(c)}</div><button id="finishchallenge">Selesai</button>`);$("finishchallenge").onclick=advanceSnakeTurn;};
 $("skipchallenge").onclick=async()=>{const replacement=draw(deckKey,pool);await saveState();modal("Kartu pengganti",`<div class="challenge-card">${escapeHtml(replacement)}</div><button id="finishchallenge">Selesai</button>`);$("finishchallenge").onclick=advanceSnakeTurn;};
}
async function advanceSnakeTurn(){closeModal();if(state.started&&gameType==="snake"){await finishSnakeTurn();}}
function renderTTT(){let current=players[state.tttTurn],sym=state.symbols?.[current?.id]||"X",symbolClass=v=>v==="X"?"x":v==="O"?"o":"";let wins=state.winningLine||[];$("game").innerHTML=`<div class="ttt-head"><h3>⭕ Tic Tac Toe</h3><p>Giliran <b>${escapeHtml(current?.nick||"")}</b> • <span class="${symbolClass(sym)}">${sym}</span></p><p>Quiz gate: jawab benar sebelum memilih kotak.</p></div><div class="ttt">${state.ttt.map((v,i)=>`<button class="${symbolClass(v)} ${wins.includes(i)?"marked":""}" data-i="${i}" ${v||!state.started?"disabled":""}>${v||""}</button>`).join("")}</div><div class="row"><button id="resettt" class="secondary">Rematch (host)</button></div>`;document.querySelectorAll(".ttt button").forEach(b=>b.onclick=()=>gate(+b.dataset.i));$("resettt").onclick=()=>{if(!host)return alert("Host saja.");state.ttt=Array(9).fill("");state.tttTurn=0;state.started=true;state.winner=null;state.winningLine=[];state.tttResult=null;lastTTTOutcomeKey=null;saveState();render();};if(state.tttResult)showTTTOutcome();}
async function gate(index){if(players[state.tttTurn]?.id!==me.id||busy)return;busy=true;let q=draw("quizDeck",BANK.quiz);await saveState();modal("🧠 Quiz gate",`<p>${escapeHtml(q.q)}</p>${q.a.map((a,i)=>`<button class="answer" data-i="${i}">${escapeHtml(a)}</button>`).join("")}`);document.querySelectorAll(".answer").forEach(b=>b.onclick=async()=>{let ok=+b.dataset.i===q.correct;closeModal();if(!ok){modal("Belum tepat",`<p>Jawaban kurang tepat. Giliran berpindah.</p><button id="ok">Lanjut</button>`);$("ok").onclick=async()=>{closeModal();state.tttTurn=(state.tttTurn+1)%players.length;await saveState();busy=false;render();};return;}let player=players[state.tttTurn];state.ttt[index]=state.symbols[player.id]|| (state.tttTurn===0?"X":"O");let line=winningLine(state.ttt);if(line||state.ttt.every(Boolean)){state.started=false;state.winner=line?player.id:null;state.winningLine=line||[];if(line){let loser=players.find(p=>p.id!==player.id);let pool=state.challengeMode==="pairs"?(BANK.pairs||BANK.adult):(BANK.adult||[]);let deckKey=state.challengeMode==="pairs"?"pairDeck":"adultDeck";let card=adult?draw(deckKey,pool):null;state.tttResult={id:Date.now()+"-"+player.id,winnerId:player.id,loserId:loser?.id||null,winnerName:player.nick,loserName:loser?.nick||"Pemain",challenge:card,challengeStatus:adult?"pending":"disabled",mode:state.challengeMode};}await saveState();busy=false;render();if(!line)modal("🤝 Seri",`<p>Pertandingan seri! Tidak ada pemain yang kalah.</p><button id="closeTie">Tutup</button>`);if($("closeTie"))$("closeTie").onclick=closeModal;return;}state.tttTurn=(state.tttTurn+1)%players.length;await saveState();busy=false;render();});}
function showTTTOutcome(){const r=state?.tttResult;if(!r||!me||lastTTTOutcomeKey===r.id)return;lastTTTOutcomeKey=r.id;const iWon=me.id===r.winnerId;const iLost=me.id===r.loserId;const winner=escapeHtml(r.winnerName||"Pemenang"),loser=escapeHtml(r.loserName||"Pemain");if(iWon){modal("🏆 Kamu Menang!",`<div class="result-pop winner-pop"><div class="result-emoji">🏆</div><h2>Selamat, ${winner}!</h2><p>Kamu memenangkan Tic Tac Toe.</p><div class="challenge-card">${r.challengeStatus==="pending"?`${loser} mendapatkan tantangan 21+.`:r.challengeStatus==="disabled"?"Mode tantangan 21+ tidak aktif.":r.challengeStatus==="done"?`${loser} telah menyelesaikan atau melewati tantangan.`:`Tantangan ${loser} sedang diperbarui.`}</div><button id="closeTTTResult">Lihat papan</button></div>`);$("closeTTTResult").onclick=closeModal;return;}if(iLost){if(r.challengeStatus==="disabled"){modal("Pertandingan Selesai",`<div class="result-pop"><div class="result-emoji">🎮</div><h2>${winner} menang!</h2><p>Mode tantangan 21+ tidak aktif di room ini.</p><button id="closeTTTResult">Tutup</button></div>`);$("closeTTTResult").onclick=closeModal;return;}const card=escapeHtml(r.challenge||"Pilih tantangan yang nyaman untuk kalian berdua.");modal("🔥 Tantangan untuk Kamu",`<div class="result-pop loser-pop"><div class="result-emoji">🎴</div><h2>${winner} menang!</h2><p>Kamu kalah. Ini kartu tantanganmu:</p><div class="challenge-card">${card}</div><p class="muted">Tantangan bersifat sukarela. Kamu boleh mengganti atau melewatinya tanpa penalti.</p><div class="row"><button id="acceptTTTChallenge">Lakukan Tantangan</button><button id="replaceTTTChallenge" class="secondary">Ganti</button><button id="skipTTTChallenge" class="secondary">Lewati</button></div></div>`);$("acceptTTTChallenge").onclick=async()=>{state.tttResult.challengeStatus="done";await saveState();modal("Tantangan Dipilih",`<div class="challenge-card">${card}</div><p>Tantangan dipilih. Pastikan semua pihak nyaman dan setuju.</p><button id="closeTTTResult">Selesai</button>`);$("closeTTTResult").onclick=closeModal;};$("replaceTTTChallenge").onclick=async()=>{let pool=r.mode==="pairs"?(BANK.pairs||BANK.adult):(BANK.adult||[]);let key=r.mode==="pairs"?"pairDeck":"adultDeck";state.tttResult.challenge=draw(key,pool);state.tttResult.challengeStatus="pending";lastTTTOutcomeKey=null;await saveState();showTTTOutcome();};$("skipTTTChallenge").onclick=async()=>{state.tttResult.challengeStatus="skipped";await saveState();modal("Tantangan Dilewati",`<p>Kamu memilih melewati tantangan. Tidak ada penalti.</p><button id="closeTTTResult">Tutup</button>`);$("closeTTTResult").onclick=closeModal;};return;}modal("🏁 Pertandingan Selesai",`<p>${winner} memenangkan permainan.</p><p>${loser} mendapatkan tantangan.</p><button id="closeTTTResult">Tutup</button>`);$("closeTTTResult").onclick=closeModal;}
function winningLine(b){return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].find(a=>a.every(i=>b[i]&&b[i]===b[a[0]]))||null;}
if(new URLSearchParams(location.search).get("room"))$("roomcode").value=new URLSearchParams(location.search).get("room");
