# Katalog Olive Tree (statis)

Satu halaman HTML tanpa server, tanpa login, tanpa database. Gratis di GitHub Pages.

## Lihat di komputer
Klik dua kali `index.html`.

## Edit produk
Buka `data/products.js`, ubah/tambah blok produk (jangan lupa koma antar produk).
Foto taruh di folder `images/produk/`, lalu tulis path-nya di `foto`.
Tips: lebar foto ~1000px, ukuran <300KB supaya cepat dibuka.

## Sale / diskon
1. Di produk yang mau didiskon, tambahkan `"hargaSale": 1500000,` (harga setelah diskon).
   `harga` tetap harga normal, nanti tampil dicoret dengan badge persen diskon.
2. Di bagian `sale` (atas file `data/products.js`) ubah `aktif: true`.
   Judul row (mis. "End Year Sale"), subjudul, dan tanggal berakhir (`sampai`) bisa diganti.
3. Row sale muncul di halaman utama. Lewat tanggal `sampai`, atau `aktif: false`,
   semua harga otomatis kembali normal dan row sale hilang.
4. Mau langsung disambung sale lain? Isi daftar `saleBerikutnya` (judul, subjudul, `sampai`), urut tanggal.
   Tiap sale mulai otomatis begitu tanggal `sampai` sale sebelumnya lewat.
   Sale tanpa `sampai` jalan terus sampai diganti. `aktif: false` di `sale` mematikan semuanya.

## Publish (di akun GitHub-mu sendiri)
1. Buat repo baru di akunmu, mis. `katalog`.
2. Add file -> Upload files: upload semua isi folder ini (termasuk `.nojekyll`), Commit.
3. Settings -> Pages -> Deploy from a branch -> `main` / `(root)` -> Save.
4. Tunggu 1-2 menit. Alamat: `https://USERNAME.github.io/katalog/`

Catatan: akun GitHub gratis biasanya butuh repo **public** untuk Pages.

## Update
Di GitHub, buka file -> ikon pensil -> edit -> Commit. Situs otomatis ter-update.
Stok diubah manual di `jumlah`.
Produk yang sudah terjual habis: tambahkan `"arsip": true,` supaya disembunyikan dari katalog
(datanya tetap tersimpan, hapus baris itu untuk menampilkan lagi).
