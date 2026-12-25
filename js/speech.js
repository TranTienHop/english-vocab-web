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

  const onFinish = () => {
    if (mySessionId !== speakSessionId) return;
    if (activeCard) activeCard.classList.remove("playing");
    if (onEndedCallback) onEndedCallback();
  };

  // Mobile browsers only allow speech inside the tap handler, so it must run synchronously here.
  if (IS_MOBILE && "speechSynthesis" in window) {
    speakWithWebSpeech(text, onFinish, mySessionId, () => playGoogleTts(text, onFinish, mySessionId, null));
    return;
  }

  playGoogleTts(text, onFinish, mySessionId, () => speakWithWebSpeech(text, onFinish, mySessionId, onFinish));
}

function playGoogleTts(text, onFinish, sessionId, onFail) {
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en-US&client=tw-ob&q=${encodeURIComponent(text)}`;
  currentAudio = new Audio();
  currentAudio.referrerPolicy = "no-referrer";
  currentAudio.src = ttsUrl;
  currentAudio.playbackRate = playbackSpeed;

  const fail = () => {
    if (sessionId !== speakSessionId) return;
    if (onFail) onFail(); else onFinish();
  };

  currentAudio.onended = onFinish;
  currentAudio.onerror = fail;

  const p = currentAudio.play();
  if (p !== undefined) {
    p.catch((err) => {
      if (err && err.name === "AbortError") return;
      fail();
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

let activeUtterance = null;

function speakWithWebSpeech(text, onEnd, sessionId, onFail) {
  if (sessionId !== speakSessionId) return;
  if (!("speechSynthesis" in window)) { (onFail || onEnd)(); return; }
  const synth = window.speechSynthesis;
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "en-US";
  utt.rate = playbackSpeed;
  const v = getPinnedVoice();
  if (v) utt.voice = v;
  utt.onend = () => { if (sessionId === speakSessionId && onEnd) onEnd(); };
  utt.onerror = (e) => {
    if (sessionId !== speakSessionId) return;
    if (e && (e.error === "interrupted" || e.error === "canceled")) return;
    (onFail || onEnd)();
  };
  // Chrome can garbage-collect an unreferenced utterance before onend fires.
  activeUtterance = utt;
  if (synth.paused) synth.resume();
  synth.speak(utt);
}

const IS_MOBILE =
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// iOS keeps speech locked until the first utterance is spoken from a user gesture.
function unlockSpeech() {
  if (!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(" ");
  u.volume = 0;
  window.speechSynthesis.speak(u);
}
if (IS_MOBILE) {
  document.addEventListener("touchend", unlockSpeech, { once: true, passive: true });
}
