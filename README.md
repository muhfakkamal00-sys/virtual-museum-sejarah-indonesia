# Virtual Museum Sejarah Indonesia

Aplikasi edukasi interaktif berbasis WebVR yang menampilkan artefak sejarah Indonesia dalam scene 3D yang bisa dijelajahi langsung dari browser, lengkap dengan sistem gamifikasi dan kuis pengetahuan.

## Fitur

- **4 Area Museum** — 🏛️ Lobby, 👑 Ruang Kerajaan, 🇮🇩 Ruang Kemerdekaan, 🎭 Ruang Budaya
- **Scene 3D interaktif** dibangun dengan [A-Frame](https://aframe.io) 1.6, mendukung mode desktop maupun VR (Oculus/Quest)
- **Sistem gamifikasi** — kumpulkan XP dan badge dengan mendekati serta membaca detail artefak
- **Kuis** — uji pemahaman tentang artefak yang telah dikunjungi

## Kontrol

**Desktop**
| Tombol | Aksi |
| --- | --- |
| `W` / `↑` | Maju |
| `S` / `↓` | Mundur |
| `A` / `←` | Kiri |
| `D` / `→` | Kanan |
| Mouse drag | Putar arah pandang |
| Klik artefak | Lihat detail + kumpulkan poin & badge |

**VR (Oculus/Quest)**
- Klik ikon kacamata VR di pojok kanan bawah untuk masuk mode VR
- Trigger kanan = pilih artefak, thumbstick kiri = bergerak

## Menjalankan secara lokal

Proyek ini adalah situs statis (HTML/CSS/JS), jadi cukup jalankan melalui local web server — membuka `index.html` langsung lewat `file://` dapat memblokir fetch data JSON di beberapa browser.

```bash
npx serve .
```

Lalu buka `http://localhost:3000` di browser.

## Struktur Proyek

```
├── index.html        # Halaman utama museum (scene 3D + UI)
├── quiz.html          # Halaman kuis
├── css/style.css       # Styling
├── js/
│   ├── app.js          # Logika UI & inisialisasi
│   ├── museum.js       # Logika scene 3D, interaksi artefak, XP/badge
│   └── quiz.js          # Logika kuis
├── data/
│   ├── artifacts.json   # Data artefak (deskripsi, trivia)
│   └── quiz.json         # Data soal kuis
└── assets/              # Gambar, audio, model 3D, video
```

## Teknologi

- [A-Frame](https://aframe.io) — scene 3D/WebVR
- [Bootstrap 5](https://getbootstrap.com) — komponen UI
- Vanilla JavaScript
