// Isi SUPABASE_URL dan SUPABASE_ANON_KEY setelah membuat proyek Supabase.
const SUPABASE_URL="https://kbctgifiumfjzaoefyqd.supabase.co", SUPABASE_ANON_KEY="sb_publishable_PCnqYdqfmWSurwe0VL4CpA_OSsiCdbd";
const configured=!SUPABASE_URL.includes("PASTE_")&&!SUPABASE_ANON_KEY.includes("PASTE_");
const sb=configured?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
let room=null,me=null,channel=null,players=[],state=null,adult=false,gameType="snake",host=false;
const $=id=>document.getElementById(id);
function randCode(){return Math.random().toString(36).substring(2,8).toUpperCase()}
function show(id){$("home").classList.toggle("hidden",id!=="home");$("room").classList.toggle("hidden",id!=="room")}
function modal(title,html){$("modtitle").textContent=title;$("modbody").innerHTML=html;$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
$("modalclose").onclick=closeModal;
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function getNick(){return $("nickname").value.trim()||"Player"}
function updatePlayers(){ $("players").innerHTML=players.map((p,i)=>`<div class="player">🎮 ${escapeHtml(p.nick)} ${p.id===me.id?"(Anda)":""} ${i===0?"👑 Host":""}</div>`).join("");}
async function createRoom(){
 if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");
 me={id:crypto.randomUUID(),nick:getNick()};adult=$("adultmode").checked;gameType=$("gameselect").value;room=randCode();host=true;
 state={game:gameType,started:false,turn:0,positions:{},board:null,ttt:Array(9).fill(""),tttTurn:0,quizGate:null,winner:null,challenge:null};
 const {error}=await sb.from("rooms").insert({code:room,host_id:me.id,game:gameType,adult_mode:adult,state:state});
 if(error)return alert(error.message);
 await joinCommon(true);
}
async function joinRoom(){
 if(!sb)return alert("Supabase belum dikonfigurasi. Ikuti README.");
 const code=$("roomcode").value.trim().toUpperCase();if(!code)return alert("Masukkan kode room");
 me={id:crypto.randomUUID(),nick:getNick()};room=code;host=false;
 const {data,error}=await sb.from("rooms").select("*").eq("code",room).single();
 if(error)return alert("Room tidak ditemukan: "+error.message);
 adult=data.adult_mode;gameType=data.game;state=data.state;
 await joinCommon(false);
}
async function joinCommon(created){
 let {data:roomData}=await sb.from("rooms").select("*").eq("code",room).single();
 state=roomData.state;adult=roomData.adult_mode;gameType=roomData.game;
 let {data:existing}=await sb.from("room_players").select("*").eq("room_code",room);
 players=(existing||[]).map(p=>({id:p.player_id,nick:p.nickname}));
 if(players.length>= (gameType==="ttt"?2:4) && !players.some(p=>p.id===me.id))return alert("Room penuh.");
 if(!players.some(p=>p.id===me.id)){
  const {error}=await sb.from("room_players").insert({room_code:room,player_id:me.id,nickname:me.nick});
  if(error)return alert(error.message);players.push({id:me.id,nick:me.nick});
 }
 show("room");$("codeDisplay").textContent=room;$("connection").textContent="Online • room "+room;updatePlayers();render();
 channel=sb.channel("room-"+room).on("postgres_changes",{event:"*",schema:"public",table:"rooms",filter:"code=eq."+room},payload=>{if(payload.new){state=payload.new.state;adult=payload.new.adult_mode;gameType=payload.new.game;render();}})
 .on("postgres_changes",{event:"*",schema:"public",table:"room_players",filter:"room_code=eq."+room},async()=>{let {data}=await sb.from("room_players").select("*").eq("room_code",room);players=(data||[]).map(p=>({id:p.player_id,nick:p.nickname}));updatePlayers();}).subscribe();
}
async function saveState(){const {error}=await sb.from("rooms").update({state}).eq("code",room);if(error)alert(error.message)}
$("create").onclick=createRoom;$("join").onclick=joinRoom;
$("copy").onclick=()=>{const url=location.href.split("?")[0]+"?room="+room; navigator.clipboard.writeText(url).then(()=>alert("Link disalin: "+url));};
$("leave").onclick=async()=>{if(channel)await sb.removeChannel(channel);if(me&&room)await sb.from("room_players").delete().eq("room_code",room).eq("player_id",me.id);room=null;me=null;show("home");$("connection").textContent="Keluar dari room";};
$("start").onclick=async()=>{if(!host)return alert("Host yang memulai game.");if(gameType==="snake"){state.positions={};players.forEach((p,i)=>state.positions[p.id]=0);state.turn=0;}else state.ttt=Array(9).fill("");state.started=true;state.winner=null;await saveState();render();};
function render(){if(!room)return;updatePlayers();$("start").disabled=!host;$("start").textContent=state.started?"Game berlangsung":"Mulai game";if(!state.started){$("game").innerHTML="<p>Menunggu host memulai permainan.</p>";return;}gameType=state.game;if(gameType==="snake")renderSnake();else renderTTT();}
function activePlayer(){return players[(state.turn||0)%players.length]}
function renderSnake(){
 const specialQuiz=[8,17,29,43,57,68,82,94],ladders={3:22,11:26,20:38,34:55,47:66,63:81,71:91},snakes={16:6,31:14,49:28,62:19,87:24,95:56,99:78};
 let cells=[];for(let n=100;n>=1;n--){let cls="cell",tag="";if(specialQuiz.includes(n)){cls+=" event";tag="🧠"}if(ladders[n]){cls+=" ladder";tag="🪜"}if(snakes[n]){cls+=" snake";tag="🐍"}let occupants=players.filter(p=>(state.positions?.[p.id]||0)===n).map(p=>p.id===me.id?"🔵": "🟣").join("");cells.push(`<div class="${cls}">${n}<span>${tag}${occupants}</span></div>`)}
 $("game").innerHTML=`<h3>🐍 Ular Tangga</h3><p>Giliran: <b>${escapeHtml(activePlayer()?.nick||"")}</b></p><div class="board">${cells.join("")}</div><div class="row"><button id="dice" ${activePlayer()?.id!==me.id?"disabled":""}>🎲 Lempar dadu</button></div><p>${players.map(p=>`${escapeHtml(p.nick)}: ${state.positions?.[p.id]||0}`).join(" • ")}</p>`;
 const dice=$("dice");if(dice)dice.onclick=roll;
}
async function roll(){if(activePlayer()?.id!==me.id)return;let d=1+Math.floor(Math.random()*6);let old=state.positions[me.id]||0;let pos=Math.min(100,old+d);state.positions[me.id]=pos;
 const ladders={3:22,11:26,20:38,34:55,47:66,63:81,71:91},snakes={16:6,31:14,49:28,62:19,87:24,95:56,99:78};
 if(ladders[pos])pos=ladders[pos];else if(snakes[pos])pos=snakes[pos];state.positions[me.id]=pos;
 if(pos===100){state.winner=me.id;state.started=false;state.challenge={type:"win"};await saveState();render();return;}
 const quizSquares=[8,17,29,43,57,68,82,94];if(quizSquares.includes(pos)){await saveState();quiz();return;}
 state.turn=(state.turn+1)%players.length;await saveState();render();}
function quiz(){let q=BANK.quiz[Math.floor(Math.random()*BANK.quiz.length)];modal("🧠 Quiz",`<p>${escapeHtml(q.q)}</p>${q.a.map((a,i)=>`<button class="answer" data-i="${i}">${escapeHtml(a)}</button>`).join("")}`);document.querySelectorAll(".answer").forEach(b=>b.onclick=async()=>{let ok=+b.dataset.i===q.correct;closeModal();if(ok)state.positions[me.id]=Math.min(100,(state.positions[me.id]||0)+2);else state.positions[me.id]=Math.max(0,(state.positions[me.id]||0)-1);if(state.positions[me.id]>=100){state.winner=me.id;state.started=false;}else state.turn=(state.turn+1)%players.length;await saveState();render();});}
function renderTTT(){let sym=players.map((p,i)=>i===0?"X":"O");$("game").innerHTML=`<h3>❌ Tic Tac Toe</h3><p>Giliran: ${escapeHtml(players[state.tttTurn]?.nick||"")} (${sym[state.tttTurn]||"X"})</p><div class="ttt">${state.ttt.map((v,i)=>`<button data-i="${i}" ${v?"disabled":""}>${v||""}</button>`).join("")}</div><button id="resettt" class="secondary">Rematch (host)</button>`;document.querySelectorAll(".ttt button").forEach(b=>b.onclick=()=>gate(+b.dataset.i));$("resettt").onclick=()=>{if(!host)return alert("Host saja.");state.ttt=Array(9).fill("");state.tttTurn=0;state.started=true;state.winner=null;saveState();render();};}
function gate(index){if(players[state.tttTurn]?.id!==me.id)return;let q=BANK.quiz[Math.floor(Math.random()*BANK.quiz.length)];modal("Quiz Gate",`<p>${escapeHtml(q.q)}</p>${q.a.map((a,i)=>`<button class="answer" data-i="${i}">${escapeHtml(a)}</button>`).join("")}`);document.querySelectorAll(".answer").forEach(b=>b.onclick=async()=>{let ok=+b.dataset.i===q.correct;closeModal();if(!ok){state.tttTurn=(state.tttTurn+1)%players.length;await saveState();render();return;}state.ttt[index]=players[state.tttTurn]?"X":"O";let w=checkWin(state.ttt);if(w||state.ttt.every(Boolean)){state.started=false;state.winner=w?players[state.tttTurn].id:null;await saveState();render();if(w)loserChallenge();else modal("Seri","Pertandingan seri. Tidak ada tantangan kalah.");return;}state.tttTurn=(state.tttTurn+1)%players.length;await saveState();render();});}
function checkWin(b){return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(a=>a.every(i=>b[i]&&b[i]===b[a[0]]));}
function loserChallenge(){if(!adult){modal("🏆 Game selesai",`<p>${escapeHtml(players.find(p=>p.id===state.winner)?.nick||"Pemenang")} menang! Mode challenge dewasa tidak aktif.</p>`);return;}let c=BANK.adult[Math.floor(Math.random()*BANK.adult.length)];modal("🔥 Loser Challenge (21+)",`<p>${escapeHtml(players.find(p=>p.id!==state.winner)?.nick||"Pemain yang kalah")}, kartu challenge:</p><p><b>${escapeHtml(c)}</b></p><button id="skip">Skip / kartu pengganti</button>`);$("skip").onclick=()=>{let c2=BANK.challenge[Math.floor(Math.random()*BANK.challenge.length)];modal("Challenge alternatif",`<p>${escapeHtml(c2)}</p><button onclick="closeModal()">Selesai</button>`);};}
if(new URLSearchParams(location.search).get("room"))$("roomcode").value=new URLSearchParams(location.search).get("room");