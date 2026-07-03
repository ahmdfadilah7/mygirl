# Deploy ke Hostinger

Panduan upload website **MyGirl** ke Hostinger (shared hosting / static site).

## 1. Build production

Di komputer (folder proyek), jalankan:

```bash
npm install
npm run build:hostinger
```

Atau sekalian buat file ZIP siap upload:

```bash
npm run pack:hostinger
```

File `hostinger-upload.zip` akan dibuat di root proyek.

## 2. Upload ke Hostinger

### Via File Manager (hPanel)

1. Login **hPanel** → **Websites** → pilih domain
2. Buka **File Manager**
3. Masuk ke folder **`public_html`**
4. **Hapus** file default Hostinger di `public_html` (mis. `default.php`) jika tidak dipakai
5. Upload **semua isi** folder `dist/` ke `public_html`
   - Bukan folder `dist`-nya, tapi isinya: `index.html`, `.htaccess`, folder `assets/`, dll.
6. Pastikan struktur seperti ini:

```
public_html/
  index.html
  .htaccess
  favicon.svg
  assets/
    index-xxxxx.js
    index-xxxxx.css
    mygirl-xxxxx.mp4
    song-xxxxx.mp3
    1-xxxxx.jpg
    ...
```

### Via ZIP

1. Jalankan `npm run pack:hostinger`
2. Upload `hostinger-upload.zip` ke `public_html`
3. Extract / unzip di File Manager
4. Pastikan `index.html` langsung berada di `public_html` (bukan di subfolder)

## 3. Cek website

Buka domain kamu di browser. Jika belum muncul, tunggu propagasi DNS (biasanya beberapa menit–24 jam).

## 4. Update konten nanti

1. Edit file di `src/config.js`, `images/`, atau `music/`
2. Jalankan lagi `npm run build:hostinger`
3. Upload ulang **isi folder `dist/`** ke `public_html` (replace semua)

## Catatan penting

| Topik | Keterangan |
|-------|------------|
| **Ukuran file** | Video + musik ~15 MB total — pastikan paket Hostinger cukup |
| **HTTPS** | Aktifkan SSL gratis di hPanel → SSL |
| **Subfolder** | Jika deploy ke `domain.com/mygirl/`, ubah `base: '/mygirl/'` di `vite.config.js` lalu build ulang |
| **.htaccess** | Sudah disertakan untuk routing SPA & cache aset |
| **Musik autoplay** | Browser memblokir autoplay — pengunjung ketuk ikon 🔇 untuk putar musik |

## Troubleshooting

- **Halaman kosong / 404** → Pastikan `index.html` ada di `public_html`, bukan di subfolder
- **Video/musik tidak jalan** → Cek folder `assets/` terupload lengkap
- **Styling rusak** → Clear cache browser (Ctrl+Shift+R)
- **403 Forbidden** → Pastikan permission folder `755`, file `644`
