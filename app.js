const LEVEL_DATA = {
  N5: {
    question: "Câu 12/40 · N5",
    progress: 30,
    kanji: [
      { glyph: "漢", title: "漢 · Hán", reading: "かん · Hán tự" },
      { glyph: "水", title: "水 · Thủy", reading: "みず / スイ · Nước" },
      { glyph: "学", title: "学 · Học", reading: "まなぶ / ガク · Học tập" }
    ],
    topic: "は vs が · Thể 〜ます",
    body: '<span class="red-mark">✓ は</span> chỉ chủ đề · <span class="red-mark">が</span> nhấn mạnh chủ ngữ; chia đuôi <span class="red-mark">〜ます</span> lịch sự.'
  },
  N4: {
    question: "Câu 18/40 · N4",
    progress: 45,
    kanji: [
      { glyph: "働", title: "働 · Động", reading: "はたらく / ドウ · Làm việc" },
      { glyph: "駅", title: "駅 · Dịch", reading: "えき / エキ · Nhà ga" },
      { glyph: "味", title: "味 · Vị", reading: "あじ / ミ · Hương vị" }
    ],
    topic: "Thể 〜てみる & 〜てしまう",
    body: '<span class="red-mark">✓ 〜てみる</span> thử làm gì đó · <span class="red-mark">〜てしまう</span> hoàn thành hoặc lỡ làm việc gì.'
  },
  N3: {
    question: "Câu 12/40 · N3",
    progress: 34,
    kanji: [
      { glyph: "漢", title: "漢 · Hán", reading: "かん · Hán tự" },
      { glyph: "合格", title: "合 · Hợp", reading: "ごうかく · Đỗ kỳ thi" },
      { glyph: "覚", title: "覚 · Giác", reading: "おぼえる / カク · Ghi nhớ" }
    ],
    topic: "は vs が · Thể 〜ます",
    body: '<span class="red-mark">✓ は</span> chỉ chủ đề · <span class="red-mark">が</span> nhấn mạnh chủ ngữ; chia đuôi <span class="red-mark">〜ます</span> lịch sự.'
  },
  N2: {
    question: "Câu 27/50 · N2",
    progress: 54,
    kanji: [
      { glyph: "挑", title: "挑 · Khiêu", reading: "いどむ / チョウ · Thử thách" },
      { glyph: "届", title: "届 · Giới", reading: "とどく · Chạm tới" },
      { glyph: "積", title: "積 · Tích", reading: "つむ / セキ · Tích lũy" }
    ],
    topic: "〜にもかかわらず & 〜わけにはいかない",
    body: '<span class="red-mark">✓ にもかかわらず</span> mặc dù (trang trọng) · <span class="red-mark">わけにはいかない</span> không thể làm vì lý do xã hội.'
  },
  N1: {
    question: "Câu 35/50 · N1",
    progress: 70,
    kanji: [
      { glyph: "徹", title: "徹 · Triệt", reading: "てっする · Triệt để" },
      { glyph: "極", title: "極 · Cực", reading: "きわめる / キョク · Đỉnh cao" },
      { glyph: "響", title: "響 · Hưởng", reading: "ひびく / キョウ · Vang vọng" }
    ],
    topic: "〜いかんによって & 〜を余儀なくされる",
    body: '<span class="red-mark">✓ いかんによって</span> tùy thuộc vào · <span class="red-mark">余儀なくされる</span> buộc phải làm (văn phong N1).'
  },
  JLPT: {
    question: "Mock Test · 40 Câu",
    progress: 82,
    kanji: [
      { glyph: "試", title: "試 · Thí", reading: "ためす / シ · Thi thử" },
      { glyph: "勝", title: "勝 · Thắng", reading: "かつ / ショウ · Vượt qua" },
      { glyph: "道", title: "道 · Đạo", reading: "みち / ドウ · Lộ trình" }
    ],
    topic: "Chấm điểm 合格 / 不合格 tức thì",
    body: '<span class="red-mark">✓ Bấm giờ thực tế</span> tự động chấm điểm và xem lại lời giải chi tiết từng câu offline.'
  }
};

let currentLevel = "N5";
let cardIndex = 0;

const kanjiBtn = document.getElementById("kanji-card-btn");
const kanjiGlyph = document.getElementById("kanji-glyph");
const kanjiTitle = document.getElementById("kanji-title");
const kanjiReading = document.getElementById("kanji-reading");
const dots = document.querySelectorAll(".kanji-dot");
const jlptCount = document.getElementById("jlpt-count");
const jlptFill = document.getElementById("jlpt-fill");
const senseiTopic = document.getElementById("sensei-topic");
const senseiBody = document.getElementById("sensei-body");
const levelTabs = document.querySelectorAll(".level-tab");

function renderLedgerState() {
  const data = LEVEL_DATA[currentLevel];
  const card = data.kanji[cardIndex % data.kanji.length];
  if (kanjiGlyph) kanjiGlyph.textContent = card.glyph;
  if (kanjiTitle) kanjiTitle.textContent = card.title;
  if (kanjiReading) kanjiReading.textContent = card.reading;
  if (jlptCount) jlptCount.textContent = data.question;
  if (jlptFill) jlptFill.style.width = `${data.progress}%`;
  if (senseiTopic) senseiTopic.textContent = data.topic;
  if (senseiBody) senseiBody.innerHTML = data.body;

  dots.forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === cardIndex % data.kanji.length);
  });
}

if (kanjiBtn) {
  kanjiBtn.addEventListener("click", () => {
    cardIndex = (cardIndex + 1) % 3;
    renderLedgerState();
  });
}

levelTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const level = tab.getAttribute("data-level");
    if (!level || !LEVEL_DATA[level]) return;
    currentLevel = level;
    cardIndex = 0;
    levelTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderLedgerState();
  });
});

// Subtle live countdown on JLPT Mock Exam timer (starts after initial paint settles)
const timerEl = document.getElementById("jlpt-timer");
if (timerEl) {
  let seconds = 24 * 60 + 59;
  setTimeout(() => {
    setInterval(() => {
      seconds = seconds > 0 ? seconds - 1 : 24 * 60 + 59;
      const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
      const secs = String(seconds % 60).padStart(2, "0");
      timerEl.textContent = `${mins}:${secs}`;
    }, 1000);
  }, 3000);
}
