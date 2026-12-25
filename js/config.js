// Review sets (UI Day 6 = data day 7)
const REVIEW_SETS = {
  review:  { days: [1, 2, 3],       label: "Review (1,2,3)" },
  review2: { days: [8, 7, 5, 4],    label: "Review (8,6,5,4)" },
  review3: { days: [9, 10],         label: "Review (9,10)" },
};

function isReviewMode(day = currentDay) {
  return Object.prototype.hasOwnProperty.call(REVIEW_SETS, day);
}

function getReviewDays(day = currentDay) {
  return REVIEW_SETS[day]?.days || [];
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildReviewDeck(dayKey, keyword = "") {
  const days = getReviewDays(dayKey);
  const q = keyword.toLowerCase().trim();
  const filtered = rawVocabData.filter(item => {
    if (!days.includes(item.day)) return false;
    if (!q) return true;
    return item.en.toLowerCase().includes(q) ||
      item.vi.toLowerCase().includes(q) ||
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.details && item.details.some(d => d.toLowerCase().includes(q)));
  });
  // Mặc định xáo trộn lộn xộn; khi đang tìm kiếm thì giữ thứ tự day
  if (!q) return shuffleArray(filtered);
  return filtered.sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day) || a.id - b.id);
}

/** Hiển thị số ngày đúng với pill (data day 7 = Day 6 trên UI) */
function displayDayNum(dayNum) {
  return dayNum === 7 ? 6 : dayNum;
}

// Day config
const DAY_CONFIG = {
  all:     { label: "Tất cả",  count: rawVocabData.length },
  1:       { label: "📅 Day 1", count: rawVocabData.filter(w => w.day === 1).length },
  2:       { label: "📅 Day 2", count: rawVocabData.filter(w => w.day === 2).length },
  3:       { label: "📅 Day 3", count: rawVocabData.filter(w => w.day === 3).length },
  4:       { label: "📅 Day 4", count: rawVocabData.filter(w => w.day === 4).length },
  5:       { label: "📅 Day 5", count: rawVocabData.filter(w => w.day === 5).length },
  7:       { label: "📅 Day 6", count: rawVocabData.filter(w => w.day === 7).length },
  8:       { label: "📅 Day 8", count: rawVocabData.filter(w => w.day === 8).length },
  9:       { label: "📅 Day 9", count: rawVocabData.filter(w => w.day === 9).length },
  10:      { label: "📅 Day 10", count: rawVocabData.filter(w => w.day === 10).length },
  11:      { label: "📅 Day 11", count: rawVocabData.filter(w => w.day === 11).length },
  12:      { label: "📅 Day 12", count: rawVocabData.filter(w => w.day === 12).length },
  13:      { label: "📅 Day 13", count: rawVocabData.filter(w => w.day === 13).length },
  review:  { label: "🃏 Review (1,2,3)",   count: rawVocabData.filter(w => [1, 2, 3].includes(w.day)).length },
  review2: { label: "🃏 Review (8,6,5,4)", count: rawVocabData.filter(w => [4, 5, 7, 8].includes(w.day)).length },
  review3: { label: "🃏 Review (9,10)",    count: rawVocabData.filter(w => [9, 10].includes(w.day)).length },
};

// ===== DAY COLOR MAP =====
const DAY_COLORS = {
  1: { bg: "#fdf2f8", border: "#f9a8d4", text: "#be185d", dot: "#f472b6" },
  2: { bg: "#fce7f3", border: "#f472b6", text: "#9d174d", dot: "#ec4899" },
  3: { bg: "#fbcfe8", border: "#ec4899", text: "#831843", dot: "#db2777" },
  4: { bg: "#fff1f2", border: "#fda4af", text: "#be123c", dot: "#f43f5e" },
  5: { bg: "#fdf2f8", border: "#f9a8d4", text: "#9d174d", dot: "#be185d" },
  7: { bg: "#fdf2f8", border: "#f9a8d4", text: "#be185d", dot: "#ec4899" },
  8: { bg: "#fef2f2", border: "#fca5a5", text: "#b91c1c", dot: "#ef4444" },
  9: { bg: "#fdf2f8", border: "#f9a8d4", text: "#9d174d", dot: "#db2777" },
  10: { bg: "#fff1f2", border: "#fda4af", text: "#be123c", dot: "#f43f5e" },
  11: { bg: "#fce7f3", border: "#f472b6", text: "#9d174d", dot: "#ec4899" },
  12: { bg: "#fff1f2", border: "#fda4af", text: "#be123c", dot: "#f43f5e" },
  13: { bg: "#fdf2f8", border: "#f9a8d4", text: "#be185d", dot: "#ec4899" },
};
