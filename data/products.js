// ============================================================
//  DATA TOKO & PRODUK - satu-satunya file yang perlu diedit
// ============================================================

window.TOKO = {
  nama: "Olive Tree",
  instagram: "olivetree_rosa",   // tanpa @. Kosongkan ("") untuk menyembunyikan tombol Beli
  urutanKategori: [],            // opsional, mis. ["Shoes", "Bag"]

  // ---- SALE / DISKON ----
  // Cara pakai: di produk yang mau didiskon, tambahkan baris  "hargaSale": 1500000,
  // (harga setelah diskon). "harga" tetap harga normal, nanti tampil dicoret.
  sale: {
    aktif: true,                 // true = harga sale & row sale tampil. false = semua kembali harga normal
    judul: "End Year Sale",
    subjudul: "Diskon spesial akhir tahun, stok terbatas!",
    sampai: "2026-12-31"         // opsional, format TAHUN-BULAN-TANGGAL. Lewat tanggal ini sale berhenti otomatis
  },
  // Opsional: sale lanjutan, urut dari yang paling dulu. Begitu tanggal "sampai" satu sale lewat,
  // sale di bawahnya tampil otomatis. Tanpa "sampai" = jalan terus sampai diganti.
  saleBerikutnya: [
    {
      aktif: true,
      judul: "Imlek Sale",
      subjudul: "Diskon spesial Imlek, stok terbatas!",
      sampai: "2027-02-07"
    },
    {
      aktif: true,
      judul: "Ramadan Sale",
      subjudul: "Diskon spesial Ramadan & Lebaran, stok terbatas!",
      sampai: "2027-03-14"
    },
    {
      aktif: true,
      judul: "Special Price",
      subjudul: "Harga spesial untuk produk pilihan, stok terbatas!"
    }
  ]
};

window.PRODUCTS = [
  {
    "nama": "Michael Kors Lockpad Bracelet",
    "kategori": "Accessories",
    "harga": 750000,
    "hargaSale": 300000,
    "jumlah": 2,
    "deskripsi": "Michael Kors Lockpad Bracelet \n\n- 100% Authentic\n- 100% New old series\n- Material: Leather \n- Ready Blue & Brown Color\n- dustbag \n- Magnetic Closure",
    "foto": [
      "images/produk/p4-1.jpg",
      "images/produk/p4-2.jpg",
      "images/produk/p4-3.jpg"
    ]
  },
  {
    "nama": "Cry Baby Sunset Concert Plush Pendant Sealed",
    "kategori": "Pop Mart",
    "harga": 450000,
    "jumlah": 10,
    "deskripsi": "POP MART Cry Baby Sunset Concert Plush Pendant Sealed 🌟\n\n✅ 100% original & authentic\n✅ Blind Box & Sealed\n✅ READY\n\nOri pembelian dari Pop Mart Korea",
    "foto": [
      "images/produk/p5-1.jpg"
    ]
  },
  {
    "nama": "Sam Edelman Clara Mules Women Shoes",
    "kategori": "Shoes",
    "harga": 900000,
    "hargaSale": 300000,
    "jumlah": 1,
    "deskripsi": "Sam Edelman Clara Mules Women Shoes \n\n✅ 100% original and authentic\n✅ Box\n✅ New old series\n✅ Ready Size 35 , Insole 22cm \n✅ Leather",
    "foto": [
      "images/produk/p6-1.jpg",
      "images/produk/p6-2.jpg",
      "images/produk/p6-3.jpg",
      "images/produk/p6-4.jpg",
      "images/produk/p6-5.jpg"
    ]
  },
  {
    "nama": "LC LGP Small Pouch",
    "kategori": "Bag",
    "harga": 860000,
    "hargaSale": 750000,
    "jumlah": 3,
    "deskripsi": "Pouch can use for Men and Women 🔥\n\n✅ 100% Original and authentic \n✅ Tag \n✅ Color: White & Red \n✅ Condition: New \n✅ Made in France",
    "foto": [
      "images/produk/p7-1.jpg"
    ]
  },
  {
    "nama": "KENZO K/ TIGER HEAD SLIP ON",
    "kategori": "Shoes",
    "harga": 2750000,
    "jumlah": 2,
    "deskripsi": "KENZO K/ TIGER HEAD SLIP ON \n\n✅ 100% original and authentic \n✅ Box\n✅ dustbag\n✅ Colo: Bleu Marine",
    "foto": [
      "images/produk/p8-1.jpg"
    ]
  },
  {
    "nama": "LGP Tote Brick Medium",
    "kategori": "Bag",
    "harga": 2600000,
    "hargaSale": 2000000,
    "jumlah": 3,
    "deskripsi": "LGP Tote Brick Medium\n\n✅ 100% Original and authentic \n✅ Tag \n✅ New old Series\n✅ Color: Red (M)",
    "foto": [
      "images/produk/p9-1.jpg",
      "images/produk/p9-2.jpg"
    ]
  },
  {
    "nama": "MARGESHERWOOD - BESSETTE SHOULDER BAG BLACK GLOSSY CRINKLE",
    "kategori": "Bag",
    "harga": 2700000,
    "jumlah": 1,
    "deskripsi": "MARGESHERWOOD - BESSETTE SHOULDER BAG\n\n✅ 100% ori & authentic\n✅ Color: Black Glossy Crinkle\n✅ dustbag , tag , plastic ori, care instruction\n✅ made in korea\n✅ 27x12x5cm | strap 19cm\n✅ weight: 190-255gr",
    "foto": [
      "images/produk/p10-3.jpg"
    ]
  },
  {
    "nama": "Chiara Ferragni Vicky Eyelike Mini Bag",
    "kategori": "Bag",
    "harga": 900000,
    "jumlah": 2,
    "deskripsi": "Chiara Ferragni Vicky Eyelike Mini Bag ✨\n\n✅ 100% Original \n✅ 100% Authentic \n✅ Dust Bag & Tag \n✅ Defect\n✅ Ready Black & green\n✅ Size: 19 x 5.5 x 12 cm \n✅ Strap: 50cm \n✅ Handle: 7cm\n✅ Material: Nylon & Nabuk",
    "foto": [
      "images/produk/p11-1.jpg",
      "images/produk/p11-2.jpg",
      "images/produk/p11-3.jpg"
    ]
  },
  {
    "nama": "Cry Baby Cheer Up Baby Bracelet Blind Box",
    "kategori": "Pop Mart",
    "harga": 270000,
    "jumlah": 5,
    "deskripsi": "✅ 100% original & authentic\n✅ Blind Box & Sealed\n✅ READY\n✅ Ori pembelian dari Pop Mart Korea",
    "foto": [
      "images/produk/p12-1.jpg"
    ]
  },
  {
    "nama": "Rebecca Minkoff Glasses Case",
    "kategori": "Accessories",
    "harga": 500000,
    "jumlah": 0,
    "deskripsi": "• Leather\n• 3 warna berbeda\n• new old series",
    "foto": [
      "images/produk/p13-1.jpg",
      "images/produk/p13-2.jpg",
      "images/produk/p13-3.jpg",
      "images/produk/p13-4.jpg"
    ]
  },
  {
    "nama": "Miu Miu Lace Up Wedges Women's Shoes",
    "kategori": "Shoes",
    "harga": 3200000,
    "hargaSale": 1500000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original and authentic \n✅ Box\n✅ Color: Black\n✅ Size: 39\n✅ Small Defect",
    "foto": [
      "images/produk/p14-1.jpg"
    ]
  },
  {
    "nama": "SEAVEES - Trina Turk Monterey Sneaker",
    "kategori": "Shoes",
    "harga": 600000,
    "hargaSale": 200000,
    "jumlah": 1,
    "deskripsi": "- Size: 41.5\n- 100% Original\n- New old series",
    "foto": [
      "images/produk/p15-1.jpg",
      "images/produk/p15-2.jpg",
      "images/produk/p15-3.jpg",
      "images/produk/p15-4.jpg"
    ]
  },
  {
    "nama": "Steve Madden Boots",
    "kategori": "Shoes",
    "harga": 750000,
    "jumlah": 1,
    "deskripsi": "Steve Madden Shoes boots white\n✅ new old series\n✅ original item\n✅ small defect",
    "foto": [
      "images/produk/p16-1.jpg",
      "images/produk/p16-2.jpg",
      "images/produk/p16-3.jpg",
      "images/produk/p16-4.jpg",
      "images/produk/p16-5.jpg"
    ]
  },
  {
    "nama": "LC LGP BUMBAG WHITE & RED",
    "kategori": "Bag",
    "harga": 3000000,
    "hargaSale": 2500000,
    "jumlah": 3,
    "deskripsi": "• ori 100%\n• plastic bag\n• red (2pcs) and white (1pcs)\n• strap adjustable",
    "foto": [
      "images/produk/p17-1.jpg",
      "images/produk/p17-2.jpg",
      "images/produk/p17-3.jpg",
      "images/produk/p17-4.jpg",
      "images/produk/p17-5.jpg"
    ]
  },
  {
    "nama": "FURLA - MINI METROPOLIS GLITTER",
    "kategori": "Bag",
    "harga": 2185000,
    "hargaSale": 1500000,
    "jumlah": 1,
    "deskripsi": "new old series\n✅ 98% good condition\n✅ original & authentic 100%\n✅ dustbag\n✅ crossbodybag\n✅ Furla mini metropolis, luxury bag made in france",
    "foto": [
      "images/produk/p18-1.jpg",
      "images/produk/p18-2.jpg",
      "images/produk/p18-3.jpg",
      "images/produk/p18-4.jpg"
    ]
  },
  {
    "nama": "MK Jet Set Travel Lanyard",
    "kategori": "Accessories",
    "harga": 1100000,
    "hargaSale": 800000,
    "jumlah": 4,
    "deskripsi": "• Brand: MK\n• Model: Jet Set Travel Lanyard\n• Material: Genuine Leather (Kulit Asli)\n• Condition: NEW & mulus\n• Kelengkapan: With tag\n• Authenticity: 100% Ori Authentic",
    "foto": [
      "images/produk/p19-1.jpg",
      "images/produk/p19-2.jpg",
      "images/produk/p19-3.jpg",
      "images/produk/p19-4.jpg",
      "images/produk/p19-5.jpg"
    ]
  },
  {
    "nama": "Madden Girl Lexxx Taupe Fab",
    "kategori": "Shoes",
    "harga": 805000,
    "hargaSale": 300000,
    "jumlah": 1,
    "deskripsi": "• original & authentic 100%\n• New old series\n• small defect \n• 99% good condition\n• Size 6US only\n• tinggi 10 cm",
    "foto": [
      "images/produk/p20-1.jpg",
      "images/produk/p20-2.jpg",
      "images/produk/p20-3.jpg",
      "images/produk/p20-4.jpg",
      "images/produk/p20-5.jpg"
    ]
  },
  {
    "nama": "Coach LTH LG Ranger Xbody Women's Bag",
    "kategori": "Bag",
    "harga": 1850000,
    "jumlah": 1,
    "deskripsi": "Coach LTH LG Ranger Xbody Women's Bag\n✅ 100% original and authentic\n✅ Dust bag\n✅ DEFECT ITEM TANYA DETAIL\n✅ READY STOCK\n✅ Color: Red\n✅ Material: Leather",
    "foto": [
      "images/produk/p21-1.jpg",
      "images/produk/p21-2.jpg",
      "images/produk/p21-3.jpg"
    ]
  },
  {
    "nama": "BELT BAG AQUA",
    "kategori": "Bag",
    "harga": 300000,
    "jumlah": 1,
    "deskripsi": "• defect sesuai foto\n• new defect item",
    "foto": [
      "images/produk/p22-1.jpg",
      "images/produk/p22-2.jpg",
      "images/produk/p22-3.jpg",
      "images/produk/p22-4.jpg",
      "images/produk/p22-5.jpg",
      "images/produk/p22-6.jpg"
    ]
  },
  {
    "nama": "PUMA - SLING BAG ARMY",
    "kategori": "Bag",
    "harga": 250000,
    "jumlah": 9,
    "deskripsi": "• new \n• no defect\n• army \n• bisa jadi waistbag",
    "foto": [
      "images/produk/p23-1.jpg",
      "images/produk/p23-2.jpg",
      "images/produk/p23-3.jpg",
      "images/produk/p23-4.jpg"
    ]
  },
  {
    "nama": "Tory Burch Bumbag | Sling Bag Wanita",
    "kategori": "Bag",
    "harga": 1000000,
    "jumlah": 1,
    "deskripsi": "Tory Burch Bumbag | Sling Bag Wanita\n✅ New old series\n✅ good condition 98%\n✅ more info dm",
    "foto": [
      "images/produk/p24-1.jpg",
      "images/produk/p24-2.jpg",
      "images/produk/p24-3.jpg"
    ]
  },
  {
    "nama": "Kenzo Paris Bumbag Salmon",
    "kategori": "Bag",
    "harga": 2600000,
    "hargaSale": 2000000,
    "jumlah": 1,
    "deskripsi": "Kenzo Paris Bumbag Salmon\n✅ 100% Original & Authentic\n✅ Tag",
    "foto": [
      "images/produk/p25-1.jpg"
    ]
  },
  {
    "nama": "FURLA MOTIF PUTIH",
    "kategori": "Bag",
    "harga": 1500000,
    "jumlah": 1,
    "deskripsi": "• New defect old series\n• defect sesuai foto\n• more info dm\n• dust bag",
    "foto": [
      "images/produk/p26-1.jpg",
      "images/produk/p26-2.jpg",
      "images/produk/p26-3.jpg",
      "images/produk/p26-4.jpg"
    ]
  },
  {
    "nama": "Schutz / Cady Lee Single Band Heels",
    "kategori": "Shoes",
    "harga": 1600000,
    "hargaSale": 600000,
    "jumlah": 1,
    "deskripsi": "Schutz / Cady Lee Single Band Heels\n✅ 100% original and authentic\n✅ READY STOCK\n✅ Color: Black\n✅ Size: 6\n✅ Heels: 9 Cm",
    "foto": [
      "images/produk/p27-1.jpg"
    ]
  },
  {
    "nama": "Stella McCartney Hackney Star",
    "kategori": "Bag",
    "harga": 7900000,
    "hargaSale": 3000000,
    "jumlah": 2,
    "deskripsi": "✅ 100% Original and authentic\n✅ Tag & Box\n✅ Condition: New Old Series\n✅ Ready Size: 38 & 37.5",
    "foto": [
      "images/produk/p28-1.jpg",
      "images/produk/p28-2.jpg",
      "images/produk/p28-3.jpg",
      "images/produk/p28-4.jpg"
    ]
  },
  {
    "nama": "VINCE WESTPORT PLATFORM SANDAL",
    "kategori": "Sandal",
    "harga": 1600000,
    "hargaSale": 500000,
    "jumlah": 1,
    "deskripsi": "VINCE WESTPORT PLATFORM SANDAL\n✅ 100% original and authentic\n✅ READY STOCK\n✅ Color: Black\n✅ Size: 9.5 US",
    "foto": [
      "images/produk/p29-1.jpg",
      "images/produk/p29-2.jpg",
      "images/produk/p29-3.jpg"
    ]
  },
  {
    "nama": "SEASON 3 BOOT - SIENNA NYLON",
    "kategori": "Shoes",
    "harga": 2600000,
    "hargaSale": 600000,
    "jumlah": 2,
    "deskripsi": "• Rock (Nude) size 35\n• Burnt (Orange) size 35 & 36\n• Defect",
    "foto": [
      "images/produk/p30-1.jpg",
      "images/produk/p30-2.jpg",
      "images/produk/p30-3.jpg",
      "images/produk/p30-4.jpg",
      "images/produk/p30-5.jpg",
      "images/produk/p30-6.jpg"
    ]
  },
  {
    "nama": "PPG X MOLLY ACTION FIGURE",
    "kategori": "Pop Mart",
    "harga": 1249997,
    "jumlah": 3,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ BlindBox\n✅ Ori Korea",
    "foto": [
      "images/produk/p31-1.jpg"
    ]
  },
  {
    "nama": "MICHAEL KORS Keaton Stripe Sneakers Glitter Chain Mesh",
    "kategori": "Shoes",
    "harga": 1000000,
    "hargaSale": 500000,
    "jumlah": 2,
    "deskripsi": "MICHAEL KORS Keaton Stripe Sneakers Glitter Chain Mesh\n✅ 100% original and authentic\n✅ Box\n✅ READY STOCK\n✅ Color: Black silver glitter\n✅ Size: 35 & 35.5",
    "foto": [
      "images/produk/p32-1.jpg",
      "images/produk/p32-2.jpg",
      "images/produk/p32-3.jpg",
      "images/produk/p32-4.jpg",
      "images/produk/p32-5.jpg"
    ]
  },
  {
    "nama": "MICHAEL KORS Finch Lace Ups Canvas",
    "kategori": "Shoes",
    "harga": 1350000,
    "hargaSale": 600000,
    "jumlah": 0,
    "deskripsi": "✅ 100% original and authentic\n✅ Box\n✅ Ready Cream 35.5 & 36\n✅ Small Defect",
    "foto": [
      "images/produk/p33-1.jpg",
      "images/produk/p33-2.jpg"
    ]
  },
  {
    "nama": "POP MART - Spotlight 13th Anniversay Pendant Blindbox",
    "kategori": "Pop Mart",
    "harga": 350000,
    "jumlah": 2,
    "deskripsi": "POP MART - Spotlight 13th Anniversay Pendant Blindbox\n✅ 100% original & authentic\n✅ Sealed\n✅ Asal POP MART KL original bisa scan dan cek nomor barcode",
    "foto": [
      "images/produk/p34-1.jpg",
      "images/produk/p34-2.jpg",
      "images/produk/p34-3.jpg"
    ]
  },
  {
    "nama": "Michael Kors Ava Extra Small",
    "kategori": "Bag",
    "harga": 1000000,
    "jumlah": 1,
    "deskripsi": "• 100% original and authentic \n• Color: Black\n• Material: Leather\n• Strap for shoulder bag style\n• Small Defect",
    "foto": [
      "images/produk/p35-1.jpg"
    ]
  },
  {
    "nama": "CHIARA FERRAGNI STAR GLITTER - GREY Women's Sneakers",
    "kategori": "Shoes",
    "harga": 3000000,
    "hargaSale": 900000,
    "jumlah": 1,
    "deskripsi": "CHIARA FERRAGNI STAR GLITTER - GREY Women's Sneakers ✨\n✅ 100% original and authentic\n✅ READY STOCK\n✅ Color: Grey\n✅ Size: 37",
    "foto": [
      "images/produk/p36-1.jpg"
    ]
  },
  {
    "nama": "POP CUTE RABBIT WOW BAG",
    "kategori": "Pop Mart",
    "harga": 500000,
    "jumlah": 4,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Ori from Pop Mart KL",
    "foto": [
      "images/produk/p37-1.jpg",
      "images/produk/p37-2.jpg",
      "images/produk/p37-3.jpg"
    ]
  },
  {
    "nama": "Tory Burch Espadrilles White",
    "kategori": "Shoes",
    "harga": 950000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original and authentic \n✅ Box \n✅ Small Defect\n✅ Size 6.5",
    "foto": [
      "images/produk/p38-1.jpg"
    ]
  },
  {
    "nama": "THE MONSTERS - Labubu Flip With Me - Sealed",
    "kategori": "Pop Mart",
    "harga": 2800000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ 40 cm\n✅ Ori pembelian korea",
    "foto": [
      "images/produk/p39-1.jpg",
      "images/produk/p39-2.jpg",
      "images/produk/p39-3.jpg",
      "images/produk/p39-4.jpg"
    ]
  },
  {
    "nama": "Tory Burch Lee Radzwill Petite Bag",
    "kategori": "Bag",
    "harga": 3800000,
    "jumlah": 1,
    "deskripsi": "Adidas Small Logo Women's Backpack\n✅ 100% Original and authentic\n✅ Tag & Dustbag\n✅ READY STOCK\n✅ Color: Mango\n✅ Condition: New\n✅ Size:  13 x 20.5 x 5.5 Cm\n✅ Top Handle: 10,1 Cm\n✅ Strap: 56,6 Cm \nHIGHLIGHT:\n✅ Fits all phone sizes up to an iPhone XS and Samsung Galaxy S9+\n✅ 1 interior card pocket\n✅ Made of specially treated Italian leather — any grain marks are a natural characteristic of the design, making each handbag unique",
    "foto": [
      "images/produk/p40-1.jpg",
      "images/produk/p40-2.jpg",
      "images/produk/p40-3.jpg"
    ]
  },
  {
    "nama": "CRYBABY X POWERPUFF GIRLS PPG FIGURE",
    "kategori": "Pop Mart",
    "harga": 315000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ READY 1 PCS BLOSSOM\n✅ Ori pembelian dari Pop Mart Korea",
    "foto": [
      "images/produk/p41-1.jpg"
    ]
  },
  {
    "nama": "Chiara Ferragni Flirting Vinyl Maxi Belt Bag",
    "kategori": "Bag",
    "harga": 1250000,
    "jumlah": 2,
    "deskripsi": "Chiara Ferragni Flirting Black Vinyl Maxi Belt Bag\n✅ 100% original\n✅ 100% Authentic\n✅ Dustbag and Tag\n✅ READY STOCK\n✅ Color: Black and Pink\n✅ Material: Vinyl\n✅ Size: 35 x 7 x 15 cm \nHIGHLIGHT:\n✅ Made of glossy vinyl\n✅ Iconic Flirting Eyes Wink Embroidery\n✅ Grosgrain belt\n✅ Zip Closure\n✅ One Zip Pocket Side",
    "foto": [
      "images/produk/p42-1.jpg",
      "images/produk/p42-2.jpg"
    ]
  },
  {
    "nama": "CAREBEARS UNLOCK THE MAGIC PLUSH BLIND BOX CARE BEARS",
    "kategori": "Pop Mart",
    "harga": 235000,
    "jumlah": 9,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Harga untuk 1 pcs bukan 1 box",
    "foto": [
      "images/produk/p43-1.jpg",
      "images/produk/p43-2.jpg",
      "images/produk/p43-3.jpg"
    ]
  },
  {
    "nama": "The Monster Fall in the Wild Bucket Hat Blind Box",
    "kategori": "Pop Mart",
    "harga": 385000,
    "jumlah": 8,
    "deskripsi": "✅ 100% original & authentic\n✅ Blind Box & Sealed\n✅ READY\n✅ POPMART Korea",
    "foto": [
      "images/produk/p44-1.jpg"
    ]
  },
  {
    "nama": "TWINKLE TWINKLE OH MY CHARMING BRAIN PENDANT BLINDBOX",
    "kategori": "Pop Mart",
    "harga": 315000,
    "jumlah": 7,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Pop Mart KL",
    "foto": [
      "images/produk/p45-1.jpg",
      "images/produk/p45-2.jpg",
      "images/produk/p45-3.jpg"
    ]
  },
  {
    "nama": "Furla Mini Metropolis DJ Mini Crossbody Bag",
    "kategori": "Bag",
    "harga": 1500000,
    "jumlah": 5,
    "deskripsi": "Find Onyx Leather and Suede Metropolis DJ Mini Crossbody Bag w/Star by Furla \n•  100% original and authentic \n• Color: Black Grey\n• Material: Leather & Suede",
    "foto": [
      "images/produk/p46-1.jpg"
    ]
  },
  {
    "nama": "Labubu The Monster Enchanted By The Seaside Airpods",
    "kategori": "Pop Mart",
    "harga": 525000,
    "jumlah": 4,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ READY\n✅ Ori pembelian dari Pop Mart Korea",
    "foto": [
      "images/produk/p47-1.jpg"
    ]
  },
  {
    "nama": "Salvatore Ferragamo Bracelet BR Pelle",
    "kategori": "Accessories",
    "harga": 1350000,
    "jumlah": 3,
    "deskripsi": "✅ 100% Original \n✅ 100% Authentic \n✅ tag & dust bag \n✅ Color: Macaron\n✅ Material: 20% Brass , 80% Leather",
    "foto": [
      "images/produk/p48-1.jpg",
      "images/produk/p48-2.jpg",
      "images/produk/p48-3.jpg"
    ]
  },
  {
    "nama": "DIOR Fusion Women’s Shoes",
    "kategori": "Shoes",
    "harga": 7500000,
    "hargaSale": 5500000,
    "jumlah": 2,
    "deskripsi": "✅ 100% Original & Authentic \n✅ Color: Black and White\n✅ New Old Series\n✅ Ready Black size 35.5 (1pcs)\n✅ Ready White size 35 (1pcs)",
    "foto": [
      "images/produk/p49-1.jpg",
      "images/produk/p49-2.jpg",
      "images/produk/p49-3.jpg",
      "images/produk/p49-4.jpg"
    ]
  },
  {
    "nama": "PINOJELLY Make A Wish Series Pendant Blind Box",
    "kategori": "Pop Mart",
    "harga": 195000,
    "jumlah": 3,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Asal POP MART KL",
    "foto": [
      "images/produk/p50-1.jpg",
      "images/produk/p50-2.jpg",
      "images/produk/p50-3.jpg"
    ]
  },
  {
    "nama": "HACIPUPU Adventure in the wood Lanyard Pendant Blind Box",
    "kategori": "Pop Mart",
    "harga": 210000,
    "jumlah": 3,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Asal POP MART KL",
    "foto": [
      "images/produk/p51-1.jpg",
      "images/produk/p51-2.jpg",
      "images/produk/p51-3.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld K/ Essential JKRD SM Bowling",
    "kategori": "Bag",
    "harga": 4800000,
    "hargaSale": 1000000,
    "jumlah": 2,
    "deskripsi": "✅ 100% Original\n✅ 100% Authentic\n✅ Label & Dustbag & tag\n✅ Ready Mock Orange & Blue\n✅ Material: cotton, poliuretan, polyester\n• Can be a handle or cross bag that closed with zipper\n• Detachable strap\n• Detailed with Jacquard pattern\n• Embossed brand logo on side",
    "foto": [
      "images/produk/p52-1.jpg",
      "images/produk/p52-2.jpg",
      "images/produk/p52-3.jpg",
      "images/produk/p52-4.jpg",
      "images/produk/p52-5.jpg",
      "images/produk/p52-6.jpg",
      "images/produk/p52-7.jpg"
    ]
  },
  {
    "nama": "Chiara Ferragni Range O - Eye Star Logo Women's Wallet",
    "kategori": "Bag",
    "harga": 2500000,
    "hargaSale": 1500000,
    "jumlah": 2,
    "deskripsi": "✅ Color: Black & Pink\n✅ Material: PATENT PU LEATHER\n✅ Size: 11 x 5 x 20 cm \n• Embroidered details on the front\n• Closure with zip\n• Removable shoulder strap in logoed metal mesh with non-slip shoulder strap\n• Back pocket closed with snap button, ideal for storing a smartphone. \n• The inside of this mini bag is light blue and has pockets for cards and documents and a large zipped coin pocket",
    "foto": [
      "images/produk/p53-1.jpg",
      "images/produk/p53-2.jpg",
      "images/produk/p53-3.jpg",
      "images/produk/p53-4.jpg",
      "images/produk/p53-5.jpg",
      "images/produk/p53-6.jpg",
      "images/produk/p53-7.jpg"
    ]
  },
  {
    "nama": "Y3 CROSS LANE RUN SHOES",
    "kategori": "Shoes",
    "harga": 1600000,
    "hargaSale": 600000,
    "jumlah": 2,
    "deskripsi": "✅ Box\n✅ Black\n✅ Defect Item",
    "foto": [
      "images/produk/p54-1.jpg",
      "images/produk/p54-2.jpg",
      "images/produk/p54-3.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld Ikonik 2.0 Mono PC POC",
    "kategori": "Bag",
    "harga": 2675000,
    "hargaSale": 1800000,
    "jumlah": 2,
    "deskripsi": "✅ Label & Dustbag & tag\n✅ Ready Mock Orange & Black\n✅ Outside Polyurethane 100%\n• Dimensions: 21 cm x 5cm x 13cm\n• Weight: approx. 255 g\n• 1 cordon: approx. 75 cm\n• shoulder bag is closed with zipper\n• In the main subject 1 slide-in compartment\n• Equipped with reinforced floor\n• Owns spacious main compartment",
    "foto": [
      "images/produk/p55-1.jpg",
      "images/produk/p55-2.jpg",
      "images/produk/p55-3.jpg",
      "images/produk/p55-4.jpg"
    ]
  },
  {
    "nama": "MARC JACOBS Snapshots Women's Bag",
    "kategori": "Bag",
    "harga": 4800000,
    "hargaSale": 1900000,
    "jumlah": 2,
    "deskripsi": "✅ Dust Bag\n• Ready Color: Red & Blue\n• Size: 18 x 6.6 x 11 cm\n• Material: Leather",
    "foto": [
      "images/produk/p56-1.jpg",
      "images/produk/p56-2.jpg",
      "images/produk/p56-3.jpg"
    ]
  },
  {
    "nama": "Crybaby Sunset Concert Tumbler",
    "kategori": "Pop Mart",
    "harga": 745000,
    "jumlah": 2,
    "deskripsi": "✅ 100% original & authentic\\\n✅ Sealed\n✅ Asal Pop Mart KL",
    "foto": [
      "images/produk/p57-1.jpg",
      "images/produk/p57-2.jpg",
      "images/produk/p57-3.jpg"
    ]
  },
  {
    "nama": "POP MART CRYBABY CHEER UP BABY! PLUSH DOLL",
    "kategori": "Pop Mart",
    "harga": 1400000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ READY\n✅ Asal Pop Mart Korea",
    "foto": [
      "images/produk/p58-1.jpg"
    ]
  },
  {
    "nama": "POP MART Power Puff Girl (PPG) x Cry Baby Card Holder",
    "kategori": "Pop Mart",
    "harga": 320000,
    "jumlah": 2,
    "deskripsi": "✅ 100% original & authentic\n✅ Blind Box & Sealed\n✅ READY\n✅ Ori pembelian dari Pop Mart Korea",
    "foto": [
      "images/produk/p59-1.jpg",
      "images/produk/p59-2.jpg",
      "images/produk/p59-3.jpg"
    ]
  },
  {
    "nama": "Michael Kors Gabby Small Black & Cream Women's Bag",
    "kategori": "Bag",
    "harga": 2100000,
    "hargaSale": 1600000,
    "jumlah": 2,
    "deskripsi": "•Ready Color: Black & Cream\n• Material: Leather\n• Strap for shoulder + crossbody bag style\n• Adjustable + Undetachable strap",
    "foto": [
      "images/produk/p60-1.jpg",
      "images/produk/p60-2.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld K/kushion Pochett Black Shoulder Bag",
    "kategori": "Bag",
    "harga": 2500000,
    "hargaSale": 2000000,
    "jumlah": 2,
    "deskripsi": "✅ tag & dustbag",
    "foto": [
      "images/produk/p61-1.jpg"
    ]
  },
  {
    "nama": "MLB NY Yankees Classic Monogram Jacquard Crossbody Bag (Small Size)",
    "kategori": "Bag",
    "harga": 1350000,
    "jumlah": 1,
    "deskripsi": "- original from korea",
    "foto": [
      "images/produk/p62-1.jpg",
      "images/produk/p62-2.jpg",
      "images/produk/p62-3.jpg",
      "images/produk/p62-4.jpg"
    ]
  },
  {
    "nama": "MLB Monogram Diamond Jacquard Mini Bucket Bag",
    "kategori": "Bag",
    "harga": 1000000,
    "jumlah": 2,
    "deskripsi": "✅ Tag & Paper Bag \n✅ Color: Black\n✅ Size: 12 x 16.5 x 10 Cm\n✅ Material: Polyester & Synthetic Leather",
    "foto": [
      "images/produk/p64-1.jpg",
      "images/produk/p64-2.jpg",
      "images/produk/p64-3.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld Knotted Medium SB Bag",
    "kategori": "Bag",
    "harga": 4800000,
    "hargaSale": 3000000,
    "jumlah": 1,
    "deskripsi": "• Material: 65% Recycled Leather 16% Polyester 19% Polyurethane \n• Size: 41 x 9 x 30 cm\n• Blue logo KL \n• dustbag and tag",
    "foto": [
      "images/produk/p65-1.jpg",
      "images/produk/p65-2.jpg",
      "images/produk/p65-3.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld Ikonik Black Vanity Bag With Long Strap",
    "kategori": "Bag",
    "harga": 3400000,
    "hargaSale": 2500000,
    "jumlah": 1,
    "deskripsi": "• Color: Black \n• Material: Leather \n• Lining: Textile \n• Size: 24 x 8,8 x 15 cm \n• Handle: 8cm \n• Fastening with zip \n• Pattern is printed\n• Detail with to way zipper \n• Grip is extra strong",
    "foto": [
      "images/produk/p66-1.jpg",
      "images/produk/p66-2.jpg",
      "images/produk/p66-3.jpg",
      "images/produk/p66-4.jpg"
    ]
  },
  {
    "nama": "Valentino Wallet Army",
    "kategori": "Wallet",
    "harga": 3150000,
    "jumlah": 1,
    "deskripsi": "✅ Tag\n✅ Color: Army\n✅ Inner Red",
    "foto": [
      "images/produk/p67-1.jpg",
      "images/produk/p67-2.jpg",
      "images/produk/p67-3.jpg"
    ]
  },
  {
    "nama": "JEFFREY CAMPBELL CHARLIN MULES",
    "kategori": "Shoes",
    "harga": 1000000,
    "hargaSale": 300000,
    "jumlah": 1,
    "deskripsi": "• Color: Blue\n• Defect\n• Ready size 8",
    "foto": [
      "images/produk/p68-1.jpg",
      "images/produk/p68-2.jpg",
      "images/produk/p68-3.jpg"
    ]
  },
  {
    "nama": "Bufalo LONDON CHAILO SNEAKERS",
    "kategori": "Shoes",
    "harga": 1600000,
    "hargaSale": 300000,
    "jumlah": 1,
    "deskripsi": "• Color: Off White with Dark Brown\n• Size 37\n•  Defect",
    "foto": [
      "images/produk/p70-1.jpg",
      "images/produk/p70-2.jpg",
      "images/produk/p70-3.jpg",
      "images/produk/p70-4.jpg",
      "images/produk/p70-5.jpg",
      "images/produk/p70-6.jpg"
    ]
  },
  {
    "nama": "Chiara Ferragni Range F - Eyelike Pocket",
    "kategori": "Bag",
    "harga": 1800000,
    "jumlah": 1,
    "deskripsi": "✅ Color: Pink and Black  \n✅ Material: Patent PU & Nylon \n✅ Size: 25 x 7 x 12 cm \n✅ Starp: 28cm (detachable) \n✅ Dustbag & Tag & Box olivetree",
    "foto": [
      "images/produk/p71-1.jpg",
      "images/produk/p71-2.jpg",
      "images/produk/p71-3.jpg"
    ]
  },
  {
    "nama": "COACH Women’s Teri Bag",
    "kategori": "Bag",
    "harga": 4750000,
    "jumlah": 1,
    "deskripsi": "• Color: Chalk\n• Material: Leather\n• 2 Strap: Chain + long strap leather\n• no shoulder bag strap only crossbody strap",
    "foto": [
      "images/produk/p72-1.jpg"
    ]
  },
  {
    "nama": "Tory Burch Double T Leather Sport Slide",
    "kategori": "Sandal",
    "harga": 2600000,
    "hargaSale": 2000000,
    "jumlah": 1,
    "deskripsi": "✅ tag & dust bag \n✅Color: Caribbean Mist \n✅Size: 6.5 US\n✅Material: Rubber (outsole)",
    "foto": [
      "images/produk/p73-1.jpg",
      "images/produk/p73-2.jpg",
      "images/produk/p73-3.jpg",
      "images/produk/p73-4.jpg",
      "images/produk/p73-5.jpg",
      "images/produk/p73-6.jpg"
    ]
  },
  {
    "nama": "Tory Burch Eleanor Jelly Slides in Petunia",
    "kategori": "Sandal",
    "harga": 2600000,
    "hargaSale": 2000000,
    "jumlah": 1,
    "deskripsi": "✅ tag & dust bag \n✅Color: Petunia 600\n✅Size: 8 US\n✅Material: Polyurethane 100%",
    "foto": [
      "images/produk/p74-1.jpg",
      "images/produk/p74-2.jpg",
      "images/produk/p74-3.jpg",
      "images/produk/p74-4.jpg"
    ]
  },
  {
    "nama": "MARC JACOBS Snapshots Silver Multi",
    "kategori": "Bag",
    "harga": 4800000,
    "hargaSale": 1900000,
    "jumlah": 1,
    "deskripsi": "• Color: Silver Multi\n• Size: 18 x 6.6 x 11 cm\n• Material: Leather",
    "foto": [
      "images/produk/p75-1.jpg",
      "images/produk/p75-2.jpg",
      "images/produk/p75-3.jpg",
      "images/produk/p75-4.jpg",
      "images/produk/p75-5.jpg"
    ]
  },
  {
    "nama": "Labubu x Spongebob Figurine",
    "kategori": "Pop Mart",
    "harga": 3000000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ READY\n✅ ori popmart korea",
    "foto": [
      "images/produk/p76-1.jpg",
      "images/produk/p76-2.jpg",
      "images/produk/p76-3.jpg",
      "images/produk/p76-4.jpg"
    ]
  },
  {
    "nama": "MINI BACKPACK RED WHITE NAVY",
    "kategori": "Bag",
    "harga": 400000,
    "jumlah": 1,
    "deskripsi": "✅ 100% ori\n✅ tag & plastic ori\n✅ 30t x 25p CM",
    "foto": [
      "images/produk/p77-1.jpg",
      "images/produk/p77-2.jpg",
      "images/produk/p77-3.jpg",
      "images/produk/p77-4.jpg"
    ]
  },
  {
    "nama": "Michael Kors Wilma Large",
    "kategori": "Bag",
    "harga": 2500000,
    "hargaSale": 2000000,
    "jumlah": 1,
    "deskripsi": "• Color: Black\n• Material: Leather\n•  Gold-tone hardware\n• Size 36x21x10 cm\n•  Handle drop: 28cm\n•  Interior details: back zip pocket, front slip pocket\n•  Lining: 100% polyester\n•  Zip fastening",
    "foto": [
      "images/produk/p78-1.jpg",
      "images/produk/p78-2.jpg",
      "images/produk/p78-3.jpg",
      "images/produk/p78-4.jpg"
    ]
  },
  {
    "nama": "LABUBU DRUNK IN SEA IPHONE 15 PRO CASING PLUS LANYARD",
    "kategori": "Pop Mart",
    "harga": 545000,
    "hargaSale": 350000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Dari Pop Mart KL",
    "foto": [
      "images/produk/p79-1.jpg",
      "images/produk/p79-2.jpg",
      "images/produk/p79-3.jpg"
    ]
  },
  {
    "nama": "THE MONSTERS LABUBU FALL IN WILD SERIES-Vinyl Plush Doll",
    "kategori": "Pop Mart",
    "harga": 2675000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Size: 20 x 15 x 40 cm\n✅ Material: 90%Polyester Fiber, 10%PE Particles",
    "foto": [
      "images/produk/p80-1.jpg",
      "images/produk/p80-2.jpg"
    ]
  },
  {
    "nama": "Tory Burch - Geo Logo Mini Shopper Tote Bag",
    "kategori": "Bag",
    "harga": 2000000,
    "jumlah": 1,
    "deskripsi": "✅ 100% Ori & authentic\n✅ Detachable Strap\n✅ Size:  14 x  4.5  x 17 cm\n✅ Color Ivory Neutral",
    "foto": [
      "images/produk/p81-1.jpg",
      "images/produk/p81-2.jpg"
    ]
  },
  {
    "nama": "MARGESHERWOOD ZIPPER SMALL WASHED BROWN",
    "kategori": "Bag",
    "harga": 3400000,
    "hargaSale": 2700000,
    "jumlah": 1,
    "deskripsi": "✅ Dust bag and paper bag \n· Handy strap body 1 + Shoulder strap 1\n· 90s-inspired silhouettes rectangle shape mini bag\n· detachable long strap\n· Marge sherwood logo in front of body\n· YKK zipper closure\n· Marge sherwood logo lining\n· Dust bag included",
    "foto": [
      "images/produk/p82-1.jpg"
    ]
  },
  {
    "nama": "SKULLPANDA THE SOUND LONG MOBILE PHONE CHAIN",
    "kategori": "Pop Mart",
    "harga": 800000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ Asal POP MART KL",
    "foto": [
      "images/produk/p83-1.jpg",
      "images/produk/p83-2.jpg"
    ]
  },
  {
    "nama": "Yosi Samra | Newton Block Heel Pumps",
    "kategori": "Shoes",
    "harga": 770000,
    "hargaSale": 400000,
    "jumlah": 1,
    "deskripsi": "• Height 5cm\n• Size 6\n• Black Nappa & Patent Leather",
    "foto": [
      "images/produk/p84-1.jpg"
    ]
  },
  {
    "nama": "Michael Kors Wilma Leather Shoulder Bag",
    "kategori": "Bag",
    "harga": 2100000,
    "hargaSale": 1700000,
    "jumlah": 1,
    "deskripsi": "• Color: Cream\n• High-quality texture consisting of napa leather in beige provides an enduring character\n• Inner material consists of practical, taupe colored textile with designer logo\n• Stylish look, thanks to gold colored metal detailing\n• Detachable and adjustable shoulder strap made from robust leather for good grip as well as a flexible and individualized fit (approx. 26 cm to 36 cm)\n• Fastened via tough zipper\n• Flexible and uncomplicated item storage is provided by one main pocket\n• One further inner pocket ensures order and separate protection\n• Dimensions (W x H x D): 26.5 cm x 13.5 cm x 7 cm\n• Weight: 365 g",
    "foto": [
      "images/produk/p85-1.jpg",
      "images/produk/p85-2.jpg",
      "images/produk/p85-3.jpg",
      "images/produk/p85-4.jpg",
      "images/produk/p85-5.jpg"
    ]
  },
  {
    "nama": "CRYBABY SUNSET CONCERT PLUSH DOLL",
    "kategori": "Pop Mart",
    "harga": 1140000,
    "jumlah": 1,
    "deskripsi": "✅ 100% original & authentic\n✅ Sealed\n✅ READY & Ori pembelian dari Pop Mart Korea",
    "foto": [
      "images/produk/p86-1.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld K/Style Boucle Tote Bag Black",
    "kategori": "Bag",
    "harga": 3000000,
    "hargaSale": 2400000,
    "jumlah": 1,
    "deskripsi": "✅ 100% ori & authentic\n✅ tag & dustbag",
    "foto": [
      "images/produk/p87-1.jpg",
      "images/produk/p87-2.jpg",
      "images/produk/p87-3.jpg",
      "images/produk/p87-4.jpg"
    ]
  },
  {
    "nama": "Coach Slim Accordion Zip Wallet Horse Carriage New York",
    "kategori": "Wallet",
    "harga": 850000,
    "hargaSale": 400000,
    "jumlah": 2,
    "deskripsi": "✅ Tag\n• Color: Black Grey\n• Material: Printed Coated Canvas\n• 20 (P) x 2 (L) x 8.8 (T) cm",
    "foto": [
      "images/produk/p88-1.jpg",
      "images/produk/p88-2.jpg",
      "images/produk/p88-3.jpg"
    ]
  },
  {
    "nama": "LABUBU DRUNK IN SEA TUMBLER",
    "kategori": "Pop Mart",
    "harga": 500000,
    "hargaSale": 350000,
    "jumlah": 1,
    "deskripsi": "✅ Sealed\n✅ Asal POP MART KL original bisa scan dan cek nomor barcode",
    "foto": [
      "images/produk/p89-1.jpg",
      "images/produk/p89-2.jpg",
      "images/produk/p89-3.jpg"
    ]
  },
  {
    "nama": "Manu Attelier XX Mini Cylinder Shoulder Bag",
    "kategori": "Bag",
    "harga": 4800000,
    "hargaSale": 3000000,
    "jumlah": 1,
    "deskripsi": "• Red bole Soft Calf Leather\n• Beige lining\n• Removable Gold Chunky Chain Strap\n• Removable Red bole Leather Strap\n• Dimensions: 24 cm W x 9 cm H\n• Made in Türkiye",
    "foto": [
      "images/produk/p90-1.jpg",
      "images/produk/p90-2.jpg",
      "images/produk/p90-3.jpg",
      "images/produk/p90-4.jpg"
    ]
  },
  {
    "nama": "Manu Atelier XX Mini Cylinder Logo Plaque",
    "kategori": "Bag",
    "harga": 4150000,
    "jumlah": 1,
    "deskripsi": "• Fabric \n• Width: 29.5cm, Depth: 12.5cm, Strap: 40.5cm,\n• Handle: 12.5cm\n• Made in Türkiye\n• Shoulder & Crossbodybag",
    "foto": [
      "images/produk/p91-1.jpg",
      "images/produk/p91-2.jpg",
      "images/produk/p91-3.jpg",
      "images/produk/p91-4.jpg"
    ]
  },
  {
    "nama": "Bufalo London Colby Sneakers Beige Green",
    "kategori": "Shoes",
    "harga": 1600000,
    "hargaSale": 900000,
    "jumlah": 1,
    "deskripsi": "• Color: Green Beige\n• Size 41\n• Dust Bag + Box\n• small defect",
    "foto": [
      "images/produk/p92-1.jpg",
      "images/produk/p92-2.jpg",
      "images/produk/p92-3.jpg",
      "images/produk/p92-4.jpg"
    ]
  },
  {
    "nama": "Valentino LTN Embroidered Baseball Cap",
    "kategori": "Accessories",
    "harga": 3750000,
    "jumlah": 1,
    "deskripsi": "- Color: Black\n- Material: Cotton\n- Dimensions: 570 mm\n- Made in: Italy",
    "foto": [
      "images/produk/p93-1.jpg",
      "images/produk/p93-2.jpg"
    ]
  },
  {
    "nama": "Tory Burch Small Twill Tory Tote Bag",
    "kategori": "Bag",
    "harga": 4400000,
    "jumlah": 1,
    "deskripsi": "• H22.5cm x W31.5cm x D10cm approx.\n• Snap clip\n• Twin top handles\n• Silver-tone hardware\n• Presented with a Tory Burch dust bag\n• Material: Canvas",
    "foto": [
      "images/produk/p94-1.jpg",
      "images/produk/p94-2.jpg",
      "images/produk/p94-3.jpg",
      "images/produk/p94-4.jpg"
    ]
  },
  {
    "nama": "Saint Laurent Pink Dove Leather",
    "kategori": "Shoes",
    "harga": 6300000,
    "jumlah": 1,
    "deskripsi": "• Color: Pink\n• Material: Matte Finish Leather\n• Size: 37\n- Small Defect (yes) chat admin for detail",
    "foto": [
      "images/produk/p95-1.jpg"
    ]
  },
  {
    "nama": "Vince Wilden Platform Slip On",
    "kategori": "Shoes",
    "harga": 1600000,
    "hargaSale": 900000,
    "jumlah": 1,
    "deskripsi": "• Color: Grey\n• Size: 10",
    "foto": [
      "images/produk/p96-1.jpg",
      "images/produk/p96-2.jpg"
    ]
  },
  {
    "nama": "Steve Madden Jude Block Heels Booties Suede",
    "kategori": "Shoes",
    "harga": 1400000,
    "hargaSale": 500000,
    "jumlah": 1,
    "deskripsi": "• Size 7 \n• Material Suede \n• Heels 7 cm\n• Color Mauve",
    "foto": [
      "images/produk/p97-1.jpg",
      "images/produk/p97-2.jpg",
      "images/produk/p97-3.jpg"
    ]
  },
  {
    "nama": "MLB Monogram Mini Crossbag NY Yankees",
    "kategori": "Bag",
    "harga": 1500000,
    "hargaSale": 1000000,
    "jumlah": 1,
    "deskripsi": "- Color: Off White\n- Size: 18 x 5.5 x 11.5 cm\n- Material: Polyester",
    "foto": [
      "images/produk/p98-1.jpg",
      "images/produk/p98-2.jpg",
      "images/produk/p98-3.jpg",
      "images/produk/p98-4.jpg"
    ]
  },
  {
    "nama": "Tory Burch Bubble Jelly Slide",
    "kategori": "Sandal",
    "harga": 2400000,
    "hargaSale": 1500000,
    "jumlah": 0,
    "deskripsi": "- Color: Tory Red Deep Purple Light Cream\n- Size: 7 US\n- Lining: Rubber 100%\n- Sole: Rubber 100%\n- Outer: Thermoplastic Polyurethane (TPU) 100%",
    "foto": [
      "images/produk/p99-1.jpg",
      "images/produk/p99-2.jpg",
      "images/produk/p99-3.jpg"
    ]
  },
  {
    "nama": "Coach Penelope Shoulder Bag Brown",
    "kategori": "Bag",
    "harga": 4250000,
    "jumlah": 1,
    "deskripsi": "✅ Dust Bag\n✅ Receipt\n✅ Paper Bag\n• Size: 26 x 2 x 19 cm\n• Material: Leather\n• Color: Brown\n• Contidion: New \n• Fabric Lining\n• One Zip Pocket\n• Adjustable Strap",
    "foto": [
      "images/produk/p100-1.jpg",
      "images/produk/p100-2.jpg",
      "images/produk/p100-3.jpg",
      "images/produk/p100-4.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld - Skuare Embossed SM Tote",
    "kategori": "Bag",
    "harga": 3700000,
    "hargaSale": 3000000,
    "jumlah": 1,
    "deskripsi": "• Twin top handles and detachable shoulder strap \n• Interior slip pocket \n• Embossed KARL logo and detachable KL hanging charm \n• Magnetic flap closure \n• Size: 20 x 9 x 15 Cm \n• Material: 100% Polyurethane (outer)",
    "foto": [
      "images/produk/p101-1.jpg",
      "images/produk/p101-2.jpg"
    ]
  },
  {
    "nama": "Tory Burch Fleming Soft Small Convertible Shoulder Bag",
    "kategori": "Bag",
    "harga": 5600000,
    "jumlah": 1,
    "deskripsi": "• Woven gold-tone shoulder strap\n• all-over diamond piping\n• double T monogram \n• Snap-fastening front flap",
    "foto": [
      "images/produk/p102-1.jpg",
      "images/produk/p102-2.jpg",
      "images/produk/p102-3.jpg",
      "images/produk/p102-4.jpg",
      "images/produk/p102-5.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld Ikonik 2.0 Mono CC Tote",
    "kategori": "Bag",
    "harga": 4200000,
    "hargaSale": 3000000,
    "jumlah": 1,
    "deskripsi": "• Zip-top closure\n• Twin top handles\n• All-over KARL Monogram and Ikonik Karl design\n• Ikonik Karl 2.0 hanging charm\n• Composition: 100% POLYURETHANE\n• Size: 35 x 16.5 x 29 CM",
    "foto": [
      "images/produk/p103-1.jpg",
      "images/produk/p103-2.jpg",
      "images/produk/p103-3.jpg",
      "images/produk/p103-4.jpg"
    ]
  },
  {
    "nama": "Tory Burch Twill Canvas Tote Large",
    "kategori": "Bag",
    "harga": 4600000,
    "jumlah": 1,
    "deskripsi": "• Snap closure\n• Exterior and Interior Patch Pockets \n• Leather handle and base, grosgrain trim, logo charm \n• Color: Dark Mahogany \n• Material: Canvas Fabric Twill\n•Size: 39 x 13 x 30 cm \n• Handle drop: 21 cm",
    "foto": [
      "images/produk/p104-1.jpg",
      "images/produk/p104-2.jpg",
      "images/produk/p104-3.jpg",
      "images/produk/p104-4.jpg"
    ]
  },
  {
    "nama": "Alexander Mcqueen Wrap Bracelet",
    "kategori": "Accessories",
    "harga": 1200000,
    "jumlah": 2,
    "deskripsi": "• with gold bird\n• ready black (1pcs) and blue (1pcs)\n• new old series",
    "foto": [
      "images/produk/p105-1.jpg",
      "images/produk/p105-2.jpg",
      "images/produk/p105-3.jpg",
      "images/produk/p105-4.jpg"
    ]
  },
  {
    "nama": "Rebecca Minkoff 3 Stud Heavy Link",
    "kategori": "Accessories",
    "harga": 450000,
    "jumlah": 0,
    "arsip": true,
    "deskripsi": "• with tags \n• New old series\n• with dustbag\n• Small Defect (on closure)",
    "foto": [
      "images/produk/p106-1.jpg",
      "images/produk/p106-2.jpg"
    ]
  },
  {
    "nama": "House of Harlow California Cool Triangle Theorem Collar Necklace",
    "kategori": "Accessories",
    "harga": 485000,
    "jumlah": 1,
    "deskripsi": "• new old series\n• with tag and dust bag\n• small defect",
    "foto": [
      "images/produk/p107-1.jpg"
    ]
  },
  {
    "nama": "Kate Spade New York - Bow Bangle Bracelet",
    "kategori": "Accessories",
    "harga": 650000,
    "jumlah": 1,
    "deskripsi": "• small defect",
    "foto": [
      "images/produk/p108-1.jpg",
      "images/produk/p108-2.jpg"
    ]
  },
  {
    "nama": "House of Harlow - Women Athena Crystal triangle collar necklace",
    "kategori": "Accessories",
    "harga": 500000,
    "jumlah": 1,
    "deskripsi": "• small defect",
    "foto": [
      "images/produk/p109-1.jpg",
      "images/produk/p109-2.jpg",
      "images/produk/p109-3.jpg"
    ]
  },
  {
    "nama": "Furla Bag Candy Charm",
    "kategori": "Accessories",
    "harga": 450000,
    "jumlah": 1,
    "deskripsi": "• color Fushia\n• keycharm or bag charm",
    "foto": [
      "images/produk/p110-1.jpg",
      "images/produk/p110-2.jpg"
    ]
  },
  {
    "nama": "Marcelo Burlon Slip on Sandal for Men",
    "kategori": "Sandal",
    "harga": 2000000,
    "jumlah": 1,
    "deskripsi": "• size 41\n• leather \n• made in italy",
    "foto": [
      "images/produk/p111-1.jpg",
      "images/produk/p111-2.jpg",
      "images/produk/p111-3.jpg",
      "images/produk/p111-4.jpg"
    ]
  },
  {
    "nama": "Michael Kors Silver-Tone Crystal Double Heart Bangle Set",
    "kategori": "Accessories",
    "harga": 650000,
    "jumlah": 1,
    "deskripsi": "• Good condition\n• Comes with box & tag",
    "foto": [
      "images/produk/p112-1.jpg",
      "images/produk/p112-2.jpg"
    ]
  },
  {
    "nama": "Tory Burch Enamel Kira Cuff Bracelet",
    "kategori": "Accessories",
    "harga": 1000000,
    "jumlah": 1,
    "deskripsi": "• Good condition\n• Horizontal diameter: 6.3 cm\n• Vertical diameter: 5 cm\n• Comes with dust bag & tag",
    "foto": [
      "images/produk/p113-1.jpg",
      "images/produk/p113-2.jpg",
      "images/produk/p113-3.jpg",
      "images/produk/p113-4.jpg"
    ]
  },
  {
    "nama": "Villa Rouge - Vezi Pastel Trainers",
    "kategori": "Shoes",
    "harga": 1800000,
    "jumlah": 1,
    "deskripsi": "• SIZE 37 EU insole 23cm\n• brand new with box\n• small defect\n• leather: cowhide\n• suede and patent leather\n• synthetic sole",
    "foto": [
      "images/produk/p114-1.jpg",
      "images/produk/p114-2.jpg",
      "images/produk/p114-3.jpg",
      "images/produk/p114-4.jpg"
    ]
  },
  {
    "nama": "The Saint Laurent (YSL) Tribute heels",
    "kategori": "Shoes",
    "harga": 6050000,
    "jumlah": 1,
    "deskripsi": "• Defect item\n• Ready size: 39",
    "foto": [
      "images/produk/p115-1.jpg",
      "images/produk/p115-2.jpg",
      "images/produk/p115-3.jpg",
      "images/produk/p115-4.jpg",
      "images/produk/p115-5.jpg"
    ]
  },
  {
    "nama": "Prada Metallic Wingtip Platform Brogues",
    "kategori": "Shoes",
    "harga": 4500000,
    "hargaSale": 1850000,
    "jumlah": 0,
    "arsip": true,
    "deskripsi": "- ready size 38.5 \n- small defect",
    "foto": [
      "images/produk/p116-1.jpg",
      "images/produk/p116-2.jpg",
      "images/produk/p116-3.jpg"
    ]
  },
  {
    "nama": "Prada White/Green Brogue Leather Platform Wingtip Lace Up Derby",
    "kategori": "Shoes",
    "harga": 4500000,
    "hargaSale": 1850000,
    "jumlah": 1,
    "deskripsi": "- Ready Size 38½",
    "foto": [
      "images/produk/p117-1.jpg",
      "images/produk/p117-2.jpg",
      "images/produk/p117-3.jpg",
      "images/produk/p117-4.jpg"
    ]
  },
  {
    "nama": "The Tory Burch Penelope",
    "kategori": "Shoes",
    "harga": 3000000,
    "hargaSale": 2000000,
    "jumlah": 3,
    "deskripsi": "- heels feature an 8.5 cm \n- Ready sizes: US 6.5 | 7 | 7.5",
    "foto": [
      "images/produk/p118-1.jpg",
      "images/produk/p118-2.jpg",
      "images/produk/p118-3.jpg",
      "images/produk/p118-4.jpg",
      "images/produk/p118-5.jpg",
      "images/produk/p118-6.jpg"
    ]
  },
  {
    "nama": "Kenzo K-Skate Sneakers",
    "kategori": "Shoes",
    "harga": 2900000,
    "hargaSale": 1000000,
    "jumlah": 1,
    "deskripsi": "- new old series\n- ready size 39",
    "foto": [
      "images/produk/p119-1.jpg",
      "images/produk/p119-2.jpg"
    ]
  },
  {
    "nama": "Karl Lagerfeld K/Kushion Quilted Shoulder Bag",
    "kategori": "Bag",
    "harga": 3900000,
    "hargaSale": 3200000,
    "jumlah": 2,
    "deskripsi": "- Extra Large\n- Pastel Lilac\nThe showstopping K/Kushion shoulder bag returns in an extra-large silhouette and an intricately quilted texture. This generously-sized shoulder bag is made from soft yet durable technical leather and is adorned with a rock-chic chain and a KARL logo panel. DETAILS Zip-top closure Adjustable shoulder strap Chain detail Essential KARL logo tab at the front Composition: 100% Recycled POLYURETHANE Dimensions 41(L) x 14(D) x 25(H) in cm",
    "foto": [
      "images/produk/p120-1.jpg",
      "images/produk/p120-2.jpg",
      "images/produk/p120-3.jpg",
      "images/produk/p120-4.jpg",
      "images/produk/p120-5.jpg"
    ]
  },
  {
    "nama": "Puma Sandal",
    "kategori": "Sandal",
    "harga": 250000,
    "jumlah": 1,
    "deskripsi": "- new old series\n- ready size 38",
    "foto": [
      "images/produk/p121-1.jpg"
    ]
  },
  {
    "nama": "KENZO - tiger case Iphone X/XS",
    "kategori": "Accessories",
    "harga": 300000,
    "jumlah": 2,
    "deskripsi": "- ready black (2pcs)",
    "foto": [
      "images/produk/p122-1.jpg",
      "images/produk/p122-2.jpg"
    ]
  },
  {
    "nama": "Furla Metropolis",
    "kategori": "Bag",
    "harga": 900000,
    "jumlah": 2,
    "deskripsi": "- defect item di bagian closure",
    "foto": [
      "images/produk/p123-1.jpg",
      "images/produk/p123-2.jpg",
      "images/produk/p123-3.jpg",
      "images/produk/p123-4.jpg",
      "images/produk/p123-5.jpg",
      "images/produk/p123-6.jpg",
      "images/produk/p123-7.jpg"
    ]
  },
  {
    "nama": "Tory Burch Mini Perry Mesh Tote",
    "kategori": "Bag",
    "harga": 2800000,
    "hargaSale": 1900000,
    "jumlah": 1,
    "deskripsi": "- Total length (H x W x D): 7.1 x 7.5 x 2.8 inches (18 x 1\n- Number of Pockets: 1 (0 exterior, 1 interior)\n- Weight: 7.1 oz (200 g)\n- Handle Length: 8.7 inches (22 cm)\n- Comes with a shoulder strap (total length 48.0 inches (1",
    "foto": [
      "images/produk/p125-1.jpg",
      "images/produk/p125-2.jpg"
    ]
  },
  {
    "nama": "Sam Edelman Gracie Thong Sandals Neon Coral",
    "kategori": "Sandal",
    "harga": 500000,
    "jumlah": 1,
    "deskripsi": "Sam Edelman Gracie Thong Sandals\n\n• Brand: Sam Edelman\n• Model: Gracie Thong Sandals\n• Color: Neon Coral\n• Size: US 6M | EU 36 | UK 4\n• Foot Length: Approx. 23 cm\n• Defect item",
    "foto": [
      "images/produk/p126-1.jpg",
      "images/produk/p126-2.jpg",
      "images/produk/p126-3.jpg",
      "images/produk/p126-4.jpg",
      "images/produk/p126-5.jpg",
      "images/produk/p126-6.jpg",
      "images/produk/p126-7.jpg"
    ]
  },
  {
    "nama": "FENDI Mini 2Jours Pouch Vitello Dolce Fox Fur Monster Eyes Navy (2015)",
    "kategori": "Bag",
    "harga": 12500000,
    "jumlah": 1,
    "deskripsi": "The FENDI Mini 2Jours Pouch – Vitello Dolce Fox Fur Monster Eyes, Navy (2015)\n\n• Year: 2015\n• Material: Calfskin leather with fox fur detailing\n• Color: Navy\n• Dimensions: 24.1 × 16.5 × 7 cm\n• Strap drop: Approx. 55.9 cm",
    "foto": [
      "images/produk/p127-1.jpg",
      "images/produk/p127-2.jpg",
      "images/produk/p127-3.jpg",
      "images/produk/p127-4.jpg",
      "images/produk/p127-5.jpg",
      "images/produk/p127-6.jpg",
      "images/produk/p127-7.jpg",
      "images/produk/p127-8.jpg",
      "images/produk/p127-9.jpg"
    ]
  },
  {
    "nama": "Salvatore Ferragamo Enny Lace D’Orsay Shoes",
    "kategori": "Shoes",
    "harga": 6250000,
    "hargaSale": 5900000,
    "jumlah": 1,
    "deskripsi": "Salvatore Ferragamo Enny Lace D’Orsay Shoes\n\n• Brand: Salvatore Ferragamo\n• Model: Enny Lace D’Orsay\n• Size: US 8",
    "foto": [
      "images/produk/p128-1.jpg",
      "images/produk/p128-2.jpg",
      "images/produk/p128-3.jpg",
      "images/produk/p128-4.jpg",
      "images/produk/p128-5.jpg",
      "images/produk/p128-6.jpg",
      "images/produk/p128-7.jpg"
    ]
  },
  {
    "nama": "Tory Burch Rosalind Wedges Suede Black",
    "kategori": "Shoes",
    "harga": 1250000,
    "jumlah": 1,
    "deskripsi": "Tory Burch Rosalind Wedges Suede\n\n• Brand: Tory Burch\n• Model: Rosalind Wedges\n• Material: Soft suede\n• Color: Black\n• Size: US 8.5\n• Insole: approx. 25-25.5 cm\n• Small defect",
    "foto": [
      "images/produk/p129-1.jpg",
      "images/produk/p129-2.jpg",
      "images/produk/p129-3.jpg",
      "images/produk/p129-4.jpg",
      "images/produk/p129-5.jpg",
      "images/produk/p129-6.jpg",
      "images/produk/p129-7.jpg"
    ]
  },
  {
    "nama": "Tory Burch Blossom Espadrille Nappa Leather White",
    "kategori": "Shoes",
    "harga": 2500000,
    "hargaSale": 900000,
    "jumlah": 1,
    "deskripsi": "Tory Burch Blossom Espadrille – Nappa Leather\n\n• Brand: Tory Burch\n• Model: Blossom Espadrille\n• Style no: 36431\n• Material: Nappa leather upper, jute trim\n• Color: White\n• Size: US 6.5\n• Insole: approx. 23.5 cm\n• Condition: Brand new with box (old stock)\n• Note: Slight yellowish glue marks on the jute trim, does not affect wear",
    "foto": [
      "images/produk/p130-1.jpg",
      "images/produk/p130-2.jpg",
      "images/produk/p130-3.jpg",
      "images/produk/p130-4.jpg",
      "images/produk/p130-5.jpg"
    ]
  },
  {
    "nama": "Tory Burch Roselle Flat Espadrille Veg Nappa Ivory",
    "kategori": "Shoes",
    "harga": 2300000,
    "hargaSale": 1300000,
    "jumlah": 1,
    "deskripsi": "Tory Burch Roselle Flat Espadrille – Veg Nappa\n\n• Brand: Tory Burch\n• Model: Roselle Flat Espadrille\n• Style no: 12168734\n• Material: Veg nappa leather upper, braided jute trim, rubber sole\n• Details: Perforated vamp, slim ankle strap with buckle closure\n• Color: Ivory\n• Size: US 6\n• Insole: approx. 23 cm\n• Retail price: USD 275\n• Condition: Brand new with box (old stock)\n• Note: Slight yellowish glue marks on the jute trim, does not affect wear",
    "foto": [
      "images/produk/p131-1.jpg",
      "images/produk/p131-2.jpg",
      "images/produk/p131-3.jpg",
      "images/produk/p131-4.jpg",
      "images/produk/p131-5.jpg",
      "images/produk/p131-6.jpg",
      "images/produk/p131-7.jpg"
    ]
  },
  {
    "nama": "Dolce & Gabbana London Sneakers DG Family Patches Rosa",
    "kategori": "Shoes",
    "harga": 11500000,
    "hargaSale": 6500000,
    "jumlah": 1,
    "deskripsi": "Dolce & Gabbana London Sneakers – Nappa Calfskin with DG Family Patches\n\n• Brand: Dolce & Gabbana\n• Model: London Sneakers\n• Article: CK0028 AE375 80400\n• Material: 61% calfskin nappa, 29% polyester, 10% natural rubber\n• Details: DG Family patches\n• Color: Rosa (Pink)\n• Size: EU 39\n• Insole: approx. 25 cm\n• Condition: Brand new",
    "foto": [
      "images/produk/p132-1.jpg",
      "images/produk/p132-2.jpg",
      "images/produk/p132-3.jpg",
      "images/produk/p132-4.jpg",
      "images/produk/p132-5.jpg",
      "images/produk/p132-6.jpg",
      "images/produk/p132-7.jpg",
      "images/produk/p132-8.jpg"
    ]
  },
  {
    "nama": "Michael Kors Skyler Bootie Extreme Metallic Fabric",
    "kategori": "Shoes",
    "harga": 3000000,
    "hargaSale": 1200000,
    "jumlah": 1,
    "deskripsi": "Michael Kors Skyler Bootie – Extreme Metallic Fabric\n\n• Brand: Michael Kors\n• Model: Skyler Bootie\n• Material: Extreme metallic fabric (knit)\n• Details: Slip-on sock style, Michael Kors logo cuff, gold heel detail, wedge sole\n• Color: Cream with gold metallic\n• Size: US 6M\n• Condition: New old series\n• With box, no dustbag",
    "foto": [
      "images/produk/p133-1.jpg",
      "images/produk/p133-2.jpg",
      "images/produk/p133-3.jpg",
      "images/produk/p133-4.jpg",
      "images/produk/p133-5.jpg"
    ]
  }
];
