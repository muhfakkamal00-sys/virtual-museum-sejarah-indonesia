/* =========================================================
   MUSEUM.JS v5 — Fix posisi artefak, minimap, navigasi
   =========================================================
   Layout museum (tampak atas, satuan unit A-Frame):

   KERAJAAN          KEMERDEKAAN
   x: -32..-2        x: 2..32
   z: -28..-3        z: -28..-3

        LOBBY  x:-20..20  z:-3..16
        BUDAYA x:-20..20  z:20..38

   Kamera spawn: (0, 0, 10) → tengah Lobby menghadap ke depan
   Artefak Kerajaan  → x: -8..-28,  z: -8..-22
   Artefak Merdeka   → x:  8.. 28,  z: -8..-22
   Artefak Budaya    → x:-12..12,   z: 25..34
   ========================================================= */

(function () {

  const ARTIFACTS_DATA = [
    {
      id:"artefak-01", nama:"Keris Mpu Gandring", tahun:"1222 M",
      asal:"Kerajaan Singasari, Jawa Timur", kategori:"Senjata Pusaka", ikon:"⚔️", warna:"#7C3AED",
      posisi:{x:-8, z:2},
      imgUrl:"https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=500&q=80",
      deskripsi:"Keris Mpu Gandring adalah senjata pusaka legendaris dari Kerajaan Singasari. Dibuat oleh Mpu Gandring atas permintaan Ken Arok, namun sebelum selesai Ken Arok membunuh sang empu dan mencuri kerisnya. Kutukan empu menyebabkan keris ini terus meminta korban dari tiap pemiliknya.",
      funfact:"Keris ini konon membunuh 7 orang berturut-turut — termasuk Ken Arok sendiri!",
      trivia:{soal:"Ken Arok mendirikan kerajaan apa setelah menggunakan Keris Mpu Gandring?",opsi:["Majapahit","Singasari","Sriwijaya","Demak"],jawaban:1}
    },
    {
      id:"artefak-02", nama:"Prasasti Ciaruteun", tahun:"Abad ke-5 M",
      asal:"Bogor, Jawa Barat", kategori:"Prasasti", ikon:"📜", warna:"#92400E",
      posisi:{x:8, z:2},
      imgUrl:"https://images.unsplash.com/photo-1570296436200-ee3e6de40d9a?w=500&q=80",
      deskripsi:"Prasasti Ciaruteun ditemukan di tepi Sungai Ciaruteun, Bogor. Ditulis dalam aksara Pallawa dan bahasa Sanskerta, memuji Raja Purnawarman dari Kerajaan Tarumanagara. Terdapat ukiran tapak kaki gajah yang dipercaya sebagai kendaraan sang raja.",
      funfact:"Prasasti ini memiliki ukiran tapak kaki gajah Raja Purnawarman yang disamakan dengan kaki Dewa Wisnu!",
      trivia:{soal:"Kerajaan mana yang meninggalkan Prasasti Ciaruteun?",opsi:["Majapahit","Sriwijaya","Tarumanagara","Mataram"],jawaban:2}
    },
    {
      id:"artefak-03", nama:"Candi Borobudur", tahun:"Abad ke-8 M",
      asal:"Magelang, Jawa Tengah", kategori:"Bangunan Bersejarah", ikon:"🏯", warna:"#2563EB",
      posisi:{x:-18, z:-12},
      imgUrl:"https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=500&q=80",
      deskripsi:"Borobudur adalah candi Buddha terbesar di dunia, dibangun Dinasti Syailendra sekitar tahun 800 M. Memiliki 2.672 panel relief dan 504 arca Buddha. Sempat terlupakan berabad-abad, ditemukan kembali oleh Thomas Stamford Raffles tahun 1814.",
      funfact:"Panel relief Borobudur jika disusun berurutan membentang sejauh 6 kilometer!",
      trivia:{soal:"Siapa yang menemukan kembali Candi Borobudur pada tahun 1814?",opsi:["Daendels","Herman Muntasir","Thomas Raffles","Jan Pieterszoon"],jawaban:2}
    },
    {
      id:"artefak-04", nama:"Candi Prambanan", tahun:"Abad ke-9 M",
      asal:"Yogyakarta", kategori:"Bangunan Bersejarah", ikon:"🛕", warna:"#1D4ED8",
      posisi:{x:-10, z:-20},
      imgUrl:"https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=500&q=80",
      deskripsi:"Candi Prambanan adalah kompleks candi Hindu terbesar di Indonesia. Dipersembahkan untuk Trimurti: Brahma, Wisnu, dan Siwa. Terdiri dari 240 candi dengan tiga candi utama setinggi 47 meter. Menurut legenda, dibangun dalam semalam oleh Bandung Bondowoso.",
      funfact:"Menurut legenda, Candi Prambanan dibangun dalam SATU MALAM oleh Bandung Bondowoso untuk melamar Roro Jonggrang!",
      trivia:{soal:"Candi Prambanan dipersembahkan untuk tiga dewa yang disebut?",opsi:["Trimurti","Trisula","Trikaya","Tripitaka"],jawaban:0}
    },
    {
      id:"artefak-05", nama:"Naskah Sumpah Pemuda", tahun:"28 Oktober 1928",
      asal:"Batavia (Jakarta)", kategori:"Dokumen Sejarah", ikon:"📋", warna:"#0EA5E9",
      posisi:{x:-4, z:8},
      imgUrl:"https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&q=80",
      deskripsi:"Sumpah Pemuda lahir dari Kongres Pemuda II yang dihadiri pemuda dari berbagai daerah. Tiga ikrar: satu nusa, satu bangsa, satu bahasa Indonesia. Momen ini juga menjadi pertama kalinya lagu Indonesia Raya dikumandangkan oleh W.R. Supratman.",
      funfact:"Lagu Indonesia Raya pertama kali dimainkan W.R. Supratman dengan biola di Kongres Pemuda II ini!",
      trivia:{soal:"Siapa pencipta lagu Indonesia Raya yang pertama dikumandangkan saat Sumpah Pemuda?",opsi:["Ismail Marzuki","W.R. Supratman","Kusbini","C. Simanjuntak"],jawaban:1}
    },
    {
      id:"artefak-06", nama:"Teks Proklamasi", tahun:"17 Agustus 1945",
      asal:"Jakarta", kategori:"Dokumen Sejarah", ikon:"📄", warna:"#0F766E",
      posisi:{x:4, z:8},
      imgUrl:"https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=500&q=80",
      deskripsi:"Teks Proklamasi merupakan pernyataan resmi kemerdekaan Indonesia. Naskah aslinya ditulis tangan Soekarno pada dini hari 17 Agustus 1945 di rumah Laksamana Maeda. Diketik ulang Sayuti Melik lalu dibacakan pukul 10.00 WIB di Jl. Pegangsaan Timur 56.",
      funfact:"Naskah asli tulisan tangan Soekarno sempat dibuang ke tempat sampah, diselamatkan oleh wartawan BM Diah!",
      trivia:{soal:"Di rumah siapa teks Proklamasi dirumuskan sebelum 17 Agustus 1945?",opsi:["Soekarno","Mohammad Hatta","Laksamana Maeda","Ahmad Soebardjo"],jawaban:2}
    },
    {
      id:"artefak-07", nama:"Bendera Pusaka", tahun:"17 Agustus 1945",
      asal:"Jakarta", kategori:"Benda Bersejarah", ikon:"🚩", warna:"#DC2626",
      posisi:{x:18, z:-12},
      imgUrl:"https://images.unsplash.com/photo-1520637836993-5c8b5cf4d8b3?w=500&q=80",
      deskripsi:"Bendera Pusaka Merah Putih dijahit oleh Fatmawati, istri Soekarno, dari kain wool. Dikibarkan pertama kali oleh Latief Hendraningrat dan S. Suhud saat Proklamasi. Bendera asli kini disimpan di Istana Merdeka karena sudah sangat rapuh.",
      funfact:"Bendera Pusaka asli tidak lagi dikibarkan sejak 1969 karena terlalu rapuh. Yang dikibarkan sekarang adalah replika!",
      trivia:{soal:"Siapa yang menjahit Bendera Pusaka Merah Putih?",opsi:["Cut Nyak Dien","Fatmawati","Kartini","Dewi Sartika"],jawaban:1}
    },
    {
      id:"artefak-08", nama:"Batik Indonesia", tahun:"Warisan turun-temurun",
      asal:"Jawa (Yogyakarta, Solo, Pekalongan)", kategori:"Warisan Budaya", ikon:"🎨", warna:"#16A34A",
      posisi:{x:-12, z:25},
      imgUrl:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
      deskripsi:"Batik dibuat dengan teknik perintang warna menggunakan malam (lilin panas). Indonesia memiliki lebih dari 5.000 motif batik dengan makna filosofis berbeda. Batik Parang = kekuatan, Kawung = kesucian, Mega Mendung = kesabaran.",
      funfact:"Indonesia punya lebih dari 5.000 motif batik yang tercatat! UNESCO mengakuinya sebagai Warisan Dunia tahun 2009.",
      trivia:{soal:"Motif batik apa yang berasal dari Cirebon dan bermakna kesabaran?",opsi:["Parang","Kawung","Mega Mendung","Truntum"],jawaban:2}
    },
    {
      id:"artefak-09", nama:"Wayang Kulit", tahun:"Warisan turun-temurun",
      asal:"Jawa", kategori:"Warisan Budaya", ikon:"🎭", warna:"#B45309",
      posisi:{x:0, z:28},
      imgUrl:"https://images.unsplash.com/photo-1604999333679-b86d54738315?w=500&q=80",
      deskripsi:"Wayang kulit dimainkan dalang dengan iringan gamelan. Satu pertunjukan wayang semalam suntuk bisa berlangsung 6–9 jam! Dalang harus menguasai ratusan karakter, suara, dan cerita. Diakui UNESCO sebagai Warisan Budaya Dunia tahun 2003.",
      funfact:"Seorang dalang harus menghafal lebih dari 200 karakter dengan suara dan kepribadian berbeda!",
      trivia:{soal:"Tahun berapa UNESCO mengakui Wayang sebagai Warisan Budaya Dunia?",opsi:["1999","2003","2009","2015"],jawaban:1}
    },
    {
      id:"artefak-10", nama:"Rumah Tongkonan", tahun:"Warisan turun-temurun",
      asal:"Toraja, Sulawesi Selatan", kategori:"Arsitektur Tradisional", ikon:"🏠", warna:"#D97706",
      posisi:{x:12, z:25},
      imgUrl:"https://images.unsplash.com/photo-1555899434-94d1368aa7ae?w=500&q=80",
      deskripsi:"Tongkonan adalah rumah adat Toraja dengan atap melengkung dramatis menyerupai perahu. Nenek moyang Toraja dipercaya datang dari utara menggunakan perahu. Tongkonan hanya boleh dibangun keluarga bangsawan dan prosesnya melibatkan seluruh komunitas.",
      funfact:"Upacara pemakaman di Toraja bisa menyembelih ratusan kerbau! Semakin banyak kerbau, semakin tinggi status sosialnya.",
      trivia:{soal:"Apa yang dilambangkan atap Tongkonan yang menyerupai perahu?",opsi:["Kekayaan keluarga","Asal-usul dari laut","Hubungan dengan alam","Perlindungan dewa"],jawaban:1}
    }
  ];

  /* ── GAME STATE ── */
  const state = {
    xp: 0, maxXp: 300,
    visited: new Set(),
    clicked: new Set(),
    triviaAnswered: new Set(),
    startTime: null
  };

  const ROOMS = [
    {name:'🏛️ Lobby',                       xMin:-20,xMax:20, zMin:-3, zMax:16},
    {name:'👑 Ruang Kerajaan Nusantara',     xMin:-32,xMax:-2, zMin:-28,zMax:-3},
    {name:'🇮🇩 Ruang Kemerdekaan Indonesia', xMin:2,  xMax:32, zMin:-28,zMax:-3},
    {name:'🎭 Ruang Budaya Tradisional',     xMin:-20,xMax:20, zMin:20, zMax:38}
  ];

  /* minimap world bounds */
  const MAP = {wx:70,wz:72,ox:35,oz:30};

  /* ── ENTRY ──
     Kalau pengunjung keluar ke menu utama lalu klik "Mulai Jelajah Museum"
     lagi, event 'museum:enter' terpicu SEKALI LAGI tanpa reload halaman.
     Tanpa penjaga ini, init() akan jalan dobel: artefak & badge tersebar
     ganda, dan setInterval (timer/minimap/proximity) menumpuk terus tiap
     kali keluar-masuk. Karena progres & scene sudah persisten di sesi
     yang sama, cukup setup sekali saja — kunjungan berikutnya tinggal
     melanjutkan yang sudah berjalan. */
  let initialized = false;
  document.addEventListener('museum:enter', () => {
    if (initialized) return;
    const scene = document.getElementById('museum-aframe-scene');
    if (scene.hasLoaded) init();
    else scene.addEventListener('loaded', init, {once:true});
  });

  function init() {
    initialized = true;
    buildBadges();
    restoreProgress();
    preloadAndSpawn();
    startRoomTracker();
    startProximityTracker();
    startMinimap();
    startTimer();
    setupVR();
    setupClickFallback();
  }

  /* ── RESTORE PROGRESS (localStorage) ──
     markVisited/openModal/trivia sudah menyimpan progres ke localStorage,
     tapi state di memori (state.visited/clicked/triviaAnswered/xp) selalu
     mulai kosong lagi tiap reload. Fungsi ini membaca balik apa yang sudah
     tersimpan supaya badge, minimap, dan XP bar tidak "lupa" progres lama. */
  function restoreProgress() {
    try {
      const savedVisited = JSON.parse(localStorage.getItem('museum_visited_ids') || '[]');
      savedVisited.forEach(id => {
        if (!ARTIFACTS_DATA.some(a => a.id === id)) return;
        state.visited.add(id);
        const badge = document.getElementById(`badge-${id}`);
        if (badge) badge.classList.add('unlocked');
      });

      const savedClicked = JSON.parse(localStorage.getItem('museum_clicked_ids') || '[]');
      savedClicked.forEach(id => state.clicked.add(id));

      const savedTrivia = JSON.parse(localStorage.getItem('museum_trivia_answered') || '[]');
      savedTrivia.forEach(id => state.triviaAnswered.add(id));

      const savedXp = parseInt(localStorage.getItem('museum_xp') || '0', 10);
      if (savedXp > 0) {
        state.xp = Math.min(savedXp, state.maxXp);
        const fill = document.getElementById('xp-fill');
        const val  = document.getElementById('xp-val');
        if (fill) fill.style.width = (state.xp / state.maxXp * 100) + '%';
        if (val)  val.textContent  = `${state.xp} / ${state.maxXp}`;
        // Jangan tampilkan ulang toast milestone yang sudah pernah dilihat
        if (state.xp >= 10)  state._m10  = 1;
        if (state.xp >= 150) state._m150 = 1;
        if (state.xp >= 300) state._m300 = 1;
      }

      const visitedEl = document.getElementById('visited-count');
      if (visitedEl) visitedEl.textContent = state.visited.size;

      if (state.visited.size >= ARTIFACTS_DATA.length) {
        const wrap = document.getElementById('quiz-trigger-wrapper');
        if (wrap) wrap.style.display = 'block';
      }
    } catch (e) {
      console.warn('Gagal memuat progres tersimpan:', e);
    }
  }

  /* ── CLICK FALLBACK (works on file://) ──
     Saat klik mouse, cari artefak yang paling dekat DAN
     dalam cone pandang 20° di depan kamera → buka modal-nya.
     Tidak bergantung raycaster A-Frame sama sekali. */
  function setupClickFallback() {
    document.addEventListener('click', (e) => {
      // Abaikan klik di UI / modal
      if (e.target.closest('.custom-modal-overlay')) return;
      if (e.target.closest('#museum-ui-layer'))      return;
      if (e.target.tagName === 'BUTTON')             return;

      if (document.querySelector('.custom-modal-overlay.active')) return;

      const cam = document.getElementById('mainCamera');
      const rig = document.getElementById('cameraRig');
      if (!cam || !rig) return;

      // Posisi kamera di dunia
      const camPos  = new THREE.Vector3();
      const camQuat = new THREE.Quaternion();
      cam.object3D.getWorldPosition(camPos);
      cam.object3D.getWorldQuaternion(camQuat);

      // Arah pandang kamera (forward = -Z local → world)
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camQuat);

      let best = null, bestScore = -1;

      ARTIFACTS_DATA.forEach(a => {
        const aPos = new THREE.Vector3(a.posisi.x, 2.0, a.posisi.z);
        const toA  = aPos.clone().sub(camPos);
        const dist = toA.length();
        if (dist > 14) return; // terlalu jauh

        const angleDeg = THREE.MathUtils.radToDeg(forward.angleTo(toA.normalize()));
        if (angleDeg < 22) { // dalam cone pandang
          const score = (22 - angleDeg) / (dist + 0.5);
          if (score > bestScore) { bestScore = score; best = a; }
        }
      });

      if (best) openModal(best);
    });
  }

  /* ── BADGES ── */
  function buildBadges() {
    const row = document.getElementById('badge-row');
    if (!row) return;
    ARTIFACTS_DATA.forEach(a => {
      const d = document.createElement('div');
      d.className = 'badge-item'; d.id = `badge-${a.id}`;
      d.textContent = a.ikon; d.title = a.nama;
      row.appendChild(d);
    });
  }

  /* ── XP ── */
  function addXP(n, msg) {
    state.xp = Math.min(state.xp + n, state.maxXp);
    const fill = document.getElementById('xp-fill');
    const val  = document.getElementById('xp-val');
    if (fill) fill.style.width = (state.xp/state.maxXp*100)+'%';
    if (val)  val.textContent  = `${state.xp} / ${state.maxXp}`;
    localStorage.setItem('museum_xp', state.xp);
    if (msg) showToast(`+${n} XP — ${msg}`);
    // milestones
    if (state.xp >= 10  && !state._m10)  { state._m10=1;  setTimeout(()=>showToast('🌟 Achievement: Penjelajah Pertama!',3000),500); }
    if (state.xp >= 150 && !state._m150) { state._m150=1; setTimeout(()=>showToast('🔥 Achievement: Setengah Jalan!',3000),500); }
    if (state.xp >= 300 && !state._m300) { state._m300=1; setTimeout(()=>showToast('🏆 Achievement: Kolektor Sejati!',4000),500); }
  }

  function showToast(msg, dur=2200) {
    const t = document.getElementById('achievement-toast');
    if (!t) return;
    t.textContent = msg; t.style.display = 'block';
    clearTimeout(t._to);
    t._to = setTimeout(()=>{ t.style.display='none'; }, dur);
  }

  /* ── TIMER ── */
  function startTimer() {
    state.startTime = Date.now();
    const el = document.getElementById('timer-val');
    setInterval(() => {
      const s = Math.floor((Date.now()-state.startTime)/1000);
      const m = Math.floor(s/60).toString().padStart(2,'0');
      const sc = (s%60).toString().padStart(2,'0');
      if (el) el.textContent = `${m}:${sc}`;
      localStorage.setItem('museum_time', s);
    }, 1000);
  }

  /* ── SPAWN ──
     Urutan sumber gambar per artefak: file lokal (assets/images/{id}.jpg)
     → kalau tidak ada/gagal, coba imgUrl online → kalau itu juga gagal
     (mis. link Unsplash sudah mati / 404), pakai fallback kotak warna+ikon
     yang sudah ada di spawnOne(). Sebelumnya kode langsung asumsikan
     imgUrl online SELALU berhasil dimuat, jadi kalau linknya mati,
     artefak jadi tekstur kosong dan browser melempar error WebGL
     "texImage2D: no video" alih-alih jatuh ke fallback. */
  function probeImage(src, cb) {
    if (!src) { cb(false); return; }
    const img = new Image();
    img.onload  = () => cb(true);
    img.onerror = () => cb(false);
    img.src = src;
  }

  function preloadAndSpawn() {
    let done = 0;
    const resolved = {}; // a.id -> src final yang terbukti bisa dimuat, atau null

    const finish = () => { if (++done === ARTIFACTS_DATA.length) spawnAll(resolved); };

    ARTIFACTS_DATA.forEach(a => {
      const localSrc = `assets/images/${a.id}.jpg`;
      probeImage(localSrc, (localOk) => {
        if (localOk) { resolved[a.id] = localSrc; finish(); return; }
        // Lokal tidak ada → coba imgUrl online sebagai cadangan
        probeImage(a.imgUrl, (onlineOk) => {
          resolved[a.id] = onlineOk ? a.imgUrl : null; // null = pakai fallback kotak+ikon
          finish();
        });
      });
    });
  }

  function spawnAll(resolved) {
    const c = document.getElementById('artifacts-container');
    ARTIFACTS_DATA.forEach(a => spawnOne(c, a, resolved[a.id]));
  }

  function spawnOne(container, a, imgSrc) {
    const hasImg = !!imgSrc;
    const wrap = document.createElement('a-entity');
    wrap.setAttribute('id', a.id);
    wrap.setAttribute('position', `${a.posisi.x} 0 ${a.posisi.z}`);

    /* pedestal base */
    const base = document.createElement('a-cylinder');
    base.setAttribute('radius','0.85'); base.setAttribute('height','0.1');
    base.setAttribute('position','0 0.05 0'); base.setAttribute('color',a.warna);
    base.setAttribute('material','roughness:0.5');

    /* pedestal body */
    const ped = document.createElement('a-cylinder');
    ped.setAttribute('radius','0.6'); ped.setAttribute('height','1.0');
    ped.setAttribute('position','0 0.6 0'); ped.setAttribute('color','#E2E8F0');
    ped.setAttribute('material','roughness:0.6');

    /* glow ring */
    const ring = document.createElement('a-torus');
    ring.setAttribute('radius','0.65'); ring.setAttribute('radius-tubular','0.04');
    ring.setAttribute('position','0 1.1 0'); ring.setAttribute('rotation','90 0 0');
    ring.setAttribute('color',a.warna); ring.setAttribute('material','shader:flat;opacity:0.6');
    ring.setAttribute('animation__r','property:material.opacity;to:0.1;dir:alternate;loop:true;dur:1400');

    /* artefak utama */
    if (hasImg) {
      const frame = document.createElement('a-box');
      frame.setAttribute('width','2.1'); frame.setAttribute('height','2.1');
      frame.setAttribute('depth','0.12'); frame.setAttribute('position','0 2.15 0');
      frame.setAttribute('color',a.warna);

      const plane = document.createElement('a-plane');
      plane.setAttribute('class','clickable');
      plane.setAttribute('width','1.9'); plane.setAttribute('height','1.9');
      plane.setAttribute('position','0 2.15 0.07');
      plane.setAttribute('material',`src:url(${imgSrc});shader:flat;crossOrigin:anonymous`);
      plane.setAttribute('animation__h','property:scale;to:1.06 1.06 1.06;dir:alternate;loop:true;dur:2200;easing:easeInOutSine');
      plane.dataset.artifactId = a.id;
      plane.addEventListener('click', ()=>openModal(a));
      wrap.appendChild(frame); wrap.appendChild(plane);
    } else {
      const box = document.createElement('a-box');
      box.setAttribute('class','clickable');
      box.setAttribute('width','1.1'); box.setAttribute('height','1.4');
      box.setAttribute('depth','1.0'); box.setAttribute('position','0 1.8 0');
      box.setAttribute('color',a.warna);
      box.setAttribute('animation__h','property:position;to:0 1.95 0;dir:alternate;loop:true;dur:1800;easing:easeInOutSine');
      box.dataset.artifactId = a.id;
      box.addEventListener('click', ()=>openModal(a));

      const ikon = document.createElement('a-text');
      ikon.setAttribute('value',a.ikon); ikon.setAttribute('align','center');
      ikon.setAttribute('width','3'); ikon.setAttribute('position','0 1.8 0.52');
      wrap.appendChild(box); wrap.appendChild(ikon);
    }

    /* label nama floating */
    const labelY = hasImg ? 3.45 : 2.75;
    const grp = document.createElement('a-entity');
    grp.setAttribute('position',`0 ${labelY} 0`);
    grp.setAttribute('look-at','[camera]');

    const bg = document.createElement('a-plane');
    bg.setAttribute('width','3'); bg.setAttribute('height','0.55');
    bg.setAttribute('color','#0F172A'); bg.setAttribute('material','opacity:0.9;shader:flat');

    const txt = document.createElement('a-text');
    txt.setAttribute('value',a.nama); txt.setAttribute('align','center');
    txt.setAttribute('color','#FFFFFF'); txt.setAttribute('width','2.8');
    txt.setAttribute('wrap-count','20'); txt.setAttribute('position','0 0 0.01');

    grp.appendChild(bg); grp.appendChild(txt);
    wrap.appendChild(base); wrap.appendChild(ped);
    wrap.appendChild(ring); wrap.appendChild(grp);
    container.appendChild(wrap);
  }

  /* ── MODAL DETAIL ── */
  function openModal(a) {
    if (!state.clicked.has(a.id)) {
      state.clicked.add(a.id);
      localStorage.setItem('museum_clicked_ids', JSON.stringify([...state.clicked]));
      addXP(20, `Eksplorasi: ${a.nama}`);
    }
    markVisited(a.id);

    const modal   = document.getElementById('modal-artefak');
    const content = document.getElementById('modal-artefak-content');
    const answered = state.triviaAnswered.has(a.id);
    const ph = `https://placehold.co/500x220/${a.warna.replace('#','')}/FFFFFF?text=${encodeURIComponent(a.ikon+' '+a.nama)}`;

    content.innerHTML = `
      <button class="custom-modal-close" id="cls-btn">&times;</button>

      <img src="assets/images/${a.id}.jpg" alt="${a.nama}"
           onerror="this.onerror=function(){this.onerror=null;this.src='${ph}';};this.src='${a.imgUrl}';"
           style="width:100%;border-radius:10px;margin-bottom:0.8rem;max-height:200px;object-fit:cover;background:#1E293B;">

      <h2 style="color:#0F172A;font-size:1.2rem;margin-bottom:0.3rem;">${a.ikon} ${a.nama}</h2>

      <div class="modal-meta" style="margin:0.4rem 0 0.75rem;">
        <span>📅 ${a.tahun}</span>
        <span>📍 ${a.asal}</span>
        <span>🏷️ ${a.kategori}</span>
      </div>

      <p style="color:#334155;line-height:1.75;font-size:0.92rem;margin-bottom:0.8rem;">${a.deskripsi}</p>

      <div style="background:#FFF7ED;border-left:4px solid #F59E0B;border-radius:8px;
                  padding:0.65rem 0.9rem;margin-bottom:0.9rem;">
        <b style="color:#B45309;font-size:0.85rem;">💡 Fun Fact</b><br>
        <span style="color:#78350F;font-size:0.88rem;">${a.funfact}</span>
      </div>

      <div style="background:#EFF6FF;border:2px solid #2563EB;border-radius:10px;
                  padding:0.8rem;margin-bottom:0.8rem;">
        <p style="font-weight:700;color:#1E40AF;margin-bottom:0.5rem;font-size:0.9rem;">
          🎯 Trivia Cepat
          ${answered
            ? '<span style="color:#16A34A;font-size:0.8rem;"> ✓ Sudah dijawab</span>'
            : '<span style="color:#F59E0B;font-size:0.8rem;"> +5 XP Bonus!</span>'}
        </p>
        <p style="color:#1E3A8A;font-size:0.88rem;margin-bottom:0.6rem;">${a.trivia.soal}</p>
        <div id="trivia-opts" style="display:grid;grid-template-columns:1fr 1fr;gap:0.35rem;">
          ${a.trivia.opsi.map((o,i)=>`
            <button class="trivia-opt" data-idx="${i}"
              style="background:${answered&&i===a.trivia.jawaban?'#DCFCE7':'#fff'};
                     border:2px solid ${answered&&i===a.trivia.jawaban?'#16A34A':'#CBD5E1'};
                     border-radius:7px;padding:0.4rem 0.5rem;font-size:0.82rem;
                     cursor:${answered?'default':'pointer'};color:#0F172A;text-align:left;"
              ${answered?'disabled':''}>
              ${['A','B','C','D'][i]}. ${o}
            </button>`).join('')}
        </div>
        <div id="trivia-result" style="margin-top:0.45rem;font-size:0.85rem;min-height:1.2em;"></div>
      </div>

      <button class="modal-footer-btn" id="cls-btn2">Tutup</button>
    `;

    content.querySelector('#cls-btn').onclick  = ()=>window.MuseumApp.closeModal(modal);
    content.querySelector('#cls-btn2').onclick = ()=>window.MuseumApp.closeModal(modal);
    modal.onclick = e=>{ if(e.target===modal) window.MuseumApp.closeModal(modal); };

    if (!answered) {
      content.querySelectorAll('.trivia-opt').forEach(btn=>{
        btn.addEventListener('click', ()=>{
          const idx = parseInt(btn.dataset.idx);
          const ok  = idx === a.trivia.jawaban;
          state.triviaAnswered.add(a.id);
          localStorage.setItem('museum_trivia_answered', JSON.stringify([...state.triviaAnswered]));
          content.querySelectorAll('.trivia-opt').forEach((b,i)=>{
            b.disabled = true;
            if (i===a.trivia.jawaban) { b.style.background='#DCFCE7'; b.style.borderColor='#16A34A'; }
            else if (i===idx&&!ok)    { b.style.background='#FEE2E2'; b.style.borderColor='#DC2626'; }
          });
          const res = content.querySelector('#trivia-result');
          if (ok) { res.innerHTML='<span style="color:#16A34A;font-weight:700;">✅ Benar! +5 XP!</span>'; addXP(5,'Trivia benar!'); }
          else    { res.innerHTML=`<span style="color:#DC2626;font-weight:700;">❌ Jawaban: ${a.trivia.opsi[a.trivia.jawaban]}</span>`; }
        });
      });
    }

    window.MuseumApp.openModal(modal);
  }

  /* ── MARK VISITED ── */
  function markVisited(id) {
    if (state.visited.has(id)) return;
    state.visited.add(id);
    addXP(10, null);

    const badge = document.getElementById(`badge-${id}`);
    if (badge) badge.classList.add('unlocked');

    const el = document.getElementById('visited-count');
    if (el) el.textContent = state.visited.size;
    localStorage.setItem('museum_visited_count', state.visited.size);
    localStorage.setItem('museum_visited_ids', JSON.stringify([...state.visited]));

    if (state.visited.size >= ARTIFACTS_DATA.length) {
      document.getElementById('quiz-trigger-wrapper').style.display = 'block';
      showToast('🎉 Semua artefak dikunjungi! Quiz terbuka!', 4000);
    }
  }

  /* ── PROXIMITY (jarak ke artefak & video screen) ── */
  function startProximityTracker() {
    const rig = document.getElementById('cameraRig');
    const videos = [
      {id:'video-screen-kerajaan',    p:{x:-17,z:-27}},
      {id:'video-screen-kemerdekaan', p:{x:17, z:-27}},
      {id:'video-screen-budaya',      p:{x:0,  z:37}}
    ];
    setInterval(()=>{
      if (!rig) return;
      const cam = rig.getAttribute('position');
      ARTIFACTS_DATA.forEach(a=>{
        const dx=cam.x-a.posisi.x, dz=cam.z-a.posisi.z;
        if (Math.sqrt(dx*dx+dz*dz) <= 3.5) markVisited(a.id);
      });
      videos.forEach(v=>{
        const el=document.getElementById(v.id); if(!el)return;
        const dx=cam.x-v.p.x, dz=cam.z-v.p.z;
        el.setAttribute('color', Math.sqrt(dx*dx+dz*dz)<=8 ? '#1D4ED8':'#0F172A');
      });
    }, 300);
  }

  /* ── ROOM TRACKER ── */
  function startRoomTracker() {
    const rig   = document.getElementById('cameraRig');
    const label = document.getElementById('room-label');
    setInterval(()=>{
      if (!rig||!label) return;
      const p = rig.getAttribute('position');
      const r = ROOMS.find(r=>p.x>=r.xMin&&p.x<=r.xMax&&p.z>=r.zMin&&p.z<=r.zMax);
      label.textContent = r ? r.name : '🗺️ Area Museum';
    }, 400);
  }

  /* ── MINIMAP ── */
  function startMinimap() {
    const canvas = document.getElementById('minimap-canvas');
    if (!canvas) return;

    canvas.width  = 160;
    canvas.height = 160;
    canvas.style.cssText = 'width:160px!important;height:160px!important;display:block;';

    const ctx = canvas.getContext('2d');
    const W = 160, H = 160;

    /* world → canvas */
    const wx = x => ((x + MAP.ox) / MAP.wx) * W;
    const wz = z => ((z + MAP.oz) / MAP.wz) * H;

    const roomFill   = ['rgba(99,102,241,0.18)','rgba(124,58,237,0.18)',
                        'rgba(6,95,70,0.18)','rgba(180,83,9,0.18)'];
    const roomStroke = ['#6366F1','#7C3AED','#059669','#D97706'];

    function drawFrame() {
      const rig = document.getElementById('cameraRig');
      const cam = document.getElementById('mainCamera');
      ctx.clearRect(0,0,W,H);

      /* background */
      ctx.fillStyle='#0F172A'; ctx.fillRect(0,0,W,H);

      /* grid tipis */
      ctx.strokeStyle='rgba(255,255,255,0.04)'; ctx.lineWidth=1;
      for(let i=0;i<W;i+=18){ ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,H);ctx.stroke(); }
      for(let j=0;j<H;j+=18){ ctx.beginPath();ctx.moveTo(0,j);ctx.lineTo(W,j);ctx.stroke(); }

      /* ruangan */
      ROOMS.forEach((r,i)=>{
        const x1=wx(r.xMin),z1=wz(r.zMin),w=wx(r.xMax)-x1,h=wz(r.zMax)-z1;
        ctx.fillStyle=roomFill[i]; ctx.fillRect(x1,z1,w,h);
        ctx.strokeStyle=roomStroke[i]; ctx.lineWidth=1.5;
        ctx.strokeRect(x1,z1,w,h);
      });

      /* label ruangan kecil */
      ctx.font='7px Poppins,sans-serif'; ctx.fillStyle='rgba(255,255,255,0.55)';
      ctx.fillText('Kerajaan',  wx(-30)+2, wz(-28)+10);
      ctx.fillText('Merdeka',   wx(3)+2,   wz(-28)+10);
      ctx.fillText('Lobby',     wx(-8)+2,  wz(-3)+10);
      ctx.fillText('Budaya',    wx(-8)+2,  wz(20)+10);

      /* artefak dots */
      ARTIFACTS_DATA.forEach(a=>{
        const visited = state.visited.has(a.id);
        ctx.fillStyle = visited ? '#22C55E':'#F59E0B';
        ctx.beginPath(); ctx.arc(wx(a.posisi.x),wz(a.posisi.z),3,0,Math.PI*2); ctx.fill();
        if (visited) { /* lingkaran hijau tipis */ ctx.strokeStyle='#16A34A'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(wx(a.posisi.x),wz(a.posisi.z),5,0,Math.PI*2); ctx.stroke(); }
      });

      /* posisi & arah pemain */
      if (rig) {
        const pos = rig.getAttribute('position');
        if (pos) {
          const ux=wx(pos.x), uz=wz(pos.z);
          /* arah hadap */
          if (cam) {
            const rot = cam.getAttribute('rotation');
            if (rot) {
              const ang = (-rot.y)*Math.PI/180;
              ctx.strokeStyle='#22C55E'; ctx.lineWidth=2;
              ctx.beginPath(); ctx.moveTo(ux,uz);
              ctx.lineTo(ux+Math.sin(ang)*12, uz-Math.cos(ang)*12); ctx.stroke();
            }
          }
          /* titik pemain */
          ctx.fillStyle='#22C55E';
          ctx.beginPath(); ctx.arc(ux,uz,6,0,Math.PI*2); ctx.fill();
          ctx.fillStyle='#0F172A';
          ctx.beginPath(); ctx.arc(ux,uz,2.5,0,Math.PI*2); ctx.fill();
        }
      }

      /* legenda */
      ctx.fillStyle='#F59E0B'; ctx.beginPath(); ctx.arc(7,H-16,3,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.6)'; ctx.font='7px sans-serif'; ctx.fillText('Belum',13,H-13);
      ctx.fillStyle='#22C55E'; ctx.beginPath(); ctx.arc(50,H-16,3,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.6)'; ctx.fillText('Dikunjungi',56,H-13);

      requestAnimationFrame(drawFrame);
    }
    // Gunakan setInterval bukan rAF agar tidak konflik dengan render A-Frame
    drawFrame();
    setInterval(drawFrame, 100);
  }

  /* ── VR SETUP ── */
  function setupVR() {
    const scene  = document.getElementById('museum-aframe-scene');
    const hint   = document.getElementById('vr-hint');
    const vrPanel = document.getElementById('vr-exit-panel');

    if (scene) {
      scene.addEventListener('enter-vr', () => {
        if (hint)    hint.style.display = 'block';
        if (vrPanel) vrPanel.setAttribute('visible', 'true');
      });
      scene.addEventListener('exit-vr', () => {
        if (hint)    hint.style.display = 'none';
        if (vrPanel) vrPanel.setAttribute('visible', 'false');
      });
    }

    // Klik panel keluar VR di scene
    const vrExitBtn = document.getElementById('vr-exit-btn');
    if (vrExitBtn) {
      vrExitBtn.addEventListener('click', () => {
        // Keluar VR dulu
        if (scene && scene.is('vr-mode')) scene.exitVR();
        // Tampilkan modal konfirmasi di HTML
        setTimeout(() => {
          const btnKeluar = document.getElementById('btn-keluar');
          if (btnKeluar) btnKeluar.click();
        }, 300);
      });
    }

    // Trigger kanan → klik artefak via raycaster
    const rh = document.getElementById('rightHand');
    if (rh) {
      rh.addEventListener('triggerdown', () => {
        // Coba via raycaster component dulu
        const raycaster = rh.components && rh.components.raycaster;
        if (raycaster && raycaster.intersectedEls && raycaster.intersectedEls.length > 0) {
          const hitEl = raycaster.intersectedEls[0];

          // Cek apakah klik tombol keluar VR
          if (hitEl.id === 'vr-exit-btn') {
            if (scene && scene.is('vr-mode')) scene.exitVR();
            setTimeout(() => {
              const btnKeluar = document.getElementById('btn-keluar');
              if (btnKeluar) btnKeluar.click();
            }, 300);
            return;
          }

          const id = hitEl.dataset && hitEl.dataset.artifactId;
          if (id) {
            const a = ARTIFACTS_DATA.find(x => x.id === id);
            if (a) { openModal(a); return; }
          }
        }

        // Fallback: cari artefak di depan kamera
        const cam = document.getElementById('mainCamera');
        const rig = document.getElementById('cameraRig');
        if (!cam || !rig) return;

        const camPos  = new THREE.Vector3();
        const camQuat = new THREE.Quaternion();
        cam.object3D.getWorldPosition(camPos);
        cam.object3D.getWorldQuaternion(camQuat);
        const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camQuat);

        let best = null, bestScore = -1;
        ARTIFACTS_DATA.forEach(a => {
          const aPos = new THREE.Vector3(a.posisi.x, 2.0, a.posisi.z);
          const toA  = aPos.clone().sub(camPos);
          const dist = toA.length();
          if (dist > 12) return;
          const angleDeg = THREE.MathUtils.radToDeg(forward.angleTo(toA.normalize()));
          if (angleDeg < 25) {
            const score = (25 - angleDeg) / (dist + 0.5);
            if (score > bestScore) { bestScore = score; best = a; }
          }
        });
        if (best) openModal(best);
      });
    }
  }

})();
