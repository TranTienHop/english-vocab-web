// ===== DỮ LIỆU TỪ VỰNG =====
const rawVocabData = [
  // ── DAY 1 ── Tính từ sở hữu
  { id: 1,  en: "my",              ipa: "/maɪ/",            vi: "của tôi",                              day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 2,  en: "your",            ipa: "/jɔːr/",           vi: "của bạn / các bạn",                   day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 3,  en: "his",             ipa: "/hɪz/",            vi: "của anh ấy",                           day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 4,  en: "her",             ipa: "/hɜːr/",           vi: "của cô ấy",                            day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 5,  en: "its",             ipa: "/ɪts/",            vi: "của nó",                               day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 6,  en: "our",             ipa: "/ˈaʊ.ər/",         vi: "của chúng tôi",                        day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  { id: 7,  en: "their",           ipa: "/ðeər/",           vi: "của họ",                               day: 1, category: "pos",  catName: "Tính từ sở hữu" },
  // ── DAY 1 ── Từ vựng Unit
  { id: 8,  en: "minority",        ipa: "/maɪˈnɒr.ə.ti/",  vi: "thiểu số / dân tộc thiểu số",         day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 9,  en: "livestock",       ipa: "/ˈlaɪv.stɒk/",    vi: "gia súc, vật nuôi",                   day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 10, en: "harvest",         ipa: "/ˈhɑː.vɪst/",     vi: "vụ mùa, vụ thu hoạch",                day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 11, en: "feature",         ipa: "/ˈfiː.tʃər/",     vi: "nét đặc trưng, điểm nổi bật",         day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 12, en: "ethnic",          ipa: "/ˈeθ.nɪk/",       vi: "thuộc về dân tộc",                    day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 13, en: "costume",         ipa: "/ˈkɒs.tjuːm/",    vi: "trang phục",                          day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 14, en: "stilt house",     ipa: "/ˈstɪlt ˌhaʊs/",  vi: "nhà sàn",                             day: 1, category: "unit", catName: "Từ vựng Unit" },
  { id: 15, en: "festival",        ipa: "/ˈfes.tɪ.vəl/",   vi: "lễ hội",                              day: 1, category: "unit", catName: "Từ vựng Unit" },

  // ── DAY 2 ── Từ để hỏi (Wh-words)
  { id: 16, en: "What",            ipa: "/wɒt/",            vi: "Hỏi cái gì, sự vật, tên gọi",        day: 2, category: "wh",   catName: "Wh-words" },
  { id: 17, en: "When",            ipa: "/wen/",            vi: "Hỏi thời gian, thời điểm",           day: 2, category: "wh",   catName: "Wh-words" },
  { id: 18, en: "Where",           ipa: "/weər/",           vi: "Hỏi địa điểm, nơi chốn",             day: 2, category: "wh",   catName: "Wh-words" },
  { id: 19, en: "How",             ipa: "/haʊ/",            vi: "Hỏi cách thức, phương tiện, tình trạng", day: 2, category: "wh", catName: "Wh-words" },
  { id: 20, en: "Why",             ipa: "/waɪ/",            vi: "Hỏi lý do, nguyên nhân",             day: 2, category: "wh",   catName: "Wh-words" },
  { id: 21, en: "Which",           ipa: "/wɪtʃ/",           vi: "Hỏi sự lựa chọn trong nhóm giới hạn (cái nào, bên nào)", day: 2, category: "wh", catName: "Wh-words" },
  { id: 22, en: "Who",             ipa: "/huː/",            vi: "Hỏi về người (ai)",                  day: 2, category: "wh",   catName: "Wh-words" },
  // ── DAY 2 ── Từ vựng bổ sung
  { id: 23, en: "gong",            ipa: "/ɡɒŋ/",            vi: "cái cồng, cái chiêng",               day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 24, en: "raise",           ipa: "/reɪz/",           vi: "chăn nuôi, nuôi nấng",               day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 25, en: "weave",           ipa: "/wiːv/",           vi: "dệt (vải), đan (lát)",               day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 26, en: "posts",           ipa: "/pəʊsts/",         vi: "cột nhà (nhà sàn)",                  day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 27, en: "weaving",         ipa: "/ˈwiː.vɪŋ/",       vi: "nghề dệt, việc dệt vải / đan lát",   day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 28, en: "fishing",         ipa: "/ˈfɪʃ.ɪŋ/",        vi: "việc đánh bắt cá, câu cá",          day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 29, en: "open fire",       ipa: "/ˈəʊ.pən faɪər/",  vi: "bếp lửa (đốt trực tiếp trên mặt đất/sàn)", day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 30, en: "livestock",       ipa: "/ˈlaɪv.stɒk/",    vi: "gia súc, vật nuôi",                  day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 31, en: "staircase",       ipa: "/ˈsteə.keɪs/",     vi: "cầu thang",                          day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 32, en: "gardening",       ipa: "/ˈɡɑː.dən.ɪŋ/",   vi: "công việc làm vườn",                 day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 33, en: "folk dance",      ipa: "/ˈfəʊk dɑːns/",   vi: "múa dân gian, điệu múa truyền thống", day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 34, en: "minority group",  ipa: "/maɪˈnɒr.ə.ti ɡruːp/", vi: "dân tộc thiểu số",             day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 35, en: "communal house",  ipa: "/ˈkɒm.jʊ.nəl haʊs/",   vi: "nhà rông, nhà sinh hoạt cộng đồng", day: 2, category: "vocab", catName: "Từ vựng" },
  { id: 36, en: "unique features", ipa: "/juːˈniːk ˈfiː.tʃərz/", vi: "những nét đặc trưng độc đáo",  day: 2, category: "vocab", catName: "Từ vựng" },

  // ── DAY 3 ── Cấu trúc liên từ
  { id: 37, en: "Although + S + V",    ipa: "/ɔːlˈðəʊ/",   vi: "Mặc dù",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 38, en: "Though + S + V",      ipa: "/ðəʊ/",        vi: "Mặc dù",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 39, en: "Even though + S + V", ipa: "/ˈiːvən ðəʊ/", vi: "Mặc dù, cho dù", day: 3, category: "conj", catName: "Liên từ" },
  { id: 40, en: "But + S + V",         ipa: "/bʌt/",         vi: "Nhưng",         day: 3, category: "conj", catName: "Liên từ" },
  { id: 41, en: "Despite + N/V-ing",   ipa: "/dɪˈspaɪt/",   vi: "Mặc dù",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 42, en: "In spite of + N/V-ing", ipa: "/ɪn spaɪt ɒv/", vi: "Mặc dù",    day: 3, category: "conj", catName: "Liên từ" },
  { id: 43, en: "Because + S + V",     ipa: "/bɪˈkɒz/",     vi: "Bởi vì",        day: 3, category: "conj", catName: "Liên từ" },
  { id: 44, en: "Because of + N/V-ing", ipa: "/bɪˈkɒz ɒv/", vi: "Bởi vì, do",   day: 3, category: "conj", catName: "Liên từ" },
  {
    id: 45,
    title: "Câu điều kiện loại 1:",
    en: "If + S + V(s/es), S + will/can + V (nguyên thể).",
    speechText: "If plus subject plus verb, subject plus will or can plus verb",
    vi: "Câu điều kiện loại 1",
    details: [
      "Diễn đạt một dự đoán trong tương lai",
      "Diễn đạt gợi ý hoặc lời khuyên",
      "Diễn đạt lời cảnh báo hay hàm ý đe dọa",
      "Diễn đạt một kế hoạch cho tương lai"
    ],
    day: 3,
    category: "grammar",
    catName: "Ngữ pháp",
    isGrammar: true
  },

  // ── DAY 4 ── Từ vựng
  { id: 46, en: "tradition",        ipa: "/trəˈdɪʃ.ən/",           vi: "truyền thống",                    day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 47, en: "admire",           ipa: "/ədˈmaɪər/",             vi: "ngưỡng mộ",                       day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 48, en: "chase",            ipa: "/tʃeɪs/",                vi: "xua đuổi, đuổi theo",             day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 49, en: "pray",             ipa: "/preɪ/",                 vi: "cầu nguyện",                      day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 50, en: "place",            ipa: "/pleɪs/",                vi: "đặt, để",                         day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 51, en: "favourite",        ipa: "/ˈfeɪ.vər.ɪt/",          vi: "yêu thích",                       day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 52, en: "habit",            ipa: "/ˈhæb.ɪt/",              vi: "thói quen",                       day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 53, en: "ceremony",         ipa: "/ˈser.ə.mə.ni/",         vi: "nghi lễ, buổi lễ",                day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 54, en: "worship",          ipa: "/ˈwɜː.ʃɪp/",             vi: "thờ cúng",                        day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 55, en: "celebration",      ipa: "/ˌsel.ɪˈbreɪ.ʃən/",      vi: "lễ kỷ niệm, sự ăn mừng",         day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 56, en: "ornamental tree",  ipa: "/ˌɔː.nəˈmen.təl triː/", vi: "cây cảnh",                        day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 57, en: "bamboo pole",      ipa: "/bæmˈbuː pəʊl/",         vi: "cây nêu (cột tre)",               day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 58, en: "decorative items", ipa: "/ˈdek.ər.ə.tɪv ˈaɪ.təmz/", vi: "đồ trang trí",                day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 59, en: "blooming flowers", ipa: "/ˈbluː.mɪŋ ˈflaʊ.ərz/",  vi: "hoa nở",                         day: 4, category: "vocab", catName: "Từ vựng" },
  { id: 60, en: "communal house",   ipa: "/ˈkɒm.jʊ.nəl haʊs/",     vi: "đình làng",                       day: 4, category: "vocab", catName: "Từ vựng" },

  // ── DAY 5 ── Từ vựng
  { id: 61, en: "look forward to",  ipa: "/lʊk ˈfɔː.wəd tuː/",      vi: "mong đợi",                        day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 62, en: "important",        ipa: "/ɪmˈpɔː.tənt/",           vi: "quan trọng",                      day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 63, en: "gather",           ipa: "/ˈɡæð.ər/",               vi: "tụ tập, tập hợp",                 day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 64, en: "special",          ipa: "/ˈspeʃ.əl/",              vi: "đặc biệt",                        day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 65, en: "village",          ipa: "/ˈvɪl.ɪdʒ/",              vi: "ngôi làng",                       day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 66, en: "maintain",         ipa: "/meɪnˈteɪn/",             vi: "duy trì",                         day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 67, en: "sticky rice",      ipa: "/ˈstɪk.i raɪs/",          vi: "xôi, gạo nếp",                    day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 68, en: "steamed chicken",  ipa: "/stiːmd ˈtʃɪk.ɪn/",       vi: "gà hấp",                          day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 69, en: "hold",             ipa: "/həʊld/",                 vi: "tổ chức",                         day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 70, en: "riverside",        ipa: "/ˈrɪv.ə.saɪd/",           vi: "bờ sông, ven sông",               day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 71, en: "boat",             ipa: "/bəʊt/",                  vi: "con thuyền",                      day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 72, en: "river",            ipa: "/ˈrɪv.ər/",               vi: "dòng sông",                       day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 73, en: "jump",             ipa: "/dʒʌmp/",                 vi: "nhảy",                            day: 5, category: "vocab", catName: "Từ vựng" },
  { id: 74, en: "catch",            ipa: "/kætʃ/",                  vi: "bắt lấy, chộp lấy",               day: 5, category: "vocab", catName: "Từ vựng" },
];

// Day config
const DAY_CONFIG = {
  all:    { label: "Tất cả",  count: rawVocabData.length },
  1:      { label: "📅 Day 1", count: rawVocabData.filter(w => w.day === 1).length },
  2:      { label: "📅 Day 2", count: rawVocabData.filter(w => w.day === 2).length },
  3:      { label: "📅 Day 3", count: rawVocabData.filter(w => w.day === 3).length },
  4:      { label: "📅 Day 4", count: rawVocabData.filter(w => w.day === 4).length },
  5:      { label: "📅 Day 5", count: rawVocabData.filter(w => w.day === 5).length },
  review: { label: "🃏 Day Review", count: rawVocabData.filter(w => w.day <= 3).length },
};

// ===== STATE =====
let currentList   = [...rawVocabData];
let currentDay    = "all";
let currentAudio  = null;
let playbackSpeed = 1.0;
let isPlayingAll  = false;
let playAllIndex  = 0;
let speakSessionId = 0;
let pinnedVoice   = null;

// Flashcard Review State
let flashcardDeck = rawVocabData.filter(w => w.day <= 3);
let flashcardIndex = 0;
let isCardFlipped = false;

// ===== DOM REFS =====
const container      = document.getElementById("cardContainer");
const searchInput    = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const dayPills       = document.querySelectorAll(".day-pills .pill");
const speedToggleBtn = document.getElementById("speedToggleBtn");
const speedText      = document.getElementById("speedText");
const speedBadge     = document.getElementById("speedBadge");
const playAllBtn     = document.getElementById("playAllBtn");
const shuffleBtn     = document.getElementById("shuffleBtn");
const countBadge     = document.getElementById("countBadge");
const toast          = document.getElementById("toast");
const toastMsg       = document.getElementById("toastMsg");

// ===== DAY COLOR MAP =====
const DAY_COLORS = {
  1: { bg: "#eff6ff", border: "#93c5fd", text: "#1d4ed8", dot: "#3b82f6" },
  2: { bg: "#f0fdf4", border: "#86efac", text: "#15803d", dot: "#22c55e" },
  3: { bg: "#fdf4ff", border: "#e879f9", text: "#7e22ce", dot: "#a855f7" },
  4: { bg: "#fff7ed", border: "#fdba74", text: "#c2410c", dot: "#f97316" },
  5: { bg: "#f0fdfa", border: "#5eead4", text: "#0f766e", dot: "#14b8a6" },
};

// ===== RENDER CARDS =====
function renderList(list) {
  container.innerHTML = "";
  countBadge.textContent = `${list.length} từ`;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open"></i>
        <p>Không tìm thấy từ nào phù hợp</p>
      </div>`;
    return;
  }

  // Group by day for section headers
  const groups = {};
  list.forEach(item => {
    if (!groups[item.day]) groups[item.day] = [];
    groups[item.day].push(item);
  });

  Object.keys(groups).sort().forEach(day => {
    const dayNum = Number(day);
    const col = DAY_COLORS[dayNum] || DAY_COLORS[1];

    // Section header
    const header = document.createElement("div");
    header.className = "day-section-header";
    header.style.cssText = `background:${col.bg}; border-color:${col.border}; color:${col.text};`;
    header.innerHTML = `
      <span class="day-dot" style="background:${col.dot}"></span>
      <span>Day ${dayNum}</span>
      <span class="day-word-count">${groups[day].length} từ</span>
    `;
    container.appendChild(header);

    // Cards for this day
    groups[day].forEach(item => {
      const card = document.createElement("div");
      card.className = `vocab-card ${item.isGrammar ? "grammar-card" : ""}`;
      card.id = `card-${item.id}`;
      card.setAttribute("data-word", item.en);
      card.style.setProperty("--day-dot", col.dot);

      card.innerHTML = `
        <div class="card-left">
          ${item.title ? `<div class="grammar-title">${item.title}</div>` : ""}
          <div class="word-row">
            <span class="word-en ${item.isGrammar ? "grammar-en" : ""}">${item.en}</span>
          </div>
          ${item.details ? `
            <ul class="grammar-details">
              ${item.details.map(d => `<li>${d}</li>`).join("")}
            </ul>
          ` : ""}
          <div class="word-vi">${item.vi}</div>
        </div>
        <div class="card-action">
          <button class="btn-speaker" aria-label="Phát âm ${item.en}">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      `;

      card.addEventListener("click", (e) => {
        triggerHaptic();
        speakWord(item.speechText || item.en, item.id);
      });

      container.appendChild(card);
    });
  });
}

// ===== HAPTIC =====
function triggerHaptic() {
  if (window.navigator && window.navigator.vibrate) window.navigator.vibrate(30);
}

// ===== TOAST =====
function showToast(text) {
  toastMsg.textContent = text;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 1600);
}

// ===== SPEAK (Chỉ dùng 1 giọng đọc thống nhất) =====
function speakWord(text, cardId, onEndedCallback) {
  const mySessionId = ++speakSessionId;

  if (currentAudio) {
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  document.querySelectorAll(".vocab-card").forEach(c => c.classList.remove("playing"));
  const activeCard = document.getElementById(`card-${cardId}`);
  if (activeCard) {
    activeCard.classList.add("playing");
    if (isPlayingAll) activeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  showToast(`Đang đọc: "${text}"`);

  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en-US&client=tw-ob&q=${encodeURIComponent(text)}`;
  currentAudio = new Audio(ttsUrl);
  currentAudio.playbackRate = playbackSpeed;

  const onFinish = () => {
    if (mySessionId !== speakSessionId) return;
    if (activeCard) activeCard.classList.remove("playing");
    if (onEndedCallback) onEndedCallback();
  };

  currentAudio.onended = onFinish;
  currentAudio.onerror = () => {
    if (mySessionId !== speakSessionId) return;
    fallbackWebSpeech(text, onFinish, mySessionId);
  };

  const p = currentAudio.play();
  if (p !== undefined) {
    p.catch((err) => {
      if (mySessionId !== speakSessionId) return;
      if (err && err.name === "AbortError") return;
      fallbackWebSpeech(text, onFinish, mySessionId);
    });
  }
}

// ===== FALLBACK (Ghim cố định 1 giọng duy nhất) =====
function getPinnedVoice() {
  if (pinnedVoice) return pinnedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  pinnedVoice =
    voices.find(v => v.name === "Google US English") ||
    voices.find(v => v.name.includes("Google") && v.lang === "en-US") ||
    voices.find(v => v.lang === "en-US") ||
    voices.find(v => v.lang.startsWith("en")) ||
    null;
  return pinnedVoice;
}

function fallbackWebSpeech(text, onEnd, sessionId) {
  if (sessionId !== speakSessionId) return;
  if (!("speechSynthesis" in window)) { if (onEnd) onEnd(); return; }
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-US";
  utt.rate = playbackSpeed;
  const v = getPinnedVoice();
  if (v) utt.voice = v;
  utt.onend = () => { if (sessionId === speakSessionId && onEnd) onEnd(); };
  utt.onerror = () => { if (sessionId === speakSessionId && onEnd) onEnd(); };
  window.speechSynthesis.speak(utt);
}

// ===== FLASHCARD REVIEW =====
function renderFlashcardView() {
  container.innerHTML = "";
  countBadge.textContent = `${flashcardDeck.length} thẻ`;

  if (flashcardDeck.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open"></i>
        <p>Không có thẻ nào phù hợp với tìm kiếm</p>
      </div>`;
    return;
  }

  // Giới hạn index an toàn
  if (flashcardIndex >= flashcardDeck.length) flashcardIndex = flashcardDeck.length - 1;
  if (flashcardIndex < 0) flashcardIndex = 0;

  const item = flashcardDeck[flashcardIndex];
  const col = DAY_COLORS[item.day] || DAY_COLORS[1];
  const progressPercent = Math.round(((flashcardIndex + 1) / flashcardDeck.length) * 100);

  const wrapper = document.createElement("div");
  wrapper.className = "flashcard-wrapper";

  wrapper.innerHTML = `
    <div class="fc-header">
      <div class="fc-header-top">
        <div class="fc-counter">
          <i class="fa-solid fa-layer-group" style="color: #f59e0b;"></i>
          <span>Thẻ ${flashcardIndex + 1} / ${flashcardDeck.length}</span>
        </div>
        <span class="fc-day-tag" style="background:${col.bg}; color:${col.text}; border: 1px solid ${col.border};">
          Day ${item.day} · ${item.catName || "Từ vựng"}
        </span>
      </div>
      <div class="fc-progress-track">
        <div class="fc-progress-fill" style="width: ${progressPercent}%;"></div>
      </div>
    </div>

    <div class="flashcard-scene" id="fcScene" title="Chạm để lật xem nghĩa">
      <div class="flashcard-card ${isCardFlipped ? "is-flipped" : ""}" id="flashcardCard">
        <!-- Mặt trước (Tiếng Anh) -->
        <div class="flashcard-face flashcard-front" id="fcFrontFace">
          <div class="fc-face-top">
            <span class="fc-side-badge en"><i class="fa-solid fa-font"></i> Tiếng Anh</span>
            <button class="fc-speaker-btn" id="fcFrontSpeaker" title="Nghe phát âm" aria-label="Nghe phát âm">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
          <div class="fc-face-body">
            ${item.title ? `<div class="fc-grammar-title">${item.title}</div>` : ""}
            <div class="fc-word-en ${item.isGrammar ? "is-grammar" : ""}">${item.en}</div>
          </div>
          <div class="fc-face-foot">
            <i class="fa-solid fa-arrow-rotate-right"></i>
            <span>Chạm để lật xem nghĩa tiếng Việt</span>
          </div>
        </div>

        <!-- Mặt sau (Tiếng Việt) -->
        <div class="flashcard-face flashcard-back">
          <div class="fc-face-top">
            <span class="fc-side-badge vi"><i class="fa-solid fa-check"></i> Tiếng Việt</span>
            <button class="fc-speaker-btn" id="fcBackSpeaker" title="Nghe lại phát âm" aria-label="Nghe lại phát âm">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
          <div class="fc-face-body">
            <div class="fc-word-vi">${item.vi}</div>
            ${item.details ? `
              <ul class="fc-grammar-details">
                ${item.details.map(d => `<li>${d}</li>`).join("")}
              </ul>
            ` : ""}
          </div>
          <div class="fc-face-foot">
            <i class="fa-solid fa-arrow-rotate-left"></i>
            <span>Chạm để lật lại tiếng Anh</span>
          </div>
        </div>
      </div>
    </div>

    <div class="fc-nav-controls">
      <button class="fc-ctrl-btn" id="fcPrevBtn" title="Thẻ trước" ${flashcardIndex === 0 ? "disabled" : ""}>
        <i class="fa-solid fa-arrow-left"></i> Trước
      </button>
      <button class="fc-ctrl-btn flip-btn" id="fcFlipBtn" title="Lật thẻ">
        <i class="fa-solid fa-arrows-rotate"></i> Lật thẻ
      </button>
      <button class="fc-ctrl-btn primary" id="fcListenBtn" title="Phát âm từ này">
        <i class="fa-solid fa-volume-high"></i> Nghe
      </button>
      <button class="fc-ctrl-btn" id="fcNextBtn" title="Thẻ tiếp theo" ${flashcardIndex === flashcardDeck.length - 1 ? "disabled" : ""}>
        Tiếp <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>

    <div class="fc-tools-row">
      <button class="fc-tool-pill" id="fcShuffleBtn" title="Đảo ngẫu nhiên tất cả thẻ trong Day Review">
        <i class="fa-solid fa-shuffle"></i> Xáo trộn thẻ
      </button>
      <button class="fc-tool-pill" id="fcRestartBtn" title="Quay lại thẻ đầu tiên">
        <i class="fa-solid fa-rotate-left"></i> Về thẻ đầu (#1)
      </button>
      <span class="fc-keyboard-hint"><i class="fa-regular fa-keyboard"></i> ⬅️ / ➡️ / Space</span>
    </div>
  `;

  container.appendChild(wrapper);

  // Gắn sự kiện lật thẻ
  const fcScene = document.getElementById("fcScene");
  const cardElem = document.getElementById("flashcardCard");
  const flipCard = () => {
    triggerHaptic();
    isCardFlipped = !isCardFlipped;
    if (cardElem) {
      cardElem.classList.toggle("is-flipped", isCardFlipped);
    }
  };

  if (fcScene) {
    fcScene.addEventListener("click", (e) => {
      if (e.target.closest(".fc-speaker-btn")) return;
      flipCard();
    });
  }

  const fcFlipBtn = document.getElementById("fcFlipBtn");
  if (fcFlipBtn) fcFlipBtn.addEventListener("click", flipCard);

  // Phát âm
  const speakCurrent = (e) => {
    if (e) e.stopPropagation();
    triggerHaptic();
    const frontFace = document.getElementById("fcFrontFace");
    if (frontFace) frontFace.classList.add("is-playing");
    speakWord(item.speechText || item.en, item.id, () => {
      if (frontFace) frontFace.classList.remove("is-playing");
    });
  };

  const fcFrontSpeaker = document.getElementById("fcFrontSpeaker");
  if (fcFrontSpeaker) fcFrontSpeaker.addEventListener("click", speakCurrent);
  const fcBackSpeaker = document.getElementById("fcBackSpeaker");
  if (fcBackSpeaker) fcBackSpeaker.addEventListener("click", speakCurrent);
  const fcListenBtn = document.getElementById("fcListenBtn");
  if (fcListenBtn) fcListenBtn.addEventListener("click", speakCurrent);

  // Chuyển thẻ Trước / Sau
  const fcPrevBtn = document.getElementById("fcPrevBtn");
  if (fcPrevBtn) {
    fcPrevBtn.addEventListener("click", () => {
      if (flashcardIndex > 0) {
        triggerHaptic();
        flashcardIndex--;
        isCardFlipped = false;
        renderFlashcardView();
      }
    });
  }

  const fcNextBtn = document.getElementById("fcNextBtn");
  if (fcNextBtn) {
    fcNextBtn.addEventListener("click", () => {
      if (flashcardIndex < flashcardDeck.length - 1) {
        triggerHaptic();
        flashcardIndex++;
        isCardFlipped = false;
        renderFlashcardView();
      }
    });
  }

  // Xáo trộn & Bắt đầu lại
  const fcShuffleBtn = document.getElementById("fcShuffleBtn");
  if (fcShuffleBtn) {
    fcShuffleBtn.addEventListener("click", () => {
      triggerHaptic();
      shuffleFlashcards();
    });
  }

  const fcRestartBtn = document.getElementById("fcRestartBtn");
  if (fcRestartBtn) {
    fcRestartBtn.addEventListener("click", () => {
      triggerHaptic();
      flashcardIndex = 0;
      isCardFlipped = false;
      renderFlashcardView();
      showToast("Đã quay về thẻ đầu tiên");
    });
  }

  // Vuốt ngón tay chuyển thẻ trên điện thoại (Touch Swipe)
  let touchStartX = 0;
  let touchStartY = 0;
  if (fcScene) {
    fcScene.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    fcScene.addEventListener("touchend", (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      const diffY = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0 && flashcardIndex < flashcardDeck.length - 1) {
          triggerHaptic();
          flashcardIndex++;
          isCardFlipped = false;
          renderFlashcardView();
        } else if (diffX > 0 && flashcardIndex > 0) {
          triggerHaptic();
          flashcardIndex--;
          isCardFlipped = false;
          renderFlashcardView();
        }
      }
    }, { passive: true });
  }
}

function shuffleFlashcards() {
  for (let i = flashcardDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flashcardDeck[i], flashcardDeck[j]] = [flashcardDeck[j], flashcardDeck[i]];
  }
  flashcardIndex = 0;
  isCardFlipped = false;
  renderFlashcardView();
  showToast(`Đã đảo ngẫu nhiên ${flashcardDeck.length} thẻ!`);
}

// ===== FILTER & SEARCH =====
function applyFilter() {
  const keyword = searchInput.value.toLowerCase().trim();
  clearSearchBtn.style.display = keyword ? "block" : "none";

  if (currentDay === "review") {
    flashcardDeck = rawVocabData.filter(item => {
      const inFirstThreeDays = item.day <= 3;
      const matchSearch = item.en.toLowerCase().includes(keyword) || 
                          item.vi.toLowerCase().includes(keyword) ||
                          (item.title && item.title.toLowerCase().includes(keyword)) ||
                          (item.details && item.details.some(d => d.toLowerCase().includes(keyword)));
      return inFirstThreeDays && matchSearch;
    });
    flashcardIndex = 0;
    isCardFlipped = false;
    renderFlashcardView();
    return;
  }

  currentList = rawVocabData.filter(item => {
    const matchDay    = currentDay === "all" || item.day === Number(currentDay);
    const matchSearch = item.en.toLowerCase().includes(keyword) || 
                        item.vi.toLowerCase().includes(keyword) ||
                        (item.title && item.title.toLowerCase().includes(keyword)) ||
                        (item.details && item.details.some(d => d.toLowerCase().includes(keyword)));
    return matchDay && matchSearch;
  });

  renderList(currentList);
}

// ===== PLAY ALL =====
function stopPlayAll() {
  isPlayingAll = false;
  playAllBtn.classList.remove("playing-all");
  playAllBtn.innerHTML = '<i class="fa-solid fa-play"></i> <span>Nghe tất cả</span>';
  if (currentAudio) currentAudio.pause();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".vocab-card").forEach(c => c.classList.remove("playing"));
}

function playNextWord() {
  if (currentDay === "review") {
    if (!isPlayingAll || flashcardIndex >= flashcardDeck.length) { stopPlayAll(); return; }
    const item = flashcardDeck[flashcardIndex];
    speakWord(item.speechText || item.en, item.id, () => {
      if (isPlayingAll && flashcardIndex < flashcardDeck.length - 1) {
        flashcardIndex++;
        isCardFlipped = false;
        renderFlashcardView();
        setTimeout(playNextWord, 700);
      } else {
        stopPlayAll();
      }
    });
    return;
  }

  if (!isPlayingAll || playAllIndex >= currentList.length) { stopPlayAll(); return; }
  const item = currentList[playAllIndex];
  speakWord(item.speechText || item.en, item.id, () => {
    playAllIndex++;
    if (isPlayingAll) setTimeout(playNextWord, 650);
  });
}

// ===== EVENT LISTENERS =====
searchInput.addEventListener("input", applyFilter);

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  applyFilter();
  searchInput.focus();
});

dayPills.forEach(pill => {
  pill.addEventListener("click", () => {
    triggerHaptic();
    dayPills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    currentDay = pill.getAttribute("data-day");
    if (currentDay === "review") {
      flashcardDeck = rawVocabData.filter(w => w.day <= 3);
      flashcardIndex = 0;
      isCardFlipped = false;
      if (isPlayingAll) stopPlayAll();
    }
    applyFilter();
  });
});

speedToggleBtn.addEventListener("click", () => {
  triggerHaptic();
  if (playbackSpeed === 1.0) {
    playbackSpeed = 0.75;
    speedText.textContent = "Tốc độ 0.75x";
    speedBadge.innerHTML = '<i class="fa-solid fa-gauge"></i> <strong>0.75x</strong>';
    speedToggleBtn.classList.add("active");
  } else {
    playbackSpeed = 1.0;
    speedText.textContent = "Tốc độ 1.0x";
    speedBadge.innerHTML = '<i class="fa-solid fa-gauge-high"></i> <strong>1.0x</strong>';
    speedToggleBtn.classList.remove("active");
  }
});

playAllBtn.addEventListener("click", () => {
  triggerHaptic();
  if (isPlayingAll) { stopPlayAll(); return; }
  if (currentDay === "review") {
    if (flashcardDeck.length === 0) return;
    isPlayingAll = true;
    playAllBtn.classList.add("playing-all");
    playAllBtn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Tạm dừng</span>';
    playNextWord();
    return;
  }
  if (currentList.length === 0) return;
  isPlayingAll = true;
  playAllBtn.classList.add("playing-all");
  playAllBtn.innerHTML = '<i class="fa-solid fa-pause"></i> <span>Tạm dừng</span>';
  playAllIndex = 0;
  playNextWord();
});

shuffleBtn.addEventListener("click", () => {
  triggerHaptic();
  if (currentDay === "review") {
    shuffleFlashcards();
    return;
  }
  for (let i = currentList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [currentList[i], currentList[j]] = [currentList[j], currentList[i]];
  }
  renderList(currentList);
  showToast("Đã đảo thứ tự từ vựng!");
});

// Phím tắt bàn phím khi ở chế độ Review
window.addEventListener("keydown", (e) => {
  if (currentDay !== "review") return;
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

  if (e.code === "ArrowLeft") {
    e.preventDefault();
    if (flashcardIndex > 0) {
      flashcardIndex--;
      isCardFlipped = false;
      renderFlashcardView();
    }
  } else if (e.code === "ArrowRight") {
    e.preventDefault();
    if (flashcardIndex < flashcardDeck.length - 1) {
      flashcardIndex++;
      isCardFlipped = false;
      renderFlashcardView();
    }
  } else if (e.code === "Space" || e.code === "ArrowUp" || e.code === "ArrowDown") {
    e.preventDefault();
    isCardFlipped = !isCardFlipped;
    const cardElem = document.getElementById("flashcardCard");
    if (cardElem) cardElem.classList.toggle("is-flipped", isCardFlipped);
  }
});

// ===== INIT =====
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}
renderList(rawVocabData);
