# 💕 MyGirl — Website Mensiversary

Website perayaan mensiversary romantis — navigasi tap per section, tanpa scroll, dengan video background.

## Fitur

- **Tanpa scroll** — ketuk layar untuk pindah section dengan animasi fade
- **Video background** — autoplay, muted, loop (dengan fallback gradient)
- Kotak kado SVG interaktif + hati & nama pasangan
- Counter waktu, timeline, surat cinta, galeri, kejutan
- Navigasi dot untuk loncat ke section tertentu

## Menjalankan

```bash
npm install
npm run dev
```

## Video Background

Letakkan foto & video di folder `images/` di root proyek:

```
images/
  mygirl.mp4    ← background video
  1.jpg … 6.jpg ← galeri kenangan

music/
  song.mp3      ← musik latar
```

Path dikonfigurasi otomatis lewat `src/config.js`.

Format disarankan: MP4, pendek (10–30 detik), loop, resolusi 720p.

## Kustomisasi

Edit `src/config.js` — nama, tanggal, surat, timeline, galeri, alasan sayang.

## Build & Deploy ke Hostinger

```bash
npm run build:hostinger    # build production
npm run pack:hostinger     # build + buat hostinger-upload.zip
```

Lihat panduan lengkap di **[HOSTINGER.md](./HOSTINGER.md)**.

## Build lokal

```bash
npm run build
npm run preview
```
