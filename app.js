// Konfigurasi Supabase tetap di sini: jangan ubah URL/key yang telah Anda pasang.
const SUPABASE_URL = "https://kbctgifiumfjzaoefyqd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_PCnqYdqfmWSurwe0VL4CpA_OSsiCdbd";
const configured =
  !SUPABASE_URL.includes("PASTE_") &&
  !SUPABASE_ANON_KEY.includes("PASTE_") &&
  typeof window.supabase !== "undefined";
const sb = configured ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

let room = null;
let me = null;
let channel = null;
let players = [];
let state = null;
let adult = false;
let gameType = "snake";
let host = false;
let selectedChar = "🐸";
let busy = false;
let lastTTTOutcomeKey = null;

const BASE_CHARS = [
  "🐸","🐼","🦊","🐵","🐰","🐲","🐥","🐙","🐯","🦁","🐨","🐻","🐻‍❄️","🐮","🐷","🐭","🐹","🐱","🐶","🐺",
  "🦝","🦄","🐴","🦓","🦒","🦔","🐢","🐍","🦎","🐊","🦖","🦕","🐳","🐬","🦈","🐠","🐡","🦀","🦞","🦋",
  "🐝","🐞","🦉","🦅","🦜","🦩","🦚","🐧","🐤","🦢","🦭","🐘","🦛","🦏","🦘","🦥","🦦","🦫","🐿️","🌵",
  "🍄","🌈","⭐","🌙","🔥","⚡","🎮","👾","🤖","👻","💀","🎃","😎","🥷","🧙","🧛","🧟","🦸","🦹","🧑‍🚀",
  "🧑‍🎤","🧑‍🎨","🧑‍🍳","🧑‍🔬","🧑‍💻","🧑‍🚒","🧑‍🎓","🧑‍⚖️","🧑‍🌾","🧑‍🏫","🧑‍🔧","🧑‍🚴","🧑‍🎮","👑","💎","🎯","🚀",
  "🏆","🧸","🍀","🌻","🍉","🍓","🍒","🥑","🧋","🍕","🍩","🧁","🎵","🎸","🎧","📚","🛸","🏹","🦾","🧿",
  "🪄","💫","🪷","🪼","🐾","🦇","🪻","🪸"
];

const EXTRA_CHARS = "🐉 🐈‍⬛ 🦤 🦣 🦆 🦃 🐓 🐣 🦗 🪳 🕷️ 🦂 🐌 🪱 🦟 🪰 🪲 🦐 🦑 🦪 🪇 🪁 🎲 🧩 🎭 🎨 🎹 🎤 🎻 🎺 🥁 🪘 🎙️ 📷 💡 🪐 ☄️ 🌟 🌤️ 🌊 ❄️ ☃️ 🌪️ 🌱 🌳 🌴 🌾 🌷 🌹 🌸 🌼 🪴 🧃 🍿 🍔 🌮 🍟 🍜 🍣 🍰 🍪 🍫 🍦 🥤 🧉 🍵 🥨 🧀 🥞 🧇 🍯 🫐 🥝 🍍 🥥 🥭 🍋 🍑 🍌 🍇 🥕 🌽 🥦 🍆 🫑 🥔 🧄 🧅 🧊 🛹 🚲 🛵 🚗 🚕 🚙 🚌 🚎 🚓 🚑 🚒 🚜 🚂 🚁 ✈️ 🚤 ⛵ 🚢 🗼 🏰 🏯 🏟️ 🎡 🎢 🏖️ 🏕️ ⛺ 🏔️ 🌋 🏝️ 🏜️ 🏠 🏢 🏫 🏥 🏪 🏭 🗽 🗿 🎪 🎠 🎟️ 🪅 🪩 🪆 🧵 🧶 🪡 🧢 👒 🎩 🪖 ⛑️ 🦺 🥽 🕶️ 👓 🧤 🧣 🧥 👗 👘 🥻 🩱 🩳 👔 👕 👚 👟 🥾 🛼 🩰"
  .split(" ")
  .filter(Boolean);

const CHARS = Array.from(new Set([...BASE_CHARS, ...EXTRA_CHARS]));

const $ = (id) => document.getElementById(id);
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function randCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function show(id) {
  $("home")?.classList.toggle("hidden", id !== "home");
  $("room")?.classList.toggle("hidden", id !== "room");
}

function modal(title, html) {
  if ($("modtitle")) $("modtitle").textContent = title;
  if ($("modbody")) $("modbody").innerHTML = html;
  $("modal")?.classList.remove("hidden");
}

function closeModal() {
  $("modal")?.classList.add("hidden");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&",
    "<": "<",
    ">": ">",
    '"': """,
    "'": "'"
  }[c]));
}

function getNick() {
  return ($("nickname")?.value || "").trim() || "Player";
}

function renderCharacters() {
  const box = $("characterPicker");
  if (!box) return;

  box.innerHTML = `
    <div class="character-tools">
      <input id="charSearch" type="text" placeholder="Cari emoji / karakter…">
      <button id="randomChar" class="secondary" type="button">🎲 Acak</button>
    </div>
    <div id="charGrid" class="character-grid"></div>
  `;

  const grid = $("charGrid");
  const search = $("charSearch");
  const randomBtn = $("randomChar");

  const draw = () => {
    if (!grid) return;
    const q = (search?.value || "").trim();
    const filtered = CHARS.filter((c) => !q || c.includes(q));
    grid.innerHTML = filtered
      .map(
        (c) =>
          `<button type="button" class="char-option ${c === selectedChar ? "selected" : ""}" data-char="${escapeHtml(c)}">${escapeHtml(c)}</button>`
      )
      .join("");

    grid.querySelectorAll(".char-option").forEach((b) => {
      b.onclick = () => {
        selectedChar = b.dataset.char || "🐸";
        draw();
      };
    });
  };

  if (search) search.oninput = draw;
  if (randomBtn) {
    randomBtn.onclick = () => {
      selectedChar = CHARS[Math.floor(Math.random() * CHARS.length)] || "🐸";
      draw();
    };
  }
  draw();
}

function renderLobbyProfile() {
  const box = $("game");
  if (!box || !me) return;
  const ready = !!state?.ready?.[me.id];

  box.innerHTML = `
    <div class="lobby-edit">
      <h3>✏️ Lobby — Profil & kesiapan</h3>
      <p>Profil masih dapat diubah selama host belum memulai.</p>
      <label>Nama pemain
        <input id="lobbyNick" maxlength="18" value="${escapeHtml(me?.nick || "Player")}">
      </label>
      <label>Karakter pion</label>
      <div class="character-tools">
        <input id="lobbyCharSearch" type="text" placeholder="Cari emoji / karakter…">
        <button id="lobbyRandom" class="secondary" type="button">🎲 Acak</button>
      </div>
      <div id="lobbyCharacterPicker" class="character-picker character-grid"></div>
      <div class="row lobby-buttons">
        <button id="saveProfile" type="button">💾 Simpan profil</button>
        <button id="readyToggle" type="button" class="${ready ? "ready-on" : "secondary"}">${ready ? "✅ Saya siap" : "🙋 Tandai siap"}</button>
      </div>
    </div>
    <div class="waiting">
      <p>Room siap! ${host ? "Anda host, mulai saat pemain siap." : "Menunggu host memulai."}</p>
      <p><b>${players.filter((p) => state?.ready?.[p.id]).length}/${players.length}</b> pemain siap</p>
      ${adult ? "<span class='badge'>🔥 Mode 21+ aktif</span>" : ""}
    </div>
  `;

  const picker = $("lobbyCharacterPicker");
  const search = $("lobbyCharSearch");
  const draw = () => {
    if (!picker) return;
    const q = (search?.value || "").trim();
    const list = CHARS.filter((c) => !q || c.includes(q));
    picker.innerHTML = list
      .map(
        (c) =>
          `<button type="button" class="char-option ${c === me.character ? "selected" : ""}" data-char="${escapeHtml(c)}">${escapeHtml(c)}</button>`
      )
      .join("");
    picker.querySelectorAll(".char-option").forEach((b) => {
      b.onclick = () => {
        me.character = b.dataset.char || "🎮";
        draw();
      };
    });
  };

  if (search) search.oninput = draw;
  draw();

  if ($("lobbyRandom")) {
    $("lobbyRandom").onclick = () => {
      me.character = CHARS[Math.floor(Math.random() * CHARS.length)] || "🎮";
      draw();
    };
  }

  if ($("saveProfile")) {
    $("saveProfile").onclick = async () => {
      const nick = ($("lobbyNick")?.value || "").trim() || "Player";
      if (sb) {
        const { error } = await sb
          .from("room_players")
          .update({ nickname: nick, character: me.character })
          .eq("room_code", room)
          .eq("player_id", me.id);
        if (error) {
          alert("Profil gagal diperbarui: " + error.message);
          return;
        }
      }
      me.nick = nick;
      players = players.map((p) => (p.id === me.id ? { ...p, nick, character: me.character } : p));
      updatePlayers();
      renderLobbyProfile();
    };
  }

  if ($("readyToggle")) {
    $("readyToggle").onclick = async () => {
      state.ready = state.ready || {};
      state.ready[me.id] = !state.ready[me.id];
      await saveState();
      renderLobbyProfile();
      updatePlayers();
    };
  }
}

function updatePlayers() {
  if (!$("players")) return;
  $("players").innerHTML = players
    .map(
      (p, i) => `
      <div class="player">
        <span class="token">${escapeHtml(p.character || "🎮")}</span>
        <span class="player-meta">
          <b>${escapeHtml(p.nick)}</b>
          <small>${p.id === me?.id ? "Anda • " : ""}${i === 0 ? "👑 Host • " : ""}${!state?.started ? (state?.ready?.[p.id] ? "✅ Siap" : "⏳ Belum siap") : "🎲 Bermain"}</small>
        </span>
        ${gameType === "ttt" && state?.symbols?.[p.id] ? `<b class="${state.symbols[p.id] === "X" ? "x" : "o"}">${escapeHtml(state.symbols[p.id])}</b>` : ""}
      </div>
    `
    )
    .join("");
}

async function createRoom() {
  if (!sb) {
    alert("Supabase belum terhubung atau konfigurasi belum aktif.");
    return;
  }
  me = { id: crypto.randomUUID(), nick: getNick(), character: selectedChar };
  adult = !!$("adultmode")?.checked;
  gameType = $("gameselect")?.value || "snake";
  room = randCode();
  host = true;
  state = {
    game: gameType,
    started: false,
    turn: 0,
    positions: {},
    ttt: Array(9).fill(""),
    tttTurn: 0,
    symbols: {},
    winner: null,
    challenge: null,
    challengeMode: $("pairmode")?.checked ? "pairs" : "general",
    ready: {}
  };

  const { error } = await sb.from("rooms").insert({
    code: room,
    host_id: me.id,
    game: gameType,
    adult_mode: adult,
    state
  });
  if (error) {
    alert(error.message);
    return;
  }
  await joinCommon(true);
}

async function joinRoom() {
  if (!sb) {
    alert("Supabase belum terhubung atau konfigurasi belum aktif.");
    return;
  }
  const code = ($("roomcode")?.value || "").trim().toUpperCase();
  if (!code) {
    alert("Masukkan kode room");
    return;
  }
  me = { id: crypto.randomUUID(), nick: getNick(), character: selectedChar };
  room = code;
  host = false;

  const { data, error } = await sb.from("rooms").select("*").eq("code", room).single();
  if (error || !data) {
    alert("Room tidak ditemukan: " + (error?.message || ""));
    return;
  }
  adult = !!data.adult_mode;
  gameType = data.game || "snake";
  state = data.state || {};
  await joinCommon(false);
}

async function joinCommon(created) {
  const { data: rd, error: rerr } = await sb.from("rooms").select("*").eq("code", room).single();
  if (rerr || !rd) {
    alert(rerr?.message || "Gagal memuat room.");
    return;
  }
  state = rd.state || {};
  adult = !!rd.adult_mode;
  gameType = rd.game || "snake";

  const { data: existing } = await sb.from("room_players").select("*").eq("room_code", room);
  players = (existing || []).map((p) => ({
    id: p.player_id,
    nick: p.nickname,
    character: p.character || "🎮"
  }));

  const maxPlayers = gameType === "ttt" ? 2 : 4;
  if (players.length >= maxPlayers && !players.some((p) => p.id === me.id)) {
    alert("Room penuh.");
    return;
  }

  if (!players.some((p) => p.id === me.id)) {
    const { error } = await sb.from("room_players").insert({
      room_code: room,
      player_id: me.id,
      nickname: me.nick,
      character: me.character
    });
    if (error) {
      alert(error.message);
      return;
    }
    players.push({ id: me.id, nick: me.nick, character: me.character });
  }

  if (gameType === "ttt") {
    state.symbols = state.symbols || {};
    const first = players[0]?.id;
    const preferred = created ? "X" : ($("symbolChoice")?.value || "O");
    players.forEach((p, i) => {
      if (!state.symbols[p.id]) {
        state.symbols[p.id] = i === 0 ? (state.symbols[first] || preferred) : (state.symbols[first] === "X" ? "O" : "X");
      }
    });
    if (players.length === 2) {
      state.symbols[players[0].id] = state.symbols[players[0].id] || "X";
      state.symbols[players[1].id] = state.symbols[players[0].id] === "X" ? "O" : "X";
    }
    await saveState();
  }

  show("room");
  if ($("codeDisplay")) $("codeDisplay").textContent = room;
  if ($("connection")) $("connection").textContent = "🟢 Online • " + room;
  updatePlayers();
  render();

  if (channel) await sb.removeChannel(channel);
  channel = sb
    .channel("room-" + room)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "rooms", filter: "code=eq." + room },
      (payload) => {
        if (payload.new) {
          state = payload.new.state;
          adult = !!payload.new.adult_mode;
          gameType = payload.new.game || "snake";
          render();
        }
      }
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "room_players", filter: "room_code=eq." + room },
      async () => {
        const { data } = await sb.from("room_players").select("*").eq("room_code", room);
        players = (data || []).map((p) => ({
          id: p.player_id,
          nick: p.nickname,
          character: p.character || "🎮"
        }));
        const own = players.find((p) => p.id === me?.id);
        if (own) {
          me.nick = own.nick;
          me.character = own.character;
        }
        updatePlayers();
        if (!state?.started) renderLobbyProfile();
      }
    )
    .subscribe();
}

async function saveState() {
  if (!sb || !room) return;
  const { error } = await sb.from("rooms").update({ state }).eq("code", room);
  if (error) alert(error.message);
}

async function startGame() {
  if (!host) {
    alert("Hanya host yang dapat memulai game.");
    return;
  }
  if (players.length < 2) {
    alert("Minimal 2 pemain untuk memulai.");
    return;
  }
  const notReady = players.filter((p) => !state?.ready?.[p.id]);
  if (notReady.length && !confirm(`${notReady.length} pemain belum siap. Mulai tetap?`)) {
    return;
  }

  if (gameType === "snake") {
    state.positions = {};
    players.forEach((p) => {
      state.positions[p.id] = 0;
    });
    state.turn = 0;
  } else {
    state.ttt = Array(9).fill("");
    state.tttTurn = 0;
    state.winningLine = [];
  }

  state.started = true;
  state.ready = {};
  state.winner = null;
  state.challenge = null;
  state.tttResult = null;
  lastTTTOutcomeKey = null;
  initSessionDecks();
  await saveState();
  render();
}

function render() {
  if (!room || !state) return;
  updatePlayers();
  if ($("start")) {
    $("start").disabled = !host;
    $("start").textContent = state.started ? "Game berlangsung" : "Mulai game";
  }
  if (!state.started) {
    renderLobbyProfile();
    return;
  }
  gameType = state.game || gameType;
  if (gameType === "snake") renderSnake();
  else renderTTT();
}

function activePlayer() {
  return players[(state.turn || 0) % Math.max(1, players.length)];
}

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function initSessionDecks() {
  const bank = window.BANK || {};
  state.quizDeck = shuffle((bank.quiz || []).map((_, i) => i));
  state.challengeDeck = shuffle((bank.challenge || []).map((_, i) => i));
  state.adultDeck = shuffle((bank.adult || []).map((_, i) => i));
  state.pairDeck = shuffle(((bank.pairs || bank.adult) || []).map((_, i) => i));
  state.drawHistory = { quizDeck: [], challengeDeck: [], adultDeck: [], pairDeck: [] };
}

function draw(deckKey, pool = [], playerId = me?.id) {
  if (!Array.isArray(pool) || pool.length === 0) return null;
  const history = state.drawHistory || (state.drawHistory = {});
  history[deckKey] = history[deckKey] || [];

  if (!Array.isArray(state[deckKey]) || !state[deckKey].length) {
    const recent = history[deckKey].slice(-Math.min(8, pool.length));
    const fresh = pool.map((_, i) => i).filter((i) => !recent.includes(i));
    state[deckKey] = shuffle(fresh.length ? fresh : pool.map((_, i) => i));
  }

  const idx = state[deckKey].pop();
  history[deckKey].push(idx);
  state.lastDraw = { deck: deckKey, playerId: playerId || null, index: idx };
  return pool[idx];
}

const QUIZ_SQUARES = [8, 17, 29, 43, 57, 68, 82, 94];
const ADULT_SQUARES = [5, 14, 23, 27, 36, 42, 52, 59, 73, 79, 84, 89, 92, 96];
const LADDERS = { 3: 22, 11: 26, 20: 38, 34: 55, 47: 66, 63: 81, 71: 91 };
const SNAKES = { 16: 6, 31: 14, 49: 28, 62: 19, 87: 24, 95: 56, 99: 78 };

function boardNumbers() {
  const out = [];
  for (let row = 9; row >= 0; row--) {
    const base = row * 10 + 1;
    const nums = Array.from({ length: 10 }, (_, i) => base + i);
    if (row % 2 === 1) nums.reverse();
    out.push(...nums);
  }
  return out;
}

function calculateSnakeMove(fromPos, steps, maxTile = 100) {
  const needed = maxTile - fromPos;
  const path = [fromPos];
  if (steps <= needed) {
    const dest = fromPos + steps;
    for (let s = fromPos + 1; s <= dest; s++) path.push(s);
    return { dest, path, bounced: false, won: dest === maxTile };
  }
  for (let s = fromPos + 1; s <= maxTile; s++) path.push(s);
  const backSteps = steps - needed;
  const bouncedDest = Math.max(0, maxTile - backSteps);
  for (let s = maxTile - 1; s >= bouncedDest; s--) path.push(s);
  return { dest: bouncedDest, path, bounced: true, won: false };
}

function renderSnake() {
  if (!$("game")) return;
  const cells = boardNumbers().map((n) => {
    let cls = "cell";
    let tag = "";
    if (QUIZ_SQUARES.includes(n)) {
      cls += " event";
      tag = "🧠";
    }
    if (LADDERS[n]) {
      cls += " ladder";
      tag = "🪜";
    }
    if (SNAKES[n]) {
      cls += " snake";
      tag = "🐍";
    }
    if (ADULT_SQUARES.includes(n) && adult) {
      cls += " adult-event";
      tag = state.challengeMode === "pairs" ? "💞" : "🔥";
    }
    const occupants = players
      .filter((p) => (state.positions?.[p.id] || 0) === n)
      .map((p) => escapeHtml(p.character || "🎮"))
      .join("");
    return `<div class="${cls}" id="cell-${n}"><span class="number">${n}</span><span class="board-label">${tag}</span><span class="pips">${occupants}</span></div>`;
  });

  const active = activePlayer();
  const need = 100 - (state.positions?.[active?.id] || 0);
  $("game").innerHTML = `
    <h3>🐍 Ular Tangga</h3>
    <p>Giliran: <b>${escapeHtml(active?.nick || "")}</b> ${escapeHtml(active?.character || "")} • <span class="muted">Butuh ${need} ke 100</span></p>
    <div class="board">${cells.join("")}</div>
    <div class="dicewrap">
      <div id="diceface" class="dice">🎲</div>
      <button id="dice" type="button" ${active?.id !== me?.id || busy ? "disabled" : ""}>Lempar dadu</button>
      <span id="moveNote" class="move-note"></span>
    </div>
    <p>${players.map((p) => `${escapeHtml(p.character || "🎮")} ${escapeHtml(p.nick)}: ${state.positions?.[p.id] || 0}`).join(" • ")}</p>
    <p class="muted">🧠 Quiz • 🪜 Tangga • 🐍 Ular ${adult ? (state.challengeMode === "pairs" ? "• 💞 Tantangan pasangan 21+" : "• 🔥 Tantangan 21+") : ""}</p>
  `;
  const dice = $("dice");
  if (dice) dice.onclick = roll;
}

async function roll() {
  if (busy || !state?.started || activePlayer()?.id !== me?.id) return;
  busy = true;
  const btn = $("dice");
  const face = $("diceface");
  const note = $("moveNote");
  if (btn) btn.disabled = true;

  const result = 1 + Math.floor(Math.random() * 6);
  if (face) {
    face.textContent = "⚀";
    face.classList.remove("rolling");
    void face.offsetWidth;
    face.classList.add("rolling");
  }
  await delay(720);
  if (face) face.textContent = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][result];

  const old = Number(state.positions?.[me.id] || 0);
  const move = calculateSnakeMove(old, result, 100);
  if (note) {
    const need = 100 - old;
    note.textContent = move.bounced
      ? `Dadu ${result} (butuh ${need}) → ke 100 lalu kembali ke ${move.dest}`
      : `Dadu ${result} → ke ${move.dest}`;
  }

  await animatePath(move.path);

  if (move.won) {
    state.winner = me.id;
    state.started = false;
    await saveState();
    busy = false;
    render();
    modal(
      "🏆 Pemenang!",
      `<div class="challenge-card">${escapeHtml(me.nick)} berhasil mencapai kotak 100! 🎉</div><button id="done" type="button">Tutup</button>`
    );
    if ($("done")) $("done").onclick = closeModal;
    return;
  }

  if (move.bounced) {
    modal(
      "↩️ Melangkah lalu kembali!",
      `Kamu butuh <b>${100 - old}</b> langkah ke 100, namun dadu menunjukkan <b>${result}</b>. Pion melangkah ke 100 lalu kembali ke kotak <b>${move.dest}</b>.`
    );
    await delay(900);
    closeModal();
  }

  await resolveSnakeLanding(move.dest);
}

async function animatePath(path) {
  for (let i = 1; i < path.length; i++) {
    state.positions[me.id] = path[i];
    await saveState();
    renderSnake();
    const cell = $("cell-" + path[i]);
    if (cell) cell.classList.add("step-highlight");
    await delay(210);
  }
}

async function resolveSnakeLanding(pos) {
  let finalPos = pos;
  let guard = 0;
  while (guard++ < 3) {
    if (LADDERS[finalPos]) {
      const target = LADDERS[finalPos];
      modal("🪜 Naik tangga!", `Pion naik dari kotak ${finalPos} ke kotak ${target}.`);
      await delay(650);
      closeModal();
      await animateJump(target);
      finalPos = target;
      continue;
    }
    if (SNAKES[finalPos]) {
      const target = SNAKES[finalPos];
      modal("🐍 Terkena ular!", `Pion turun dari kotak ${finalPos} ke kotak ${target}.`);
      await delay(650);
      closeModal();
      await animateJump(target);
      finalPos = target;
      continue;
    }
    break;
  }

  state.positions[me.id] = finalPos;
  await saveState();
  renderSnake();

  if (ADULT_SQUARES.includes(finalPos) && adult) {
    busy = false;
    render();
    showChallenge(true);
    return;
  }
  if (QUIZ_SQUARES.includes(finalPos)) {
    busy = false;
    render();
    quizSnake();
    return;
  }
  await finishSnakeTurn();
}

async function animateJump(target) {
  state.positions[me.id] = target;
  await saveState();
  renderSnake();
  const cell = $("cell-" + target);
  if (cell) cell.classList.add("step-highlight");
  await delay(500);
}

async function finishSnakeTurn() {
  state.turn = (state.turn + 1) % Math.max(1, players.length);
  await saveState();
  busy = false;
  render();
}

function quizSnake() {
  const q = draw("quizDeck", window.BANK?.quiz || []);
  if (!q) {
    finishSnakeTurn();
    return;
  }
  modal(
    "🧠 Quiz kotak",
    `<p>${escapeHtml(q.q)}</p>${q.a.map((a, i) => `<button type="button" class="answer" data-i="${i}">${escapeHtml(a)}</button>`).join("")}`
  );
  document.querySelectorAll(".answer").forEach((b) => {
    b.onclick = async () => {
      const ok = +b.dataset.i === q.correct;
      closeModal();
      if (ok) state.positions[me.id] = Math.min(100, (state.positions[me.id] || 0) + 2);
      else state.positions[me.id] = Math.max(0, (state.positions[me.id] || 0) - 1);
      state.turn = (state.turn + 1) % Math.max(1, players.length);
      await saveState();
      render();
    };
  });
}

function showChallenge(isSquare = false, loser = null) {
  if (!adult) return;
  const bank = window.BANK || {};
  const pool = state.challengeMode === "pairs" ? (bank.pairs || bank.adult || []) : (bank.adult || []);
  const c = draw(state.challengeMode === "pairs" ? "pairDeck" : "adultDeck", pool) || "Pilih tantangan bebas atau pass.";
  const who = loser || me?.nick || "Pemain";

  modal(
    isSquare ? "🔥 Kartu Tantangan 21+" : "🔥 Tantangan 21+",
    `
      <p>${escapeHtml(who)}, kartu tantangan:</p>
      <div class="challenge-card">${escapeHtml(c)}</div>
      <p><small>Semua tantangan bersifat sukarela. Skip kapan saja tanpa penalti.</small></p>
      <div class="row">
        <button id="acceptchallenge" type="button">Saya pilih tantangan</button>
        <button id="skipchallenge" type="button" class="secondary">Skip / ganti</button>
      </div>
    `
  );

  if ($("acceptchallenge")) {
    $("acceptchallenge").onclick = () => {
      modal(
        "Pilihan pemain",
        `<div class="challenge-card">${escapeHtml(c)}</div><button id="finishchallenge" type="button">Selesai</button>`
      );
      if ($("finishchallenge")) $("finishchallenge").onclick = advanceSnakeTurn;
    };
  }

  if ($("skipchallenge")) {
    $("skipchallenge").onclick = () => {
      const c2 = draw("challengeDeck", bank.challenge || []) || "Pilih tantangan bebas atau pass.";
      modal(
        "Kartu pengganti",
        `<div class="challenge-card">${escapeHtml(c2)}</div><button id="finishchallenge" type="button">Selesai</button>`
      );
      if ($("finishchallenge")) $("finishchallenge").onclick = advanceSnakeTurn;
    };
  }
}

async function advanceSnakeTurn() {
  closeModal();
  if (state?.started && gameType === "snake") {
    await finishSnakeTurn();
  }
}

function renderTTT() {
  if (!$("game")) return;
  const current = players[state.tttTurn];
  const sym = state.symbols?.[current?.id] || "X";
  const symbolClass = (v) => (v === "X" ? "x" : v === "O" ? "o" : "");
  const wins = state.winningLine || [];

  $("game").innerHTML = `
    <div class="ttt-head">
      <h3>⭕ Tic Tac Toe</h3>
      <p>Giliran <b>${escapeHtml(current?.nick || "")}</b> • <span class="${symbolClass(sym)}">${escapeHtml(sym)}</span></p>
      <p>Quiz gate: jawab benar sebelum memilih kotak.</p>
    </div>
    <div class="ttt">
      ${state.ttt
        .map(
          (v, i) =>
            `<button type="button" class="${symbolClass(v)} ${wins.includes(i) ? "marked" : ""}" data-i="${i}" ${v || !state.started ? "disabled" : ""}>${escapeHtml(v || "")}</button>`
        )
        .join("")}
    </div>
    <div class="row">
      <button id="resettt" type="button" class="secondary">Rematch (host)</button>
    </div>
  `;

  document.querySelectorAll(".ttt button").forEach((b) => {
    b.onclick = () => gate(+b.dataset.i);
  });

  if ($("resettt")) {
    $("resettt").onclick = () => {
      if (!host) return alert("Host saja.");
      state.ttt = Array(9).fill("");
      state.tttTurn = 0;
      state.started = true;
      state.winner = null;
      state.winningLine = [];
      state.tttResult = null;
      lastTTTOutcomeKey = null;
      saveState();
      render();
    };
  }

  if (state.tttResult) showTTTOutcome();
}

function gate(index) {
  if (players[state.tttTurn]?.id !== me?.id || busy) return;
  busy = true;
  const q = draw("quizDeck", window.BANK?.quiz || []);
  if (!q) {
    busy = false;
    return;
  }

  modal(
    "🧠 Quiz gate",
    `<p>${escapeHtml(q.q)}</p>${q.a.map((a, i) => `<button type="button" class="answer" data-i="${i}">${escapeHtml(a)}</button>`).join("")}`
  );

  document.querySelectorAll(".answer").forEach((b) => {
    b.onclick = async () => {
      const ok = +b.dataset.i === q.correct;
      closeModal();
      if (!ok) {
        modal("Belum tepat", `<p>Jawaban kurang tepat. Giliran berpindah.</p><button id="ok" type="button">Lanjut</button>`);
        if ($("ok")) {
          $("ok").onclick = async () => {
            closeModal();
            state.tttTurn = (state.tttTurn + 1) % Math.max(1, players.length);
            await saveState();
            busy = false;
            render();
          };
        }
        return;
      }

      const player = players[state.tttTurn];
      state.ttt[index] = state.symbols[player.id] || (state.tttTurn === 0 ? "X" : "O");
      const line = winningLine(state.ttt);

      if (line || state.ttt.every(Boolean)) {
        state.started = false;
        state.winner = line ? player.id : null;
        state.winningLine = line || [];
        if (line) {
          const loser = players.find((p) => p.id !== player.id);
          const bank = window.BANK || {};
          const pool = state.challengeMode === "pairs" ? (bank.pairs || bank.adult || []) : (bank.adult || []);
          const deckKey = state.challengeMode === "pairs" ? "pairDeck" : "adultDeck";
          const card = adult ? draw(deckKey, pool) : null;
          state.tttResult = {
            id: Date.now() + "-" + player.id,
            winnerId: player.id,
            loserId: loser?.id || null,
            winnerName: player.nick,
            loserName: loser?.nick || "Pemain",
            challenge: card,
            challengeStatus: adult ? "pending" : "disabled",
            mode: state.challengeMode
          };
        }
        await saveState();
        busy = false;
        render();
        if (!line) {
          modal("🤝 Seri", `<p>Pertandingan seri! Tidak ada pemain yang kalah.</p><button id="closeTie" type="button">Tutup</button>`);
          if ($("closeTie")) $("closeTie").onclick = closeModal;
        }
        return;
      }

      state.tttTurn = (state.tttTurn + 1) % Math.max(1, players.length);
      await saveState();
      busy = false;
      render();
    };
  });
}

function showTTTOutcome() {
  const r = state?.tttResult;
  if (!r || !me || lastTTTOutcomeKey === r.id) return;
  lastTTTOutcomeKey = r.id;

  const iWon = me.id === r.winnerId;
  const iLost = me.id === r.loserId;
  const winner = escapeHtml(r.winnerName || "Pemenang");
  const loser = escapeHtml(r.loserName || "Pemain");

  if (iWon) {
    modal(
      "🏆 Kamu Menang!",
      `
        <div class="result-pop winner-pop">
          <div class="result-emoji">🏆</div>
          <h2>Selamat, ${winner}!</h2>
          <p>Kamu memenangkan Tic Tac Toe.</p>
          <div class="challenge-card">${
            r.challengeStatus === "pending"
              ? `${loser} mendapatkan tantangan 21+.`
              : r.challengeStatus === "disabled"
              ? "Mode tantangan 21+ tidak aktif."
              : r.challengeStatus === "done"
              ? `${loser} telah menyelesaikan atau melewati tantangan.`
              : `Tantangan ${loser} sedang diperbarui.`
          }</div>
          <button id="closeTTTResult" type="button">Lihat papan</button>
        </div>
      `
    );
    if ($("closeTTTResult")) $("closeTTTResult").onclick = closeModal;
    return;
  }

  if (iLost) {
    if (r.challengeStatus === "disabled") {
      modal(
        "Pertandingan Selesai",
        `<div class="result-pop"><div class="result-emoji">🎮</div><h2>${winner} menang!</h2><p>Mode tantangan 21+ tidak aktif di room ini.</p><button id="closeTTTResult" type="button">Tutup</button></div>`
      );
      if ($("closeTTTResult")) $("closeTTTResult").onclick = closeModal;
      return;
    }

    const card = escapeHtml(r.challenge || "Pilih tantangan yang nyaman untuk kalian berdua.");
    modal(
      "🔥 Tantangan untuk Kamu",
      `
        <div class="result-pop loser-pop">
          <div class="result-emoji">🎴</div>
          <h2>${winner} menang!</h2>
          <p>Kamu kalah. Ini kartu tantanganmu:</p>
          <div class="challenge-card">${card}</div>
          <p class="muted">Tantangan bersifat sukarela. Kamu boleh mengganti atau melewatinya tanpa penalti.</p>
          <div class="row">
            <button id="acceptTTTChallenge" type="button">Lakukan Tantangan</button>
            <button id="replaceTTTChallenge" type="button" class="secondary">Ganti</button>
            <button id="skipTTTChallenge" type="button" class="secondary">Lewati</button>
          </div>
        </div>
      `
    );

    if ($("acceptTTTChallenge")) {
      $("acceptTTTChallenge").onclick = async () => {
        state.tttResult.challengeStatus = "done";
        await saveState();
        modal("Tantangan Dipilih", `<div class="challenge-card">${card}</div><p>Tantangan dipilih. Pastikan semua pihak nyaman dan setuju.</p><button id="closeTTTResult" type="button">Selesai</button>`);
        if ($("closeTTTResult")) $("closeTTTResult").onclick = closeModal;
      };
    }

    if ($("replaceTTTChallenge")) {
      $("replaceTTTChallenge").onclick = async () => {
        const bank = window.BANK || {};
        const pool = r.mode === "pairs" ? (bank.pairs || bank.adult || []) : (bank.adult || []);
        const key = r.mode === "pairs" ? "pairDeck" : "adultDeck";
        state.tttResult.challenge = draw(key, pool);
        state.tttResult.challengeStatus = "pending";
        lastTTTOutcomeKey = null;
        await saveState();
        showTTTOutcome();
      };
    }

    if ($("skipTTTChallenge")) {
      $("skipTTTChallenge").onclick = async () => {
        state.tttResult.challengeStatus = "skipped";
        await saveState();
        modal("Tantangan Dilewati", `<p>Kamu memilih melewati tantangan. Tidak ada penalti.</p><button id="closeTTTResult" type="button">Tutup</button>`);
        if ($("closeTTTResult")) $("closeTTTResult").onclick = closeModal;
      };
    }
    return;
  }

  modal("🏁 Pertandingan Selesai", `<p>${winner} memenangkan permainan.</p><p>${loser} mendapatkan tantangan.</p><button id="closeTTTResult" type="button">Tutup</button>`);
  if ($("closeTTTResult")) $("closeTTTResult").onclick = closeModal;
}

function winningLine(b) {
  return [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ].find((a) => a.every((i) => b[i] && b[i] === b[a[0]])) || null;
}

function initApp() {
  renderCharacters();

  if ($("pairmode")) {
    $("pairmode").onchange = () => {
      if ($("pairmode").checked && $("adultmode")) {
        $("adultmode").checked = true;
      }
    };
  }

  if ($("modalclose")) $("modalclose").onclick = closeModal;
  if ($("create")) $("create").onclick = createRoom;
  if ($("join")) $("join").onclick = joinRoom;
  if ($("start")) $("start").onclick = startGame;

  if ($("copy")) {
    $("copy").onclick = () => {
      const url = location.href.split("?")[0] + "?room=" + room;
      navigator.clipboard?.writeText(url).then(() => alert("Link undangan disalin: " + url));
    };
  }

  if ($("leave")) {
    $("leave").onclick = async () => {
      if (channel && sb) await sb.removeChannel(channel);
      if (me && room && sb) {
        await sb.from("room_players").delete().eq("room_code", room).eq("player_id", me.id);
      }
      room = null;
      me = null;
      show("home");
      if ($("connection")) $("connection").textContent = "Keluar dari room";
    };
  }

  const roomParam = new URLSearchParams(location.search).get("room");
  if (roomParam && $("roomcode")) {
    $("roomcode").value = roomParam;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}