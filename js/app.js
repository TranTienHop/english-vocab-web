// ===== FILTER & SEARCH =====
function applyFilter() {
  const keyword = searchInput.value.toLowerCase().trim();
  clearSearchBtn.style.display = keyword ? "block" : "none";

  if (isReviewMode()) {
    flashcardDeck = buildReviewDeck(currentDay, keyword);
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
                        (item.comparative && item.comparative.toLowerCase().includes(keyword)) ||
                        (item.superlative && item.superlative.toLowerCase().includes(keyword)) ||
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
  if (isReviewMode()) {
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

function syncChrome() {
  document.body.classList.remove("mode-home", "mode-learn", "mode-review", "mode-review-pick");
  if (appMode === "home") {
    document.body.classList.add("mode-home");
  } else if (appMode === "learn") {
    document.body.classList.add("mode-learn");
  } else if (currentDay === "pick") {
    document.body.classList.add("mode-review", "mode-review-pick");
  } else {
    document.body.classList.add("mode-review");
  }
}

function showHome() {
  appMode = "home";
  if (isPlayingAll) stopPlayAll();
  syncChrome();
}

function activateDay(day) {
  dayPills.forEach(p => {
    p.classList.toggle("active", p.getAttribute("data-day") === day);
  });
  currentDay = day;
  searchInput.value = "";
  clearSearchBtn.style.display = "none";
  if (isPlayingAll) stopPlayAll();
  if (isReviewMode()) {
    flashcardDeck = buildReviewDeck(currentDay);
    flashcardIndex = 0;
    isCardFlipped = false;
  }
  syncChrome();
  applyFilter();
}

function renderReviewPicker() {
  const sets = [
    { day: "review", title: "Review (1, 2, 3)", note: "Ôn Day 1, 2 và 3" },
    { day: "review2", title: "Review (8, 6, 5, 4)", note: "Ôn Day 8, 6, 5 và 4" },
    { day: "review3", title: "Review (9, 10)", note: "Ôn Day 9 và 10" },
  ];
  container.innerHTML = `<div class="review-picker">${sets.map(set => {
    const count = rawVocabData.filter(w => getReviewDays(set.day).includes(w.day)).length;
    return `
      <button class="review-pick-card" type="button" data-review="${set.day}">
        <span class="review-pick-icon"><i class="fa-solid fa-clone"></i></span>
        <span>
          <strong>${set.title}</strong>
          <small>${count} thẻ · ${set.note}</small>
        </span>
      </button>`;
  }).join("")}</div>`;
  countBadge.textContent = "3 bộ";
  container.querySelectorAll("[data-review]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      activateDay(btn.getAttribute("data-review"));
    });
  });
}

function enterLearn() {
  appMode = "learn";
  activateDay("all");
}

function enterReview() {
  appMode = "review";
  currentDay = "pick";
  dayPills.forEach(p => p.classList.remove("active"));
  searchInput.value = "";
  clearSearchBtn.style.display = "none";
  if (isPlayingAll) stopPlayAll();
  renderReviewPicker();
  syncChrome();
}

// ===== EVENT LISTENERS =====
searchInput.addEventListener("input", () => {
  if (currentDay === "pick") return;
  applyFilter();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  applyFilter();
  searchInput.focus();
});

dayPills.forEach(pill => {
  pill.addEventListener("click", () => {
    triggerHaptic();
    activateDay(pill.getAttribute("data-day"));
  });
});

homeBtn.addEventListener("click", () => {
  triggerHaptic();
  showHome();
});
btnLearn.addEventListener("click", () => {
  triggerHaptic();
  enterLearn();
});
btnReview.addEventListener("click", () => {
  triggerHaptic();
  enterReview();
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
  if (currentDay === "pick") return;
  if (isPlayingAll) { stopPlayAll(); return; }
  if (isReviewMode()) {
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
  if (currentDay === "pick") return;
  if (isReviewMode()) {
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
  if (!isReviewMode()) return;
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
syncChrome();
