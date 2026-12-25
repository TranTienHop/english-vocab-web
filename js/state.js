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
let flashcardDeck = buildReviewDeck("review");
let flashcardIndex = 0;
let isCardFlipped = false;

// ===== DOM REFS =====
const container      = document.getElementById("cardContainer");
const searchInput    = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const dayPills       = document.querySelectorAll(".day-pills .pill");
const homeBtn        = document.getElementById("homeBtn");
const btnLearn       = document.getElementById("btnLearn");
const btnReview      = document.getElementById("btnReview");
let appMode          = "home";
const speedToggleBtn = document.getElementById("speedToggleBtn");
const speedText      = document.getElementById("speedText");
const speedBadge     = document.getElementById("speedBadge");
const playAllBtn     = document.getElementById("playAllBtn");
const shuffleBtn     = document.getElementById("shuffleBtn");
const countBadge     = document.getElementById("countBadge");
const toast          = document.getElementById("toast");
const toastMsg       = document.getElementById("toastMsg");
