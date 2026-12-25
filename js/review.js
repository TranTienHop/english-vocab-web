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

  const wrapper = document.createElement("div");
  wrapper.className = "flashcard-wrapper";

  wrapper.innerHTML = `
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
      <button class="fc-tool-pill" id="fcShuffleBtn" title="Đảo ngẫu nhiên tất cả thẻ trong Review">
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
  shuffleArray(flashcardDeck);
  flashcardIndex = 0;
  isCardFlipped = false;
  renderFlashcardView();
  showToast(`Đã đảo ngẫu nhiên ${flashcardDeck.length} thẻ!`);
}
