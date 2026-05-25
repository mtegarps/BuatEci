# 💕 Buku Cinta 3D

Sebuah pengalaman buku cinta 3D yang interaktif — personal, intim, dan bikin terharu.

## ✨ Fitur

- 🎬 **Opening Cinematic** — teks muncul perlahan, buku 3D muncul dan terbuka sendiri
- 📖 **Halaman 1** — Counter hari bersama, berdetak dari 0 ke jumlah hari sebenarnya
- 📖 **Halaman 2** — Alasan-alasan cinta muncul satu per satu (typewriter effect)
- 📖 **Halaman 3** — Kata-kata jujur yang susah diucap langsung
- 📖 **Halaman Terakhir** — Janji + nama kalian berdua ✨
- 💝 **Background** — Hati-hati kecil melayang di canvas
- ✨ **Sparkle Effect** — Partikel berkilauan di halaman terakhir
- 📱 **Responsive** — Bisa dibuka di HP maupun desktop

## 🚀 Cara Pakai

```bash
# 1. Install dependencies
npm install

# 2. Jalankan
npm run dev

# 3. Buka di browser
# http://localhost:3000
```

## ✏️ Cara Ganti Teks

Buka file `app/page.js`, lalu edit bagian `CONFIG` di atas:

```javascript
const CONFIG = {
  tanggalPertama: '2024-06-12',  // Ganti tanggal pertama kalian
  namaCowok: 'Aku',              // Ganti nama cowok
  namaCewek: 'Kamu',             // Ganti nama cewek
  pesanPembuka: '...',           // Ganti pesan pembuka
  // ... dst
};
```

## 🛠️ Teknologi

- **Next.js 14** — React framework
- **GSAP** — Animasi smooth & timeline
- **CSS 3D Transforms** — Buku 3D yang realistis
- **Canvas API** — Partikel hati & sparkle

## 📌 Navigasi

- **Klik tombol ‹ ›** untuk berpindah halaman
- **Arrow keys** (← →) atau **Space** juga bisa
- **Dots** di bawah menunjukkan halaman saat ini

---

Dibuat dengan 💕
