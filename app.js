/* ========================================================
   app.js — Halaman Utama RadarPuncak (index.html)
   ======================================================== */
(function () {
  'use strict';

  var API_CUACA = 'https://api.open-meteo.com/v1/forecast';
  var gunungData = [];
  var cuacaData = {};

  /* ---------- Data jalur + status semua gunung ---------- */
  var STATUS_MAP = {
    semeru: {
      status: 'tutup',
      jalurUtama: 'Via Ranupani',
      jalur: ['Via Ranupani (Lumajang) — Jalur Resmi Utama'],
      booking: 'https://bookingtnbts.menlhk.go.id'
    },
    bromo: {
      status: 'buka',
      jalurUtama: 'Via Cemoro Lawang',
      jalur: [
        'Via Cemoro Lawang (Probolinggo)',
        'Via Wonokitri (Pasuruan)',
        'Via Coban Trisula (Malang)',
        'Via Senduro (Lumajang)'
      ],
      booking: 'https://bookingbromo.menlhk.go.id'
    },
    arjuno: {
      status: 'buka',
      jalurUtama: 'Via Tretes / Lawang',
      jalur: [
        'Via Tretes (Pasuruan) — Paling Populer',
        'Via Lawang (Malang)',
        'Via Purwosari (Pasuruan)',
        'Via Batu (Malang)',
        'Via Singosari (Malang)'
      ],
      booking: 'https://tahurarsoerjo.jatimprov.go.id'
    },
    penanggungan: {
      status: 'buka',
      jalurUtama: 'Via Jolotundo / Genting',
      jalur: [
        'Via Jolotundo (Mojokerto)',
        'Via Genting / Wotanmasjedong (Mojokerto)',
        'Via Tamiajeng (Mojokerto)',
        'Via Kedungudi (Pasuruan)',
        'Via Wonosunyo (Pasuruan)'
      ],
      booking: '#'
    },
    raung: {
      status: 'waspada',
      jalurUtama: 'Via Kalibaru',
      jalur: [
        'Via Kalibaru (Banyuwangi) — Jalur Utama',
        'Via Sumber Wringin (Bondowoso)',
        'Via Sempol / Ijen (Bondowoso)',
        'Via Glenmore (Banyuwangi)'
      ],
      booking: '#'
    },
    argopuro: {
      status: 'buka',
      jalurUtama: 'Via Baderan / Bremi',
      jalur: [
        'Via Baderan (Probolinggo) — Jalur Masuk Utara',
        'Via Bremi (Probolinggo) — Jalur Keluar Utara',
        'Via Baderan → Bremi (Lintasan Penuh, 4–7 hari)',
        'Via Nangkaan (Bondowoso) — Jalur Selatan'
      ],
      booking: '#'
    }
  };

  /* Ikon cuaca SVG */
  var ICON_SVG = {
    sun:    '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    partly: '<circle cx="9" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 3v1.2M3 9h1.2M4.9 4.9l.9.9M13.1 4.9l-.9.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 20a3.5 3.5 0 0 1-.4-7A4.6 4.6 0 0 1 17 11.5a3.7 3.7 0 0 1 .5 7.5z" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    cloud:  '<path d="M7 19a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 9.4a4.6 4.6 0 0 1 .6 9.6z" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    rain:   '<path d="M7 15a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 5.4 4.6 4.6 0 0 1 17.5 15z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    storm:  '<path d="M7 14a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 4.4 4.6 4.6 0 0 1 17.5 14z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m12.5 12-2.5 4.5h3L11.5 21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    fog:    '<path d="M7 14a4 4 0 0 1-.5-8A5.3 5.3 0 0 1 17 5.4 4.6 4.6 0 0 1 17.5 14z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 17.5h14M8 21h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
  };

  var KODE_CUACA = {
    0: ['Cerah', 'sun'], 1: ['Cerah Berawan', 'partly'], 2: ['Berawan Sebagian', 'partly'],
    3: ['Mendung', 'cloud'], 45: ['Berkabut', 'fog'], 48: ['Berkabut', 'fog'],
    51: ['Gerimis', 'rain'], 53: ['Gerimis', 'rain'], 55: ['Gerimis Lebat', 'rain'],
    61: ['Hujan Ringan', 'rain'], 63: ['Hujan Sedang', 'rain'], 65: ['Hujan Lebat', 'rain'],
    80: ['Hujan Lokal', 'rain'], 81: ['Hujan Lokal', 'rain'], 82: ['Hujan Lebat', 'rain'],
    95: ['Badai Petir', 'storm'], 96: ['Badai Petir', 'storm'], 99: ['Badai Petir', 'storm']
  };

  function ikonSvg(nama) {
    return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class="g-card-cuaca-icon">' + (ICON_SVG[nama] || ICON_SVG.cloud) + '</svg>';
  }

  function infoKode(k) { return KODE_CUACA[k] || ['Tidak diketahui', 'cloud']; }

  var GRADIENTS = [
    ['#1a3c28', '#2d5a3d'],
    ['#1f2e45', '#2a4060'],
    ['#2a1a0a', '#4a2d14'],
    ['#1e3022', '#354a2a'],
    ['#1a1a3c', '#2d2d5a'],
    ['#2a1a1a', '#4a2a2a']
  ];

  function mountainSVG(idx) {
    var g = GRADIENTS[idx % GRADIENTS.length];
    var id = 'mg' + idx;
    return '<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + g[0] + '"/>' +
      '<stop offset="100%" stop-color="' + g[1] + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="200" height="150" fill="url(#' + id + ')"/>' +
      '<path d="M0 100 40 50 70 80 100 30 130 65 160 45 200 85V150H0z" fill="rgba(0,0,0,0.3)"/>' +
      '<path d="M0 120 50 80 90 105 120 70 150 90 200 110V150H0z" fill="rgba(0,0,0,0.5)"/>' +
      '<path d="M0 140 60 110 100 128 140 108 190 130 200 125V150H0z" fill="rgba(0,0,0,0.65)"/>' +
      '<circle cx="160" cy="28" r="20" fill="rgba(255,220,80,0.12)"/>' +
      '</svg>';
  }

  function suhuRange(cuaca) {
    if (!cuaca) return '—';
    var min = Math.round(cuaca.daily.temperature_2m_min[0]);
    var max = Math.round(cuaca.daily.temperature_2m_max[0]);
    return min + '–' + max + '°C';
  }

  function renderKartu() {
    var q = (document.getElementById('searchInput').value || '').toLowerCase().trim();
    var f = document.getElementById('filterStatus').value;
    var html = '';
    var tampil = 0;

    gunungData.forEach(function (g, idx) {
      var nm = g.nama.toLowerCase();
      if (q && nm.indexOf(q) === -1) return;
      var st = STATUS_MAP[g.id] || { status: 'buka', jalurUtama: '-', jalur: [], booking: '#' };
      if (f && st.status !== f) return;

      var c = cuacaData[g.id];
      var cuacaTeks = c ? infoKode(c.current.weather_code) : null;
      var suhu = suhuRange(c);
      var statusLabel = { buka: 'Buka', waspada: 'Waspada', tutup: 'Tutup' }[st.status] || st.status;
      var jalurCount = st.jalur ? st.jalur.length : 1;

      html += '<a class="g-card" href="detail.html?id=' + g.id + '" data-id="' + g.id + '">' +
        '<div class="g-card-foto">' +
        '<img class="g-card-img" src="images/' + g.id + '.jpg" alt="Gunung ' + g.nama + '" loading="lazy">' +
        '<span class="g-card-jalur-count">' + jalurCount + ' Jalur</span>' +
        '</div>' +
        '<div class="g-card-body">' +
        '<div class="g-card-nama">' + g.nama + '</div>' +
        '<div class="g-card-info"><span>📍 ' + g.wilayah + '</span></div>' +
        '<div class="g-card-info"><span>⛰ ' + g.tinggi.toLocaleString('id-ID') + ' mdpl</span></div>' +
        '<div class="g-card-status-row">' +
        '<span class="g-card-badge badge-' + st.status + '">' + statusLabel + '</span>' +
        '</div>' +
        '<div class="g-card-cuaca">' +
        (cuacaTeks ? ikonSvg(cuacaTeks[1]) : '') +
        '<span>' + suhu + '</span>' +
        '</div>' +
        '<div class="g-card-jalur">🥾 Jalur: ' + (st.jalurUtama || '-') + '</div>' +
        '</div>' +
        '</a>';
      tampil++;
    });

    document.getElementById('gunungGrid').innerHTML = html || '';
    document.getElementById('emptyMsg').hidden = tampil > 0;
  }

  function tampilSkeleton() {
    var h = '';
    for (var i = 0; i < 6; i++) h += '<div class="g-card-skeleton"></div>';
    document.getElementById('gunungGrid').innerHTML = h;
  }

  function muatCuaca(daftarGunung) {
    var params = new URLSearchParams({
      latitude:  daftarGunung.map(function (g) { return g.lat; }).join(','),
      longitude: daftarGunung.map(function (g) { return g.lon; }).join(','),
      elevation: daftarGunung.map(function (g) { return g.tinggi; }).join(','),
      current:   'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m',
      daily:     'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max',
      timezone:  'Asia/Jakarta',
      forecast_days: '5'
    });

    fetch(API_CUACA + '?' + params)
      .then(function (r) { return r.json(); })
      .then(function (res) {
        var arr = Array.isArray(res) ? res : [res];
        daftarGunung.forEach(function (g, i) {
          if (arr[i]) cuacaData[g.id] = arr[i];
        });
        renderKartu();
      })
      .catch(function () { renderKartu(); });
  }

  function init() {
    if (window.DATA_FALLBACK) {
      gunungData = window.DATA_FALLBACK.gunung;
    } else {
      document.getElementById('gunungGrid').innerHTML = '<p style="padding:40px;text-align:center;color:#888">Data tidak dapat dimuat.</p>';
      return;
    }

    tampilSkeleton();

    fetch('data/gunung.json')
      .then(function (r) { return r.json(); })
      .then(function (g) { gunungData = g; })
      .catch(function () {})
      .finally(function () { muatCuaca(gunungData); });

    document.getElementById('searchInput').addEventListener('input', renderKartu);
    document.getElementById('filterStatus').addEventListener('change', renderKartu);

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
  }

  document.addEventListener('DOMContentLoaded', init);
})();
