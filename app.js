const modulesData = {
  1: {
    title: "Modul 1: Mengenal Huruf ABC", subtitle: "Klik butang untuk dengar nama abjad.",
    cards: [
      { char: "A", word: "Ayam", tip: "Nama Huruf: A", speechText: "A.. Ayam" },
      { char: "B", word: "Bola", tip: "Nama Huruf: B", speechText: "Bii.. Bola" },
      { char: "C", word: "Cawan", tip: "Nama Huruf: C", speechText: "Sii.. Cawan" }, 
      { char: "D", word: "Dadu", tip: "Nama Huruf: D", speechText: "Dii.. Dadu" },   
      { char: "G", word: "Gajah", tip: "Nama Huruf: G", speechText: "Jii.. Gajah" }   
    ], isQuiz: false, mode: "abc"
  },
  2: {
    title: "Modul 2: Suku Kata Berperingkat", subtitle: "Ayat yang pendek, realistik dan mudah faham.",
    cards: [
      { char: "ca", word: "Cari cawan kaca.", tip: "Suku kata: ca", speechText: "cheh a.. ca.. Cari cawan kaca.", choices: ["ba","ca"], correct: "ca" },
      { char: "ba", word: "Baju bapa baru.", tip: "Suku kata: ba", speechText: "beh a.. ba.. Baju bapa baru.", choices: ["ba","ca"], correct: "ba" },
      { char: "da", word: "Dadu ada dua.", tip: "Suku kata: da", speechText: "deh a.. da.. Dadu ada dua.", choices: ["da","ga"], correct: "da" },
      { char: "ga", word: "Gajah ada gading.", tip: "Suku kata: ga", speechText: "geh a.. ga.. Gajah ada gading.", choices: ["da","ga"], correct: "ga" },
      { char: "ma", word: "Ini nasi ayam.", tip: "Suku kata: ma", speechText: "meh a.. ma.. Ini nasi ayam.", choices: ["ma","ba"], correct: "ma" },
      { char: "bi", word: "Bibir Bibi merah.", tip: "Suku kata: bi", speechText: "beh i.. bi.. Bibir Bibi merah.", choices: ["bi","ci"], correct: "bi" },
      { char: "ci", word: "Cili ini pedas.", tip: "Suku kata: ci", speechText: "cheh i.. ci.. Cili ini pedas.", choices: ["bi","ci"], correct: "ci" },
      { char: "bu", word: "Kucing saya gebu.", tip: "Suku kata: bu", speechText: "beh u.. bu.. Kucing saya gebu.", choices: ["bu","gu"], correct: "bu" },
      { char: "gu", word: "Ini guli Abu.", tip: "Suku kata: gu", speechText: "geh u.. gu.. Ini guli Abu.", choices: ["bu","gu"], correct: "gu" }
    ], isQuiz: true, mode: "suku-kata"
  },
  3: {
    title: "Modul 3: Mengenal & Mengira 123", subtitle: "Kira jumlah objek berdasarkan nombor.",
    cards: [
      { char: "1", word: "Satu", tip: "Kira objek di bawah", speechText: "Satu", count: 1, emoji: "🍎" },
      { char: "2", word: "Dua", tip: "Kira objek di bawah", speechText: "Dua", count: 2, emoji: "⭐" },
      { char: "3", word: "Tiga", tip: "Kira objek di bawah", speechText: "Tiga", count: 3, emoji: "🎈" },
      { char: "5", word: "Lima", tip: "Kira objek di bawah", speechText: "Lima", count: 5, emoji: "🐱" }
    ], isQuiz: false, mode: "mengira"
  }
};

let currentModule = 1, currentCardIndex = 0, stars = 0;

function openModule(mId) { 
  currentModule = mId; currentCardIndex = 0; 
  const d = modulesData[mId]; 
  document.getElementById('lesson-title').innerText = d.title; 
  document.getElementById('lesson-subtitle').innerText = d.subtitle; 
  updateCardDisplay(); 
  document.getElementById('dashboard-view').classList.remove('active'); 
  document.getElementById('lesson-view').classList.add('active'); 
}

function showDashboard() { document.getElementById('lesson-view').classList.remove('active'); document.getElementById('dashboard-view').classList.add('active'); }

function updateCardDisplay() {
  const d = modulesData[currentModule], c = d.cards[currentCardIndex];
  document.getElementById('lesson-progress-text').innerText = `Kad ${currentCardIndex + 1} dari ${d.cards.length}`;
  document.getElementById('card-display-char').innerText = c.char;
  document.getElementById('card-display-word').innerText = c.word;
  document.getElementById('card-display-tip').innerText = c.tip;
  
  const countDiv = document.getElementById('counting-visual');
  if (d.mode === "mengira" && c.count) {
    countDiv.classList.remove('hidden');
    countDiv.innerText = c.emoji.repeat(c.count);
  } else {
    countDiv.classList.add('hidden');
  }

  const qSec = document.getElementById('quiz-section');
  if (d.isQuiz) {
    qSec.classList.remove('hidden'); const cGrid = document.getElementById('quiz-choices'); cGrid.innerHTML = '';
    c.choices.forEach(ch => { const b = document.createElement('button'); b.className = 'choice-button'; b.innerText = ch; b.onclick = () => checkAnswer(ch, c.correct, b); cGrid.appendChild(b); });
  } else { qSec.classList.add('hidden'); }
  
  document.getElementById('prev-btn').disabled = (currentCardIndex === 0);
  document.getElementById('next-btn').innerText = (currentCardIndex === d.cards.length - 1) ? "Selesai" : "Seterusnya";
}

function navigateCard(dir) { const d = modulesData[currentModule]; currentCardIndex += dir; if (currentCardIndex >= d.cards.length) { addStars(5); alert("Hebat! Selesai satu modul! 🎉 +5 Bintang diperoleh."); showDashboard(); } else if (currentCardIndex < 0) { currentCardIndex = 0; } else { updateCardDisplay(); } }

function speakCurrentCard() {
  const c = modulesData[currentModule].cards[currentCardIndex];
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); 
    const u = new SpeechSynthesisUtterance(c.speechText);
    u.lang = 'ms-MY'; 
    u.rate = 0.7;  
    u.pitch = 1.15; 
    window.speechSynthesis.speak(u);
  } else { alert("Maaf, peranti anda tidak menyokong fungsi suara automatik."); }
}

function checkAnswer(sel, corr, btn) {
  if (sel === corr) {
    btn.style.background = '#e0f6e6'; btn.style.color = '#37895d'; addStars(1);
    if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance("Betul! Bagus!"); u.lang = 'ms-MY'; window.speechSynthesis.speak(u); }
  } else { btn.style.background = '#ffe1ee'; btn.style.color = '#a55d83'; }
}

function addStars(amt) { stars += amt; document.getElementById('star-count').innerText = stars; }
