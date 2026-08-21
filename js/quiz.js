/* =========================================================
   QUIZ.JS
   Mengatur:
   - Pemuatan soal dari quiz.json
   - Navigasi antar soal & pemilihan jawaban
   - Penilaian (Benar = 20 poin, total 0-100)
   - Kategori penilaian
   - Dashboard hasil & sertifikat virtual
   ========================================================= */

(function () {

  let quizData = [];
  let quizReady = false; // baru true setelah data/quiz.json selesai dimuat
  let currentIndex = 0;
  let userAnswers = []; // array of 'A' | 'B' | 'C' | 'D' | null

  const introEl    = document.getElementById('quiz-intro');
  const questionEl = document.getElementById('quiz-question-area');
  const resultEl   = document.getElementById('quiz-result-area');

  const btnStart = document.getElementById('btn-start-quiz');
  const btnPrev  = document.getElementById('btn-prev-question');
  const btnNext  = document.getElementById('btn-next-question');
  const btnRestart = document.getElementById('btn-restart-quiz');

  // ---------------------------------------------------------
  // LOAD QUIZ DATA
  // Tombol "Mulai Quiz" dinonaktifkan sampai data/quiz.json selesai
  // dimuat, supaya tidak ada celah waktu di mana pengunjung bisa klik
  // duluan dan renderQuestion() error karena quizData masih kosong.
  // ---------------------------------------------------------
  if (btnStart) {
    btnStart.disabled = true;
    btnStart.textContent = 'Memuat soal...';
  }

  fetch('data/quiz.json')
    .then(res => res.json())
    .then(json => {
      quizData = json.quiz;
      userAnswers = new Array(quizData.length).fill(null);
      quizReady = true;
      if (btnStart) {
        btnStart.disabled = false;
        btnStart.textContent = 'Mulai Quiz';
      }
    })
    .catch(err => {
      console.error('Gagal memuat quiz.json:', err);
      if (btnStart) btnStart.textContent = 'Gagal memuat soal — refresh halaman';
    });

  // ---------------------------------------------------------
  // START QUIZ
  // ---------------------------------------------------------
  btnStart.addEventListener('click', () => {
    if (!quizReady || quizData.length === 0) return;

    const nameInput = document.getElementById('visitor-name').value.trim();
    const visitorName = nameInput || 'Pengunjung';
    localStorage.setItem('museum_visitor_name', visitorName);

    introEl.style.display = 'none';
    questionEl.style.display = 'block';
    currentIndex = 0;
    renderQuestion();
  });

  // ---------------------------------------------------------
  // RENDER SOAL SAAT INI
  // ---------------------------------------------------------
  function renderQuestion() {
    const q = quizData[currentIndex];
    const total = quizData.length;

    document.getElementById('quiz-step-label').textContent = `Soal ${currentIndex + 1} dari ${total}`;
    document.getElementById('quiz-progress-fill').style.width = `${((currentIndex) / total) * 100}%`;
    document.getElementById('quiz-question-text').textContent = `${currentIndex + 1}. ${q.soal}`;

    const optionsContainer = document.getElementById('quiz-options-container');
    optionsContainer.innerHTML = '';

    Object.entries(q.pilihan).forEach(([key, value]) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = `${key}. ${value}`;
      btn.dataset.key = key;

      if (userAnswers[currentIndex] === key) {
        btn.classList.add('selected');
      }

      btn.addEventListener('click', () => selectAnswer(key));
      optionsContainer.appendChild(btn);
    });

    // Navigasi
    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = userAnswers[currentIndex] === null;
    btnNext.textContent = (currentIndex === total - 1) ? 'Lihat Hasil →' : 'Selanjutnya →';
  }

  // ---------------------------------------------------------
  // PILIH JAWABAN
  // ---------------------------------------------------------
  function selectAnswer(key) {
    userAnswers[currentIndex] = key;

    document.querySelectorAll('.quiz-option').forEach(opt => {
      opt.classList.toggle('selected', opt.dataset.key === key);
    });

    btnNext.disabled = false;
  }

  // ---------------------------------------------------------
  // NAVIGASI SOAL
  // ---------------------------------------------------------
  btnPrev.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  btnNext.addEventListener('click', () => {
    if (currentIndex < quizData.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      showResult();
    }
  });

  // ---------------------------------------------------------
  // PENILAIAN & DASHBOARD HASIL
  // ---------------------------------------------------------
  function showResult() {
    questionEl.style.display = 'none';
    resultEl.style.display = 'block';

    // Hitung skor: Benar = 20 poin
    let correctCount = 0;
    quizData.forEach((q, idx) => {
      if (userAnswers[idx] === q.jawaban) correctCount++;
    });
    const score = correctCount * 20;

    // Kategori penilaian
    let category = '';
    let categoryClass = '';
    if (score <= 40) {
      category = 'Kurang'; categoryClass = 'cat-kurang';
    } else if (score <= 60) {
      category = 'Cukup'; categoryClass = 'cat-cukup';
    } else if (score <= 80) {
      category = 'Baik'; categoryClass = 'cat-baik';
    } else {
      category = 'Sangat Baik'; categoryClass = 'cat-sangatbaik';
    }

    // Data progres dari museum (artefak dikunjungi)
    const visitedCount = parseInt(localStorage.getItem('museum_visited_count') || '0', 10);
    const totalArtifacts = 10;
    const completionPct = Math.round(((visitedCount / totalArtifacts) * 0.5 + (score / 100) * 0.5) * 100);

    const visitorName = localStorage.getItem('museum_visitor_name') || 'Pengunjung';

    // Render ke DOM
    document.getElementById('result-score').textContent = score;
    const catEl = document.getElementById('result-category');
    catEl.textContent = category;
    catEl.className = `result-category ${categoryClass}`;

    document.getElementById('result-visitor-name').textContent = visitorName;
    document.getElementById('result-artifacts-visited').textContent = `${visitedCount} / ${totalArtifacts}`;
    document.getElementById('result-quiz-score').textContent = `${score} / 100`;
    document.getElementById('result-completion').textContent = `${completionPct}%`;

    // Sertifikat
    document.getElementById('cert-visitor-name').textContent = visitorName;
    document.getElementById('cert-score').textContent = score;

    document.getElementById('quiz-progress-fill').style.width = '100%';
  }

  // ---------------------------------------------------------
  // ULANGI QUIZ
  // ---------------------------------------------------------
  btnRestart.addEventListener('click', () => {
    userAnswers = new Array(quizData.length).fill(null);
    currentIndex = 0;

    resultEl.style.display = 'none';
    introEl.style.display = 'block';
    document.getElementById('quiz-progress-fill').style.width = '0%';
  });

})();

/* ── Tampilkan data game di dashboard hasil ── */
(function patchResult() {
  const orig = document.getElementById('btn-next-question');
  if (!orig) return;
  // Inject XP & waktu ke result setelah showResult dipanggil
  const observer = new MutationObserver(() => {
    const resultArea = document.getElementById('quiz-result-area');
    if (!resultArea || resultArea.style.display === 'none') return;

    const xp   = localStorage.getItem('museum_xp') || '0';
    const secs = parseInt(localStorage.getItem('museum_time') || '0');
    const m    = Math.floor(secs/60).toString().padStart(2,'0');
    const s    = (secs%60).toString().padStart(2,'0');

    // Tambah row XP jika belum ada
    const statsGrid = resultArea.querySelector('.result-stats');
    if (statsGrid && !statsGrid.querySelector('#extra-stats')) {
      const extra = document.createElement('div');
      extra.id = 'extra-stats';
      extra.style = 'grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;';
      extra.innerHTML = `
        <div class="result-stat-item">
          <div class="label">⭐ Total XP Museum</div>
          <div class="value" style="color:#F59E0B;">${xp} / 300 XP</div>
        </div>
        <div class="result-stat-item">
          <div class="label">⏱️ Waktu Kunjungan</div>
          <div class="value">${m}:${s}</div>
        </div>
      `;
      statsGrid.appendChild(extra);
    }
  });
  observer.observe(document.body, { childList:true, subtree:true, attributes:true });
})();
