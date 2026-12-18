/* =====================================================================
   PENGATURAN WEBSITE — CENTRAL NIAGA HARDWARE
   ---------------------------------------------------------------------
   File ini diperbarui oleh halaman admin (/admin/) — 18/12/2026, 17.48.44.
   Paling mudah mengubah isi website lewat halaman admin. Mengedit file ini
   langsung juga boleh (lihat panduan/foto.md).

   Foto: tulis path TANPA ekstensi — .jpg/.jpeg/.png/.webp dikenali otomatis.
   Buka index.html?cekfoto untuk melihat foto yang sudah/belum ada.
   ===================================================================== */

const PENGATURAN = {
  kontak: {
    wa: "6287852328888",
    waTampil: "0878 5232 8888",
    instagram: "centralniagahardware_",
    alamat: "Ruko Central Niaga Pandaan Blok C3-5, Jl. Raya Kasri No.321, Petung Sari, Petungasri, Kec. Pandaan, Pasuruan, Jawa Timur",
    jam: "Senin – Minggu, 07.00 – 18.00",
    maps: "https://share.google/HbRGai5cvOndSn72E"
  },
  katalog: "https://drive.google.com/file/d/1GGWT_loI6mL0cCGUkQRsLZre-zpTAthS/view?usp=sharing",
  foto: { logo: "foto/logo/logo", hero: "foto/beranda/hero", tentang: "foto/beranda/tentang", konsultasi: "foto/beranda/konsultasi" },
  produk: [
    {
      id: "jotun",
      nama: "Jotun",
      merek: "JOTUN ",
      tagline: "JOTUN INTERIOR & EXTERIOR - Pilihan Cat Jotun Pandaan Terbaik & Terlengkap",
      deskripsi: "JOTUN merupakan merek cat berkualitas untuk kebutuhan interior dan eksterior yang membantu memperindah serta melindungi bangunan Anda. Tersedia berbagai pilihan warna dan produk cat untuk dinding dalam maupun luar ruangan, sehingga Anda dapat menciptakan hunian yang nyaman, elegan, dan tahan lama.\n\nTemukan berbagai pilihan cat JOTUN di Central Niaga Hardware – Jotun Studio Pandaan, mitra kebutuhan cat untuk rumah, bangunan, dan proyek Anda.",
      sampul: "foto/produk/jotun/sampul",
      galeri: "foto/produk/jotun/galeri",
      tekstur: "stn",
      spesifikasi: [],
      seri: "Cat Jotun",
      koleksi: [],
      tipe: [
        {
          nama: "MAJESTIC PURE COLOR",
          foto: "foto/produk/jotun/tipe/majestic-pure-color",
          spesifikasi: [
            [
              "INTERIOR ",
              "Majestic Pure Color, cat paling indah kami. Dengan hasil akhir matt yang premium dan tahan lama, mampu meningkatkan keindahan pada dinding anda. "
            ],
            [
              "",
              "Our Most Beautiful Paint  Unique Color Experience  Most Durable Matt  Anti-Reflection  Easily Washable  Anti-Bacterial & Anti-Fungal"
            ]
          ],
          warna: [{ nama: "7236 - CHI", warna: "#fffaf5", foto: "foto/produk/jotun/tipe/majestic-pure-color/chi" }]
        },
        {
          nama: "MAJESTIC SENSE",
          foto: "foto/produk/jotun/tipe/majestic-sense",
          spesifikasi: [
            [
              "INTERIOR",
              "Cat interior terbaik yang tak hanya memberikan hasil akhir mulus dan mewah, tapi juga memurnikan udara dalam ruangan dengan Clean Air Technology."
            ],
            [
              "",
              "Untuk kecantikan sempurna & rumah yang sehat  Clean Air Technology  Odour-Less Comfort  Luxuriously Smooth  Covers Hairline Cracks  Superior Washability"
            ]
          ],
          warna: [{ nama: "7236 - CHI", warna: "#f7f3ed", foto: "foto/produk/jotun/tipe/majestic-sense/7236-chi" }]
        },
        {
          nama: "MAJESTIC TRUE BEAUTY SHEEN",
          foto: "foto/produk/jotun/tipe/majestic-sheen",
          spesifikasi: [
            [
              "INTERIOR",
              "Tingkatkan keanggunan ruangan dengan sentuhan mewah yang tahan lama. Majestic True Beauty menghadirkan warna-warna indah dan hidup yang tahan lama."
            ],
            [
              "",
              "Untuk tampilan cantik dan tahan lama  True Colour Experience  Luxurious Smooth Finish  Superior Easy Clean  Low Odour  Anti Bacteria & Anti Fungal"
            ]
          ],
          warna: [{ nama: "7236 - CHI", warna: "#fbf3ea", foto: "foto/produk/jotun/tipe/majestic-sheen/7236-chi" }]
        },
        {
          nama: "MAJESTIC TRUE BEAUTY MATT",
          foto: "foto/produk/jotun/tipe/majestic-true-beauty-matt",
          spesifikasi: [
            [
              "INTERIOR",
              "Tingkatkan keanggunan ruangan dengan sentuhan mewah yang tahan lama. Majestic True Beauty menghadirkan warna-warna indah dan hidup yang tahan lama."
            ],
            [
              "",
              "Untuk tampilan cantik dan tahan lama  True Colour Experience  Luxurious Smooth Finish  Superior Easy Clean  Low Odour  Anti Bacteria & Anti Fungal"
            ]
          ],
          warna: [{ nama: "7236 - CHI", warna: "#f1e9df", foto: "foto/produk/jotun/tipe/majestic-true-beauty-matt/7236-chi" }]
        },
        {
          nama: "MAJESTIC PRIMER",
          foto: "foto/produk/jotun/tipe/majestic-primer",
          spesifikasi: [
            [
              "INTERIOR",
              "Cat dasar akrilik premium berbahan dasar air untuk menahan alkali, dirancang khusus sebagai primer cat interior untuk kecantikan yang tahan lama."
            ],
            [
              "",
              "Mempercantik dan meningkatkan ketahanan warna  Enhances Beautiful Colours  Improves Colour Last  Low Odour  Alkaline & Water Resistant  Good Adhesion"
            ]
          ],
          warna: [{ nama: "Cat Dasar - Putih ", warna: "#ffffff", foto: "foto/produk/jotun/tipe/majestic-primer/cat-dasar-putih" }]
        },
        {
          nama: "MAJESTIC SUPREME FINISH GLOSS",
          foto: "foto/produk/jotun/tipe/majestic-supreme-finish-gloss",
          spesifikasi: [
            [
              "INTERIOR",
              "Cat kayu dan besi berbahan dasar air yang memberikan hasil akhir yang indah dan sempurna untuk kesan abadi."
            ],
            [
              "",
              "Rumah indah melalui detail yang lebih halus  Beautiful Flawless Finish  Superior Easy Clean  Low Odour  Rust Resistance  Fast Drying Time"
            ]
          ],
          warna: [
            {
              nama: "1032 - IRON GREY",
              warna: "#7d7d7d",
              foto: "foto/produk/jotun/tipe/majestic-supreme-finish-gloss/1032-iron-grey"
            }
          ]
        },
        {
          nama: "MAJESTIC SUPREME FINISH SILKY MATT",
          foto: "foto/produk/jotun/tipe/majestic-supreme-finish-silky-matt",
          spesifikasi: [
            [
              "INTERIOR",
              "Cat kayu dan besi berbahan dasar air yang memberikan hasil akhir yang indah dan sempurna untuk kesan abadi."
            ],
            [
              "",
              "Rumah indah melalui detail yang lebih halus  Beautiful Flawless Finish  Superior Easy Clean  Low Odour  Rust Resistance  Fast Drying Time"
            ]
          ],
          warna: [
            {
              nama: "1974 - GOLDEN WALNUT",
              warna: "#c8a070",
              foto: "foto/produk/jotun/tipe/majestic-supreme-finish-silky-matt/1974-golden-walnut"
            }
          ]
        },
        {
          nama: "MAJESTIC PRIMER FOR WOOD AND METAL",
          foto: "foto/produk/jotun/tipe/majestic-primer-for-wood-and-metal",
          spesifikasi: [
            [
              "INTERIOR",
              "Primer akrilik berbahan dasar air premium dan ramah lingkungan yang meningkatkan daya rekat luar biasa pada substrat kayu and besi."
            ],
            [
              "",
              "Memperjelas warna-warna dan adhesi yang baik  Memperjelas warna-warna yang indah  Rendah bau  Adhesi yang baik"
            ]
          ],
          warna: [{ nama: "PUTIH ", warna: "#fefdfb", foto: "foto/produk/jotun/tipe/majestic-primer-for-wood-and-metal/putih" }]
        },
        {
          nama: "JOTASHIELD INFINITY",
          foto: "foto/produk/jotun/tipe/jotashield-infinity",
          spesifikasi: [
            ["EKSTERIOR", "Sebagai perlindungan terbaik yang terbukti melindungi rumah yang menghadapi iklim ekstrem"],
            [
              "",
              "Menawarkan warna yang tahan lama, daya tahan unggul, dan ketahanan terhadap kotoran yang luar biasa, formulasi premium ini dibuat untuk pemilik rumah yang menginginkan hasil yang terbaik"
            ]
          ],
          warna: [{ nama: "7052 - GREEN SMOKE", warna: "#7b7e69", foto: "foto/produk/jotun/tipe/jotashield-infinity/7052-green-smoke" }]
        },
        {
          nama: "JOTASHIELD ULTRA CLEAN",
          foto: "foto/produk/jotun/tipe/jotashield-ultra-clean",
          spesifikasi: [
            ["EKSTERIOR", "Cat anti-kotor canggih yang dapat bersih mandiri dengan hujan, menjaga eksterior tampak baru"],
            ["", "Memberikan perlindungan selama 8 tahun. Rumah Anda akan terlihat bersih untuk waktu yang lebih lama"]
          ],
          warna: [{ nama: "4011 - MISTRAL", warna: "#d7dcdf", foto: "foto/produk/jotun/tipe/jotashield-ultra-clean/4011-mistral" }]
        },
        {
          nama: "JOTASHIELD FLEX",
          foto: "foto/produk/jotun/tipe/jotashield-flex",
          spesifikasi: [
            [
              "EKSTERIOR",
              "Cat elastomer eksterior berkualitas tinggi yang dirancang untuk menutup retak rambut dan memberikan perlindungan kedap air"
            ],
            ["", " Jotashield Flex memiliki hingga 2X UV Protected Colours yang bertahan lebih lama dibandingkan cat lainnya"]
          ],
          warna: [{ nama: "2011 - ANTIQUE BRASS", warna: "#bc9683", foto: "foto/produk/jotun/tipe/jotashield-flex/2011-antique-brass" }]
        },
        {
          nama: "JOTASHIELD ANTIFADE COLOURS",
          foto: "foto/produk/jotun/tipe/jotashield-antifade-colours",
          spesifikasi: [
            [
              "EKSTERIOR",
              "Jotashield AntiFade Colours dibuat dengan Jotun Pigment Technology yang memastikan rumah Anda tetap terlindungi dengan warna tahan lama"
            ],
            ["", "ormulasinya dapat memantulkan sinar matahari dan mengurangi suhu"]
          ],
          warna: [
            {
              nama: "1032 - IRON GREY",
              warna: "#aaa79e",
              foto: "foto/produk/jotun/tipe/jotashield-antifade-colours/1032-iron-grey"
            }
          ]
        },
        {
          nama: "TOUGH SHIELD MAX",
          foto: "foto/produk/jotun/tipe/tough-shield-max",
          spesifikasi: [
            [
              "EKSTERIOR",
              "Tough Shield Max memberi rumah Anda jaminan kualitas warna yang tahan lama sambil menawarkan perlindungan tahan cuaca dan UV yang kuat terhadap kondisi yang sulit"
            ],
            [
              "",
              "Pengecatan kini menjadi lebih mudah dengan peningkatan aliran dan perataan yang menyebar lebih konsisten untuk hasil akhir yang halus dan rata"
            ]
          ],
          warna: [{ nama: "10235 - SUMMER SUN", warna: "#eace8d", foto: "foto/produk/jotun/tipe/tough-shield-max/10235-summer-sun" }]
        },
        {
          nama: "TOUGH SHIELD",
          foto: "foto/produk/jotun/tipe/tough-shield",
          spesifikasi: [
            ["EKSTERIOR", "Dilengkapi dengan warna yang tahan lama dan perlindungan dari cuaca"],
            ["", "Dapat memperkuat rumah Anda agar terlihat baru dan menyegarkan."]
          ],
          warna: [{ nama: "8044 - AUTUMN LEAF", warna: "#6d6c5a", foto: "foto/produk/jotun/tipe/tough-shield/8044-autumn-leaf" }]
        },
        {
          nama: "WATERGUARD",
          foto: "foto/produk/jotun/tipe/waterguard",
          spesifikasi: [
            [
              "EKSTERIOR",
              "WaterGuard membentuk pelindung yang menjaga dinding luar tetap kering dan terlindung dari hujan dan kelembapan sepanjang tahun"
            ],
            [
              "",
              "Diformulasikan dengan sifat kedap air yang lebih baik untuk mencegah rembesan air, kemudahan pengaplikasian, dan ketahanan terhadap kotoran yang lebih baik"
            ]
          ],
          warna: [{ nama: "7037 - SOUR ONION", warna: "#d1d9cc", foto: "foto/produk/jotun/tipe/waterguard/7037-sour-onion" }]
        },
        {
          nama: "JOTASHIELD PRIMER",
          foto: "foto/produk/jotun/tipe/jotashield-primer",
          spesifikasi: [
            [
              "EKSTERIOR",
              "Cat dasar akrilik premium berbahan dasar air yang berfungsi sebagai lapisan dasar sistem cat Jotashield untuk hasil terbaik"
            ],
            ["", "Memberikan daya rekat yang luar biasa untuk lapisan atas dan substrat"]
          ],
          warna: [{ nama: "PUTIH", warna: "#ffffff", foto: "foto/produk/jotun/tipe/jotashield-primer/putih" }]
        },
        {
          nama: "ULTRA PRIMER",
          foto: "foto/produk/jotun/tipe/ultra-primer",
          spesifikasi: [
            [
              "EKSTERIOR & INTERIOR",
              "Meningkatkan daya rekat cat dan memperpanjang daya tahan sistem cat premium pada permukaan beton baru, mengatasi masalah dinding seperti pengelupasan, efflorescence, dan serangan alkali"
            ],
            [
              "",
              "Dapat langsung diaplikasikan sebagai fondasi pada beton baru setelah 3 hari pengeringan/curing dengan ventilasi dan kondisi cuaca yang baik, dimana tingkat kelembaban di bawah 25% dan pH di bawah 11"
            ]
          ],
          warna: [{ nama: "PUTIH", warna: "#ffffff", foto: "foto/produk/jotun/tipe/ultra-primer/putih" }]
        }
      ]
    },
    {
      id: "wall-panel",
      nama: "Wall Panel",
      merek: "Mevvah",
      seri: "Fluted Panel",
      tagline: "Transform your wall. Elevate your space.",
      deskripsi: "Panel dinding bergaris (fluted) untuk aksen dinding yang modern dan berdimensi. Tersedia 3 tipe profil dengan pilihan warna kayu hingga warna solid.",
      sampul: "foto/produk/wall-panel/sampul",
      galeri: "foto/produk/wall-panel/galeri",
      tekstur: "wood oak",
      tipe: [
        {
          nama: "MVH.FLT-175",
          foto: "foto/produk/wall-panel/fluted/flt-175",
          spesifikasi: [["Lebar", "17,5 cm"], ["Panjang", "290 cm"], ["Tebal", "2 cm"]],
          warna: [
            { nama: "Dark Wood", warna: "#6a453b", foto: "foto/produk/wall-panel/fluted/flt-175/dark-wood" },
            { nama: "Wood", warna: "#bc7647", foto: "foto/produk/wall-panel/fluted/flt-175/wood" },
            { nama: "Light Wood", warna: "#ebcab3", foto: "foto/produk/wall-panel/fluted/flt-175/light-wood" },
            { nama: "Blue", warna: "#3c8c9a", foto: "foto/produk/wall-panel/fluted/flt-175/blue" },
            { nama: "Dark Grey", warna: "#7f7f7f", foto: "foto/produk/wall-panel/fluted/flt-175/dark-grey" },
            { nama: "Grey", warna: "#bebebe", foto: "foto/produk/wall-panel/fluted/flt-175/grey" },
            { nama: "Light Blue", warna: "#83a9d9", foto: "foto/produk/wall-panel/fluted/flt-175/light-blue" }
          ]
        },
        {
          nama: "MVH.FLT-195",
          foto: "foto/produk/wall-panel/fluted/flt-195",
          spesifikasi: [["Lebar", "19,5 cm"], ["Panjang", "290 cm"], ["Tebal", "1,2 cm"]],
          warna: [
            { nama: "Dark Wood", warna: "#6a453b", foto: "foto/produk/wall-panel/fluted/flt-195/dark-wood" },
            { nama: "Wood", warna: "#bc7647", foto: "foto/produk/wall-panel/fluted/flt-195/wood" },
            { nama: "Light Wood", warna: "#ebcab3", foto: "foto/produk/wall-panel/fluted/flt-195/light-wood" }
          ]
        },
        {
          nama: "MVH.FLT-202",
          foto: "foto/produk/wall-panel/fluted/flt-202",
          spesifikasi: [["Lebar", "20,2 cm"], ["Panjang", "290 cm"], ["Tebal", "2,7 cm"]],
          warna: [
            { nama: "Dark Wood", warna: "#6a453b", foto: "foto/produk/wall-panel/fluted/flt-202/dark-wood" },
            { nama: "Wood", warna: "#bc7647", foto: "foto/produk/wall-panel/fluted/flt-202/wood" },
            { nama: "Light Wood", warna: "#ebcab3", foto: "foto/produk/wall-panel/fluted/flt-202/light-wood" }
          ]
        }
      ],
      spesifikasi: []
    },
    {
      id: "wall-board",
      nama: "Wall Board",
      merek: "Champion",
      tagline: "Praktis. Rapi. Tahan lama.",
      deskripsi: "Solusi papan dinding praktis untuk interior maupun eksterior.",
      sampul: "foto/produk/wall-board/sampul",
      galeri: "foto/produk/wall-board/galeri",
      tekstur: "brd",
      spesifikasi: [["Lebar", "60 cm"], ["Panjang", "300 cm"], ["Tebal", "9 mm"]],
      motif: [
        { kode: "MB01", nama: "Pearl Beige", foto: "foto/produk/wall-board/champion/mb01", tekstur: "wht" },
        { kode: "MB02", nama: "Vanilla Cloud", foto: "foto/produk/wall-board/champion/mb02", tekstur: "brd" },
        { kode: "MB03", nama: "Linen Touch", foto: "foto/produk/wall-board/champion/mb03", tekstur: "stn" },
        { kode: "MB04", nama: "Dove Feather", foto: "foto/produk/wall-board/champion/mb04", tekstur: "stn" },
        { kode: "MB05", nama: "Natural Maple", foto: "foto/produk/wall-board/champion/mb05", tekstur: "wood oak" },
        { kode: "MB06", nama: "Golden Hickory", foto: "foto/produk/wall-board/champion/mb06", tekstur: "wood oak" },
        { kode: "MB07", nama: "Schatt Walnut", foto: "foto/produk/wall-board/champion/mb07", tekstur: "wood wal" },
        { kode: "MB08", nama: "White Marble", foto: "foto/produk/wall-board/champion/mb08", tekstur: "wht" },
        { kode: "MB09", nama: "White Beige", foto: "foto/produk/wall-board/champion/mb09", tekstur: "wht" },
        { kode: "MB10", nama: "Vanilla Brown", foto: "foto/produk/wall-board/champion/mb10", tekstur: "stn" }
      ],
      koleksi: [
        {
          nama: "Marble Series",
          merek: "Mevvah",
          deskripsi: "Panel dinding bermotif marmer dengan pilihan motif lengkap — dari desain spesial berwarna berani hingga marmer klasik hitam, putih, dan krem.",
          katalog: "foto/produk/wall-board/marble-series/katalog",
          spesifikasi: [],
          grup: [
            {
              nama: "Special Design",
              spesifikasi: [],
              motif: [
                { nama: "Atlantic", foto: "foto/produk/wall-board/marble-series/atlantic" },
                { nama: "Andromeda", foto: "foto/produk/wall-board/marble-series/andromeda" },
                { nama: "Aztec", foto: "foto/produk/wall-board/marble-series/aztec" },
                { nama: "Pegasus", foto: "foto/produk/wall-board/marble-series/pegasus" }
              ]
            },
            {
              nama: "Premium Matte Material",
              spesifikasi: [],
              motif: [{ nama: "Matt Concrete", foto: "foto/produk/wall-board/marble-series/matt-concrete", baru: true }]
            },
            {
              nama: "Motif Marble",
              spesifikasi: [["Lebar", "120 cm"], ["Panjang", "240 cm"], ["Ketebalan", "3 mm"]],
              motif: [
                { nama: "New York", foto: "foto/produk/wall-board/marble-series/new-york" },
                { nama: "Nagoya", foto: "foto/produk/wall-board/marble-series/nagoya" },
                { nama: "London", foto: "foto/produk/wall-board/marble-series/london" },
                { nama: "Prague", foto: "foto/produk/wall-board/marble-series/prague" },
                { nama: "Moscow", foto: "foto/produk/wall-board/marble-series/moscow" },
                { nama: "Alexandria", foto: "foto/produk/wall-board/marble-series/alexandria" },
                { nama: "Berlin", foto: "foto/produk/wall-board/marble-series/berlin" },
                { nama: "Shanghai", foto: "foto/produk/wall-board/marble-series/shanghai" },
                { nama: "Cairo", foto: "foto/produk/wall-board/marble-series/cairo" },
                { nama: "Dubai", foto: "foto/produk/wall-board/marble-series/dubai" },
                { nama: "Milan", foto: "foto/produk/wall-board/marble-series/milan" },
                { nama: "Helsinki", foto: "foto/produk/wall-board/marble-series/helsinki" },
                { nama: "Tokyo", foto: "foto/produk/wall-board/marble-series/tokyo" },
                { nama: "Rome", foto: "foto/produk/wall-board/marble-series/rome" },
                { nama: "Brussels", foto: "foto/produk/wall-board/marble-series/brussels" }
              ]
            },
            {
              nama: "New Size",
              spesifikasi: [["Lebar", "120 cm"], ["Panjang", "240 / 300 cm"], ["Ketebalan", "3 mm"]],
              motif: [
                { nama: "Zürich", foto: "foto/produk/wall-board/marble-series/zurich" },
                { nama: "Santorini", foto: "foto/produk/wall-board/marble-series/santorini" },
                { nama: "Montreal", foto: "foto/produk/wall-board/marble-series/montreal" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "pintu",
      nama: "Pintu",
      merek: "Fortress",
      tagline: "Smart Door, Smart Lock, Smart Life",
      deskripsi: "PROMO BULAN OKTOBER - FORTRESS!\nDISKON 10%\n\nFortress Legion 80.02\n\n- Material kuat & kokoh\n- Dilengkapi fitur keamanan\n- Desain elegan dan modern\n",
      sampul: "foto/produk/pintu/sampul",
      galeri: "foto/produk/pintu/galeri",
      tekstur: "stn",
      spesifikasi: [
        ["Lebar", "80 cm"],
        ["Tinggi ", "200 cm"],
        ["Tebal", "4 cm"],
        ["Warna", "Urat Kayu"],
        ["Ketebalan Panel", "0.3 mm"],
        ["Ketebalan Kusen", "0.6 mm"]
      ],
      seri: "Legion",
      tipe: [
        {
          nama: "Legion 80.01",
          foto: "foto/produk/pintu/tipe/legion-80-01",
          spesifikasi: [
            ["Lebar", "80 cm"],
            ["Tinggi ", "200 cm"],
            ["Tebal", "4 cm"],
            ["Ketebalan Panel", "0.3 mm"],
            ["Ketebalan Kusen", "0.6 mm"]
          ],
          warna: [
            { nama: "Putih", warna: "#ffffff", foto: "foto/produk/pintu/tipe/legion-80-01/putih" },
            { nama: "Urat Kayu", warna: "#674113", foto: "foto/produk/pintu/tipe/legion-80-01/urat-kayu" }
          ]
        },
        {
          nama: "Legion 80.02",
          foto: "foto/produk/pintu/tipe/legion-80-02",
          spesifikasi: [
            ["Lebar", "80 cm"],
            ["Tinggi", "200 cm"],
            ["Tebal", "4 cm"],
            ["Ketebalan Panel", "0.3 mm"],
            ["Ketebalan Kusen", "0.6 mm"]
          ],
          warna: [
            { nama: "Putih", warna: "#ffffff", foto: "foto/produk/pintu/tipe/legion-80-02/putih" },
            { nama: "Urat Kayu", warna: "#674113", foto: "foto/produk/pintu/tipe/legion-80-02/urat-kayu" }
          ]
        }
      ]
    },
    {
      id: "glass-sticker",
      nama: "GLASS STICKER",
      merek: "RONA & SOOKU",
      tagline: "Stiker kaca",
      deskripsi: "Lapisan film atau stiker khusus yang dipasang pada permukaan kaca - seperti jendela, pintu kaca, partisi kantor, atau etalase untuk memberikan efek privasi, dekorasi, atau perlindungan.",
      sampul: "foto/produk/glass-sticker/sampul",
      galeri: "foto/produk/glass-sticker/galeri",
      tekstur: "wht",
      spesifikasi: [],
      seri: "STIKER KACA",
      motif: [
        {
          kode: "GS0504",
          nama: "GLASS STICKER RONA 90cm",
          foto: "foto/produk/glass-sticker/motif/glass-sticker-rona",
          tekstur: "wht"
        },
        { kode: "GS0504", nama: "GLASS STICKER RONA 90cm", foto: "foto/produk/glass-sticker/motif/gs", tekstur: "wht" },
        {
          kode: "GS1207",
          nama: "GLASS STICKER RONA 120cm",
          foto: "foto/produk/glass-sticker/motif/glass-sticker-rona-120cm",
          tekstur: "wht"
        },
        {
          kode: "GS1209",
          nama: "GLASS STICKER RONA 120cm",
          foto: "foto/produk/glass-sticker/motif/glass-sticker-rona-120cm-2",
          tekstur: "wht"
        },
        {
          kode: "GS0506",
          nama: "GLASS STICKER RONA 90cm",
          foto: "foto/produk/glass-sticker/motif/glass-sticker-rona-90cm",
          tekstur: "wht"
        },
        {
          kode: "GS1205",
          nama: "GLASS STICKER RONA 120cm",
          foto: "foto/produk/glass-sticker/motif/glass-sticker-rona-120cm-3",
          tekstur: "wht"
        },
        {
          kode: "GS1203",
          nama: "GLASS STICKER RONA 120cm",
          foto: "foto/produk/glass-sticker/motif/glass-sticker-rona-120cm-4",
          tekstur: "wht"
        },
        { kode: "GS0505", nama: "GLASS STICKER RONA 90cm", foto: "foto/produk/glass-sticker/motif/gs0505", tekstur: "wht" },
        { kode: "GS1210", nama: "GLASS STICKER RONA 120cm", foto: "foto/produk/glass-sticker/motif/gs1210", tekstur: "wht" },
        { kode: "GS0521", nama: "GLASS STICKER RONA 90cm", foto: "foto/produk/glass-sticker/motif/gs0521", tekstur: "wht" },
        { kode: "GS0609", nama: "GLASS STICKER RONA 90cm", foto: "foto/produk/glass-sticker/motif/gs0609", tekstur: "wht" },
        { kode: "GS0509", nama: "GLASS STICKER RONA 90cm", foto: "foto/produk/glass-sticker/motif/gs0509", tekstur: "wht" },
        {
          kode: "GS0605 CUTTING",
          nama: "GLASS STICKER SOOKU 1.2M",
          foto: "foto/produk/glass-sticker/motif/gs0605-cutting",
          tekstur: "stn"
        }
      ]
    },
    {
      id: "rumput-sintetis",
      nama: "RUMPUT SINTETIS",
      merek: "ARTGRASS",
      tagline: "Rumput sintetis",
      deskripsi: "Permukaan buatan yang terbuat dari serat plastik (seperti polietilena, polipropilena, atau nilon) yang dirancang agar tampak dan terasa menyerupai rumput alami.",
      sampul: "foto/produk/rumput-sintetis/sampul",
      galeri: "foto/produk/rumput-sintetis/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { kode: "R12", nama: "RI SWISS 2", foto: "foto/produk/rumput-sintetis/motif/r12", tekstur: "stn" },
        { kode: "R13", nama: "RI SWISS 3", foto: "foto/produk/rumput-sintetis/motif/ri-swiss-3", tekstur: "stn" },
        { kode: "RIH", nama: "RI HIJAU", foto: "foto/produk/rumput-sintetis/motif/rih", tekstur: "stn" },
        { kode: "RIJ", nama: "RI JEPANG", foto: "foto/produk/rumput-sintetis/motif/rij", tekstur: "stn" },
        { kode: "RIP", nama: "RI PREMIUM", foto: "foto/produk/rumput-sintetis/motif/rip", tekstur: "stn" },
        { kode: "RI1", nama: "RI SATU", foto: "foto/produk/rumput-sintetis/motif/ri-satu", tekstur: "stn" },
        { kode: "RIG", nama: "RI GOL", foto: "foto/produk/rumput-sintetis/motif/rig", tekstur: "stn" },
        { kode: "RIGF", nama: "RI GOL FIFA", foto: "foto/produk/rumput-sintetis/motif/rigf", tekstur: "stn" }
      ],
      seri: "rumput sintetis"
    },
    {
      id: "tanaman-hias",
      nama: "TANAMAN HIAS",
      merek: "ARTVERTICAL",
      tagline: "TANAMAN HIAS",
      deskripsi: "Semua jenis tumbuhan yang ditanam untuk dinikmati keindahan, bentuk, warna, atau wangi demi menciptakan kesan estetis. Tanaman ini juga bisa untuk memperindah ruangan, menyaring udara, menyehatkan mental.",
      sampul: "foto/produk/tanaman-hias/sampul",
      galeri: "foto/produk/tanaman-hias/galeri",
      tekstur: "stn",
      spesifikasi: [],
      seri: "tanaman hias",
      koleksi: [{ nama: "Koleksi Baru", deskripsi: "", spesifikasi: [], grup: [] }],
      motif: [
        { kode: "WB", nama: "ARTVER WB", foto: "foto/produk/tanaman-hias/motif/wb", tekstur: "wood oak" },
        { kode: "WBX", nama: "ARTVER WBX", foto: "foto/produk/tanaman-hias/motif/wbx", tekstur: "stn" },
        { kode: "YBX", nama: "ARTVER YBX", foto: "foto/produk/tanaman-hias/motif/ybx", tekstur: "stn" },
        { kode: "PBX", nama: "ARTVER PBX", foto: "foto/produk/tanaman-hias/motif/pbx", tekstur: "stn" },
        { kode: "RHO", nama: "ARTVER RHO", foto: "foto/produk/tanaman-hias/motif/rho", tekstur: "stn" },
        { kode: "BOX", nama: "ARTVER BOX", foto: "foto/produk/tanaman-hias/motif/box", tekstur: "stn" },
        { kode: "PT", nama: "ARTVER PT", foto: "foto/produk/tanaman-hias/motif/pt", tekstur: "stn" },
        { kode: "MS", nama: "ARTVER MS", foto: "foto/produk/tanaman-hias/motif/ms", tekstur: "stn" },
        { kode: "GAR", nama: "ARTVER GAR", foto: "foto/produk/tanaman-hias/motif/gar", tekstur: "stn" },
        { kode: "CHA", nama: "ARTVER CHA", foto: "foto/produk/tanaman-hias/motif/cha", tekstur: "stn" },
        { kode: "FER", nama: "ARTVER FER", foto: "foto/produk/tanaman-hias/motif/fer", tekstur: "stn" },
        { kode: "BER", nama: "ARTVER BER", foto: "foto/produk/tanaman-hias/motif/ber", tekstur: "stn" },
        { kode: "MOS", nama: "ARTVER MOS", foto: "foto/produk/tanaman-hias/motif/mos", tekstur: "stn" },
        { kode: "PEA", nama: "ARTVER PEA", foto: "foto/produk/tanaman-hias/motif/pea", tekstur: "stn" },
        { kode: "MF", nama: "ARTVER MF", foto: "foto/produk/tanaman-hias/motif/mf", tekstur: "stn" },
        { kode: "EUC", nama: "ARTVER EUC", foto: "foto/produk/tanaman-hias/motif/euc", tekstur: "stn" },
        { kode: "PR", nama: "ARTVER PR", foto: "foto/produk/tanaman-hias/motif/pr", tekstur: "stn" },
        { kode: "YR", nama: "ARTVER YR", foto: "foto/produk/tanaman-hias/motif/yr", tekstur: "stn" },
        { kode: "DM", nama: "ARTVER DM", foto: "foto/produk/tanaman-hias/motif/dm", tekstur: "stn" },
        { kode: "LM", nama: "ARTVER LM", foto: "foto/produk/tanaman-hias/motif/lm", tekstur: "stn" },
        { kode: "WS", nama: "ARTVER WS", foto: "foto/produk/tanaman-hias/motif/ws", tekstur: "stn" },
        { kode: "AE", nama: "ARTVER AE", foto: "foto/produk/tanaman-hias/motif/ae", tekstur: "stn" },
        { kode: "RC", nama: "ARTVER RC", foto: "foto/produk/tanaman-hias/motif/rc", tekstur: "stn" }
      ]
    },
    {
      id: "generator",
      nama: "GENERATOR",
      merek: "TAGAWA",
      tagline: "Generator",
      deskripsi: "Generator bekerja dengan memutar kumparan kawat di dalam medan magnet atau memutar magnet di dekat kumparan kawat.",
      sampul: "foto/produk/generator/sampul",
      galeri: "foto/produk/generator/galeri",
      tekstur: "stn",
      spesifikasi: [],
      seri: "Gensest",
      koleksi: [],
      motif: [
        { kode: "R6000D", nama: "GENSET TAGAWA R6000D", foto: "foto/produk/generator/motif/r6000d", tekstur: "stn" },
        {
          kode: "TJ3500EL",
          nama: "GENSET TAGAWA TJ3500EL",
          foto: "foto/produk/generator/motif/genset-tagawa-tj3500el",
          tekstur: "stn"
        },
        {
          kode: "TJ6500EL",
          nama: "GENSET TAGAWA  TJ6500EL",
          foto: "foto/produk/generator/motif/genset-tagawa-tj6500el",
          tekstur: "stn"
        },
        {
          kode: "TJ7500EL",
          nama: "GENSET TAGAWA TJ7500EL",
          foto: "foto/produk/generator/motif/genset-tagawa-tj7500el",
          tekstur: "stn"
        },
        {
          kode: " TJ9000EL",
          nama: "GENSET TAGAWA TJ9000EL",
          foto: "foto/produk/generator/motif/genset-tagawa-tj9000el",
          tekstur: "stn"
        }
      ]
    },
    {
      id: "sepatu-safety",
      nama: "SEPATU SAFETY",
      merek: "CHEETAH",
      tagline: "Sepatu safety",
      deskripsi: "Alat pelindung diri (APD) yang wajib digunakan di lingkungan kerja berisiko tinggi seperti konstruksi, pertambangan, manufaktur, dan migas untuk melindungi kaki dari benturan, tusukan, dan kondisi licin.",
      sampul: "foto/produk/sepatu-safety/sampul",
      galeri: "foto/produk/sepatu-safety/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { kode: "2001 H", nama: "NITRILE", foto: "foto/produk/sepatu-safety/motif/2001-h", tekstur: "stn" },
        { kode: "2002 H", nama: "NITRILE", foto: "foto/produk/sepatu-safety/motif/2002-h", tekstur: "stn" },
        { kode: "2288 H", nama: "NITRILE", foto: "foto/produk/sepatu-safety/motif/2180-h", tekstur: "stn" },
        { kode: "2180 H ", nama: "NITRILE", foto: "foto/produk/sepatu-safety/motif/hgug", tekstur: "stn" },
        { kode: "3002 H", nama: "REVOLUTION", foto: "foto/produk/sepatu-safety/motif/2288-c", tekstur: "stn" },
        { kode: "2288 C", nama: "NITRILE", foto: "foto/produk/sepatu-safety/motif/2290", tekstur: "stn" },
        { kode: "2290 H", nama: "NITRILE", foto: "foto/produk/sepatu-safety/motif/2290-2", tekstur: "stn" },
        { kode: "3001 H", nama: "REVOLUTION", foto: "foto/produk/sepatu-safety/motif/vj", tekstur: "stn" }
      ],
      seri: "Sepatu"
    },
    {
      id: "helm-safety",
      nama: "HELM SAFETY",
      merek: "ENZO",
      tagline: "Helm Safety",
      deskripsi: "Alat Pelindung Diri (APD) wajib di area kerja untuk melindungi kepala dari benturan, benda jatuh, dan bahaya listrik.",
      sampul: "foto/produk/helm-safety/sampul",
      galeri: "foto/produk/helm-safety/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { nama: "PUTIH", foto: "foto/produk/helm-safety/motif/putih", tekstur: "stn", kode: "ENZ0028" },
        { nama: "BIRU", foto: "foto/produk/helm-safety/motif/biru", tekstur: "stn", kode: "ENZ0029" },
        { nama: "ORANGE", foto: "foto/produk/helm-safety/motif/orange", tekstur: "stn", kode: "ENZ0026" },
        { nama: "MERAH", foto: "foto/produk/helm-safety/motif/merah", tekstur: "stn", kode: "ENZ0030" },
        { nama: "HIJAU", foto: "foto/produk/helm-safety/motif/hijau", tekstur: "stn", kode: "ENZ0027" },
        { nama: "KUNING", foto: "foto/produk/helm-safety/motif/kuning", tekstur: "stn", kode: "ENZ0031" }
      ],
      seri: "Helm"
    },
    {
      id: "rompi-proyek-safety",
      nama: "ROMPI PROYEK SAFETY",
      merek: "GOSAVE - ENZO -ENGO - ALDO",
      tagline: "ROMPI PROYEK",
      deskripsi: "Jenis rompi yang dilengkapi dengan reflektor, bahan yang dapat berpendar jika terkena cahaya. Rompi proyek biasanya dipakai oleh para pekerja di bidang industri, konstruksi, pertanian, otomotif, atau militer. Rompi proyek berfungsi sebagai alat pelindung diri (APD) yang dapat mencegah dan melindungi pekerja dari kecelakaan.",
      sampul: "foto/produk/rompi-proyek-safety/sampul",
      galeri: "foto/produk/rompi-proyek-safety/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { kode: "GOSAVE", nama: "ROMPI POLYSTER ", foto: "foto/produk/rompi-proyek-safety/motif/rompi-vpro", tekstur: "stn" },
        { kode: "ENZO", nama: "ROMPI JARING", foto: "foto/produk/rompi-proyek-safety/motif/rompi-enzo", tekstur: "stn" },
        { kode: "ENGO", nama: "ROMPI JARING", foto: "foto/produk/rompi-proyek-safety/motif/rompi-jaring", tekstur: "stn" },
        { kode: "ALDO", nama: "ROMPI JARING SAKU", foto: "foto/produk/rompi-proyek-safety/motif/rompi-polyster", tekstur: "stn" }
      ],
      seri: "ROMPI",
      koleksi: []
    },
    {
      id: "alat-ukur-laser",
      nama: "ALAT UKUR LASER",
      merek: "Wipro - Digital",
      tagline: "ALAT UKUR LASER",
      deskripsi: "Alat pengukur digital yang menggunakan sinar laser untuk menentukan jarak antara alat dan objek target. Berbeda dengan pengukur konvensional seperti pita ukur atau meteran manual, meteran laser mampu memberikan hasil yang cepat, akurat, dan mudah dibaca, bahkan di area yang sulit dijangkau.",
      sampul: "foto/produk/alat-ukur-laser/sampul",
      galeri: "foto/produk/alat-ukur-laser/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        {
          kode: "ZL-07",
          nama: "Waterpass Laser 3in1",
          foto: "foto/produk/alat-ukur-laser/motif/waterpass-laser-3in1",
          tekstur: "stn"
        },
        {
          kode: "100277",
          nama: "Inclinometer Digital Laser",
          foto: "foto/produk/alat-ukur-laser/motif/inclinometer-digital-laser",
          tekstur: "stn"
        }
      ],
      seri: "Alat  ukur"
    },
    {
      id: "pemadam-kebakaran-otomatis",
      nama: "PEMADAM KEBAKARAN OTOMATIS",
      merek: "SUMATO",
      tagline: "PEMADAM KEBAKARAN OTOMATIS SUMATO",
      deskripsi: "Pada sistem pemadam kebakaran otomatis, alat yang dipakai biasanya tersambung secara sistematis dan saling berinteraksi satu sama lain untuk memastikan deteksi dan pemadaman yang cepat.",
      sampul: "foto/produk/pemadam-kebakaran-otomatis/sampul",
      galeri: "foto/produk/pemadam-kebakaran-otomatis/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { kode: "SM-10", nama: "1 LITER", foto: "foto/produk/pemadam-kebakaran-otomatis/motif/1-liter", tekstur: "stn" },
        { kode: "SM-40", nama: "4 LITER", foto: "foto/produk/pemadam-kebakaran-otomatis/motif/4-liter", tekstur: "stn" }
      ],
      seri: "PEMADAM KEBAKARAN OTOMATIS"
    },
    {
      id: "power-tools-dca",
      nama: "POWER TOOLS DCA",
      merek: "DCA",
      tagline: "POWER TOOLS DCA",
      deskripsi: "Power tools adalah alat bantu kerja yang digerakkan oleh tenaga tambahan seperti listrik, baterai (cordless), atau udara bertekanan (pneumatik). Berbeda dengan alat manual, power tools dirancang untuk memberikan kekuatan, kecepatan, dan presisi lebih tinggi, menjadikannya pilihan utama dalam berbagai sektor pekerjaan teknis.",
      sampul: "foto/produk/power-tools-dca/sampul",
      galeri: "foto/produk/power-tools-dca/galeri",
      tekstur: "stn",
      spesifikasi: [],
      seri: "TOOLS",
      motif: [
        { kode: "ASJ25B", nama: "DCA DIE GRINDER", foto: "foto/produk/power-tools-dca/motif/asj25b", tekstur: "stn" },
        { kode: "ASJ03-25", nama: "DCA DIE GRINDER", foto: "foto/produk/power-tools-dca/motif/asj03-25", tekstur: "stn" },
        { kode: "AJZ02-10A", nama: "DCA ELECTRIC DRILL", foto: "foto/produk/power-tools-dca/motif/ajz02-10a", tekstur: "stn" },
        { kode: "ADQF32", nama: "DCA BLOWER", foto: "foto/produk/power-tools-dca/motif/adqf32", tekstur: "stn" },
        { kode: "AQU16", nama: "DCA MIXER", foto: "foto/produk/power-tools-dca/motif/aqu16", tekstur: "stn" },
        { kode: "AZC05-26B", nama: "DCA ROTARY HAMMER", foto: "foto/produk/power-tools-dca/motif/azc05-26b", tekstur: "stn" },
        { kode: "AZE110", nama: "DCA CUT OFF", foto: "foto/produk/power-tools-dca/motif/aze110", tekstur: "stn" },
        { kode: "ASM03-100A", nama: "DCA ANGLE GRINDER", foto: "foto/produk/power-tools-dca/motif/asm03-100a", tekstur: "stn" },
        { kode: "AZG10", nama: "DCA DEMOLITION HAMMER", foto: "foto/produk/power-tools-dca/motif/azg10", tekstur: "stn" },
        { kode: "AZG20", nama: "DCA DEMOLITION HAMMER", foto: "foto/produk/power-tools-dca/motif/azg20", tekstur: "stn" },
        { kode: "AZG6", nama: "DCA BREAKER", foto: "foto/produk/power-tools-dca/motif/azg6", tekstur: "stn" }
      ]
    },
    {
      id: "power-tools-h-l",
      nama: "POWER TOOLS H&L",
      merek: "H&L",
      tagline: "POWER TOOLS H&L",
      deskripsi: "Power tools adalah alat bantu kerja yang digerakkan oleh tenaga tambahan seperti listrik, baterai (cordless), atau udara bertekanan (pneumatik). Berbeda dengan alat manual, power tools dirancang untuk memberikan kekuatan, kecepatan, dan presisi lebih tinggi, menjadikannya pilihan utama dalam berbagai sektor pekerjaan teknis.",
      sampul: "foto/produk/power-tools-h-l/sampul",
      galeri: "foto/produk/power-tools-h-l/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        {
          kode: "HL 9000",
          nama: "MESIN AMPLAS DINDING",
          foto: "foto/produk/power-tools-h-l/motif/mesin-amplas-dinding",
          tekstur: "stn"
        },
        { kode: "F30", nama: "AIR NAILER ", foto: "foto/produk/power-tools-h-l/motif/f30", tekstur: "stn" },
        { kode: "T50", nama: "AIR NAILER ", foto: "foto/produk/power-tools-h-l/motif/t50", tekstur: "stn" },
        { kode: "H L 719", nama: "SPRAY GUN", foto: "foto/produk/power-tools-h-l/motif/spray-gun", tekstur: "stn" },
        {
          kode: "CCS 5112",
          nama: "CHAIN SAW BATERAI",
          foto: "foto/produk/power-tools-h-l/motif/chain-saw-baterai",
          tekstur: "stn"
        },
        { kode: "HL312", nama: "CORDLESS DRILL", foto: "foto/produk/power-tools-h-l/motif/cordless-drill", tekstur: "stn" },
        { kode: "HL 2 26 DRE", nama: "BOR BETON", foto: "foto/produk/power-tools-h-l/motif/bor-beton", tekstur: "stn" },
        { kode: "Hl 8050", nama: "MESIN POLES", foto: "foto/produk/power-tools-h-l/motif/mesin-poles", tekstur: "stn" },
        {
          kode: "HL 6115",
          nama: "MESIN GERGAJI UKIR",
          foto: "foto/produk/power-tools-h-l/motif/mesin-gergaji-ukir",
          tekstur: "stn"
        },
        { kode: "HL 3703", nama: "MESIN TRIMMER", foto: "foto/produk/power-tools-h-l/motif/mesin-trimmer", tekstur: "stn" },
        { kode: "PRO 5806B", nama: "CIRCULAR SAW", foto: "foto/produk/power-tools-h-l/motif/circular-saw", tekstur: "stn" },
        {
          kode: "HL8813 H&L ",
          nama: "MESIN BOR DUDUK",
          foto: "foto/produk/power-tools-h-l/motif/mesin-bor-duduk",
          tekstur: "stn"
        }
      ],
      seri: "TOOLS"
    },
    {
      id: "power-tools-makita",
      nama: "POWER TOOLS MAKITA",
      merek: "MAKITA",
      tagline: "POWER TOOLS MAKITA",
      deskripsi: "Power tools adalah alat bantu kerja yang digerakkan oleh tenaga tambahan seperti listrik, baterai (cordless), atau udara bertekanan (pneumatik). Berbeda dengan alat manual, power tools dirancang untuk memberikan kekuatan, kecepatan, dan presisi lebih tinggi, menjadikannya pilihan utama dalam berbagai sektor pekerjaan teknis.",
      sampul: "foto/produk/power-tools-makita/sampul",
      galeri: "foto/produk/power-tools-makita/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        {
          kode: "KP0800",
          nama: "MAKITA  Planer (Serut Kayu)",
          foto: "foto/produk/power-tools-makita/motif/kp0800",
          tekstur: "stn"
        },
        {
          kode: "RP0900",
          nama: "MAKITA Router (Profil Kayu)",
          foto: "foto/produk/power-tools-makita/motif/rp0900",
          tekstur: "stn"
        },
        {
          kode: "B04556",
          nama: "MAKITA Finishing Sander (Amplas)",
          foto: "foto/produk/power-tools-makita/motif/makita-finishing-sander-amplas",
          tekstur: "stn"
        },
        {
          kode: "5007N",
          nama: "MAKITA Circular Saw (Gergaji Kayu)",
          foto: "foto/produk/power-tools-makita/motif/makita-circular-saw-gergaji-kayu",
          tekstur: "stn"
        },
        {
          kode: "RT0700C",
          nama: "MAKITA Trimmer (Router Tangan)",
          foto: "foto/produk/power-tools-makita/motif/makita-trimmer-router-tangan",
          tekstur: "stn"
        },
        {
          kode: " LS1018",
          nama: "MAKITA Miter Saw (Gergaji Potong)",
          foto: "foto/produk/power-tools-makita/motif/makita-miter-saw-gergaji-potong",
          tekstur: "stn"
        },
        {
          kode: "LS0816F",
          nama: "MAKITA  Sliding Miter Saw",
          foto: "foto/produk/power-tools-makita/motif/makita",
          tekstur: "stn"
        },
        { kode: "M0600B", nama: "MAKITA  Bor Listrik", foto: "foto/produk/power-tools-makita/motif/makita-2", tekstur: "stn" },
        { kode: "HP-1630", nama: "MAKITA  Bor Beton", foto: "foto/produk/power-tools-makita/motif/makita-3", tekstur: "stn" },
        { nama: "MAKITA Heat Guns", foto: "foto/produk/power-tools-makita/motif/makita-heat-guns", tekstur: "stn" },
        { kode: "DJV184Z", nama: "MAKITA Jigsaw", foto: "foto/produk/power-tools-makita/motif/makita-4", tekstur: "stn" }
      ],
      seri: "TOOLS"
    },
    {
      id: "tandon",
      nama: "TANDON",
      merek: "PROFIL TANK",
      tagline: "TANDON AIR",
      deskripsi: "Profil Tank adalah merk yang telah dikenal luas dalam industri toren air. Tipe tangki air yang disediakannya beragam, mulai berbahan plastik hingga stainless steel. Ukurannya pun banyak hingga bisa disesuaikan kebutuhan kapasitas (rumah tinggal, bangunan massal, maupun industrial). ",
      sampul: "foto/produk/tandon/sampul",
      galeri: "foto/produk/tandon/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { nama: "TDA Series BASIC & PRO series", foto: "foto/produk/tandon/motif/tda-series-basic-pro-series", tekstur: "stn" },
        {
          nama: "PS Series DATAR & PS Series KAKI (STAINLESS)",
          foto: "foto/produk/tandon/motif/ps-series-datar-ps-series-kaki-stainless",
          tekstur: "stn"
        },
        { nama: "EZ-DRAIN SERIES", foto: "foto/produk/tandon/motif/ez-drain-series", tekstur: "stn" },
        { nama: "BPE Series", foto: "foto/produk/tandon/motif/bpe-series", tekstur: "stn" },
        { nama: "SEPTIC TANK", foto: "foto/produk/tandon/motif/septic-tank", tekstur: "stn" },
        { nama: "STONE series", foto: "foto/produk/tandon/motif/stone-series", tekstur: "stn" }
      ],
      seri: "TANDON"
    },
    {
      id: "bak-air-terazzo",
      nama: "BAK AIR TERAZZO",
      merek: "TERAZZO",
      tagline: "BAK AIR TERAZZO",
      deskripsi: "adalah bak penampung air yang dibuat menggunakan material teraso dan dirancang untuk memenuhi kebutuhan kamar mandi sekaligus memberikan nilai estetika pada ruangan.",
      sampul: "foto/produk/bak-air-terazzo/sampul",
      galeri: "foto/produk/bak-air-terazzo/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        { kode: "Retak", nama: "Terazzo Apollo", foto: "foto/produk/bak-air-terazzo/motif/retak", tekstur: "stn" },
        { kode: "Retak Coklat", nama: "Terazzo Iris", foto: "foto/produk/bak-air-terazzo/motif/retak-coklat", tekstur: "stn" },
        { kode: "Marble", nama: "Terazzo Apollo", foto: "foto/produk/bak-air-terazzo/motif/marble", tekstur: "stn" },
        { kode: "Urat Kayu", nama: "Terazzo Gentong", foto: "foto/produk/bak-air-terazzo/motif/urat-kayu", tekstur: "stn" },
        { kode: "Besar", nama: "Terazzo Kendang", foto: "foto/produk/bak-air-terazzo/motif/besar", tekstur: "stn" },
        { kode: "Besar", nama: "Terazzo Gentong", foto: "foto/produk/bak-air-terazzo/motif/besar-2", tekstur: "stn" },
        { nama: "Terazzo Blimbing", foto: "foto/produk/bak-air-terazzo/motif/terazzo-blimbing", tekstur: "stn" },
        { nama: "Terazzo Sisik", foto: "foto/produk/bak-air-terazzo/motif/terazzo-sisik", tekstur: "stn" },
        { kode: "Besar", nama: "Terazzo Iris", foto: "foto/produk/bak-air-terazzo/motif/besar-3", tekstur: "stn" }
      ],
      seri: "BAK AIR"
    },
    {
      id: "timbangan-digital",
      nama: "TIMBANGAN DIGITAL",
      merek: "SOJIKYO - CAPASITO",
      tagline: "TIMBANGAN DIGITAL",
      deskripsi: "alat ukur elektronik yang menggunakan sensor untuk menentukan massa suatu objek dan menampilkannya pada layar digital.\nTingkat akurasi yang tinggi, kemudahan pembacaan, dan fitur-fitur canggih menjadikan timbangan digital pilihan utama di berbagai bidang.\n",
      sampul: "foto/produk/timbangan-digital/sampul",
      galeri: "foto/produk/timbangan-digital/galeri",
      tekstur: "stn",
      spesifikasi: [],
      motif: [
        {
          kode: "Batik ECO30",
          nama: "Timbangan Sojikyo ",
          foto: "foto/produk/timbangan-digital/motif/batik-eco30",
          tekstur: "stn"
        },
        {
          kode: "Banyu Biru ECO30 ",
          nama: "Timbangan Sojikyo",
          foto: "foto/produk/timbangan-digital/motif/banyu-biru-eco30",
          tekstur: "stn"
        },
        {
          kode: "HPS 3000",
          nama: "Timbangan Sojikyo Laboratorium",
          foto: "foto/produk/timbangan-digital/motif/hps-3000",
          tekstur: "stn"
        },
        {
          kode: "HPS 150001",
          nama: "Timbangan Laboratorium Sojikyo",
          foto: "foto/produk/timbangan-digital/motif/hps-150001",
          tekstur: "stn"
        },
        {
          kode: "Table Scale Capasito",
          nama: "Timbangan Digital",
          foto: "foto/produk/timbangan-digital/motif/table-scale-capasito",
          tekstur: "stn"
        }
      ],
      seri: "TIMBANGAN DIGITAL"
    }
  ],
  ulasan: {
    rating: "4,9",
    jumlah: "1.792",
    link: "https://share.google/HbRGai5cvOndSn72E",
    daftar: [
      {
        nama: "Maudy Wilhelmina",
        waktu: "4 bulan lalu",
        teks: "Pelayanannya sangat ramah dan responsif. kualitas produknya juga bagus. Staff sabar menjelaskan perbedaan produk dan membantu memilih warna yang sesuai dengan kebutuhan. Tokonya bersih, nyaman, dan proses pelayanannya cepat. Sangat puas berbelanja di sini, pasti akan kembali lagi. Sangat direkomendasikan"
      },
      {
        nama: "Ina Istanti Rahayu",
        waktu: "1 tahun lalu",
        teks: "Baru tau kalau di toko ini lengkap banget, alat teknik, bahan bangunan, cat, semuanya adaa, pegawainya ramah, tempatnya bersih nyaman, bakal langganan terus disini"
      },
      {
        nama: "mgs multimedia",
        waktu: "2 bulan lalu",
        teks: "Toko perlangkapan Hardware dan perkakas terlengkap di pandaan serta peralatan bangunan. Harga bersaing"
      },
      {
        nama: "Musa Abdul Jabbar",
        waktu: "3 minggu lalu",
        teks: "Tempat yang lengkap, dan harga termasuk affordable, termasuk berbagai janis cat."
      },
      { nama: "Ayu Yunita", waktu: "1 minggu lalu", teks: "Pelayanan nya baik dan ramah .." }
    ]
  },
  portofolio: [
    { judul: "Rumah Tinggal", kategori: "Wall Panel", foto: "foto/portofolio/1", tekstur: "wood oak" },
    { judul: "Apartemen", kategori: "HPL", foto: "foto/portofolio/2", tekstur: "wood wal" },
    { judul: "Kantor", kategori: "Wall Board", foto: "foto/portofolio/3", tekstur: "wood gry" },
    { judul: "Commercial Space", kategori: "Wall Panel", foto: "foto/portofolio/4", tekstur: "wood blk" },
    { judul: "Ruang Keluarga", kategori: "Wall Panel", foto: "foto/portofolio/5", tekstur: "brd" },
    { judul: "Kafe & Resto", kategori: "HPL", foto: "foto/portofolio/6", tekstur: "stn" },
    { judul: "Kamar Tidur ", kategori: "Jotun", foto: "foto/portofolio/kamar-tidur", tekstur: "wood oak" },
    { judul: "Dapur", kategori: "Jotun", foto: "foto/portofolio/dapur", tekstur: "wood oak" }
  ],
  blog: [
    {
      label: "Tips Interior",
      judul: "Cara Memilih Wall Panel yang Tepat",
      ringkas: "Panduan motif, warna, dan ukuran untuk setiap ruangan.",
      id: "cara-memilih-wall-panel-yang-tepat",
      foto: "foto/blog/cara-memilih-wall-panel-yang-tepat",
      isi: "Cara Memilih Wall Panel yang Tepat untuk Hunian Anda\n\nWall panel merupakan salah satu elemen dekorasi interior yang dapat membuat ruangan terlihat lebih modern, elegan, dan menarik. Selain memperindah tampilan dinding, wall panel juga dapat memberikan kesan ruangan yang lebih berkarakter.\n\nNamun, sebelum memilih wall panel, ada beberapa hal yang perlu diperhatikan agar hasil pemasangan sesuai dengan konsep ruangan dan kebutuhan Anda.\n\n1. Sesuaikan dengan Konsep Interior\n\nPilih wall panel sesuai dengan gaya interior yang diinginkan. Untuk konsep minimalis, Anda dapat memilih panel dengan motif sederhana dan warna netral. Sementara itu, untuk tampilan mewah dan elegan, motif marmer atau kombinasi panel dengan aksen garis dapat menjadi pilihan.\n\n2. Perhatikan Warna dan Motif\n\nWarna wall panel sebaiknya disesuaikan dengan warna cat dinding, lantai, furnitur, dan pencahayaan ruangan. Warna abu-abu, putih, krem, dan motif kayu sering digunakan karena mudah dipadukan dengan berbagai desain interior.\n\n3. Pilih Bahan yang Sesuai\n\nSetiap jenis wall panel memiliki karakteristik yang berbeda. Ada panel berbahan PVC, WPC, dan material dekoratif lainnya. Pertimbangkan lokasi pemasangan, kondisi kelembapan, kemudahan perawatan, serta petunjuk penggunaan dari produsen.\n\n4. Ukur Luas Dinding dengan Tepat\n\nSebelum membeli, ukur panjang dan tinggi dinding yang akan dipasang panel. Perhitungan yang tepat membantu menentukan jumlah material yang dibutuhkan dan mengurangi sisa bahan. Pertimbangkan juga pola sambungan serta kebutuhan pemotongan.\n\n5. Sesuaikan dengan Fungsi Ruangan\n\nUntuk ruang tamu, wall panel dapat digunakan sebagai aksen dinding utama atau area belakang televisi. Untuk kamar tidur, panel dapat menjadi dekorasi dinding belakang tempat tidur. Pastikan material yang dipilih sesuai dengan kondisi dan fungsi ruangan.\n\n6. Perhatikan Perawatan dan Pemasangan\n\nPilih material yang mudah dirawat dan sesuai dengan kondisi dinding. Pastikan permukaan dinding serta metode pemasangan mengikuti rekomendasi produsen agar hasilnya rapi dan tahan lama.\n\nKesimpulan\n\nMemilih wall panel yang tepat tidak hanya soal tampilan, tetapi juga tentang bahan, ukuran, fungsi, dan perawatan. Dengan perencanaan yang baik, wall panel dapat menjadi elemen dekorasi yang mempercantik ruangan sekaligus mendukung konsep interior rumah Anda.\n\nKunjungi Central Niaga Hardware untuk mendapatkan pilihan material dan perlengkapan bangunan yang sesuai dengan kebutuhan proyek Anda.",
      tanggal: "2026-10-10"
    },
    {
      label: "Tips Interior",
      judul: "Wall Board vs HPL: Apa Bedanya?",
      ringkas: "Perbandingan fungsi, ketahanan, dan penggunaan.",
      id: "wall-board-vs-hpl-apa-bedanya",
      isi: "Wall Board vs HPL: Kenali Perbedaannya Sebelum Memilih\n\nDalam dunia interior, wall board dan HPL merupakan dua istilah yang sering dijumpai ketika merencanakan dekorasi dinding maupun furnitur. Keduanya dapat digunakan untuk menghasilkan tampilan ruangan yang menarik, tetapi sebenarnya memiliki fungsi dan karakteristik yang berbeda.\n\nAgar tidak salah memilih, mari kenali perbedaannya.\n\n1. Apa Itu Wall Board?\n\nWall board merupakan istilah yang digunakan untuk berbagai jenis panel atau papan yang diaplikasikan pada dinding maupun sebagai bagian dari konstruksi interior. Jenis materialnya dapat berbeda-beda, misalnya papan berbahan gypsum, PVC, WPC, atau material panel lainnya.\n\nWall board dekoratif dapat digunakan untuk memperindah dinding ruang tamu, kamar tidur, area televisi, dan berbagai area interior lainnya. Karakteristik serta ketahanannya bergantung pada jenis bahan yang digunakan.\n\n2. Apa Itu HPL?\n\nHPL atau High Pressure Laminate adalah material pelapis dekoratif yang dibuat melalui proses tekanan tinggi. HPL tersedia dalam beragam pilihan motif, seperti kayu, marmer, warna polos, dan tekstur tertentu.\n\nMaterial ini banyak digunakan sebagai lapisan permukaan furnitur, kabinet, meja, dan aplikasi interior lainnya. Penggunaan HPL pada dinding juga memungkinkan, tergantung pada sistem pemasangan dan bidang dasar yang digunakan.\n\n3. Perbedaan Fungsi\n\nPerbedaan utama keduanya terletak pada peran material tersebut. Wall board umumnya berfungsi sebagai panel atau papan yang membentuk permukaan interior. Sementara itu, HPL pada dasarnya merupakan lapisan dekoratif yang diaplikasikan pada permukaan dasar.\n\nKarena itu, wall board dan HPL tidak selalu menjadi pilihan yang saling menggantikan. Keduanya bahkan dapat dikombinasikan dalam satu desain interior.\n\n4. Perbedaan Tampilan\n\nWall board tersedia dalam berbagai bentuk, ketebalan, tekstur, dan desain, bergantung pada jenis produknya. HPL menawarkan banyak pilihan motif dan warna untuk menghasilkan tampilan permukaan yang konsisten.\n\nPemilihan keduanya perlu disesuaikan dengan konsep desain, pencahayaan, furnitur, serta suasana ruangan yang ingin diciptakan.\n\n5. Ketahanan dan Perawatan\n\nKetahanan wall board bergantung pada bahan, kualitas produk, dan kondisi pemasangannya. Begitu juga dengan HPL, yang ketahanannya dipengaruhi kualitas lapisan, material dasar, sambungan, dan cara penggunaannya.\n\nHPL bukan berarti sepenuhnya tahan air atau tidak dapat rusak. Pemilihan produk yang sesuai dan pemasangan yang benar tetap diperlukan, terutama pada area yang berpotensi lembap.\n\n6. Mana yang Sebaiknya Dipilih?\n\nPilih wall board apabila Anda membutuhkan panel untuk membentuk atau menghias permukaan dinding sesuai jenis produk yang tersedia. Pilih HPL apabila Anda membutuhkan lapisan dekoratif dengan pilihan motif dan warna tertentu pada bidang dasar yang sesuai.\n\nJika menginginkan desain yang lebih menarik, keduanya dapat dikombinasikan untuk menciptakan aksen dinding yang modern dan elegan.\n\nKesimpulan\n\nWall board dan HPL memiliki fungsi yang berbeda, tetapi keduanya dapat saling melengkapi dalam desain interior. Sebelum membeli, periksa jenis material, spesifikasi, kondisi area pemasangan, dan rekomendasi produsen.\n\nDapatkan kebutuhan material dan perlengkapan proyek Anda di Central Niaga Hardware. Kami siap membantu Anda menemukan pilihan yang sesuai untuk mewujudkan interior yang fungsional dan menarik.",
      tanggal: "2026-10-10",
      foto: "foto/blog/wall-board-vs-hpl-apa-bedanya"
    },
    {
      label: "Tips Interior",
      judul: "Tren Interior Kayu Modern",
      ringkas: "Ide penerapan material kayu untuk hunian dan kantor agar tampil lebih hangat, elegan, modern, dan nyaman.",
      id: "tren-interior-kayu-modern",
      isi: "Tren Interior Kayu Modern: Sentuhan Natural untuk Hunian dan Kantor\n\nMaterial kayu menjadi salah satu pilihan populer dalam desain interior modern. Warna dan teksturnya mampu menghadirkan suasana hangat, natural, serta elegan pada berbagai jenis ruangan. Kini, material bermotif kayu juga hadir dalam beragam pilihan desain dan bahan yang dapat disesuaikan dengan kebutuhan interior.\n\nMulai dari ruang tamu, kamar tidur, hingga ruang kerja dan kantor, sentuhan kayu dapat memberikan karakter tersendiri sekaligus membuat ruangan terlihat lebih menarik.\n\n1. Wall Panel Motif Kayu untuk Dinding yang Elegan\n\nWall panel motif kayu dapat digunakan sebagai aksen dinding untuk mempercantik interior. Penerapannya cocok untuk area belakang televisi, dinding ruang tamu, maupun bagian belakang tempat tidur.\n\nPilih motif dan warna kayu yang sesuai dengan konsep ruangan. Warna kayu terang memberikan kesan bersih dan luas, sedangkan warna kayu gelap menciptakan suasana yang lebih mewah dan berkarakter.\n\n2. Kombinasi Kayu dan Warna Netral\n\nSalah satu cara menciptakan interior modern adalah memadukan motif kayu dengan warna putih, krem, abu-abu, atau hitam. Kombinasi ini menghasilkan tampilan yang seimbang dan mudah dipadukan dengan berbagai jenis furnitur.\n\nSebagai contoh, wall panel motif kayu dapat dikombinasikan dengan dinding berwarna krem dan aksen hitam untuk menghadirkan suasana modern minimalis.\n\n3. Interior Kayu untuk Ruang Tamu\n\nRuang tamu merupakan area yang tepat untuk menerapkan elemen kayu. Penggunaan panel dekoratif pada satu sisi dinding dapat menjadi titik fokus tanpa membuat ruangan terlihat berlebihan.\n\nAgar hasilnya maksimal, sesuaikan ukuran panel dengan luas dinding dan tambahkan pencahayaan yang tepat untuk memperkuat tekstur serta warna material.\n\n4. Sentuhan Kayu pada Kamar Tidur\n\nUntuk kamar tidur, motif kayu dapat diaplikasikan pada dinding belakang tempat tidur sebagai elemen dekoratif. Pilihan warna kayu natural dapat menciptakan suasana yang hangat dan menenangkan.\n\nPadukan dengan pencahayaan hangat, furnitur sederhana, serta warna dinding yang lembut agar kamar terlihat nyaman dan harmonis.\n\n5. Desain Kantor Modern dengan Aksen Kayu\n\nMaterial bermotif kayu juga cocok digunakan pada ruang kantor, ruang rapat, maupun area resepsionis. Aksen kayu dapat memberikan kesan profesional sekaligus membuat suasana ruang kerja terasa lebih nyaman.\n\nKombinasikan panel kayu dengan warna netral dan pencahayaan yang memadai untuk menghasilkan desain kantor yang modern, rapi, dan fungsional.\n\n6. Pilih Material Sesuai Kebutuhan\n\nSebelum menentukan material interior, perhatikan jenis bahan, motif, ukuran, metode pemasangan, dan kondisi ruangan. Wall panel, WPC, PVC, serta material pelapis dekoratif seperti HPL memiliki karakteristik dan fungsi yang berbeda.\n\nPastikan material yang dipilih sesuai dengan lokasi pemasangan, tingkat kelembapan, kebutuhan perawatan, dan rekomendasi produsen.\n\nKesimpulan\n\nTren interior kayu modern menawarkan perpaduan antara keindahan alami, kenyamanan, dan tampilan elegan. Dengan memilih motif, warna, serta material yang tepat, Anda dapat menciptakan hunian maupun kantor yang lebih menarik dan sesuai dengan karakter yang diinginkan.\n\nIngin mempercantik ruangan dengan material interior yang tepat? Kunjungi Central Niaga Hardware untuk menemukan berbagai kebutuhan perkakas, teknik, dan material bangunan bagi proyek Anda.",
      foto: "foto/blog/tren-interior-kayu-modern"
    }
  ]
};
