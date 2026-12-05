/* ========================================================
   detail.js — Halaman Detail RadarPuncak (detail.html)
   ======================================================== */
(function () {
  'use strict';

  var API_CUACA = 'https://api.open-meteo.com/v1/forecast';

  /* ---------- Data lengkap semua gunung ---------- */
  var STATUS_MAP = {
    semeru: {
      status: 'tutup',
      jalurUtama: 'Via Ranupani',
      booking: 'https://bookingtnbts.menlhk.go.id',
      bookingLabel: 'Taman Nasional Bromo Tengger Semeru — Booking Resmi TNBTS',
      jalur: [
        {
          nama: 'Via Ranupani (Lumajang)',
          keterangan: 'Jalur resmi satu-satunya yang diizinkan TNBTS. Start dari Desa Ranupani (2.100 mdpl), melewati Ranu Kumbolo, Oro-oro Ombo, Kalimati. Jarak ±19 km ke puncak Mahameru.',
          durasi: '3–4 hari PP',
          kesulitan: 'Berat',
          highlight: ['Ranu Kumbolo (danau indah)', 'Oro-oro Ombo (padang bunga)', 'Kalimati (camp terakhir)', 'Puncak Mahameru (3.676 mdpl)']
        }
      ]
    },
    bromo: {
      status: 'buka',
      jalurUtama: 'Via Cemoro Lawang',
      booking: 'https://bookingbromo.menlhk.go.id',
      bookingLabel: 'Taman Nasional Bromo Tengger Semeru — Booking Online Resmi',
      jalur: [
        {
          nama: 'Via Cemoro Lawang (Probolinggo)',
          keterangan: 'Jalur paling populer. Desa Cemoro Lawang di ketinggian 2.217 mdpl. Dari sini bisa jalan kaki atau naik jeep ke lautan pasir, lalu naik tangga ke kawah Bromo.',
          durasi: '1 hari (wisata)',
          kesulitan: 'Mudah',
          highlight: ['Penanjakan (sunrise point)', 'Lautan Pasir Tengger', 'Tangga 250 anak tangga ke kawah', 'Kawah aktif Bromo']
        },
        {
          nama: 'Via Wonokitri (Pasuruan)',
          keterangan: 'Pintu masuk dari sisi Pasuruan. Melewati Desa Wonokitri dan Penanjakan untuk sunrise. Suasana lebih sepi dibanding Cemoro Lawang.',
          durasi: '1 hari (wisata)',
          kesulitan: 'Mudah',
          highlight: ['Penanjakan 1 & 2', 'View kaldera Tengger', 'Desa Tengger tradisional']
        },
        {
          nama: 'Via Coban Trisula (Malang)',
          keterangan: 'Jalur dari sisi Malang melewati hutan pinus dan air terjun Coban Trisula. Jalur ini lebih panjang dan jarang digunakan wisatawan umum.',
          durasi: '2 hari',
          kesulitan: 'Sedang',
          highlight: ['Air Terjun Coban Trisula', 'Hutan Pinus', 'View Gunung Semeru dari kejauhan']
        },
        {
          nama: 'Via Senduro (Lumajang)',
          keterangan: 'Jalur dari sisi Lumajang yang melewati wilayah budaya Tengger bagian selatan. Jarang digunakan dan butuh panduan lokal.',
          durasi: '2–3 hari',
          kesulitan: 'Sedang–Berat',
          highlight: ['Pemandangan sisi selatan Bromo', 'Budaya Tengger', 'Jalur yang masih alami']
        }
      ]
    },
    arjuno: {
      status: 'buka',
      jalurUtama: 'Via Tretes',
      booking: 'https://tahurarsoerjo.jatimprov.go.id',
      bookingLabel: 'Tahura R. Soerjo — Pendaftaran Pendakian Arjuno-Welirang',
      jalur: [
        {
          nama: 'Via Tretes (Pasuruan)',
          keterangan: 'Jalur paling populer dan banyak pendaki. Start dari Pos Tretes (900 mdpl), melewati Pos Kokopan, Pos Pondokan, Lembah Kijang, hingga Puncak Arjuno. Jalur juga melewati Kawah Welirang.',
          durasi: '2–3 hari PP',
          kesulitan: 'Sedang–Berat',
          highlight: ['Kawah Welirang aktif', 'Lembah Kijang (camp favorit)', 'Hutan pinus & cemara', 'Puncak Arjuno (3.339 mdpl)']
        },
        {
          nama: 'Via Lawang (Malang)',
          keterangan: 'Start dari Pos Lawang atau Kebun Teh Wonosari. Jalur melewati hutan lebat dan lebih sepi. Cocok untuk yang ingin menghindari keramaian.',
          durasi: '2–3 hari PP',
          kesulitan: 'Sedang',
          highlight: ['Kebun Teh Wonosari', 'Hutan lebat sisi Malang', 'Mata air sepanjang jalur']
        },
        {
          nama: 'Via Purwosari (Pasuruan)',
          keterangan: 'Jalur ziarah dan petilasan leluhur. Melewati banyak situs petilasan seperti Petilasan Eyang Semar. Disukai peziarah dan pendaki yang ingin napak tilas budaya.',
          durasi: '2–3 hari PP',
          kesulitan: 'Sedang',
          highlight: ['Petilasan Eyang Semar', 'Petilasan Eyang Sakri', 'Makam Eyang Arjuno', 'Jalur bersejarah']
        },
        {
          nama: 'Via Batu (Malang)',
          keterangan: 'Jalur dari kota Batu yang melewati lereng sisi barat Arjuno. Vegetasi khas hutan pegunungan. Jarang digunakan pendaki umum.',
          durasi: '3 hari PP',
          kesulitan: 'Berat',
          highlight: ['View Kota Batu dari ketinggian', 'Hutan pegunungan lebat', 'Jalur yang masih alami']
        },
        {
          nama: 'Via Singosari (Malang)',
          keterangan: 'Jalur paling jarang digunakan dari sisi Malang timur. Membutuhkan panduan lokal karena jalur tidak seramai jalur utama.',
          durasi: '3–4 hari PP',
          kesulitan: 'Berat',
          highlight: ['Hutan primer', 'Satwa liar', 'Jalur eksploratif']
        }
      ]
    },
    penanggungan: {
      status: 'buka',
      jalurUtama: 'Via Jolotundo / Genting',
      booking: '#',
      bookingLabel: 'Hubungi Pos Perizinan Jalur — Desa Setempat',
      jalur: [
        {
          nama: 'Via Jolotundo (Mojokerto)',
          keterangan: 'Jalur klasik yang melewati Petirtaan Jolotundo, situs bersejarah Hindu abad 10. Banyak situs candi dan petilasan sepanjang jalur. Sangat kaya sejarah.',
          durasi: '1 hari PP',
          kesulitan: 'Mudah–Sedang',
          highlight: ['Petirtaan Jolotundo (abad 10)', 'Candi-candi kecil di lereng', 'Puncak Pawitra (1.653 mdpl)', 'View Selat Madura']
        },
        {
          nama: 'Via Genting / Wotanmasjedong (Mojokerto)',
          keterangan: 'Jalur resmi yang baru diresmikan Bupati Mojokerto. Memiliki pos perizinan resmi di Desa Wotanmasjedong, Kec. Ngoro. Jalur ini lebih terkelola.',
          durasi: '1 hari PP',
          kesulitan: 'Mudah–Sedang',
          highlight: ['Pos perizinan resmi', 'Hutan jati', 'Jalan setapak yang jelas', 'Puncak Penanggungan']
        },
        {
          nama: 'Via Tamiajeng (Mojokerto)',
          keterangan: 'Salah satu jalur yang umum digunakan pendaki lokal. Banyak petilasan dan candi mini di sepanjang jalur yang dapat dieksplorasi.',
          durasi: '1 hari PP',
          kesulitan: 'Sedang',
          highlight: ['Candi-candi kecil', 'Petilasan leluhur', 'Vegetasi hutan tropis']
        },
        {
          nama: 'Via Kedungudi (Pasuruan)',
          keterangan: 'Jalur dari sisi Pasuruan yang lebih jarang digunakan. Cocok untuk pendaki yang ingin suasana lebih sepi dan alami.',
          durasi: '1–2 hari PP',
          kesulitan: 'Sedang',
          highlight: ['Suasana sepi', 'Hutan tropis alami', 'Sumber air sepanjang jalur']
        },
        {
          nama: 'Via Wonosunyo (Pasuruan)',
          keterangan: 'Jalur sisi timur dari Pasuruan. Jarang digunakan dan membutuhkan panduan lokal. Pemandangan dari jalur ini sangat indah.',
          durasi: '1–2 hari PP',
          kesulitan: 'Sedang–Berat',
          highlight: ['View timur Penanggungan', 'Hutan lebat', 'Jalur eksploratif']
        }
      ]
    },
    raung: {
      status: 'waspada',
      jalurUtama: 'Via Kalibaru',
      booking: '#',
      bookingLabel: 'Cek Status MAGMA Indonesia — PVMBG sebelum mendaki',
      jalur: [
        {
          nama: 'Via Kalibaru (Banyuwangi)',
          keterangan: 'Jalur utama dan paling umum digunakan. Start dari Desa Kalibaru. Melewati pos-pos pendakian menuju Pal Tuding, lalu Summit Attack ke Kawah Raung yang sangat menantang.',
          durasi: '3–5 hari PP',
          kesulitan: 'Sangat Berat',
          highlight: ['Kawah Raung (kaldera terluas ke-2 di Indonesia)', 'Puncak Sejati (3.344 mdpl)', 'Hutan hujan tropis lebat', 'Trek sempit di tepi kawah']
        },
        {
          nama: 'Via Sumber Wringin (Bondowoso)',
          keterangan: 'Jalur dari sisi Bondowoso yang melewati kebun kopi dan hutan pegunungan. Lebih jarang digunakan namun pemandangan sangat indah.',
          durasi: '4–6 hari PP',
          kesulitan: 'Sangat Berat',
          highlight: ['Kebun kopi Bondowoso', 'Hutan lumut pegunungan', 'Sunrise di atas awan']
        },
        {
          nama: 'Via Sempol / Ijen (Bondowoso)',
          keterangan: 'Jalur dari kawasan Ijen, bisa dikombinasikan dengan pendakian Kawah Ijen. Jalur eksploratif yang sangat menantang.',
          durasi: '5–7 hari PP',
          kesulitan: 'Ekstrem',
          highlight: ['Kawah Ijen (blue fire)', 'Kombinasi dua gunung ikonik', 'Pemandangan spektakuler']
        },
        {
          nama: 'Via Glenmore (Banyuwangi)',
          keterangan: 'Jalur sisi barat dari Banyuwangi. Sangat jarang digunakan dan membutuhkan panduan lokal berpengalaman. Jalur ini sangat terpencil.',
          durasi: '5–7 hari PP',
          kesulitan: 'Ekstrem',
          highlight: ['Hutan primer', 'Jalur terpencil', 'Flora fauna endemik']
        }
      ]
    },
    argopuro: {
      status: 'buka',
      jalurUtama: 'Via Baderan → Bremi',
      booking: '#',
      bookingLabel: 'Kantor Kehutanan Baderan (Probolinggo) — Izin Pendakian Argopuro',
      jalur: [
        {
          nama: 'Via Baderan → Bremi (Lintasan Penuh)',
          keterangan: 'Jalur lintas klasik Argopuro yang legendaris. Start dari Baderan (Probolinggo), finish di Bremi (atau sebaliknya). Melewati savana luas, danau, dan hutan tropis. Trek terpanjang di Jawa.',
          durasi: '4–7 hari',
          kesulitan: 'Berat',
          highlight: ['Danau Taman (danau indah di tengah jalur)', 'Padang savana luas', 'Puncak Rengganis (3.088 mdpl)', 'Hutan lumut tropis', 'Alas Kerubut (hutan mistis)']
        },
        {
          nama: 'Via Baderan (Probolinggo) — PP',
          keterangan: 'Mendaki dari Baderan dan kembali ke Baderan. Cocok untuk yang tidak bisa lintas. Jalur ini tetap sangat panjang dan membutuhkan persiapan matang.',
          durasi: '4–6 hari PP',
          kesulitan: 'Berat',
          highlight: ['Hutan hujan tropis lebat', 'Danau Taman', 'Puncak Rengganis', 'Padang savana']
        },
        {
          nama: 'Via Bremi (Probolinggo) — PP',
          keterangan: 'Start dari sisi Bremi dan kembali ke Bremi. Jalur ini melewati hutan lebat dengan sumber air yang lebih banyak di awal perjalanan.',
          durasi: '4–6 hari PP',
          kesulitan: 'Berat',
          highlight: ['Mata air sepanjang jalur', 'Hutan tropis lebat', 'Danau Taman dari sisi barat', 'Puncak Rengganis']
        },
        {
          nama: 'Via Nangkaan (Bondowoso)',
          keterangan: 'Jalur dari sisi selatan melalui Bondowoso. Sangat jarang digunakan dan membutuhkan panduan lokal. Trek ini melewati hutan primer yang masih sangat alami.',
          durasi: '5–8 hari PP',
          kesulitan: 'Sangat Berat',
          highlight: ['Hutan primer', 'Jalur sangat sepi', 'Flora endemik Jawa', 'Pemandangan sisi selatan Argopuro']
        }
      ]
    }
  };

  var DESKRIPSI = {
    semeru:       'Gunung Semeru adalah gunung tertinggi di Pulau Jawa dengan ketinggian 3.676 mdpl. Terletak di perbatasan Kabupaten Lumajang dan Malang, Semeru merupakan bagian dari Taman Nasional Bromo Tengger Semeru (TNBTS). Puncaknya bernama Mahameru, yang dalam kepercayaan Hindu-Jawa dianggap sebagai tempat bersemayam para dewa.\n\nJalur pendakian melewati Ranu Pani, Ranu Kumbolo, dan Kalimati sebelum mencapai puncak. Pendakian saat ini dibatasi hingga area tertentu sesuai kondisi gunung dan keputusan TNBTS.\n\nAktivitas vulkanik Semeru cukup tinggi — gunung ini termasuk dalam kategori gunung berapi paling aktif di Indonesia. Pendaki wajib selalu memantau informasi resmi dari TNBTS dan PVMBG sebelum melakukan pendakian.',
    bromo:        'Gunung Bromo adalah gunung berapi aktif di Jawa Timur yang terkenal secara internasional. Kawah Bromo menjadi daya tarik utama dengan pemandangan matahari terbit yang ikonik dari Penanjakan. Bromo berada dalam kaldera Tengger yang luas, dikelilingi lautan pasir yang disebut "Segara Wedi".\n\nKawasan ini dikelola oleh TNBTS dan dianggap sakral oleh masyarakat suku Tengger. Setiap tahun diadakan upacara Yadnya Kasada di puncak kawah Bromo. Wisatawan wajib menghormati tradisi dan aturan adat setempat.\n\nTerdapat 4 jalur utama masuk ke kawasan Bromo dari berbagai arah, masing-masing menawarkan pengalaman yang berbeda.',
    arjuno:       'Gunung Arjuno (3.339 mdpl) dan Welirang (3.156 mdpl) merupakan pasangan gunung yang saling berdekatan di Jawa Timur. Keduanya masuk dalam kawasan Taman Hutan Raya (Tahura) R. Soerjo yang dikelola oleh Pemerintah Provinsi Jawa Timur.\n\nTerdapat 5 jalur pendakian resmi dari berbagai sisi. Jalur Via Tretes paling populer, sementara jalur Via Purwosari menjadi pilihan para peziarah yang ingin napak tilas petilasan leluhur.\n\nGunung ini menyimpan kekayaan sejarah dengan banyak situs purbakala dan petilasan di sepanjang jalur pendakian.',
    penanggungan: 'Gunung Penanggungan (1.653 mdpl) dikenal sebagai "Gunung Suci" karena ratusan situs arkeologi di lerengnya, termasuk candi, petirtaan, dan gua pertapaan. Gunung ini dianggap sebagai replika Gunung Meru dalam kosmologi Hindu-Jawa.\n\nTerdapat 5 jalur pendakian dari berbagai sisi, masing-masing menawarkan akses ke situs-situs bersejarah yang berbeda. Jalur Via Jolotundo terkenal karena melewati Petirtaan Jolotundo yang dibangun pada abad ke-10.\n\nPendaki diwajibkan mendaftar di pos perizinan dan sangat dilarang merusak atau memindahkan situs purbakala.',
    raung:        'Gunung Raung (3.344 mdpl) adalah gunung berapi aktif tipe strato yang memiliki kawah kaldera terluas kedua di Indonesia setelah Tengger. Raung terkenal sangat menantang dengan jalur terjal, trek sempit di tepi kawah, dan kondisi medan yang berat.\n\nGunung ini masuk wilayah tiga kabupaten: Banyuwangi, Bondowoso, dan Jember. Tersedia 4 jalur pendakian dari berbagai sisi, dengan jalur Via Kalibaru sebagai yang paling populer dan relatif paling aman.\n\nSaat status Waspada (Level II) atau lebih tinggi, seluruh pendakian dilarang keras. Selalu cek status terbaru di MAGMA Indonesia sebelum berangkat.',
    argopuro:     'Gunung Argopuro (3.088 mdpl) dikenal sebagai gunung dengan jalur terpanjang di Jawa — pendakian lintas Baderan–Bremi dapat memakan waktu 4–7 hari. Puncak tertingginya bernama Puncak Rengganis, diambil dari nama seorang putri dalam legenda Jawa.\n\nTerdapat 4 jalur pendakian, dengan jalur lintas Baderan–Bremi (atau sebaliknya) sebagai pengalaman paling epik. Di tengah jalur terdapat Danau Taman yang sangat indah dan padang savana luas yang memukau.\n\nPendaki wajib mengurus izin di Kantor Kehutanan Baderan dan membawa cukup persediaan air karena sumber air tidak selalu tersedia di sepanjang jalur.'
  };

  var ICON_SVG = {
    sun:    '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    partly: '<circle cx="9" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 3v1.2M3 9h1.2M4.9 4.9l.9.9M13.1 4.9l-.9.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 20a3.5 3.5 0 0 1-.4-7A4.6 4.6 0 0 1 17 11.5a3.7 3.7 0 0 1 .5 7.5z" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    cloud:  '<path d="M7 19a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 9.4a4.6 4.6 0 0 1 .6 9.6z" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    rain:   '<path d="M7 15a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 5.4 4.6 4.6 0 0 1 17.5 15z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    storm:  '<path d="M7 14a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 4.4 4.6 4.6 0 0 1 17.5 14z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m12.5 12-2.5 4.5h3L11.5 21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    fog:    '<path d="M7 14a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 5.4 4.6 4.6 0 0 1 17.5 14z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 17.5h14M8 21h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
  };

  var KODE = {
    0: ['Cerah', 'sun'], 1: ['Cerah Berawan', 'partly'], 2: ['Berawan', 'partly'],
    3: ['Mendung', 'cloud'], 45: ['Berkabut', 'fog'], 48: ['Berkabut', 'fog'],
    51: ['Gerimis', 'rain'], 53: ['Gerimis', 'rain'], 55: ['Gerimis Lebat', 'rain'],
    61: ['Hujan Ringan', 'rain'], 63: ['Hujan Sedang', 'rain'], 65: ['Hujan Lebat', 'rain'],
    80: ['Hujan Lokal', 'rain'], 81: ['Hujan Lokal', 'rain'], 82: ['Hujan Lebat', 'rain'],
    95: ['Badai Petir', 'storm'], 96: ['Badai Petir', 'storm'], 99: ['Badai Petir', 'storm']
  };

  var KESULITAN_WARNA = {
    'Mudah': '#1a7d45', 'Mudah–Sedang': '#3a9e70', 'Sedang': '#8a5a00',
    'Sedang–Berat': '#c07000', 'Berat': '#a53328', 'Sangat Berat': '#8b0000', 'Ekstrem': '#5c0000'
  };

  function ikonSvg(nama) {
    return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class="tabel-row-icon">' + (ICON_SVG[nama] || ICON_SVG.cloud) + '</svg>';
  }

  function namaHari(tanggal, i) {
    if (i === 0) return 'Hari ini';
    return new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long' });
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  var gunungId = getParam('id') || 'semeru';
  var gunungObj = null;
  var laranganObj = null;
  var cuacaObj = null;

  function setupPage() {
    var g = gunungObj;
    var st = STATUS_MAP[g.id] || { status: 'buka', jalur: [], booking: '#', bookingLabel: 'Booking Online' };

    // Title & header
    document.title = g.nama + ' — RadarPuncak';
    document.getElementById('detailNama').textContent = g.nama.toUpperCase();
    document.getElementById('detailTinggi').textContent = g.tinggi.toLocaleString('id-ID') + ' Mdpl';
    document.getElementById('pageTitle').textContent = g.nama + ' — RadarPuncak';

    // Hero & deskripsi images
    var imgSrc = 'images/' + g.id + '.jpg';
    var detailHero = document.getElementById('detailHero');
    if (detailHero) {
      detailHero.style.backgroundImage = "url('" + imgSrc + "')";
    }
    var deskrFoto = document.getElementById('deskrFoto');
    if (deskrFoto) {
      deskrFoto.innerHTML = '<img src="' + imgSrc + '" alt="Gunung ' + g.nama + '">';
    }
    var deskrFotoBawah = document.getElementById('deskrFotoBawah');
    if (deskrFotoBawah) {
      deskrFotoBawah.innerHTML = '<img src="' + imgSrc + '" alt="Panorama Gunung ' + g.nama + '">';
    }

    // Status badge
    var badge = document.getElementById('statusBadgeDetail');
    var statusLabel = { buka: 'BUKA', waspada: 'WASPADA', tutup: 'TUTUP TOTAL' }[st.status] || st.status.toUpperCase();
    badge.textContent = 'STATUS : ' + statusLabel;
    badge.className = 'status-badge-detail ' + st.status;

    // Deskripsi
    var deskr = DESKRIPSI[g.id] || 'Informasi deskripsi belum tersedia.';
    var paras = deskr.split('\n\n').map(function (p) { return '<p>' + p + '</p>'; }).join('');
    document.getElementById('deskrText').innerHTML = paras;

    // Larangan
    var ll = laranganObj && laranganObj.gunung && laranganObj.gunung[g.id];
    var items = [];
    if (ll && ll.items) {
      items = ll.items.filter(function (it) { return it.tipe === 'larangan'; }).slice(0, 7);
    }
    if (items.length === 0) {
      items = [
        { teks: 'Dilarang Membuang Sampah' },
        { teks: 'Wajib Registrasi Resmi' },
        { teks: 'Patuhi Petugas & Batas Aman' }
      ];
    }
    document.getElementById('laranganList').innerHTML = items.map(function (it) {
      return '<li>' + it.teks + '</li>';
    }).join('');

    // Jalur pendakian
    renderJalur(st.jalur || []);

    // Booking
    var bl = document.getElementById('bookingLink');
    bl.href = st.booking;
    bl.textContent = st.bookingLabel;

    renderBottomNav();
  }

  function renderJalur(jalurArr) {
    if (!jalurArr || jalurArr.length === 0) {
      document.getElementById('jalurList').innerHTML = '<p style="font-size:.83rem;color:#888">Data jalur belum tersedia.</p>';
      return;
    }

    var html = '';
    jalurArr.forEach(function (j, idx) {
      var warna = KESULITAN_WARNA[j.kesulitan] || '#555';
      html += '<div class="jalur-item' + (idx === 0 ? ' jalur-item--aktif' : '') + '">' +
        '<div class="jalur-item-header" onclick="this.parentElement.classList.toggle(\'jalur-item--aktif\')">' +
        '<div class="jalur-item-title">' +
        '<span class="jalur-num">' + (idx + 1) + '</span>' +
        '<span class="jalur-nama">🥾 ' + j.nama + '</span>' +
        '</div>' +
        '<div class="jalur-meta-row">' +
        (j.durasi ? '<span class="jalur-tag">⏱ ' + j.durasi + '</span>' : '') +
        (j.kesulitan ? '<span class="jalur-tag jalur-tag--level" style="background:' + warna + '20;color:' + warna + ';border-color:' + warna + '40">' + j.kesulitan + '</span>' : '') +
        '</div>' +
        '<svg class="jalur-chevron" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</div>' +
        '<div class="jalur-item-body">' +
        '<p class="jalur-keterangan">' + j.keterangan + '</p>' +
        (j.highlight && j.highlight.length ? '<div class="jalur-highlight"><strong>✨ Highlight:</strong><ul>' +
          j.highlight.map(function (h) { return '<li>' + h + '</li>'; }).join('') +
          '</ul></div>' : '') +
        '</div>' +
        '</div>';
    });

    document.getElementById('jalurList').innerHTML = html;
  }

  function renderBottomNav() {
    var gunung = window.DATA_FALLBACK ? window.DATA_FALLBACK.gunung : [];
    var ICONS = {
      semeru: '<path d="M2 20 9 6l4 7 2-3 7 10z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
      bromo:  '<path d="M2 20 10 8l3 5 2-3 7 10z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
      arjuno: '<path d="M2 20 8 7l5 8 3-4 6 9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
      penanggungan: '<path d="M2 20 9 9l4 6 2-3 7 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
      raung:  '<path d="M2 20 10 7l3 5 3-4 6 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
      argopuro: '<path d="M2 20 8 8l4 6 3-4 7 10z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
    };

    var html = gunung.map(function (g) {
      var ic = ICONS[g.id] || '<circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/>';
      var active = g.id === gunungId ? ' active' : '';
      var shortName = g.nama.split('-')[0].split(' ')[0];
      return '<a class="bottom-nav-item' + active + '" href="detail.html?id=' + g.id + '">' +
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' + ic + '</svg>' +
        '<span>' + shortName + '</span>' +
        '</a>';
    }).join('');

    html += '<a class="bottom-nav-item" href="index.html">' +
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V21H15v-5h-6v5H3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '<span>Home</span></a>';

    document.getElementById('bottomNav').innerHTML = html;
  }

  /* ---- Cuaca ---- */
  function muatCuaca() {
    var g = gunungObj;
    var params = new URLSearchParams({
      latitude:  g.lat,
      longitude: g.lon,
      elevation: g.tinggi,
      current:   'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m',
      hourly:    'temperature_2m,wind_speed_10m',
      daily:     'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max',
      timezone:  'Asia/Jakarta',
      forecast_days: '5'
    });

    fetch(API_CUACA + '?' + params)
      .then(function (r) { return r.json(); })
      .then(function (res) {
        cuacaObj = res;
        renderCuaca(res);
      })
      .catch(function () {
        document.getElementById('tabelCuacaWrap').innerHTML = '<p style="color:#c00;font-size:.85rem">Gagal memuat data cuaca. Periksa koneksi.</p>';
      });
  }

  function renderTabelCuaca(d) {
    var SESI = [
      { label: 'Pagi', jam: 6 },
      { label: 'Siang', jam: 12 },
      { label: 'Sore', jam: 15 },
      { label: 'Malam', jam: 20 }
    ];
    var html = '';
    var days = d.daily.time;

    function idxJam(dayIdx, jam) { return dayIdx * 24 + jam; }

    ['Hari Ini & Besok', '3 Hari Ke Depan'].forEach(function (groupLabel, gi) {
      var dayRange = gi === 0 ? [0, 1] : [2, 3, 4];
      html += '<div class="tabel-group"><div class="tabel-group-label">' + groupLabel + '</div>';

      dayRange.forEach(function (di) {
        if (!days[di]) return;
        var dayName = di === 0 ? 'Hari ini' : new Date(days[di] + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long' });
        if (di > 0) html += '<div style="font-size:.75rem;font-weight:600;color:#555;margin:8px 0 4px">' + dayName + '</div>';

        SESI.forEach(function (s) {
          var idx = idxJam(di, s.jam);
          var temp = d.hourly && d.hourly.temperature_2m ? Math.round(d.hourly.temperature_2m[idx]) : '—';
          var precip = d.daily.precipitation_probability_max[di];
          var kodeD = KODE[d.daily.weather_code[di]] || ['Mendung', 'cloud'];
          var hum = d.current ? d.current.relative_humidity_2m : '—';

          html += '<div class="tabel-row">' +
            '<span class="tabel-row-time">' + s.label + '</span>' +
            ikonSvg(kodeD[1]) +
            '<span class="tabel-row-temp">' + temp + '°C</span>' +
            '<span class="tabel-row-humidity">💧 ' + (typeof hum === 'number' ? hum : '—') + '%</span>' +
            '<span class="tabel-row-rain">🌧 ' + (precip !== null && precip !== undefined ? precip : '—') + '%</span>' +
            '</div>';
        });
      });
      html += '</div>';
    });

    document.getElementById('tabelCuacaWrap').innerHTML = html;
  }

  var chartSuhu = null, chartAngin = null;

  function renderGrafik(d) {
    var days = d.daily.time;
    var labels = days.map(function (t, i) { return namaHari(t, i); });
    var maxTemps = d.daily.temperature_2m_max.map(function (v) { return Math.round(v); });
    var minTemps = d.daily.temperature_2m_min.map(function (v) { return Math.round(v); });
    var winds = d.daily.wind_speed_10m_max.map(function (v) { return Math.round(v); });

    var ctxS = document.getElementById('grafikSuhu').getContext('2d');
    var ctxA = document.getElementById('grafikAngin').getContext('2d');

    if (chartSuhu) chartSuhu.destroy();
    if (chartAngin) chartAngin.destroy();

    var commonOpts = {
      responsive: true,
      plugins: {
        legend: { position: 'top', labels: { font: { size: 11, family: 'Inter' }, color: '#555', boxWidth: 20, padding: 10 } }
      },
      scales: {
        x: { ticks: { font: { size: 10, family: 'Inter' }, color: '#777' }, grid: { color: 'rgba(0,0,0,0.05)' } },
        y: { ticks: { font: { size: 10, family: 'Inter' }, color: '#777' }, grid: { color: 'rgba(0,0,0,0.07)' } }
      }
    };

    chartSuhu = new Chart(ctxS, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          { label: 'Suhu Max °C', data: maxTemps, borderColor: '#e05c3a', backgroundColor: 'rgba(224,92,58,0.1)', tension: 0.35, pointRadius: 4, pointBackgroundColor: '#e05c3a' },
          { label: 'Suhu Min °C', data: minTemps, borderColor: '#3a7bd5', backgroundColor: 'rgba(58,123,213,0.08)', tension: 0.35, pointRadius: 4, pointBackgroundColor: '#3a7bd5' }
        ]
      },
      options: Object.assign({}, commonOpts, { plugins: Object.assign({}, commonOpts.plugins, { title: { display: true, text: 'Temp °C', font: { size: 11, family: 'Inter' }, color: '#555', padding: { bottom: 6 } } }) })
    });

    chartAngin = new Chart(ctxA, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          { label: 'Angin Max km/h', data: winds, borderColor: '#3a9e70', backgroundColor: 'rgba(58,158,112,0.08)', tension: 0.35, pointRadius: 4, pointBackgroundColor: '#3a9e70' }
        ]
      },
      options: Object.assign({}, commonOpts, { plugins: Object.assign({}, commonOpts.plugins, { title: { display: true, text: 'Angin km/h', font: { size: 11, family: 'Inter' }, color: '#555', padding: { bottom: 6 } } }) })
    });
  }

  function renderCuaca(d) { renderTabelCuaca(d); renderGrafik(d); }

  function init() {
    var fallback = window.DATA_FALLBACK;
    if (!fallback) { document.body.innerHTML += '<p style="padding:40px;text-align:center;color:#c00">Data tidak dapat dimuat.</p>'; return; }

    gunungObj = fallback.gunung.find(function (g) { return g.id === gunungId; });
    laranganObj = fallback.larangan;
    if (!gunungObj) { gunungObj = fallback.gunung[0]; window.location.search = '?id=' + gunungObj.id; }

    setupPage();
    muatCuaca();

    var toggle = document.getElementById('navToggle');
    var navLinks = document.querySelector('.nav-links');
    if (toggle && navLinks) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = navLinks.classList.toggle('open');
        navLinks.style.display = isOpen ? 'flex' : 'none';
      });
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          if (window.innerWidth <= 768) {
            navLinks.classList.remove('open');
            navLinks.style.display = 'none';
          }
        });
      });
      document.addEventListener('click', function (e) {
        if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !toggle.contains(e.target)) {
          navLinks.classList.remove('open');
          navLinks.style.display = 'none';
        }
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
          navLinks.classList.remove('open');
          navLinks.style.display = '';
        }
      });
    }

    window.addEventListener('scroll', function () {
      document.getElementById('navbar').style.boxShadow = window.scrollY > 8 ? '0 2px 12px rgba(0,0,0,0.3)' : '';
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
