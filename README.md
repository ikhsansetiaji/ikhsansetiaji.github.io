# Portofolio Ikhsan Setiaji

Situs statis satu halaman (HTML, CSS, JavaScript murni) untuk GitHub Pages: https://ikhsansetiaji.github.io

## Struktur

```
index.html     isi halaman
style.css      tampilan (warna aksen ada di --accent, bagian paling atas)
script.js      menu mobile, animasi scroll, form kontak
assets/        taruh foto, screenshot, dan CV di sini
```

## File yang perlu kamu tambahkan di `assets/`

| File | Dipakai untuk | Kalau belum ada |
|---|---|---|
| `photo.jpg` | Foto di bagian About (rasio 4:5, sekitar 1000x1250 px) | Tampil huruf "IS" |
| `songreq.jpg` | Screenshot proyek Song Request (rasio 4:3, sekitar 1600x1200 px) | Tampil kartu bergambar equalizer |
| `CV-Ahmad-Ikhsan-Setiaji.pdf` | Tombol "Download CV" | Link CV akan 404 |

## Bagian yang masih placeholder (cari komentar `TODO` di `index.html`)

- Bio di bagian About
- 4 kategori skill di bagian Skills
- Kartu sertifikat (isi dari LinkedIn)
- Judul besar di hero ("Building / Solid Data Systems.")

## Deploy ke GitHub Pages

```bash
cd /home/k/ikhsan_porto
git init                       # lewati jika sudah repo git
git branch -M main
git remote add origin https://github.com/ikhsansetiaji/ikhsansetiaji.github.io.git
git add .
git commit -m "Add portfolio site"
git push -u origin main
```

Lalu di GitHub: Settings, Pages, Deploy from a branch, branch `main`, folder `/ (root)`.
