(function () {
  'use strict';

  var PRODUCTS = window.PRODUCTS;
  var TOKO = window.TOKO || {};
  var IG = String(TOKO.instagram || '').replace(/^@/, '').trim();

  function $(id) { return document.getElementById(id); }

  var grid = $('grid-produk');
  var nav = $('kategori-nav');
  var hamburger = $('hamburger-btn');
  var emptyState = $('empty-state');
  var overlay = $('modal-overlay');
  var tombolBeli = $('modal-beli');
  var searchInput = $('search-input');
  var searchClear = $('search-clear');
  var searchInfo = $('search-info');
  var saleSection = $('sale-section');
  var adaRowSale = false;
  var kartuList = [];
  var kategoriAktif = 'all';
  var kataKunci = '';
  var produkAktif = null;
  var pemicuModal = null;

  // ---------- Helper ----------
  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function rupiah(n) {
    return 'Rp ' + Number(n).toLocaleString('id-ID');
  }

  function adaHarga(p) {
    return Number(p.harga) > 0;
  }

  // ---------- Sale / diskon ----------
  var SALE = TOKO.sale || {};

  function tanggalAkhirSale() {
    if (!SALE.sampai) return null;
    var d = new Date(String(SALE.sampai) + 'T23:59:59');
    return isNaN(d.getTime()) ? null : d;
  }

  function saleAktif() {
    if (!SALE.aktif) return false;
    var akhir = tanggalAkhirSale();
    return !akhir || Date.now() <= akhir.getTime();
  }

  // Sale utama sudah lewat tanggalnya -> pakai sale pertama di TOKO.saleBerikutnya yang masih berlaku.
  // Sale utama "aktif: false" mematikan semuanya.
  if (SALE.aktif) {
    var antreanSale = [].concat(TOKO.saleBerikutnya || []);
    while (!saleAktif() && antreanSale.length) SALE = antreanSale.shift();
  }

  function adaDiskon(p) {
    var s = Number(p.hargaSale);
    return saleAktif() && adaHarga(p) && s > 0 && s < Number(p.harga);
  }

  function hargaAkhir(p) {
    return adaDiskon(p) ? Number(p.hargaSale) : Number(p.harga);
  }

  function persenDiskon(p) {
    return Math.round((1 - Number(p.hargaSale) / Number(p.harga)) * 100);
  }

  // Isi elemen harga: harga normal, atau harga coret + harga sale
  function isiHarga(wadah, p) {
    wadah.textContent = '';
    if (!adaHarga(p)) return;
    if (adaDiskon(p)) {
      wadah.classList.add('ada-diskon');
      wadah.appendChild(el('span', 'harga-sale', rupiah(p.hargaSale)));
      wadah.appendChild(el('span', 'harga-coret', rupiah(p.harga)));
    } else {
      wadah.classList.remove('ada-diskon');
      wadah.textContent = rupiah(p.harga);
    }
  }

  function daftarFoto(p) {
    if (Array.isArray(p.foto)) return p.foto.filter(Boolean);
    return p.foto ? [p.foto] : [];
  }

  // null = stok tidak dicatat (tombol beli tetap aktif, stok tidak ditampilkan)
  function stokProduk(p) {
    if (p.jumlah === undefined || p.jumlah === null || p.jumlah === '') return null;
    return Number(p.jumlah) || 0;
  }

  function kunciKategori(p) {
    return String(p.kategori || '').trim().toLowerCase();
  }

  // Huruf kecil + buang aksen, supaya "Cafe" cocok dengan "Café"
  function normalisasi(s) {
    s = String(s || '').toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    return s;
  }

  function teksPencarian(p) {
    var bagian = [p.nama, p.kategori, p.sku, p.deskripsi];
    if (adaDiskon(p)) bagian.push('sale diskon');
    return normalisasi(bagian.join(' '));
  }

  function tampilkanPesan(teks) {
    emptyState.textContent = teks;
    emptyState.hidden = false;
  }

  // Kalau file data/products.js salah ketik (kurang koma / tanda kutip), PRODUCTS tidak terbaca
  if (!Array.isArray(PRODUCTS)) {
    tampilkanPesan('Data produk tidak terbaca. Cek file data/products.js, kemungkinan ada koma atau tanda kutip yang kurang.');
    nav.hidden = true;
    hamburger.hidden = true;
    return;
  }

  // Produk yang sudah terjual diberi "arsip": true -> datanya disimpan tapi tidak ditampilkan
  PRODUCTS = PRODUCTS.filter(function (p) { return !p.arsip; });

  // ---------- Kartu produk ----------
  function buatKartu(p) {
    var kartu = el('div', 'card clickable');
    kartu.setAttribute('role', 'button');
    kartu.setAttribute('aria-label', 'Lihat detail ' + (p.nama || 'produk'));
    kartu.tabIndex = 0;
    kartu.dataset.kategori = kunciKategori(p);
    kartu.dataset.cari = teksPencarian(p);

    var foto = daftarFoto(p);
    if (foto.length) {
      var img = el('img');
      img.src = foto[0];
      img.alt = p.nama || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () {
        img.replaceWith(el('div', 'no-image', 'Tidak ada gambar'));
      });
      kartu.appendChild(img);
    } else {
      kartu.appendChild(el('div', 'no-image', 'Tidak ada gambar'));
    }

    if (adaDiskon(p)) {
      kartu.appendChild(el('span', 'badge-diskon', '-' + persenDiskon(p) + '%'));
    }

    var body = el('div', 'card-body');
    if (p.sku) body.appendChild(el('div', 'sku-label', p.sku));
    body.appendChild(el('h3', null, p.nama));
    if (adaHarga(p)) {
      var harga = el('div', 'harga');
      isiHarga(harga, p);
      body.appendChild(harga);
    }
    kartu.appendChild(body);

    kartu.addEventListener('click', function () { bukaModal(p, kartu); });
    kartu.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        bukaModal(p, kartu);
      }
    });
    return kartu;
  }

  // ---------- Kategori ----------
  function buatTombolKategori(kunci, label, aktif) {
    var b = el('button', 'kategori-btn' + (aktif ? ' active' : ''), label);
    b.type = 'button';
    b.dataset.kategori = kunci;
    b.addEventListener('click', function () { pilihKategori(kunci, b); });
    return b;
  }

  function bangunNav() {
    var urutan = [];
    var terlihat = {};
    function tambah(k) {
      k = String(k || '').trim().toLowerCase();
      if (k && !terlihat[k]) { terlihat[k] = true; urutan.push(k); }
    }
    // Urutan kategori bisa diatur lewat TOKO.urutanKategori, sisanya mengikuti urutan produk
    (Array.isArray(TOKO.urutanKategori) ? TOKO.urutanKategori : []).forEach(tambah);
    PRODUCTS.forEach(function (p) { tambah(kunciKategori(p)); });

    if (!urutan.length) {
      nav.hidden = true;
      hamburger.hidden = true;
      return;
    }
    nav.appendChild(buatTombolKategori('all', 'ALL PRODUCTS', true));
    urutan.forEach(function (k) {
      nav.appendChild(buatTombolKategori(k, k.toUpperCase(), false));
    });
  }

  function tutupNavMobile() {
    nav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function pilihKategori(kunci, tombol) {
    nav.querySelectorAll('.kategori-btn').forEach(function (b) { b.classList.remove('active'); });
    tombol.classList.add('active');
    kategoriAktif = kunci;
    terapkanFilter();
    tutupNavMobile();
  }

  // ---------- Filter: kategori + pencarian ----------
  function terapkanFilter() {
    // Semua kata harus ada (urutan bebas): "kors blue" cocok dengan "Michael Kors ... Blue"
    var kata = normalisasi(kataKunci).split(/\s+/).filter(Boolean);
    var tampil = 0;

    kartuList.forEach(function (k) {
      var cocok = (kategoriAktif === 'all' || k.dataset.kategori === kategoriAktif) &&
        kata.every(function (w) { return k.dataset.cari.indexOf(w) !== -1; });
      k.hidden = !cocok;
      if (cocok) tampil++;
    });

    var q = kataKunci.trim();
    // Row sale hanya tampil di halaman utama (ALL PRODUCTS, tanpa pencarian)
    if (adaRowSale) saleSection.hidden = !!q || kategoriAktif !== 'all';

    if (q) {
      searchInfo.textContent = tampil + ' produk ditemukan untuk "' + q + '"' +
        (kategoriAktif !== 'all' ? ' di kategori ' + kategoriAktif.toUpperCase() : '');
      searchInfo.hidden = false;
    } else {
      searchInfo.hidden = true;
    }

    if (tampil > 0) emptyState.hidden = true;
    else if (q && kategoriAktif !== 'all') tampilkanPesan('Tidak ditemukan di kategori ini. Coba pilih ALL PRODUCTS atau kata lain.');
    else if (q) tampilkanPesan('Produk tidak ditemukan. Coba kata lain.');
    else tampilkanPesan('Tidak ada produk di kategori ini.');
  }

  var timerCari = null;
  searchInput.addEventListener('input', function () {
    searchClear.hidden = !searchInput.value;
    clearTimeout(timerCari);
    timerCari = setTimeout(function () {
      kataKunci = searchInput.value;
      terapkanFilter();
    }, 150);
  });

  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') searchInput.blur(); // tutup keyboard di HP
  });

  searchClear.addEventListener('click', function () {
    searchInput.value = '';
    searchClear.hidden = true;
    kataKunci = '';
    terapkanFilter();
    searchInput.focus();
  });

  hamburger.addEventListener('click', function () {
    var buka = nav.classList.toggle('open');
    hamburger.classList.toggle('open', buka);
    hamburger.setAttribute('aria-expanded', buka ? 'true' : 'false');
  });

  // ---------- Modal ----------
  function bukaModal(p, pemicu) {
    produkAktif = p;
    pemicuModal = pemicu || null;

    var foto = daftarFoto(p);
    var utama = $('modal-gambar-utama');
    var thumbs = $('modal-thumbs');
    thumbs.textContent = '';
    utama.onerror = function () { utama.style.display = 'none'; };

    if (foto.length) {
      utama.src = foto[0];
      utama.alt = p.nama || '';
      utama.style.display = 'block';
      if (foto.length > 1) {
        foto.forEach(function (f, i) {
          var t = el('img', 'thumb' + (i === 0 ? ' active' : ''));
          t.src = f;
          t.alt = 'Foto ' + (i + 1);
          t.tabIndex = 0;
          var pilih = function () {
            utama.src = f;
            utama.style.display = 'block';
            thumbs.querySelectorAll('.thumb').forEach(function (x) { x.classList.remove('active'); });
            t.classList.add('active');
          };
          t.addEventListener('click', pilih);
          t.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(); }
          });
          thumbs.appendChild(t);
        });
      }
    } else {
      utama.removeAttribute('src');
      utama.style.display = 'none';
    }

    var stok = stokProduk(p);
    var tersedia = stok === null || stok > 0;

    $('modal-sku').textContent = p.sku ? 'SKU: ' + p.sku : '';
    $('modal-nama').textContent = p.nama || '';
    isiHarga($('modal-harga'), p);
    $('modal-deskripsi').textContent = p.deskripsi || '';
    $('modal-stok').textContent = stok === null ? '' : (stok > 0 ? 'Stok: ' + stok : 'Stok habis');

    tombolBeli.style.display = IG ? 'block' : 'none';
    tombolBeli.disabled = !tersedia;
    tombolBeli.textContent = tersedia ? 'Beli via Instagram' : 'Stok habis';

    overlay.querySelector('.modal-box').scrollTop = 0;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('modal-close').focus();
  }

  function tutupModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    produkAktif = null;
    if (pemicuModal && pemicuModal.focus) pemicuModal.focus();
    pemicuModal = null;
  }

  $('modal-close').addEventListener('click', tutupModal);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) tutupModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) tutupModal();
  });

  // ---------- Tombol Beli (DM Instagram) ----------
  function pesanBeli(p) {
    var baris = ['Halo kak, saya ingin membeli:', 'Produk: ' + p.nama];
    if (p.sku) baris.push('SKU: ' + p.sku);
    if (adaDiskon(p)) {
      baris.push('Harga sale: ' + rupiah(p.hargaSale) + ' (normal ' + rupiah(p.harga) + ')');
    } else if (adaHarga(p)) {
      baris.push('Harga: ' + rupiah(p.harga));
    }
    baris.push('', 'Apakah masih tersedia? Terima kasih 🙏');
    return baris.join('\n');
  }

  function salinTeks(teks) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(teks).then(function () { return true; }, function () { return false; });
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = teks;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return Promise.resolve(ok);
    } catch (e) {
      return Promise.resolve(false);
    }
  }

  var timerToast = null;
  function tampilToast(teks) {
    var t = $('toast');
    t.textContent = teks;
    t.classList.add('show');
    clearTimeout(timerToast);
    timerToast = setTimeout(function () { t.classList.remove('show'); }, 4000);
  }

  tombolBeli.addEventListener('click', function () {
    var p = produkAktif;
    if (!p || !IG || !(stokProduk(p) === null || stokProduk(p) > 0)) return;

    var pesan = pesanBeli(p);
    var url = 'https://ig.me/m/' + encodeURIComponent(IG) + '?text=' + encodeURIComponent(pesan);

    // Harus dipanggil langsung di dalam klik supaya tidak diblokir browser
    window.open(url, '_blank', 'noopener');

    // Pesan juga disalin sebagai cadangan, kalau Instagram tidak mengisi kolom chat otomatis
    salinTeks(pesan).then(function (ok) {
      if (ok) tampilToast('Pesan sudah disalin. Kalau kolom chat kosong, tempel (paste) lalu kirim ya.');
    });
  });

  // ---------- Row sale ----------
  function bangunRowSale() {
    var produkSale = PRODUCTS.filter(adaDiskon);
    if (!produkSale.length) return;

    $('sale-judul').textContent = SALE.judul || 'Sale';
    $('sale-sub').textContent = SALE.subjudul || '';
    var akhir = tanggalAkhirSale();
    $('sale-sampai').textContent = akhir
      ? 's/d ' + akhir.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
      : '';

    var row = $('sale-row');
    produkSale.forEach(function (p) { row.appendChild(buatKartu(p)); });
    adaRowSale = true;
    saleSection.hidden = false;
  }

  // ---------- Mulai ----------
  bangunNav();
  bangunRowSale();
  PRODUCTS.forEach(function (p) {
    var kartu = buatKartu(p);
    kartuList.push(kartu);
    grid.appendChild(kartu);
  });
  if (!PRODUCTS.length) tampilkanPesan('Belum ada produk.');
})();
