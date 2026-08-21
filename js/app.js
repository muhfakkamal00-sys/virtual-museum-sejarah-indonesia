/* =========================================================
   APP.JS — Landing page, modal, transisi ke museum scene
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const loadingScreen   = document.getElementById('loading-screen');
  const landingPage     = document.getElementById('landing-page');
  const museumContainer = document.getElementById('museum-scene-container');

  // Sembunyikan loading saat halaman siap
  window.addEventListener('load', () => {
    setTimeout(() => { if (loadingScreen) loadingScreen.style.display = 'none'; }, 500);
  });

  // ── TOMBOL: Mulai Jelajah ──
  document.getElementById('btn-mulai-jelajah').addEventListener('click', () => {
    loadingScreen.style.display = 'flex';
    loadingScreen.querySelector('p').textContent = 'Memuat Ruangan Museum 3D...';

    setTimeout(() => {
      // Sembunyikan landing
      landingPage.style.display = 'none';

      // Lock scroll
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.height   = '100%';
      document.body.style.overflow = 'hidden';
      document.body.style.height   = '100%';
      document.body.classList.add('in-museum');

      // Paksa container fullscreen via inline style (prioritas tertinggi)
      museumContainer.setAttribute('style', [
        'display:block',
        'position:fixed',
        'top:0', 'left:0',
        'width:100vw', 'height:100vh',
        'z-index:100',
        'background:#0F172A'
      ].join('!important;') + '!important');

      loadingScreen.style.display = 'none';
      document.dispatchEvent(new CustomEvent('museum:enter'));

      // Paksa canvas A-Frame fullscreen setelah ia dibuat
      let attempts = 0;
      const fixCanvas = setInterval(() => {
        const canvas = document.querySelector('#museum-aframe-scene canvas');
        if (canvas) {
          canvas.setAttribute('style', [
            'position:fixed',
            'top:0', 'left:0',
            'width:100vw', 'height:100vh',
            'z-index:101'
          ].join('!important;') + '!important');
          clearInterval(fixCanvas);
        }
        if (++attempts > 20) clearInterval(fixCanvas);
      }, 200);

    }, 800);
  });

  // ── MODAL: Petunjuk & Tentang ──
  document.getElementById('btn-petunjuk').addEventListener('click', () =>
    openModal(document.getElementById('modal-petunjuk'))
  );
  document.getElementById('btn-tentang').addEventListener('click', () =>
    openModal(document.getElementById('modal-tentang'))
  );

  // ── MODAL HELPERS ──
  // Kalau ada SESI WEBXR (VR) yang masih aktif — atau browser sedang di
  // native fullscreen — elemen di luar target fullscreen/sesi VR itu
  // (termasuk modal ini) tidak bisa diklik sampai sesinya diakhiri.
  // scene.exitVR() mengakhiri sesi WebXR dengan benar (bukan cuma
  // fullscreen biasa), makanya ini harus dicek duluan sebelum exitFullscreen.
  function openModal(el) {
    if (!el) return;
    const scene = document.getElementById('museum-aframe-scene');
    if (scene && scene.is && scene.is('vr-mode')) {
      scene.exitVR();
    }
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    el.classList.add('active');
  }
  function closeModal(el) { if (el) el.classList.remove('active'); }

  window.MuseumApp = { openModal, closeModal };

  // ---------------------------------------------------------
  // TOMBOL KELUAR KE MENU UTAMA
  // ---------------------------------------------------------
  const modalKeluar     = document.getElementById('modal-keluar');
  const btnKeluar       = document.getElementById('btn-keluar');
  const btnKelaurBatal  = document.getElementById('btn-keluar-batal');
  const btnKeluarKonfirm = document.getElementById('btn-keluar-konfirm');

  if (btnKeluar) {
    btnKeluar.addEventListener('click', () => {
      // Tampilkan ringkasan progres di modal konfirmasi
      const visited = parseInt(localStorage.getItem('museum_visited_count') || '0');
      const xp      = localStorage.getItem('museum_xp') || '0';
      const secs    = parseInt(localStorage.getItem('museum_time') || '0');
      const m       = Math.floor(secs/60).toString().padStart(2,'0');
      const s       = (secs%60).toString().padStart(2,'0');
      const summary = document.getElementById('exit-summary');
      if (summary) {
        summary.innerHTML =
          `⭐ XP: <b>${xp} / 300</b> &nbsp;|&nbsp; ` +
          `🏛️ Artefak: <b>${visited} / 10</b> &nbsp;|&nbsp; ` +
          `⏱️ Waktu: <b>${m}:${s}</b>`;
      }
      openModal(modalKeluar);
    });
  }

  if (btnKelaurBatal) {
    btnKelaurBatal.addEventListener('click', () => closeModal(modalKeluar));
  }

  if (btnKeluarKonfirm) {
    btnKeluarKonfirm.addEventListener('click', () => {
      // Keluar dari mode VR dulu jika aktif
      const scene = document.getElementById('museum-aframe-scene');
      if (scene && scene.is('vr-mode')) {
        scene.exitVR();
      }

      // Sembunyikan scene, tampilkan landing
      closeModal(modalKeluar);
      document.getElementById('museum-scene-container').style.display = 'none';
      document.getElementById('landing-page').style.display = 'flex';
      document.body.classList.remove('in-museum');

      // Reset timer jika ada
      localStorage.removeItem('museum_time');
    });
  }

  document.addEventListener('click', (e) => {
    if (e.target.dataset.closeModal !== undefined) {
      const overlay = e.target.closest('.custom-modal-overlay');
      if (overlay) closeModal(overlay);
    }
    if (e.target.classList.contains('custom-modal-overlay')) closeModal(e.target);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape')
      document.querySelectorAll('.custom-modal-overlay.active').forEach(closeModal);
  });

});

/* =========================================================
   VR LOCOMOTION COMPONENT
   Thumbstick kiri  = maju/mundur/strafe
   Thumbstick kanan = putar kamera (snap turn 45°)
   Trigger kanan    = klik artefak (sudah di museum.js)
   ========================================================= */
AFRAME.registerComponent('vr-locomotion', {
  schema: {
    speed:     { type: 'number', default: 0.08 },
    snapAngle: { type: 'number', default: 45 }
  },

  init() {
    this.leftAxis  = new THREE.Vector2();  // thumbstick kiri (move)
    this.rightAxis = new THREE.Vector2();  // thumbstick kanan (turn)
    this.snapCooldown = false;
    this.isVR = false;

    const scene = this.el.sceneEl;
    scene.addEventListener('enter-vr', () => { this.isVR = true;  });
    scene.addEventListener('exit-vr',  () => {
      this.isVR = false;
      this.leftAxis.set(0, 0);
      this.rightAxis.set(0, 0);
    });

    // ── Thumbstick KIRI → gerak ──
    const leftHand = document.getElementById('leftHand');
    if (leftHand) {
      leftHand.addEventListener('axismove', (e) => {
        // axes[2] = X (kiri-kanan), axes[3] = Y (maju-mundur)
        if (e.detail.axis && e.detail.axis.length >= 4) {
          this.leftAxis.set(e.detail.axis[2], e.detail.axis[3]);
        }
      });
      leftHand.addEventListener('thumbstickmoved', (e) => {
        if (e.detail) {
          this.leftAxis.set(e.detail.x || 0, e.detail.y || 0);
        }
      });
    }

    // ── Thumbstick KANAN → snap turn ──
    const rightHand = document.getElementById('rightHand');
    if (rightHand) {
      rightHand.addEventListener('axismove', (e) => {
        if (e.detail.axis && e.detail.axis.length >= 4) {
          this.rightAxis.set(e.detail.axis[2], e.detail.axis[3]);
        }
      });
      rightHand.addEventListener('thumbstickmoved', (e) => {
        if (e.detail) {
          this.rightAxis.set(e.detail.x || 0, e.detail.y || 0);
        }
      });
    }
  },

  tick() {
    if (!this.isVR) return;

    const rig = this.el;
    const cam = document.getElementById('mainCamera');
    if (!cam) return;

    // ── GERAK: ikuti arah hadap kamera di sumbu Y (ignore pitch) ──
    const lx = this.leftAxis.x;
    const ly = this.leftAxis.y;

    if (Math.abs(lx) > 0.15 || Math.abs(ly) > 0.15) {
      // Ambil rotasi Y kamera (yaw saja)
      const camYaw = new THREE.Euler(0, cam.object3D.rotation.y + rig.object3D.rotation.y, 0, 'YXZ');
      const dir = new THREE.Vector3(lx, 0, ly)
        .applyEuler(camYaw)
        .multiplyScalar(this.data.speed);

      const pos = rig.getAttribute('position');
      rig.setAttribute('position', {
        x: pos.x + dir.x,
        y: pos.y,
        z: pos.z + dir.z
      });
    }

    // ── SNAP TURN kanan/kiri ──
    const rx = this.rightAxis.x;
    if (Math.abs(rx) > 0.7 && !this.snapCooldown) {
      const rot = rig.getAttribute('rotation');
      const snapDir = rx > 0 ? -this.data.snapAngle : this.data.snapAngle;
      rig.setAttribute('rotation', {
        x: rot.x,
        y: rot.y + snapDir,
        z: rot.z
      });
      this.snapCooldown = true;
      setTimeout(() => { this.snapCooldown = false; }, 400);
    }
    if (Math.abs(rx) <= 0.3) this.snapCooldown = false;
  }
});
