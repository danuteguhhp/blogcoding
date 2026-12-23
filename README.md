# Catatan Coding PHP

Situs statis, bisa langsung dipakai di GitHub Pages.

## Cara upload
1. Buat repository baru bernama `USERNAME.github.io` (ganti USERNAME dengan username GitHub Anda), pilih Public.
2. Klik "uploading an existing file", lalu seret SEMUA isi folder ini (termasuk folder `data`).
3. Klik "Commit changes".
4. Tunggu beberapa menit, buka https://USERNAME.github.io

## Menambah catatan
Tambahkan di file dalam folder `data/`:

    add('logika', 'mudah', 'Judul', 'Keterangan', String.raw`
    kode di sini
    `);

Level: mudah, sedang, susah. Di dalam String.raw jangan memakai backtick atau ${ }.
