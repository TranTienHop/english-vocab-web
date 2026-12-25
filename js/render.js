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
      <span>Day ${displayDayNum(dayNum)}</span>
      <span class="day-word-count">${groups[day].length} từ</span>
    `;
    container.appendChild(header);

    // Cards for this day
    groups[day].forEach(item => {
      const card = document.createElement("div");
      const layoutClass = item.layout ? `layout-${item.layout}` : "";
      card.className = `vocab-card ${item.isGrammar ? "grammar-card" : ""} ${layoutClass}`.trim();
      card.id = `card-${item.id}`;
      card.setAttribute("data-word", item.en);
      card.style.setProperty("--day-dot", col.dot);
      card.innerHTML = buildCardHTML(item);
      card.addEventListener("click", () => {
        triggerHaptic();
        speakWord(item.speechText || item.en, item.id);
      });
      container.appendChild(card);
    });
  });
}

function buildCardHTML(item) {
  if (item.layout === "branch2") {
    return `
      <div class="teal-body">
        <div class="teal-verb">${item.en}</div>
        <div class="branch-fork" aria-hidden="true">
          <div class="branch-line up"><span class="branch-arrow">↗</span><span class="branch-label">V-ing</span></div>
          <div class="branch-line down"><span class="branch-arrow">↘</span><span class="branch-label">to V</span></div>
        </div>
        <div class="teal-vi">${item.vi}</div>
      </div>
      <div class="card-action">
        <button class="btn-speaker teal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  if (item.layout === "branch1") {
    return `
      <div class="teal-body">
        <div class="teal-verb">${item.en}</div>
        <div class="branch-single" aria-hidden="true">
          <span class="branch-arrow">→</span>
          <span class="branch-label">${item.form || "V-ing"}</span>
        </div>
        <div class="teal-vi">${item.vi}</div>
      </div>
      <div class="card-action">
        <button class="btn-speaker teal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  if (item.layout === "chain") {
    return `
      <div class="teal-body chain-body">
        <div class="chain-flow">
          <span class="chain-word root">${item.en}</span>
          <span class="chain-arrow">→</span>
          <span class="chain-word">${item.comparative}</span>
          <span class="chain-arrow">→</span>
          <span class="chain-word">${item.superlative}</span>
        </div>
        <div class="teal-vi chain-vi">${item.vi}</div>
      </div>
      <div class="card-action">
        <button class="btn-speaker teal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  if (item.layout === "signal") {
    return `
      <div class="signal-row">
        <span class="signal-en">${item.en}</span>
        <span class="signal-sep">:</span>
        <span class="signal-vi">${item.vi}</span>
      </div>
      <div class="card-action">
        <button class="btn-speaker signal-speaker" aria-label="Phát âm ${item.en}">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>`;
  }

  return `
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
      ${!item.isGrammar ? `<div class="word-vi">${item.vi}</div>` : ""}
    </div>
    <div class="card-action">
      <button class="btn-speaker" aria-label="Phát âm ${item.en}">
        <i class="fa-solid fa-volume-high"></i>
      </button>
    </div>`;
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
