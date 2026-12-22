<script>
  /* ==========================================================================
     INFORIA: Informatics Report and Appreciations
     Frontend Controller (SPA, Client-Side Caching, Batch Save, Chart.js, XLSX)
     ========================================================================== */

  const ICON_SUN = '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  const ICON_MOON = '<svg class="icon-svg icon-svg-lg" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  const UI_ICONS = {
    kelas: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    siswa: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    tuntas: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    apresiasi: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55-.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path></svg>',
    barChart: '<svg class="icon-svg" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
    pieChart: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>',
    layers: '<svg class="icon-svg" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    star: '<svg class="icon-svg" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    clipboard: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 14l2 2 4-4"></path></svg>',
    clock: '<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    book: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    upload: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>',
    download: '<svg class="icon-svg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><polyline points="9 15 12 18 15 15"></polyline></svg>',
    awardMedal: '<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path></svg>',
    sliders: '<svg class="icon-svg" viewBox="0 0 24 24"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>',
    close: '<svg class="icon-svg" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
  };

  const INFORMATICS_QUOTES = [
    {
      text: '"We can only see a short distance ahead, but we can see plenty there that needs to be done."',
      author: '— Alan Turing, Pelopor Ilmu Komputer dan AI'
    },
    {
      text: '"The most damaging phrase in the language is: It has always been done this way."',
      author: '— Grace Hopper, Perintis Bahasa Pemrograman Modern'
    },
    {
      text: '"Computer science is no more about computers than astronomy is about telescopes."',
      author: '— Edsger W. Dijkstra, Ilmuwan Komputer'
    },
    {
      text: '"Imagination is the Discovering Faculty, pre-eminently. It is that which penetrates into the unseen worlds around us."',
      author: '— Ada Lovelace, Programmer Komputer Pertama di Dunia'
    },
    {
      text: '"Artificial intelligence is not a substitute for human intelligence; it is a tool to amplify human creativity and ingenuity."',
      author: '— Fei-Fei Li, Profesor dan Peneliti Kecerdasan Buatan'
    },
    {
      text: '"Talk is cheap. Show me the code."',
      author: '— Linus Torvalds, Pencipta Linux dan Git'
    },
    {
      text: '"Programs must be written for people to read, and only incidentally for machines to execute."',
      author: '— Harold Abelson, Profesor MIT'
    }
  ];

  const APP = {
    _initialized: false,
    theme: localStorage.getItem('inforia_theme') || 'dark',
    publicSem: 1,
    adminSem: 1,
    adminToken: null,
    activeView: 'dashboard',
    quoteIndex: 0,
    quoteTimer: null,
    clockTimer: null,

    publicData: null,

    adminData: {
      profil: {},
      materi: [],
      apresiasi: [],
      murid: [],
      nilaiSmt1: [],
      nilaiSmt2: []
    },

    teamExcludedNis: new Set(),
    nilaiImportBuffer: null,
    taskGuideExpanded: true,

    unsavedChanges: false,
    dirtyNisSet: new Set(),

    katrolPreviewRows: [],
    katrolTargetField: '',

    tables: {
      murid:   { page: 1, size: 20, sortBy: 'id', sortDir: 'asc' },
      nilai:   { page: 1, size: 20, sortBy: 'nama', sortDir: 'asc' },
      ranking: { page: 1, size: 20, sortBy: 'rank', sortDir: 'asc' }
    },

    charts: {
      kelas: null,
      ketuntasanPie: null,
      materi: null,
      predikatPie: null
    }
  };

  /* ==========================================================================
     1. HELPER KOMUNIKASI SERVER, DOM AMAN, META MATERI, DAN FORMATTER WAKTU
     ========================================================================== */
  function onEl(id, evt, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(evt, handler);
  }

  function formatWaktuIndonesia(dateObj) {
    const d = dateObj || new Date();
    const hariArr = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const bulanArr = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const pad = (n) => (n < 10 ? '0' + n : String(n));
    const hari = hariArr[d.getDay()];
    const tgl = d.getDate();
    const bln = bulanArr[d.getMonth()];
    const thn = d.getFullYear();
    const jam = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    return `${hari}, ${tgl} ${bln} ${thn} • ${jam} WIB`;
  }

  function callServer(fnName, ...args) {
    return new Promise((resolve, reject) => {
      if (typeof google === 'undefined' || !google.script || !google.script.run) {
        reject(new Error('Lingkungan Google Apps Script tidak ditemukan.'));
        return;
      }
      google.script.run
        .withSuccessHandler(resolve)
        .withFailureHandler(reject)[fnName](...args);
    });
  }

  function showLoading(text) {
    const txt = document.getElementById('loadingText');
    const ov = document.getElementById('loadingOverlay');
    if (txt) txt.textContent = text || 'Memproses data INFORIA...';
    if (ov) ov.classList.remove('hidden');
  }

  function hideLoading() {
    const ov = document.getElementById('loadingOverlay');
    if (ov) ov.classList.add('hidden');
  }

  function showToast(message, isError = false) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' toast-error' : '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 280);
    }, 3600);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  function esc(val) {
    return String(val === null || val === undefined ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeNis(val) {
    if (val === null || val === undefined) return '';
    return String(val).trim().replace(/\.0+$/, '');
  }

  function parseMateriMeta(rawName) {
    const str = String(rawName || '').trim();
    const match = str.match(/^(.*?)\s*\[Misi:\s*(.*?)\s*\|\s*Quiz:\s*(.*?)\]\s*$/i);
    if (match) {
      const cleanDesc = (v) => (v && v.trim() !== '-' ? v.trim() : '');
      return {
        nama: match[1].trim() || str,
        misiDesc: cleanDesc(match[2]),
        quizDesc: cleanDesc(match[3])
      };
    }
    return { nama: str, misiDesc: '', quizDesc: '' };
  }

  function buildMateriMeta(nama, misiDesc, quizDesc) {
    const cleanNama = String(nama || '').trim();
    const cleanMisi = String(misiDesc || '').replace(/[\[\]|]/g, ' ').trim();
    const cleanQuiz = String(quizDesc || '').replace(/[\[\]|]/g, ' ').trim();
    if (!cleanMisi && !cleanQuiz) return cleanNama;
    return `${cleanNama} [Misi: ${cleanMisi || '-'} | Quiz: ${cleanQuiz || '-'}]`;
  }

  function handleUnauthorized(res) {
    if (res && res.unauthorized) {
      APP.adminToken = null;
      document.getElementById('adminShell')?.classList.add('hidden');
      document.getElementById('publicShell')?.classList.remove('hidden');
      setLampActiveState(false);
      showToast(res.message || 'Sesi Admin berakhir. Silakan login kembali.', true);
      return true;
    }
    return false;
  }

  function setLampActiveState(isOn) {
    const btn = document.getElementById('lampTriggerBtn');
    const stage = document.getElementById('pubQuoteStage');
    if (btn) btn.classList.toggle('lamp-on', isOn);
    if (stage) stage.classList.toggle('lamp-on', isOn);
  }

  /* ==========================================================================
     2. INJEKSI GAYA ENHANCED & SETUP KOMPONEN DINAMIS
     ========================================================================== */
  function injectEnhancedStyles() {
    if (document.getElementById('inforiaEnhancedStyles')) return;
    const style = document.createElement('style');
    style.id = 'inforiaEnhancedStyles';
    style.textContent = `
      /* --- Desain Card Baru: Tanpa List Warna Samping, Ganti Warna Tipis + Stroke + Ikon --- */
      .stat-card,
      .stat-card.accent-emerald,
      .stat-card.accent-info,
      .stat-card.accent-warning,
      .stat-card.accent-purple,
      .public-hero-banner,
      .award-card,
      .team-card {
        border-left-width: 1px !important;
        border-top-width: 1px !important;
      }

      /* Varian Warna Tipis & Stroke (Dark Mode) */
      .stat-card.accent-emerald,
      .card-tint-emerald {
        background-color: rgba(0, 166, 80, 0.08) !important;
        border: 1px solid rgba(0, 166, 80, 0.34) !important;
      }

      .stat-card.accent-info,
      .card-tint-info {
        background-color: rgba(56, 189, 248, 0.07) !important;
        border: 1px solid rgba(56, 189, 248, 0.32) !important;
      }

      .stat-card.accent-warning,
      .card-tint-warning {
        background-color: rgba(251, 191, 36, 0.07) !important;
        border: 1px solid rgba(251, 191, 36, 0.32) !important;
      }

      .stat-card.accent-purple,
      .card-tint-purple {
        background-color: rgba(192, 132, 252, 0.08) !important;
        border: 1px solid rgba(192, 132, 252, 0.34) !important;
      }

      .public-hero-banner {
        background-color: rgba(0, 166, 80, 0.06) !important;
        border: 1px solid rgba(0, 166, 80, 0.32) !important;
      }

      .award-card {
        background-color: rgba(251, 191, 36, 0.06) !important;
        border: 1px solid rgba(251, 191, 36, 0.28) !important;
      }

      .team-card {
        background-color: rgba(0, 166, 80, 0.06) !important;
        border: 1px solid rgba(0, 166, 80, 0.28) !important;
      }

      /* Varian Warna Tipis & Stroke (Light Mode) */
      [data-theme="light"] .stat-card.accent-emerald,
      [data-theme="light"] .card-tint-emerald,
      [data-theme="light"] .public-hero-banner,
      [data-theme="light"] .team-card {
        background-color: rgba(0, 138, 66, 0.055) !important;
        border: 1px solid rgba(0, 138, 66, 0.32) !important;
      }

      [data-theme="light"] .stat-card.accent-info,
      [data-theme="light"] .card-tint-info {
        background-color: rgba(2, 132, 199, 0.055) !important;
        border: 1px solid rgba(2, 132, 199, 0.30) !important;
      }

      [data-theme="light"] .stat-card.accent-warning,
      [data-theme="light"] .card-tint-warning,
      [data-theme="light"] .award-card {
        background-color: rgba(217, 119, 6, 0.055) !important;
        border: 1px solid rgba(217, 119, 6, 0.30) !important;
      }

      [data-theme="light"] .stat-card.accent-purple,
      [data-theme="light"] .card-tint-purple {
        background-color: rgba(126, 34, 206, 0.055) !important;
        border: 1px solid rgba(126, 34, 206, 0.30) !important;
      }

      /* Ikon Penegas di Dalam Card */
      .stat-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .card-icon-badge {
        width: 36px;
        height: 36px;
        border-radius: 9px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border: 1px solid transparent;
      }

      .card-icon-badge.sm {
        width: 30px;
        height: 30px;
        border-radius: 7px;
      }

      .card-icon-badge.emerald {
        background-color: var(--accent-soft);
        border-color: var(--accent-border);
        color: var(--accent);
      }

      .card-icon-badge.info {
        background-color: var(--info-soft);
        border-color: rgba(56, 189, 248, 0.38);
        color: var(--info);
      }

      .card-icon-badge.warning {
        background-color: var(--warning-soft);
        border-color: rgba(251, 191, 36, 0.38);
        color: var(--warning);
      }

      .card-icon-badge.purple {
        background-color: var(--purple-soft);
        border-color: rgba(192, 132, 252, 0.38);
        color: var(--purple);
      }

      .card-title-with-icon {
        display: inline-flex;
        align-items: center;
        gap: 10px;
      }

      /* --- Widget Tanggal & Jam Portal Publik --- */
      .pub-clock-bar {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-top: 12px;
        padding: 6px 12px;
        border-radius: 8px;
        background-color: var(--bg-elevated);
        border: 1px solid var(--border-color);
        font-family: var(--font-mono);
        font-size: 12px;
        color: var(--text-secondary);
        width: fit-content;
        max-width: 100%;
      }

      .pub-clock-bar .icon-svg {
        color: var(--accent);
        width: 15px;
        height: 15px;
      }

      /* --- Panel Panduan Keterangan Misi & Quiz di Portal Publik --- */
      .pub-task-guide {
        margin-bottom: 18px;
        padding: 14px 16px;
        border-radius: var(--radius-md);
        background-color: var(--bg-elevated);
        border: 1px solid var(--border-color);
      }

      .pub-task-guide-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .pub-task-guide-title {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 13.5px;
        font-weight: 700;
        color: var(--text-primary);
      }

      .pub-task-guide-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        margin-top: 12px;
      }

      .task-guide-card {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-sm);
        padding: 11px 12px;
        display: flex;
        flex-direction: column;
        gap: 7px;
      }

      .task-guide-card-head {
        display: flex;
        align-items: center;
        gap: 7px;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--text-primary);
      }

      .task-guide-item {
        font-size: 12px;
        line-height: 1.45;
        color: var(--text-secondary);
        padding-top: 5px;
        border-top: 1px dashed var(--border-color);
      }

      .task-guide-item strong {
        color: var(--accent);
        font-family: var(--font-mono);
        font-size: 11px;
        margin-right: 4px;
      }

      .task-guide-item.quiz strong {
        color: var(--info);
      }

      .task-guide-empty {
        color: var(--text-muted);
        font-style: italic;
      }

      .th-sub-hint {
        display: block;
        font-size: 9.5px;
        font-weight: 500;
        text-transform: none;
        color: var(--text-muted);
        max-width: 96px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin: 2px auto 0;
      }

      /* --- Form Keterangan Tugas di Admin Input Nilai --- */
      .materi-desc-stack {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px dashed var(--border-color);
      }

      .materi-desc-row label {
        display: block;
        font-size: 10.5px;
        font-weight: 600;
        color: var(--text-muted);
        margin-bottom: 3px;
        font-family: var(--font-mono);
      }

      /* --- Pengaturan Rentang Kategori Nilai Akhir (Predikat) --- */
      .predikat-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
        margin-top: 12px;
      }

      .predikat-box {
        background-color: var(--bg-elevated);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-sm);
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .predikat-box-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 700;
      }

      .predikat-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        display: inline-block;
        flex-shrink: 0;
      }

      .predikat-range-pill {
        font-family: var(--font-mono);
        font-size: 11px;
        padding: 4px 8px;
        border-radius: 6px;
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-secondary);
        text-align: center;
      }

      /* --- Preview Import Excel Nilai --- */
      .import-summary-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        margin-bottom: 12px;
      }

      .import-summary-box {
        background-color: var(--bg-elevated);
        border: 1px solid var(--border-color);
        border-radius: var(--radius-sm);
        padding: 9px 10px;
        text-align: center;
      }

      .import-summary-box .num {
        font-family: var(--font-mono);
        font-size: 18px;
        font-weight: 800;
        line-height: 1.2;
      }

      .import-summary-box .lbl {
        font-size: 11px;
        color: var(--text-secondary);
      }

      /* --- Perbaikan Responsif Mode HP (Opsi Semester & Dark Mode Tetap Tampil Rapi) --- */
      @media (max-width: 1100px) {
        .pub-task-guide-grid,
        .predikat-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 860px) {
        .public-header,
        .topbar {
          height: auto !important;
          min-height: 60px !important;
          max-height: none !important;
          overflow: visible !important;
          padding: 10px 14px !important;
        }

        .public-header-inner {
          height: auto !important;
          min-height: 0 !important;
          padding: 0 !important;
          display: flex !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 10px !important;
          overflow: visible !important;
        }

        .public-brand {
          flex: 1 1 100% !important;
          min-width: 0;
        }

        .public-controls,
        .topbar-right {
          display: flex !important;
          visibility: visible !important;
          opacity: 1 !important;
          width: 100% !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          justify-content: space-between !important;
          gap: 8px !important;
          padding-top: 8px !important;
          border-top: 1px solid var(--border-color);
          overflow: visible !important;
        }

        .public-controls > *,
        .topbar-right > *,
        .sem-switcher,
        .semester-switch,
        .segmented-control,
        #pubThemeBtn,
        #adminThemeBtn {
          display: inline-flex !important;
          visibility: visible !important;
          opacity: 1 !important;
          flex-shrink: 0 !important;
        }

        .pub-sem-btn,
        .admin-sem-btn {
          display: inline-flex !important;
          visibility: visible !important;
          opacity: 1 !important;
        }

        .topbar {
          flex-wrap: wrap !important;
          align-items: center !important;
          gap: 10px !important;
        }

        .topbar-left {
          flex: 1 1 100% !important;
          width: 100%;
          min-width: 0;
          align-items: flex-start !important;
        }

        .topbar-left > div {
          flex: 1;
          min-width: 0;
        }

        .greeting-title {
          font-size: 14px !important;
          white-space: normal !important;
          overflow: visible !important;
          text-overflow: unset !important;
          line-height: 1.3;
        }

        .greeting-clock {
          font-size: 11.5px !important;
          white-space: normal !important;
          line-height: 1.35;
          margin-top: 2px;
          display: block;
          word-break: break-word;
        }

        .pub-clock-bar {
          width: 100%;
          font-size: 11.5px;
          white-space: normal;
          line-height: 1.4;
          padding: 7px 10px;
        }

        .pub-task-guide-grid,
        .predikat-grid,
        .import-summary-grid {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function decorateCardTitle(cardEl, tintClass, iconColorClass, iconSvg) {
    if (!cardEl) return;
    if (tintClass) cardEl.classList.add(tintClass);
    const titleEl = cardEl.querySelector('.card-title');
    if (titleEl && !titleEl.dataset.iconInjected) {
      titleEl.dataset.iconInjected = '1';
      titleEl.classList.add('card-title-with-icon');
      titleEl.innerHTML = `<span class="card-icon-badge sm ${iconColorClass}">${iconSvg}</span><span>${titleEl.textContent}</span>`;
    }
  }

  function removeBrokenPublicClockBadge() {
    const hero = document.querySelector('#publicShell .public-hero-banner') || document.getElementById('publicShell');
    if (!hero) return;
    const elements = Array.from(hero.querySelectorAll('span, div, small, p, time'));
    elements.forEach(el => {
      if (!el.isConnected) return;
      if (el.id === 'pubClockWidget' || el.classList.contains('pub-clock-bar')) return;
      if (el.querySelector('#pubClockWidget')) return;

      const txt = (el.textContent || '').trim().toLowerCase();
      if (
        txt === 'memuat waktu...' ||
        txt === 'memuat waktu' ||
        txt === 'memuat tanggal dan waktu...' ||
        txt === 'memuat tanggal...'
      ) {
        el.remove();
      }
    });
  }

  function setupApresiasiActiveOption() {
    const katSelect = document.getElementById('awardInputKategori');
    if (!katSelect) return;

    const hasActiveOpt = Array.from(katSelect.options).some(opt => opt.value === 'Otomatis Active');
    if (!hasActiveOpt) {
      const opt = document.createElement('option');
      opt.value = 'Otomatis Active';
      opt.textContent = 'Otomatis Active (Nilai Active Terbanyak)';

      const manualIdx = Array.from(katSelect.options).findIndex(o => o.value === 'Manual');
      if (manualIdx >= 0) {
        katSelect.insertBefore(opt, katSelect.options[manualIdx]);
      } else {
        katSelect.appendChild(opt);
      }
    }
  }

  function setupPredikatConfigUI() {
    // 1. Kartu Pengaturan Kategori Nilai Akhir di Menu Konversi dan Katrol
    const konversiView = document.getElementById('view-konversi');
    if (konversiView && !document.getElementById('predikatConfigCard')) {
      const card = document.createElement('div');
      card.id = 'predikatConfigCard';
      card.className = 'card card-tint-purple';
      card.style.marginTop = '20px';
      card.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
          <div>
            <h3 class="card-title card-title-with-icon">
              <span class="card-icon-badge sm purple">${UI_ICONS.sliders}</span>
              <span>Pengaturan Proporsi dan Batas Kategori Nilai Akhir</span>
            </h3>
            <p class="page-desc" style="margin-top: 4px;">
              Tentukan batas nilai minimal untuk setiap predikat nilai akhir yang ditampilkan pada diagram lingkaran Dashboard.
            </p>
          </div>
          <button type="button" id="btnSavePredikatConfig" class="btn btn-primary">Simpan Kategori Nilai Akhir</button>
        </div>

        <div class="predikat-grid">
          <div class="predikat-box">
            <div class="predikat-box-head">
              <span style="display: inline-flex; align-items: center; gap: 7px;">
                <span class="predikat-dot" style="background: #00A650;"></span>
                <span>Sangat Baik</span>
              </span>
              <span class="badge badge-success">Min</span>
            </div>
            <input type="number" id="predInputSangatBaik" class="form-control form-control-sm mono" min="1" max="99" step="0.5" value="90">
            <div id="predRangeSangatBaik" class="predikat-range-pill">Rentang: 90 – 99</div>
          </div>

          <div class="predikat-box">
            <div class="predikat-box-head">
              <span style="display: inline-flex; align-items: center; gap: 7px;">
                <span class="predikat-dot" style="background: #38BDF8;"></span>
                <span>Baik</span>
              </span>
              <span class="badge badge-info">Min</span>
            </div>
            <input type="number" id="predInputBaik" class="form-control form-control-sm mono" min="1" max="98" step="0.5" value="80">
            <div id="predRangeBaik" class="predikat-range-pill">Rentang: 80 – 89.99</div>
          </div>

          <div class="predikat-box">
            <div class="predikat-box-head">
              <span style="display: inline-flex; align-items: center; gap: 7px;">
                <span class="predikat-dot" style="background: #FBBF24;"></span>
                <span>Cukup / Tuntas</span>
              </span>
              <span class="badge badge-warning">Min</span>
            </div>
            <input type="number" id="predInputCukup" class="form-control form-control-sm mono" min="0" max="97" step="0.5" value="75">
            <div id="predRangeCukup" class="predikat-range-pill">Rentang: 75 – 79.99</div>
          </div>

          <div class="predikat-box">
            <div class="predikat-box-head">
              <span style="display: inline-flex; align-items: center; gap: 7px;">
                <span class="predikat-dot" style="background: #EF4444;"></span>
                <span>Perlu Bimbingan</span>
              </span>
              <span class="badge badge-danger">Otomatis</span>
            </div>
            <input type="text" id="predDisplayBimbingan" class="form-control form-control-sm mono" value="< 75" disabled>
            <div id="predRangeBimbingan" class="predikat-range-pill">Rentang: 0 – 74.99</div>
          </div>
        </div>
      `;
      konversiView.appendChild(card);
    }

    // 2. Modal Pintas Pengaturan Kategori Nilai Akhir dari Dashboard
    if (!document.getElementById('predikatConfigModal')) {
      const modal = document.createElement('div');
      modal.id = 'predikatConfigModal';
      modal.className = 'modal-backdrop hidden';
      modal.innerHTML = `
        <div class="modal-box" style="max-width: 560px;">
          <div class="modal-header">
            <div>
              <h3 class="card-title">Atur Batas Kategori Nilai Akhir</h3>
              <p class="page-desc">Sesuaikan rentang predikat Sangat Baik, Baik, Cukup/Tuntas, dan Perlu Bimbingan.</p>
            </div>
            <button type="button" class="icon-btn" onclick="closeModal('predikatConfigModal')" aria-label="Tutup">
              ${UI_ICONS.close}
            </button>
          </div>

          <div class="predikat-grid" style="grid-template-columns: repeat(2, 1fr);">
            <div class="predikat-box">
              <div class="predikat-box-head">
                <span style="display: inline-flex; align-items: center; gap: 7px;">
                  <span class="predikat-dot" style="background: #00A650;"></span>
                  <span>Sangat Baik (Min)</span>
                </span>
              </div>
              <input type="number" id="modalPredSangatBaik" class="form-control form-control-sm mono" min="1" max="99" step="0.5" value="90">
              <div id="modalRangeSangatBaik" class="predikat-range-pill">90 – 99</div>
            </div>

            <div class="predikat-box">
              <div class="predikat-box-head">
                <span style="display: inline-flex; align-items: center; gap: 7px;">
                  <span class="predikat-dot" style="background: #38BDF8;"></span>
                  <span>Baik (Min)</span>
                </span>
              </div>
              <input type="number" id="modalPredBaik" class="form-control form-control-sm mono" min="1" max="98" step="0.5" value="80">
              <div id="modalRangeBaik" class="predikat-range-pill">80 – 89.99</div>
            </div>

            <div class="predikat-box">
              <div class="predikat-box-head">
                <span style="display: inline-flex; align-items: center; gap: 7px;">
                  <span class="predikat-dot" style="background: #FBBF24;"></span>
                  <span>Cukup / Tuntas (Min)</span>
                </span>
              </div>
              <input type="number" id="modalPredCukup" class="form-control form-control-sm mono" min="0" max="97" step="0.5" value="75">
              <div id="modalRangeCukup" class="predikat-range-pill">75 – 79.99</div>
            </div>

            <div class="predikat-box">
              <div class="predikat-box-head">
                <span style="display: inline-flex; align-items: center; gap: 7px;">
                  <span class="predikat-dot" style="background: #EF4444;"></span>
                  <span>Perlu Bimbingan</span>
                </span>
              </div>
              <input type="text" id="modalPredBimbingan" class="form-control form-control-sm mono" value="< 75" disabled>
              <div id="modalRangeBimbingan" class="predikat-range-pill">0 – 74.99</div>
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px;">
            <button type="button" class="btn btn-secondary" onclick="closeModal('predikatConfigModal')">Batal</button>
            <button type="button" id="btnSavePredikatModal" class="btn btn-primary">Simpan dan Perbarui Grafik</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 3. Tombol pintas di kartu grafik Distribusi Predikat pada Dashboard
    const predCard = document.getElementById('chartDistribusiPredikat')?.closest('.card');
    if (predCard && !document.getElementById('btnOpenPredikatModal')) {
      const titleEl = predCard.querySelector('.card-title');
      if (titleEl && titleEl.parentElement) {
        const headerRow = document.createElement('div');
        headerRow.style.cssText = 'display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px;';
        titleEl.parentNode.insertBefore(headerRow, titleEl);
        headerRow.appendChild(titleEl);

        const btnShortcut = document.createElement('button');
        btnShortcut.type = 'button';
        btnShortcut.id = 'btnOpenPredikatModal';
        btnShortcut.className = 'btn btn-secondary btn-sm';
        btnShortcut.innerHTML = `${UI_ICONS.sliders}<span>Atur Batas Predikat</span>`;
        headerRow.appendChild(btnShortcut);
      }
    }
  }

  function setupNilaiImportControls() {
    const nilaiView = document.getElementById('view-nilai');
    if (!nilaiView) return;

    Array.from(nilaiView.querySelectorAll('button')).forEach(btn => {
      const txt = (btn.textContent || '').trim().toLowerCase();
      const id = (btn.id || '').toLowerCase();
      const isTemplateBtn = txt.includes('template') || id.includes('templatenilai');
      const isImportBtn = (txt.includes('import') && (txt.includes('excel') || txt.includes('nilai'))) || id.includes('importnilai');
      if (isTemplateBtn || isImportBtn) {
        btn.remove();
      }
    });

    const nilaiToolbar =
      document.getElementById('btnSaveNilaiBatch')?.parentElement ||
      nilaiView.querySelector('.page-header .toolbar-group') ||
      nilaiView.querySelector('.toolbar-group');

    if (nilaiToolbar) {
      const btnTemplate = document.createElement('button');
      btnTemplate.type = 'button';
      btnTemplate.id = 'btnDownloadTemplateNilai';
      btnTemplate.className = 'btn btn-secondary';
      btnTemplate.innerHTML = `${UI_ICONS.download}<span>Template Nilai (.xlsx)</span>`;

      const btnImport = document.createElement('button');
      btnImport.type = 'button';
      btnImport.id = 'btnOpenImportNilai';
      btnImport.className = 'btn btn-secondary';
      btnImport.innerHTML = `${UI_ICONS.upload}<span>Import Excel Nilai</span>`;

      nilaiToolbar.insertBefore(btnImport, nilaiToolbar.firstChild);
      nilaiToolbar.insertBefore(btnTemplate, nilaiToolbar.firstChild);
    }

    const oldModal = document.getElementById('inforiaImportNilaiModal');
    if (oldModal) oldModal.remove();

    const modal = document.createElement('div');
    modal.id = 'inforiaImportNilaiModal';
    modal.className = 'modal-backdrop hidden';
    modal.innerHTML = `
      <div class="modal-box" style="max-width: 660px;">
        <div class="modal-header">
          <div>
            <h3 class="card-title">Import Nilai dari Excel (Berdasarkan NIS)</h3>
            <p id="inforiaImpSemInfo" class="page-desc">Semester aktif: Semester 1</p>
          </div>
          <button type="button" class="icon-btn" onclick="closeModal('inforiaImportNilaiModal')" aria-label="Tutup">
            ${UI_ICONS.close}
          </button>
        </div>

        <p class="page-desc" style="margin-bottom: 12px;">
          Pencocokan data dilakukan 100% berdasarkan <strong>NIS</strong> sehingga urutan baris di Excel bebas. Kolom yang didukung: <code class="mono" id="inforiaImpHeadersHint">NIS, Misi_1, Quiz_1, ..., Active</code>.
        </p>

        <div class="form-group">
          <input type="file" id="inforiaImpFileInput" class="form-control" accept=".xlsx, .xls, .csv">
        </div>

        <div class="form-group">
          <label class="checkbox-row">
            <input type="checkbox" id="inforiaImpOverwriteEmpty">
            <span>Timpa nilai lama jika sel di file Excel kosong</span>
          </label>
        </div>

        <div id="inforiaImpPreviewBox" class="hidden" style="margin-top: 14px;">
          <div class="import-summary-grid">
            <div class="import-summary-box">
              <div id="inforiaImpStatTotal" class="num">0</div>
              <div class="lbl">Baris Excel</div>
            </div>
            <div class="import-summary-box">
              <div id="inforiaImpStatMatched" class="num text-accent">0</div>
              <div class="lbl">Cocok (NIS)</div>
            </div>
            <div class="import-summary-box">
              <div id="inforiaImpStatSkipped" class="num text-danger">0</div>
              <div class="lbl">NIS Tidak Ditemukan</div>
            </div>
          </div>

          <div id="inforiaImpDetectedCols" class="text-secondary" style="font-size: 12px; margin-bottom: 8px;"></div>
          <div id="inforiaImpSkippedNotice" class="text-danger hidden" style="font-size: 11.5px; margin-bottom: 10px;"></div>

          <div class="table-responsive" style="max-height: 220px;">
            <table>
              <thead>
                <tr>
                  <th>NIS</th>
                  <th>Nama (Data Aplikasi)</th>
                  <th>Kelas</th>
                  <th>Nilai Diisi</th>
                </tr>
              </thead>
              <tbody id="inforiaImpPreviewBody"></tbody>
            </table>
          </div>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px;">
          <button type="button" class="btn btn-secondary" onclick="closeModal('inforiaImportNilaiModal')">Batal</button>
          <button type="button" id="inforiaBtnApplyImportNilai" class="btn btn-primary" disabled>Simpan Nilai Hasil Import</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function enhanceUiLayout() {
    removeBrokenPublicClockBadge();

    const heroLeft =
      document.querySelector('#publicShell .hero-left-col') ||
      document.getElementById('pubHeroTitle')?.parentElement;
    if (heroLeft && !document.getElementById('pubClockWidget')) {
      const clockDiv = document.createElement('div');
      clockDiv.className = 'pub-clock-bar';
      clockDiv.innerHTML = `${UI_ICONS.clock}<span id="pubClockWidget">${esc(formatWaktuIndonesia(new Date()))}</span>`;
      heroLeft.appendChild(clockDiv);
    }

    const statConfigs = [
      { color: 'emerald', icon: UI_ICONS.kelas },
      { color: 'info',    icon: UI_ICONS.siswa },
      { color: 'warning', icon: UI_ICONS.tuntas },
      { color: 'purple',  icon: UI_ICONS.apresiasi }
    ];
    document.querySelectorAll('#view-dashboard .stat-card').forEach((card, idx) => {
      const labelEl = card.querySelector('.stat-label');
      const cfg = statConfigs[idx] || statConfigs[0];
      if (labelEl && !card.querySelector('.stat-card-top')) {
        const topWrap = document.createElement('div');
        topWrap.className = 'stat-card-top';
        labelEl.parentNode.insertBefore(topWrap, labelEl);
        topWrap.appendChild(labelEl);

        const iconBadge = document.createElement('span');
        iconBadge.className = `card-icon-badge ${cfg.color}`;
        iconBadge.innerHTML = cfg.icon;
        topWrap.appendChild(iconBadge);
      }
    });

    decorateCardTitle(document.getElementById('chartKetuntasanKelas')?.closest('.card'), 'card-tint-emerald', 'emerald', UI_ICONS.barChart);
    decorateCardTitle(document.getElementById('chartDistribusiKetuntasan')?.closest('.card'), 'card-tint-info', 'info', UI_ICONS.pieChart);
    decorateCardTitle(document.getElementById('chartKetuntasanMateri')?.closest('.card'), 'card-tint-warning', 'warning', UI_ICONS.layers);
    decorateCardTitle(document.getElementById('chartDistribusiPredikat')?.closest('.card'), 'card-tint-purple', 'purple', UI_ICONS.pieChart);
    decorateCardTitle(document.getElementById('dashTop5Paralel')?.closest('.card'), 'card-tint-emerald', 'emerald', UI_ICONS.apresiasi);
    decorateCardTitle(document.getElementById('dashTop5Materi')?.closest('.card'), 'card-tint-info', 'info', UI_ICONS.star);

    const pubStageCards = document.querySelectorAll('#publicShell .public-stage-grid > .card');
    if (pubStageCards[0]) decorateCardTitle(pubStageCards[0], 'card-tint-emerald', 'emerald', UI_ICONS.apresiasi);
    if (pubStageCards[1]) decorateCardTitle(pubStageCards[1], 'card-tint-warning', 'warning', UI_ICONS.awardMedal);

    const pubReportCard = document.getElementById('pubClassSelect')?.closest('.card');
    if (pubReportCard) {
      decorateCardTitle(pubReportCard, 'card-tint-info', 'info', UI_ICONS.clipboard);

      if (!document.getElementById('pubTaskGuideSection')) {
        const tableResp = pubReportCard.querySelector('.table-responsive');
        const guideEl = document.createElement('div');
        guideEl.id = 'pubTaskGuideSection';
        guideEl.className = 'pub-task-guide';
        guideEl.innerHTML = `
          <div class="pub-task-guide-head">
            <div class="pub-task-guide-title">
              <span class="card-icon-badge sm emerald">${UI_ICONS.book}</span>
              <span id="pubTaskGuideHeading">Keterangan Tugas Misi dan Quiz (Semester 1)</span>
            </div>
            <button type="button" id="btnToggleTaskGuide" class="btn btn-secondary btn-sm">Sembunyikan</button>
          </div>
          <div id="pubTaskGuideGrid" class="pub-task-guide-grid"></div>
        `;
        if (tableResp) pubReportCard.insertBefore(guideEl, tableResp);
        else pubReportCard.appendChild(guideEl);
      }
    }

    setupApresiasiActiveOption();
    setupPredikatConfigUI();
    setupNilaiImportControls();
  }

  /* ==========================================================================
     3. INISIALISASI APLIKASI, TEMA, KUTIPAN INFORMATIKA, DAN JAM REAL-TIME
     ========================================================================== */
  function initApp() {
    if (APP._initialized) return;
    APP._initialized = true;

    try { injectEnhancedStyles(); } catch (e) { console.error('injectEnhancedStyles:', e); }
    try { enhanceUiLayout(); } catch (e) { console.error('enhanceUiLayout:', e); }
    try { applyTheme(APP.theme); } catch (e) { console.error('applyTheme:', e); }
    try { startRealtimeClock(); } catch (e) { console.error('startRealtimeClock:', e); }
    try { bindEvents(); } catch (e) { console.error('bindEvents:', e); }
    try { startPublicQuotes(); } catch (e) { console.error('startPublicQuotes:', e); }
    try { loadPublicPortal(); } catch (e) { console.error('loadPublicPortal:', e); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  function applyTheme(theme) {
    APP.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('inforia_theme', theme); } catch (e) { /* abaikan */ }
    const svgIcon = theme === 'dark' ? ICON_SUN : ICON_MOON;
    const pubBtn = document.getElementById('pubThemeBtn');
    const admBtn = document.getElementById('adminThemeBtn');
    if (pubBtn) pubBtn.innerHTML = svgIcon;
    if (admBtn) admBtn.innerHTML = svgIcon;

    if (APP.adminToken && APP.activeView === 'dashboard') {
      renderDashboardCharts();
    }
  }

  function showQuoteAt(index) {
    const contentEl = document.getElementById('pubQuoteContent');
    const textEl = document.getElementById('pubQuoteText');
    const authorEl = document.getElementById('pubQuoteAuthor');
    if (!contentEl || !textEl || !authorEl) return;

    const item = INFORMATICS_QUOTES[index % INFORMATICS_QUOTES.length];
    contentEl.style.opacity = '0.18';
    setTimeout(() => {
      textEl.textContent = item.text;
      authorEl.textContent = item.author;
      contentEl.style.opacity = '1';
    }, 220);
  }

  function startPublicQuotes() {
    if (APP.quoteTimer) clearInterval(APP.quoteTimer);
    APP.quoteTimer = setInterval(() => {
      const pubShell = document.getElementById('publicShell');
      if (!pubShell || pubShell.classList.contains('hidden')) return;
      APP.quoteIndex = (APP.quoteIndex + 1) % INFORMATICS_QUOTES.length;
      showQuoteAt(APP.quoteIndex);
    }, 7000);
  }

  function startRealtimeClock() {
    if (APP.clockTimer) clearInterval(APP.clockTimer);

    const updateClock = () => {
      const now = new Date();
      const hour = now.getHours();
      let sapaan = 'Selamat Malam';
      if (hour >= 4 && hour < 11) sapaan = 'Selamat Pagi';
      else if (hour >= 11 && hour < 15) sapaan = 'Selamat Siang';
      else if (hour >= 15 && hour < 18) sapaan = 'Selamat Sore';

      const namaGuru = (APP.adminData.profil && APP.adminData.profil.nama_guru)
        ? APP.adminData.profil.nama_guru
        : 'Guru Informatika';

      const formattedTime = formatWaktuIndonesia(now);

      const greetEl = document.getElementById('adminGreeting');
      const clockEl = document.getElementById('adminClock');
      const pubClockEl = document.getElementById('pubClockWidget');

      if (greetEl) greetEl.textContent = `${sapaan}, ${namaGuru}`;
      if (clockEl) clockEl.textContent = formattedTime;
      if (pubClockEl) pubClockEl.textContent = formattedTime;
    };

    updateClock();
    APP.clockTimer = setInterval(updateClock, 1000);
  }

  function bindEvents() {
    // Toggle Tema
    onEl('pubThemeBtn', 'click', () => applyTheme(APP.theme === 'dark' ? 'light' : 'dark'));
    onEl('adminThemeBtn', 'click', () => applyTheme(APP.theme === 'dark' ? 'light' : 'dark'));

    // Toggle Panduan Keterangan Misi & Quiz di Portal Publik
    onEl('btnToggleTaskGuide', 'click', () => {
      APP.taskGuideExpanded = !APP.taskGuideExpanded;
      const grid = document.getElementById('pubTaskGuideGrid');
      const btn = document.getElementById('btnToggleTaskGuide');
      if (grid) grid.classList.toggle('hidden', !APP.taskGuideExpanded);
      if (btn) btn.textContent = APP.taskGuideExpanded ? 'Sembunyikan' : 'Tampilkan Keterangan';
    });

    // Tombol ganti kutipan manual
    onEl('btnNextQuote', 'click', () => {
      APP.quoteIndex = (APP.quoteIndex + 1) % INFORMATICS_QUOTES.length;
      showQuoteAt(APP.quoteIndex);
      startPublicQuotes();
    });

    // Pintu Rahasia: Lampu Belajar
    const lampBtn = document.getElementById('lampTriggerBtn');
    if (lampBtn) {
      lampBtn.addEventListener('click', () => {
        lampBtn.classList.remove('lamp-pulling');
        void lampBtn.offsetWidth;
        lampBtn.classList.add('lamp-pulling');
        setLampActiveState(true);

        setTimeout(() => {
          if (APP.adminToken) {
            switchToAdminShell();
          } else {
            openModal('adminLoginModal');
            setTimeout(() => document.getElementById('adminLoginUser')?.focus(), 120);
          }
        }, 340);
      });
    }

    onEl('btnCloseLoginModal', 'click', () => {
      closeModal('adminLoginModal');
      setLampActiveState(false);
    });

    // Login dan Logout Admin
    onEl('adminLoginForm', 'submit', handleAdminLogin);
    onEl('btnAdminLogout', 'click', handleAdminLogout);
    onEl('btnBackToPublic', 'click', async () => {
      document.getElementById('adminShell')?.classList.add('hidden');
      document.getElementById('publicShell')?.classList.remove('hidden');
      setLampActiveState(false);
      await loadPublicPortal(true);
    });

    // Filter Semester Portal Publik
    document.querySelectorAll('.pub-sem-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sem = Number(btn.getAttribute('data-sem'));
        if (sem === APP.publicSem) return;
        APP.publicSem = sem;
        document.querySelectorAll('.pub-sem-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderPublicPortal();
      });
    });

    // Filter Kelas dan Pencarian Portal Publik
    onEl('pubClassSelect', 'change', renderPublicReportTable);
    onEl('pubSearchInput', 'input', renderPublicReportTable);

    // Filter Semester Panel Admin
    document.querySelectorAll('.admin-sem-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sem = Number(btn.getAttribute('data-sem'));
        if (sem === APP.adminSem) return;
        if (APP.unsavedChanges) {
          if (!confirm('Ada perubahan nilai yang belum disimpan. Tetap berpindah semester?')) return;
          resetUnsavedFlag();
        }
        APP.adminSem = sem;
        document.querySelectorAll('.admin-sem-btn').forEach(b => b.classList.toggle('active', b === btn));
        refreshActiveAdminView();
      });
    });

    // Sidebar Mobile dan Navigasi Menu Admin
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    const toggleMobileNav = (open) => {
      if (sidebar) sidebar.classList.toggle('open', open);
      if (backdrop) backdrop.classList.toggle('hidden', !open);
    };
    onEl('mobileMenuBtn', 'click', () => toggleMobileNav(true));
    if (backdrop) backdrop.addEventListener('click', () => toggleMobileNav(false));

    document.querySelectorAll('#adminSidebar .nav-item').forEach(item => {
      item.addEventListener('click', () => {
        switchAdminView(item.getAttribute('data-view'));
        toggleMobileNav(false);
      });
    });

    // Menu 1: Dashboard & Pengaturan Predikat
    onEl('btnRefreshAdmin', 'click', reloadAdminData);
    onEl('dashMateriSelect', 'change', renderDashboardTop5Materi);
    onEl('btnOpenPredikatModal', 'click', openPredikatModal);
    onEl('btnSavePredikatModal', 'click', () => handleSavePredikatConfig('modal'));
    ['modalPredSangatBaik', 'modalPredBaik', 'modalPredCukup'].forEach(id => {
      onEl(id, 'input', () => updatePredikatPreviewUI('modal'));
    });

    // Menu 2: Data Murid
    onEl('btnOpenAddMurid', 'click', () => openMuridModal());
    onEl('btnOpenImportModal', 'click', () => openModal('importModal'));
    onEl('btnDownloadTemplateExcel', 'click', downloadTemplateExcel);
    onEl('muridForm', 'submit', handleSaveMurid);
    onEl('btnProcessImportExcel', 'click', handleImportExcel);
    onEl('muridSearchInput', 'input', () => { APP.tables.murid.page = 1; renderMuridTable(); });
    onEl('muridKelasFilter', 'change', () => { APP.tables.murid.page = 1; renderMuridTable(); });
    onEl('muridPageSize', 'change', (e) => {
      APP.tables.murid.size = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
      APP.tables.murid.page = 1;
      renderMuridTable();
    });
    onEl('btnMuridPrev', 'click', () => { if (APP.tables.murid.page > 1) { APP.tables.murid.page--; renderMuridTable(); } });
    onEl('btnMuridNext', 'click', () => { APP.tables.murid.page++; renderMuridTable(); });
    document.querySelectorAll('th.sortable[data-table="murid"]').forEach(th => {
      th.addEventListener('click', () => { toggleTableSort('murid', th.getAttribute('data-sort')); renderMuridTable(); });
    });

    // Menu 3: Random Team
    onEl('teamKelasSelect', 'change', () => {
      APP.teamExcludedNis.clear();
      const searchEl = document.getElementById('teamRosterSearch');
      if (searchEl) searchEl.value = '';
      renderTeamRoster();
      resetTeamResultPlaceholder();
    });
    onEl('teamRosterSearch', 'input', renderTeamRoster);
    onEl('btnResetTeamRoster', 'click', () => {
      APP.teamExcludedNis.clear();
      renderTeamRoster();
      showToast('Seluruh siswa kelas dikembalikan ke daftar peserta acak.');
    });
    onEl('btnGenerateTeam', 'click', handleGenerateRandomTeam);

    // Menu 4: Input Nilai + Import Excel Nilai berbasis NIS
    onEl('btnSaveConfigMateri', 'click', handleSaveConfigMateri);
    onEl('btnSaveNilaiBatch', 'click', handleSaveNilaiBatch);
    onEl('btnDownloadTemplateNilai', 'click', downloadTemplateNilaiExcel);
    onEl('btnOpenImportNilai', 'click', openImportNilaiModal);
    onEl('inforiaImpFileInput', 'change', handlePreviewImportNilaiFile);
    onEl('inforiaImpOverwriteEmpty', 'change', handlePreviewImportNilaiFile);
    onEl('inforiaBtnApplyImportNilai', 'click', handleApplyImportNilaiExcel);

    onEl('nilaiKelasSelect', 'change', () => { APP.tables.nilai.page = 1; renderNilaiTable(); });
    onEl('nilaiSearchInput', 'input', () => { APP.tables.nilai.page = 1; renderNilaiTable(); });
    onEl('nilaiPageSize', 'change', (e) => {
      APP.tables.nilai.size = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
      APP.tables.nilai.page = 1;
      renderNilaiTable();
    });
    onEl('btnNilaiPrev', 'click', () => { if (APP.tables.nilai.page > 1) { APP.tables.nilai.page--; renderNilaiTable(); } });
    onEl('btnNilaiNext', 'click', () => { APP.tables.nilai.page++; renderNilaiTable(); });

    // Menu 5: Ranking
    onEl('rankScopeSelect', 'change', () => {
      APP.tables.ranking.page = 1;
      updateRankingScopeControls();
      renderRankingTable();
    });
    onEl('rankKelasSelect', 'change', () => { APP.tables.ranking.page = 1; renderRankingTable(); });
    onEl('rankMateriSelect', 'change', () => { APP.tables.ranking.page = 1; renderRankingTable(); });
    onEl('rankSearchInput', 'input', () => { APP.tables.ranking.page = 1; renderRankingTable(); });
    onEl('rankPageSize', 'change', (e) => {
      APP.tables.ranking.size = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
      APP.tables.ranking.page = 1;
      renderRankingTable();
    });
    onEl('btnRankPrev', 'click', () => { if (APP.tables.ranking.page > 1) { APP.tables.ranking.page--; renderRankingTable(); } });
    onEl('btnRankNext', 'click', () => { APP.tables.ranking.page++; renderRankingTable(); });
    onEl('btnExportRankingExcel', 'click', exportRankingToExcel);

    // Menu 6: Konversi dan Katrol + Kategori Nilai Akhir
    onEl('btnSaveKonversiMap', 'click', handleSaveKonversiMap);
    onEl('btnApplyKonversiHuruf', 'click', handleApplyKonversiHuruf);
    onEl('btnPreviewKatrol', 'click', handlePreviewKatrol);
    onEl('btnSaveFormulaKatrol', 'click', handleSaveFormulaKatrol);
    onEl('btnApplyKatrol', 'click', handleApplyKatrol);
    onEl('btnSavePredikatConfig', 'click', () => handleSavePredikatConfig('page'));
    ['predInputSangatBaik', 'predInputBaik', 'predInputCukup'].forEach(id => {
      onEl(id, 'input', () => updatePredikatPreviewUI('page'));
    });

    // Menu 7: Manajemen Apresiasi
    onEl('btnOpenAddAward', 'click', () => openAwardModal());
    onEl('awardInputKategori', 'change', toggleAwardModalFields);
    onEl('awardForm', 'submit', handleSaveApresiasi);

    // Menu 8: Edit Profil dan Upload Logo
    onEl('profLogoFile', 'change', handleLogoFileSelect);
    onEl('btnRemoveLogo', 'click', handleRemoveLogo);
    onEl('profilForm', 'submit', handleSaveProfil);
  }

  /* ==========================================================================
     4. PORTAL PUBLIK (TOP 10, PAPAN APRESIASI BERSIH, PANDUAN TUGAS, TABEL 1/0)
     ========================================================================== */
  async function loadPublicPortal(silent = false) {
    if (!silent) showLoading('Memuat Portal INFORIA...');
    try {
      const res = await callServer('getPublicData');
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal memuat data portal.', true);
        return;
      }
      APP.publicData = res;
      removeBrokenPublicClockBadge();
      renderPublicBranding();
      populatePublicClassDropdown();
      renderPublicPortal();
    } catch (err) {
      showToast('Kesalahan memuat portal: ' + err.message, true);
    } finally {
      if (!silent) hideLoading();
    }
  }

  function renderPublicBranding() {
    const p = APP.publicData.profil || {};
    const lembaga = p.nama_lembaga || 'SMA Negeri 1 Informatika';
    const guru = p.nama_guru || 'Guru Informatika';

    const metaEl = document.getElementById('pubSchoolMeta');
    const teacherEl = document.getElementById('pubTeacherBadge');
    const footerEl = document.getElementById('pubFooterText');
    if (metaEl) metaEl.textContent = `${lembaga} • Kelas 10 Informatika`;
    if (teacherEl) teacherEl.textContent = `Guru Mapel: ${guru}`;
    if (footerEl) footerEl.textContent = `INFORIA: Informatics Report and Appreciations • ${lembaga}`;

    const logoBox = document.getElementById('pubLogoBox');
    if (logoBox) {
      if (p.logo_url && p.logo_url.trim() !== '') {
        logoBox.innerHTML = `<img src="${esc(p.logo_url)}" alt="Logo">`;
      } else {
        logoBox.textContent = 'IF';
      }
    }
  }

  function populatePublicClassDropdown() {
    const select = document.getElementById('pubClassSelect');
    if (!select) return;
    const prev = select.value;
    const list = APP.publicData.kelasList || [];
    select.innerHTML = '<option value="">-- Pilih Kelas --</option>' +
      list.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join('');
    if (list.includes(prev)) select.value = prev;
  }

  function renderPublicPortal() {
    if (!APP.publicData) return;
    const sem = APP.publicSem;
    const semData = sem === 1 ? APP.publicData.sem1 : APP.publicData.sem2;

    const semBadge = document.getElementById('pubSemBadge');
    if (semBadge) {
      semBadge.textContent = sem === 1
        ? 'Semester 1 (Materi 1 sampai 4)'
        : 'Semester 2 (Materi 5 sampai 8)';
    }

    const top10Box = document.getElementById('pubTop10List');
    const top10 = semData.top10 || [];
    if (top10Box) {
      if (top10.length === 0) {
        top10Box.innerHTML = '<div class="text-muted" style="grid-column: 1 / -1; text-align: center; padding: 24px;">Belum ada data peringkat pada semester ini.</div>';
      } else {
        top10Box.innerHTML = top10.map(item => {
          const clsRank = item.rank <= 3 ? `rank-${item.rank}` : '';
          return `
            <div class="top10-item ${clsRank}">
              <div class="rank-pill">#${item.rank}</div>
              <div class="top10-meta">
                <div class="top10-name">${esc(item.nama)}</div>
                <div class="top10-sub">${esc(item.kelas)} • NIS ${esc(item.nis)}</div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Papan Apresiasi dan Penghargaan (Tanpa badge Otomatis Materi / Manual / Paralel / Active)
    const awardsBox = document.getElementById('pubAwardsStack');
    const awards = semData.apresiasi || [];
    const awardBadge = document.getElementById('pubAwardCountBadge');
    if (awardBadge) awardBadge.textContent = `${awards.length} Apresiasi`;

    if (awardsBox) {
      if (awards.length === 0) {
        awardsBox.innerHTML = '<div class="text-muted" style="text-align: center; padding: 24px;">Belum ada apresiasi yang ditayangkan pada semester ini.</div>';
      } else {
        awardsBox.innerHTML = awards.map(aw => {
          const recHtml = (aw.penerima && aw.penerima.length > 0)
            ? aw.penerima.map(r => `
                <div class="recipient-chip">
                  ${esc(r.nama)} <span>${esc(r.kelas)}</span>
                </div>
              `).join('')
            : '<span class="text-muted" style="font-size: 12px;">Menunggu penetapan penerima.</span>';

          return `
            <div class="award-card">
              <div class="award-card-head">
                <div class="award-card-title" style="display: inline-flex; align-items: center; gap: 8px;">
                  <span class="text-accent" style="display: inline-flex;">${UI_ICONS.awardMedal}</span>
                  <span>${esc(aw.nama_penghargaan)}</span>
                </div>
              </div>
              <div class="award-recipients">${recHtml}</div>
            </div>
          `;
        }).join('');
      }
    }

    renderPublicTaskGuide();
    renderPublicReportTable();
  }

  function renderPublicTaskGuide() {
    if (!APP.publicData) return;
    const sem = APP.publicSem;
    const offset = sem === 1 ? 0 : 4;
    const semMateri = (APP.publicData.materi || []).filter(m => Number(m.semester) === sem);

    const headingEl = document.getElementById('pubTaskGuideHeading');
    const gridEl = document.getElementById('pubTaskGuideGrid');
    if (!gridEl) return;

    if (headingEl) {
      headingEl.textContent = `Keterangan Tugas Misi dan Quiz (Semester ${sem})`;
    }

    let html = '';
    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      const matObj = semMateri[i - 1];
      const kode = matObj ? matObj.kode_materi : `M${idx}`;
      const meta = matObj ? parseMateriMeta(matObj.nama_materi) : { nama: `Materi ${idx}`, misiDesc: '', quizDesc: '' };

      const misiHtml = meta.misiDesc
        ? esc(meta.misiDesc)
        : '<span class="task-guide-empty">Belum ada keterangan tugas.</span>';
      const quizHtml = meta.quizDesc
        ? esc(meta.quizDesc)
        : '<span class="task-guide-empty">Belum ada keterangan quiz.</span>';

      html += `
        <div class="task-guide-card">
          <div class="task-guide-card-head">
            <span class="badge badge-info">${esc(kode)}</span>
            <span>${esc(meta.nama)}</span>
          </div>
          <div class="task-guide-item">
            <strong>Misi ${idx}:</strong> ${misiHtml}
          </div>
          <div class="task-guide-item quiz">
            <strong>Quiz ${idx}:</strong> ${quizHtml}
          </div>
        </div>
      `;
    }
    gridEl.innerHTML = html;
  }

  function renderPublicReportTable() {
    if (!APP.publicData) return;
    const sem = APP.publicSem;
    const offset = sem === 1 ? 0 : 4;
    const semData = sem === 1 ? APP.publicData.sem1 : APP.publicData.sem2;
    const semMateri = (APP.publicData.materi || []).filter(m => Number(m.semester) === sem);

    const headEl = document.getElementById('pubReportHead');
    const bodyEl = document.getElementById('pubReportBody');
    if (!headEl || !bodyEl) return;

    let row1 = `
      <tr>
        <th rowspan="2" class="sticky-col-1">NIS</th>
        <th rowspan="2" class="sticky-col-2">Nama Siswa</th>
        <th rowspan="2">JK</th>
    `;
    let row2 = '<tr>';

    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      const matObj = semMateri[i - 1];
      const meta = matObj ? parseMateriMeta(matObj.nama_materi) : { nama: `Materi ${idx}`, misiDesc: '', quizDesc: '' };
      const misiTitle = meta.misiDesc ? `Misi ${idx}: ${meta.misiDesc}` : `Misi ${idx}`;
      const quizTitle = meta.quizDesc ? `Quiz ${idx}: ${meta.quizDesc}` : `Quiz ${idx}`;

      row1 += `<th colspan="2" class="materi-group-head">${esc(meta.nama)}</th>`;
      row2 += `
        <th title="${esc(misiTitle)}">
          Misi ${idx}
          ${meta.misiDesc ? `<span class="th-sub-hint">${esc(meta.misiDesc)}</span>` : ''}
        </th>
        <th title="${esc(quizTitle)}">
          Quiz ${idx}
          ${meta.quizDesc ? `<span class="th-sub-hint">${esc(meta.quizDesc)}</span>` : ''}
        </th>
      `;
    }
    row1 += '</tr>';
    row2 += '</tr>';
    headEl.innerHTML = row1 + row2;

    const selectedKelas = document.getElementById('pubClassSelect')?.value || '';
    const query = (document.getElementById('pubSearchInput')?.value || '').toLowerCase().trim();

    if (!selectedKelas) {
      bodyEl.innerHTML = `
        <tr>
          <td colspan="11" style="text-align: center; padding: 36px; color: var(--text-muted);">
            Silakan pilih kelas terlebih dahulu untuk menampilkan tabel progres Misi dan Quiz.
          </td>
        </tr>
      `;
      return;
    }

    const rows = (semData.matrix || [])
      .filter(r => r.kelas === selectedKelas)
      .filter(r => !query || r.nama.toLowerCase().includes(query) || String(r.nis).toLowerCase().includes(query))
      .sort((a, b) => a.nama.localeCompare(b.nama));

    if (rows.length === 0) {
      bodyEl.innerHTML = `
        <tr>
          <td colspan="11" style="text-align: center; padding: 28px; color: var(--text-muted);">
            Data siswa tidak ditemukan di kelas ${esc(selectedKelas)}.
          </td>
        </tr>
      `;
      return;
    }

    bodyEl.innerHTML = rows.map(r => {
      let cells = '';
      for (let i = 1; i <= 4; i++) {
        const idx = i + offset;
        const matObj = semMateri[i - 1];
        const meta = matObj ? parseMateriMeta(matObj.nama_materi) : { misiDesc: '', quizDesc: '' };
        const mVal = r.status['misi_' + idx] ? 1 : 0;
        const qVal = r.status['quiz_' + idx] ? 1 : 0;
        const mTip = `Misi ${idx}${meta.misiDesc ? ' (' + meta.misiDesc + ')' : ''}: ${mVal === 1 ? 'Tuntas' : 'Belum selesai'}`;
        const qTip = `Quiz ${idx}${meta.quizDesc ? ' (' + meta.quizDesc + ')' : ''}: ${qVal === 1 ? 'Tuntas' : 'Belum selesai'}`;

        cells += `
          <td title="${esc(mTip)}"><span class="binary-pill ${mVal === 1 ? 'binary-1' : 'binary-0'}">${mVal}</span></td>
          <td title="${esc(qTip)}"><span class="binary-pill ${qVal === 1 ? 'binary-1' : 'binary-0'}">${qVal}</span></td>
        `;
      }
      return `
        <tr>
          <td class="sticky-col-1 mono">${esc(r.nis)}</td>
          <td class="sticky-col-2"><strong>${esc(r.nama)}</strong></td>
          <td class="mono">${esc(r.jenis_kelamin || '-')}</td>
          ${cells}
        </tr>
      `;
    }).join('');
  }

  /* ==========================================================================
     5. AUTENTIKASI ADMIN DAN MANAJEMEN VIEW ADMIN
     ========================================================================== */
  async function handleAdminLogin(e) {
    e.preventDefault();
    const user = document.getElementById('adminLoginUser').value.trim();
    const pass = document.getElementById('adminLoginPass').value.trim();

    showLoading('Memverifikasi akses Admin...');
    try {
      const res = await callServer('loginAdmin', user, pass);
      if (!res || !res.success) {
        showToast(res ? res.message : 'Login gagal.', true);
        return;
      }

      APP.adminToken = res.token;
      APP.adminData = res.data;
      document.getElementById('adminLoginForm')?.reset();
      closeModal('adminLoginModal');
      switchToAdminShell();
      showToast('Berhasil masuk ke Panel Admin INFORIA.');
    } catch (err) {
      showToast('Kesalahan login: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleAdminLogout() {
    showLoading('Keluar dari Panel Admin...');
    try {
      if (APP.adminToken) {
        await callServer('logoutAdmin', APP.adminToken);
      }
    } catch (e) { /* abaikan */ } finally {
      APP.adminToken = null;
      resetUnsavedFlag();
      document.getElementById('adminShell')?.classList.add('hidden');
      document.getElementById('publicShell')?.classList.remove('hidden');
      setLampActiveState(false);
      hideLoading();
      showToast('Anda telah keluar dari Panel Admin.');
      loadPublicPortal(true);
    }
  }

  function switchToAdminShell() {
    document.getElementById('publicShell')?.classList.add('hidden');
    document.getElementById('adminShell')?.classList.remove('hidden');
    renderAdminBranding();
    populateAllAdminClassDropdowns();
    switchAdminView('dashboard');
  }

  async function reloadAdminData() {
    showLoading('Menyinkronkan data terbaru dari Google Sheets...');
    try {
      const res = await callServer('getAdminDashboardData', APP.adminToken);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyinkronkan data.', true);
        return;
      }
      APP.adminData = res.data;
      resetUnsavedFlag();
      renderAdminBranding();
      populateAllAdminClassDropdowns();
      refreshActiveAdminView();
      showToast('Data berhasil disinkronkan.');
    } catch (err) {
      showToast('Gagal sinkronisasi: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  function renderAdminBranding() {
    const p = APP.adminData.profil || {};
    const subEl = document.getElementById('adminSchoolSub');
    if (subEl) subEl.textContent = p.nama_lembaga || 'Panel Guru Mapel';
    const logoBox = document.getElementById('adminLogoBox');
    if (logoBox) {
      if (p.logo_url && p.logo_url.trim() !== '') {
        logoBox.innerHTML = `<img src="${esc(p.logo_url)}" alt="Logo">`;
      } else {
        logoBox.textContent = 'IF';
      }
    }
  }

  function switchAdminView(viewName) {
    APP.activeView = viewName;
    document.querySelectorAll('#adminShell .view-section').forEach(sec => sec.classList.add('hidden'));
    const target = document.getElementById('view-' + viewName);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('#adminSidebar .nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
    });

    refreshActiveAdminView();
  }

  function refreshActiveAdminView() {
    switch (APP.activeView) {
      case 'dashboard': renderDashboard(); break;
      case 'murid':     renderMuridTable(); break;
      case 'team':      renderTeamRoster(); break;
      case 'nilai':     renderNilaiView(); break;
      case 'ranking':   renderRankingView(); break;
      case 'konversi':  renderKonversiView(); break;
      case 'apresiasi': renderApresiasiTable(); break;
      case 'profil':    populateProfilForm(); break;
    }
  }

  /* ==========================================================================
     6. HELPER KALKULASI NILAI, PREDIKAT, SORTING, DAN PAGINASI
     ========================================================================== */
  function getUniqueAdminClasses() {
    const set = new Set((APP.adminData.murid || []).map(m => String(m.kelas || '').trim()).filter(Boolean));
    return Array.from(set).sort();
  }

  function populateAllAdminClassDropdowns() {
    const classes = getUniqueAdminClasses();
    ['muridKelasFilter', 'konvKelasSelect', 'katrolKelasSelect'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const prev = el.value;
      el.innerHTML = '<option value="ALL">Semua Kelas</option>' +
        classes.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      if (classes.includes(prev)) el.value = prev;
    });

    ['teamKelasSelect', 'nilaiKelasSelect'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const prev = el.value;
      el.innerHTML = '<option value="">-- Pilih Kelas --</option>' +
        classes.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      if (classes.includes(prev)) el.value = prev;
    });

    const rankKls = document.getElementById('rankKelasSelect');
    if (rankKls) {
      const prevRank = rankKls.value;
      rankKls.innerHTML = classes.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      if (classes.includes(prevRank)) rankKls.value = prevRank;
    }
  }

  function getKonversiMap() {
    try {
      const raw = APP.adminData.profil.konversi_huruf_json;
      if (raw) return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch (e) { /* abaikan */ }
    return { A: 95, AB: 88, B: 82, BC: 76, C: 70, D: 60, E: 50 };
  }

  function getPredikatConfig() {
    const fallback = { sangatBaik: 90, baik: 80, cukup: 75 };
    try {
      const raw = (APP.adminData.profil && APP.adminData.profil.kategori_nilai_json)
        || localStorage.getItem('inforia_kategori_nilai_json');
      if (raw) {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        const sb = Number(parsed.sangatBaik);
        const b = Number(parsed.baik);
        const c = Number(parsed.cukup);
        if (!isNaN(sb) && !isNaN(b) && !isNaN(c) && sb > b && b > c) {
          return { sangatBaik: sb, baik: b, cukup: c };
        }
      }
    } catch (e) { /* abaikan */ }
    return fallback;
  }

  function parseNumericScore(val) {
    if (val === '' || val === null || val === undefined) return 0;
    if (typeof val === 'number') return isNaN(val) ? 0 : val;
    const str = String(val).trim();
    if (!str) return 0;
    const num = Number(str.replace(',', '.'));
    if (!isNaN(num)) return num;
    const map = getKonversiMap();
    const upper = str.toUpperCase();
    return map[upper] !== undefined ? Number(map[upper]) : 0;
  }

  function getActiveSemesterMateri(sem = APP.adminSem) {
    return (APP.adminData.materi || []).filter(m => Number(m.semester) === Number(sem));
  }

  function getActiveNilaiArray(sem = APP.adminSem) {
    return Number(sem) === 1 ? (APP.adminData.nilaiSmt1 || []) : (APP.adminData.nilaiSmt2 || []);
  }

  function getNilaiMap(sem = APP.adminSem) {
    const map = {};
    getActiveNilaiArray(sem).forEach(r => {
      const nis = normalizeNis(r.nis);
      if (nis) map[nis] = r;
    });
    return map;
  }

  function computeAdminStats(sem = APP.adminSem) {
    const muridList = APP.adminData.murid || [];
    const nilaiMap = getNilaiMap(sem);
    const offset = Number(sem) === 1 ? 0 : 4;
    const semMateri = getActiveSemesterMateri(sem);
    const avgKkm = semMateri.length
      ? semMateri.reduce((acc, m) => acc + (Number(m.kkm) || 75), 0) / semMateri.length
      : 75;

    const rows = muridList.map(m => {
      const nis = normalizeNis(m.nis);
      const row = nilaiMap[nis] || {};
      const mScores = [];

      for (let i = 1; i <= 4; i++) {
        const idx = i + offset;
        const mVal = parseNumericScore(row['misi_' + idx]);
        const qVal = parseNumericScore(row['quiz_' + idx]);
        const score = Math.round(((0.30 * mVal) + (0.70 * qVal)) * 100) / 100;
        mScores.push(score);
      }

      const activeVal = parseNumericScore(row.active);
      const rawFinal = (mScores[0] + mScores[1] + mScores[2] + mScores[3] + activeVal) / 4;
      const nilaiAkhir = Math.min(99, Math.round(rawFinal * 100) / 100);

      return {
        id: Number(m.id) || 0,
        nis: nis,
        nama: String(m.nama || '').trim(),
        jenis_kelamin: String(m.jenis_kelamin || '').trim(),
        kelas: String(m.kelas || '').trim(),
        rawRow: row,
        m1: mScores[0],
        m2: mScores[1],
        m3: mScores[2],
        m4: mScores[3],
        mScores: mScores,
        active: activeVal,
        nilaiAkhir: nilaiAkhir,
        tuntas: nilaiAkhir >= avgKkm,
        rankParalel: 0,
        rankKelas: 0,
        rankMateri: [0, 0, 0, 0]
      };
    });

    const byParalel = [...rows].sort((a, b) => b.nilaiAkhir - a.nilaiAkhir);
    byParalel.forEach((item, i) => {
      item.rankParalel = (i > 0 && item.nilaiAkhir === byParalel[i - 1].nilaiAkhir)
        ? byParalel[i - 1].rankParalel
        : i + 1;
    });

    const klsGroups = {};
    rows.forEach(r => {
      if (!klsGroups[r.kelas]) klsGroups[r.kelas] = [];
      klsGroups[r.kelas].push(r);
    });
    Object.values(klsGroups).forEach(group => {
      group.sort((a, b) => b.nilaiAkhir - a.nilaiAkhir);
      group.forEach((item, i) => {
        item.rankKelas = (i > 0 && item.nilaiAkhir === group[i - 1].nilaiAkhir)
          ? group[i - 1].rankKelas
          : i + 1;
      });
    });

    for (let mIdx = 0; mIdx < 4; mIdx++) {
      const byMat = [...rows].sort((a, b) => b.mScores[mIdx] - a.mScores[mIdx]);
      byMat.forEach((item, i) => {
        item.rankMateri[mIdx] = (i > 0 && item.mScores[mIdx] === byMat[i - 1].mScores[mIdx])
          ? byMat[i - 1].rankMateri[mIdx]
          : i + 1;
      });
    }

    return { rows, semMateri, avgKkm };
  }

  function toggleTableSort(tableKey, field) {
    const st = APP.tables[tableKey];
    if (st.sortBy === field) {
      st.sortDir = st.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      st.sortBy = field;
      st.sortDir = 'asc';
    }
  }

  function paginateList(list, tableKey) {
    const st = APP.tables[tableKey];
    const total = list.length;
    if (st.size === 'ALL') {
      st.page = 1;
      return { items: list, total, start: total ? 1 : 0, end: total, page: 1, totalPages: 1 };
    }
    const perPage = Number(st.size) || 20;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (st.page > totalPages) st.page = totalPages;
    const startIdx = (st.page - 1) * perPage;
    return {
      items: list.slice(startIdx, startIdx + perPage),
      total,
      start: total ? startIdx + 1 : 0,
      end: Math.min(startIdx + perPage, total),
      page: st.page,
      totalPages
    };
  }

  /* ==========================================================================
     7. MENU 1: DASHBOARD (2 DIAGRAM BATANG + 2 DIAGRAM LINGKARAN + TOP 5)
     ========================================================================== */
  
  function getPredikatThresholdsSafe() {
    try {
      const raw = APP.adminData?.profil?.kategori_nilai_json;
      if (raw) {
        const obj = typeof raw === 'string' ? JSON.parse(raw) : raw;
        return {
          sangatBaik: Number(obj.sangatBaik) || 90,
          baik: Number(obj.baik) || 80,
          cukup: Number(obj.cukup) || 75
        };
      }
    } catch (e) {
      // Gunakan default
    }
    return { sangatBaik: 90, baik: 80, cukup: 75 };
  }

  /**
   * Menghitung statistik & peringkat ANTAR KELAS (Paralel dan per Materi)
   * menggunakan Standard Competition Ranking (1, 1, 3)
   */
  function computeClassRankingStats(sem) {
    const { rows, semMateri } = computeAdminStats(sem);
    const classes = getUniqueAdminClasses();

    const avg = (arr) => arr.length
      ? Math.round((arr.reduce((sum, v) => sum + v, 0) / arr.length) * 100) / 100
      : 0;

    const classStats = classes.map(kelasName => {
      const cRows = rows.filter(r => r.kelas === kelasName);
      const jumlahSiswa = cRows.length;

      const mAvgScores = [0, 1, 2, 3].map(idx =>
        avg(cRows.map(r => Number(r.mScores?.[idx] ?? r['m' + (idx + 1)] ?? 0)))
      );

      const maxMateri = [0, 1, 2, 3].map(idx => {
        const vals = cRows.map(r => Number(r.mScores?.[idx] ?? 0));
        return vals.length ? Math.max(...vals) : 0;
      });

      const minMateri = [0, 1, 2, 3].map(idx => {
        const vals = cRows.map(r => Number(r.mScores?.[idx] ?? 0));
        return vals.length ? Math.min(...vals) : 0;
      });

      const pctTuntasMateri = [0, 1, 2, 3].map(idx => {
        const kkm = Number(semMateri[idx]?.kkm) || 75;
        const tCount = cRows.filter(r => Number(r.mScores?.[idx] ?? 0) >= kkm).length;
        return jumlahSiswa ? Math.round((tCount / jumlahSiswa) * 100) : 0;
      });

      const avgActive = avg(cRows.map(r => Number(r.active ?? 0)));
      const avgAkhir = avg(cRows.map(r => Number(r.nilaiAkhir ?? 0)));
      const tuntasCount = cRows.filter(r => r.tuntas).length;
      const pctTuntas = jumlahSiswa ? Math.round((tuntasCount / jumlahSiswa) * 100) : 0;

      return {
        kelas: kelasName,
        jumlahSiswa,
        m1: mAvgScores[0],
        m2: mAvgScores[1],
        m3: mAvgScores[2],
        m4: mAvgScores[3],
        mAvgScores,
        maxMateri,
        minMateri,
        pctTuntasMateri,
        active: avgActive,
        avgAkhir,
        tuntasCount,
        pctTuntas,
        rankParalel: 0,
        rankMateri: [0, 0, 0, 0]
      };
    });

    // Ranking Antar Kelas Paralel (1, 1, 3)
    const byFinal = [...classStats].sort((a, b) => b.avgAkhir - a.avgAkhir || b.pctTuntas - a.pctTuntas);
    byFinal.forEach((item, idx) => {
      if (idx > 0 && item.avgAkhir === byFinal[idx - 1].avgAkhir) {
        item.rankParalel = byFinal[idx - 1].rankParalel;
      } else {
        item.rankParalel = idx + 1;
      }
    });

    // Ranking Antar Kelas per Materi (1, 1, 3)
    for (let mIdx = 0; mIdx < 4; mIdx++) {
      const byMat = [...classStats].sort((a, b) => b.mAvgScores[mIdx] - a.mAvgScores[mIdx]);
      byMat.forEach((item, idx) => {
        if (idx > 0 && item.mAvgScores[mIdx] === byMat[idx - 1].mAvgScores[mIdx]) {
          item.rankMateri[mIdx] = byMat[idx - 1].rankMateri[mIdx];
        } else {
          item.rankMateri[mIdx] = idx + 1;
        }
      });
    }

    return { classStats, semMateri };
  }

  function renderDashboard() {
    const sem = APP.adminSem;
    const { rows, semMateri } = computeAdminStats(sem);
    const classes = getUniqueAdminClasses();

    // Isi dropdown filter kelas Dashboard
    const kelasFilterEl = document.getElementById('dashKelasFilter');
    let selectedKelas = 'ALL';
    if (kelasFilterEl) {
      const prevKelas = kelasFilterEl.value || 'ALL';
      kelasFilterEl.innerHTML =
        '<option value="ALL">Semua Kelas (Paralel)</option>' +
        classes.map(k => `<option value="${esc(k)}">Kelas ${esc(k)}</option>`).join('');
      if (prevKelas === 'ALL' || classes.includes(prevKelas)) {
        kelasFilterEl.value = prevKelas;
      }
      selectedKelas = kelasFilterEl.value || 'ALL';
    }

    const filteredRows = selectedKelas === 'ALL'
      ? rows
      : rows.filter(r => r.kelas === selectedKelas);

    const scopeLabel = selectedKelas === 'ALL' ? 'Semua Kelas' : `Kelas ${selectedKelas}`;

    const infoEl = document.getElementById('dashSemInfo');
    if (infoEl) {
      infoEl.textContent =
        `Ringkasan ketuntasan, performa materi, dan peringkat (${scopeLabel}) • Semester ${sem} (Materi ${sem === 1 ? '1 sampai 4' : '5 sampai 8'}).`;
    }

    const totalSiswa = filteredRows.length;
    const totalL = filteredRows.filter(r => String(r.jenis_kelamin || '').toUpperCase() === 'L').length;
    const totalP = filteredRows.filter(r => String(r.jenis_kelamin || '').toUpperCase() === 'P').length;
    const tuntasCount = filteredRows.filter(r => r.tuntas).length;
    const pctTuntas = totalSiswa ? Math.round((tuntasCount / totalSiswa) * 100) : 0;

    const tayangAwards = (APP.adminData.apresiasi || []).filter(a =>
      Number(a.semester) === sem && String(a.status_tampil).trim() === 'Tayang'
    ).length;

    document.getElementById('statJumlahKelas').textContent = selectedKelas === 'ALL' ? classes.length : 1;
    const kelasSubEl = document.getElementById('statKelasSub');
    if (kelasSubEl) {
      kelasSubEl.textContent = selectedKelas === 'ALL'
        ? 'Rombongan belajar aktif'
        : `Filter aktif: Kelas ${selectedKelas}`;
    }

    document.getElementById('statJumlahSiswa').textContent = totalSiswa;
    document.getElementById('statGenderRatio').textContent = `Laki-laki: ${totalL} • Perempuan: ${totalP}`;
    document.getElementById('statKetuntasanTotal').textContent = `${pctTuntas}%`;
    const tuntasSubEl = document.getElementById('statKetuntasanSub');
    if (tuntasSubEl) {
      tuntasSubEl.textContent = `${tuntasCount} dari ${totalSiswa} siswa tuntas (${scopeLabel})`;
    }
    document.getElementById('statApresiasiAktif').textContent = tayangAwards;

    // Update badge cakupan pada tiap kartu grafik
    const setTxt = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    setTxt('badgeChartKelas', selectedKelas === 'ALL' ? 'Semua Kelas' : `Sorotan: ${selectedKelas}`);
    setTxt('badgeChartDistribusi', scopeLabel);
    setTxt('badgeChartMateri', scopeLabel);
    setTxt('badgeChartPredikat', scopeLabel);
    setTxt('dashTop5ParalelTitle', selectedKelas === 'ALL' ? 'Top 5 Murid Terbaik (Paralel)' : `Top 5 Murid Terbaik (${selectedKelas})`);
    setTxt('badgeTop5Paralel', selectedKelas === 'ALL' ? 'Nilai Akhir' : `Rank Kelas`);

    // Top 5 Murid Terbaik (mengikuti filter kelas jika dipilih)
    const top5List = [...filteredRows]
      .sort((a, b) => (selectedKelas === 'ALL' ? a.rankParalel - b.rankParalel : a.rankKelas - b.rankKelas))
      .slice(0, 5);

    const top5El = document.getElementById('dashTop5Paralel');
    if (top5El) {
      if (top5List.length === 0) {
        top5El.innerHTML = '<li class="mini-rank-row text-muted">Belum ada data siswa.</li>';
      } else {
        top5El.innerHTML = top5List.map(s => {
          const rankNum = selectedKelas === 'ALL' ? s.rankParalel : s.rankKelas;
          return `
            <li class="mini-rank-row">
              <div>
                <span class="badge badge-success" style="margin-right: 8px;">#${rankNum}</span>
                <strong>${esc(s.nama)}</strong>
                <span class="text-secondary" style="font-size: 11.5px; margin-left: 6px;">(${esc(s.kelas)})</span>
              </div>
              <span class="mono text-accent" style="font-weight: 800;">${s.nilaiAkhir}</span>
            </li>
          `;
        }).join('');
      }
    }

    // Dropdown Materi untuk Top 5 Murid per Materi
    const matSel = document.getElementById('dashMateriSelect');
    if (matSel) {
      const prevIdx = matSel.value;
      matSel.innerHTML = semMateri.map((m, idx) => {
        const meta = parseMateriMeta(m.nama_materi);
        return `<option value="${idx}">${esc(m.kode_materi)} - ${esc(meta.nama)}</option>`;
      }).join('');
      if (prevIdx !== '' && Number(prevIdx) < semMateri.length) matSel.value = prevIdx;
    }

    // Dropdown Filter untuk Top 5 Peringkat Kelas (Paralel vs per Materi)
    const kelasModeSel = document.getElementById('dashTop5KelasMode');
    if (kelasModeSel) {
      const prevMode = kelasModeSel.value || 'paralel';
      kelasModeSel.innerHTML =
        '<option value="paralel">Paralel (Rata-rata Nilai Akhir)</option>' +
        semMateri.map((m, idx) => {
          const meta = parseMateriMeta(m.nama_materi);
          return `<option value="materi_${idx}">Materi ${esc(m.kode_materi)} - ${esc(meta.nama)}</option>`;
        }).join('');
      const validValues = Array.from(kelasModeSel.options).map(o => o.value);
      kelasModeSel.value = validValues.includes(prevMode) ? prevMode : 'paralel';
    }

    renderDashboardTop5Kelas();
    renderDashboardTop5Materi();
    renderDashboardCharts();
  }

  function renderDashboardTop5Kelas() {
    const sem = APP.adminSem;
    const mode = document.getElementById('dashTop5KelasMode')?.value || 'paralel';
    const gridEl = document.getElementById('dashTop5KelasGrid');
    const subEl = document.getElementById('dashTop5KelasSub');
    if (!gridEl) return;

    const { classStats, semMateri } = computeClassRankingStats(sem);
    if (classStats.length === 0) {
      gridEl.innerHTML = '<div class="text-muted" style="grid-column: 1 / -1; text-align: center; padding: 18px;">Belum ada data kelas.</div>';
      return;
    }

    const isMateri = mode.startsWith('materi_');
    const matIdx = isMateri ? Number(mode.replace('materi_', '')) || 0 : 0;

    if (subEl) {
      if (isMateri && semMateri[matIdx]) {
        const meta = parseMateriMeta(semMateri[matIdx].nama_materi);
        subEl.textContent = `Peringkat 5 kelas terbaik pada ${semMateri[matIdx].kode_materi} (${meta.nama}).`;
      } else {
        subEl.textContent = 'Peringkat 5 kelas terbaik berdasarkan rata-rata nilai akhir paralel.';
      }
    }

    const sorted = [...classStats].sort((a, b) => {
      if (isMateri) return a.rankMateri[matIdx] - b.rankMateri[matIdx] || b.pctTuntasMateri[matIdx] - a.pctTuntasMateri[matIdx];
      return a.rankParalel - b.rankParalel || b.pctTuntas - a.pctTuntas;
    }).slice(0, 5);

    gridEl.innerHTML = sorted.map(c => {
      const rank = isMateri ? c.rankMateri[matIdx] : c.rankParalel;
      const score = isMateri ? c.mAvgScores[matIdx] : c.avgAkhir;
      const pct = isMateri ? c.pctTuntasMateri[matIdx] : c.pctTuntas;
      const badgeCls = rank === 1 ? 'badge-success' : (rank <= 3 ? 'badge-warning' : 'badge-info');

      return `
        <div class="top5-kelas-item ${rank === 1 ? 'is-top1' : ''}">
          <div class="top5-kelas-head">
            <span class="top5-kelas-name">Kelas ${esc(c.kelas)}</span>
            <span class="badge ${badgeCls}">#${rank}</span>
          </div>
          <div>
            <div class="top5-kelas-score">${score}</div>
            <div class="text-muted" style="font-size: 11px;">Rata-rata ${isMateri ? esc(semMateri[matIdx]?.kode_materi || 'Materi') : 'Nilai Akhir'}</div>
          </div>
          <div class="top5-kelas-meta">
            <span>${c.jumlahSiswa} siswa</span>
            <span class="mono text-accent" style="font-weight: 700;">Tuntas ${pct}%</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderDashboardTop5Materi() {
    const sem = APP.adminSem;
    const matIdx = Number(document.getElementById('dashMateriSelect')?.value) || 0;
    const selectedKelas = document.getElementById('dashKelasFilter')?.value || 'ALL';
    const { rows } = computeAdminStats(sem);

    const filtered = selectedKelas === 'ALL'
      ? rows
      : rows.filter(r => r.kelas === selectedKelas);

    const sorted = [...filtered].sort((a, b) => (b.mScores[matIdx] || 0) - (a.mScores[matIdx] || 0));
    const top5 = sorted.slice(0, 5);
    const listEl = document.getElementById('dashTop5Materi');
    if (!listEl) return;

    if (top5.length === 0) {
      listEl.innerHTML = '<li class="mini-rank-row text-muted">Belum ada data nilai materi.</li>';
      return;
    }

    listEl.innerHTML = top5.map((s, idx) => {
      const rankDisplay = selectedKelas === 'ALL' ? s.rankMateri[matIdx] : (idx + 1);
      return `
        <li class="mini-rank-row">
          <div>
            <span class="badge badge-info" style="margin-right: 8px;">#${rankDisplay}</span>
            <strong>${esc(s.nama)}</strong>
            <span class="text-secondary" style="font-size: 11.5px; margin-left: 6px;">(${esc(s.kelas)})</span>
          </div>
          <span class="mono text-accent" style="font-weight: 800;">${s.mScores[matIdx] ?? 0}</span>
        </li>
      `;
    }).join('');
  }

  function renderDashboardCharts() {
    const sem = APP.adminSem;
    const selectedKelas = document.getElementById('dashKelasFilter')?.value || 'ALL';
    const { rows, semMateri } = computeAdminStats(sem);
    const { classStats } = computeClassRankingStats(sem);
    const filteredRows = selectedKelas === 'ALL'
      ? rows
      : rows.filter(r => r.kelas === selectedKelas);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const textColor = isLight ? '#49545E' : '#A6B0B9';
    const gridColor = isLight ? 'rgba(18, 22, 25, 0.08)' : 'rgba(242, 242, 242, 0.08)';

    const destroyCanvas = (canvasId, key) => {
      const canvas = document.getElementById(canvasId);
      if (canvas && typeof Chart !== 'undefined' && Chart.getChart(canvas)) {
        Chart.getChart(canvas).destroy();
      }
      if (APP.charts[key]) {
        try { APP.charts[key].destroy(); } catch (e) {}
        APP.charts[key] = null;
      }
      return canvas;
    };

    // 1. Grafik Batang: Persentase Ketuntasan per Kelas (%)
    const cKelas = destroyCanvas('chartKetuntasanKelas', 'kelas');
    if (cKelas) {
      const labels = classStats.map(c => c.kelas);
      const values = classStats.map(c => c.pctTuntas);
      const bgColors = classStats.map(c => {
        if (selectedKelas === 'ALL' || c.kelas === selectedKelas) return 'rgba(0, 166, 80, 0.85)';
        return isLight ? 'rgba(148, 163, 184, 0.35)' : 'rgba(148, 163, 184, 0.22)';
      });

      APP.charts.kelas = new Chart(cKelas, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Ketuntasan (%)',
            data: values,
            backgroundColor: bgColors,
            borderColor: classStats.map(c => (selectedKelas === 'ALL' || c.kelas === selectedKelas) ? '#00A650' : 'transparent'),
            borderWidth: 1,
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: textColor, callback: v => v + '%' }, grid: { color: gridColor } },
            x: { ticks: { color: textColor }, grid: { display: false } }
          }
        }
      });
    }

    // 2. Grafik Lingkaran: Distribusi Ketuntasan (mengikuti filter kelas)
    const cDist = destroyCanvas('chartDistribusiKetuntasan', 'ketuntasanPie');
    if (cDist) {
      const tuntas = filteredRows.filter(r => r.tuntas).length;
      const belum = Math.max(0, filteredRows.length - tuntas);

      APP.charts.ketuntasanPie = new Chart(cDist, {
        type: 'doughnut',
        data: {
          labels: [`Tuntas (${tuntas})`, `Belum Tuntas (${belum})`],
          datasets: [{
            data: [tuntas, belum],
            backgroundColor: ['#00A650', '#F87171'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, padding: 14, usePointStyle: true } }
          }
        }
      });
    }

    // 3. Grafik Batang: Persentase Ketuntasan per Materi (%) (mengikuti filter kelas)
    const cMat = destroyCanvas('chartKetuntasanMateri', 'materi');
    if (cMat) {
      const labels = semMateri.map(m => m.kode_materi);
      const values = semMateri.map((m, idx) => {
        const kkm = Number(m.kkm) || 75;
        const tCount = filteredRows.filter(r => Number(r.mScores?.[idx] ?? 0) >= kkm).length;
        return filteredRows.length ? Math.round((tCount / filteredRows.length) * 100) : 0;
      });

      APP.charts.materi = new Chart(cMat, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Tuntas KKM (%)',
            data: values,
            backgroundColor: ['#38BDF8', '#00A650', '#FBBF24', '#C084FC'],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: textColor, callback: v => v + '%' }, grid: { color: gridColor } },
            x: { ticks: { color: textColor }, grid: { display: false } }
          }
        }
      });
    }

    // 4. Grafik Lingkaran: Proporsi Kategori Nilai Akhir (mengikuti filter kelas)
    const cPred = destroyCanvas('chartDistribusiPredikat', 'predikatPie');
    if (cPred) {
      const th = getPredikatThresholdsSafe();
      let sb = 0, b = 0, c = 0, pb = 0;
      filteredRows.forEach(r => {
        const sc = Number(r.nilaiAkhir) || 0;
        if (sc >= th.sangatBaik) sb++;
        else if (sc >= th.baik) b++;
        else if (sc >= th.cukup) c++;
        else pb++;
      });

      APP.charts.predikatPie = new Chart(cPred, {
        type: 'doughnut',
        data: {
          labels: [
            `Sangat Baik ≥${th.sangatBaik} (${sb})`,
            `Baik ≥${th.baik} (${b})`,
            `Cukup ≥${th.cukup} (${c})`,
            `Perlu Bimbingan <${th.cukup} (${pb})`
          ],
          datasets: [{
            data: [sb, b, c, pb],
            backgroundColor: ['#00A650', '#38BDF8', '#FBBF24', '#F87171'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, padding: 12, usePointStyle: true, font: { size: 11 } } }
          }
        }
      });
    }
  }

  /* ==========================================================================
     8. MENU 2: DATA MURID
     ========================================================================== */
  function renderMuridTable() {
    const query = (document.getElementById('muridSearchInput')?.value || '').toLowerCase().trim();
    const klsFilter = document.getElementById('muridKelasFilter')?.value || 'ALL';

    let list = (APP.adminData.murid || []).filter(m => {
      const okKls = klsFilter === 'ALL' || String(m.kelas).trim() === klsFilter;
      const okQ = !query ||
        String(m.nisn || '').toLowerCase().includes(query) ||
        String(m.nis || '').toLowerCase().includes(query) ||
        String(m.nama || '').toLowerCase().includes(query);
      return okKls && okQ;
    });

    const { sortBy, sortDir } = APP.tables.murid;
    list.sort((a, b) => {
      if (sortBy === 'id') {
        return sortDir === 'asc' ? (Number(a.id) - Number(b.id)) : (Number(b.id) - Number(a.id));
      }
      const va = String(a[sortBy] || '').toLowerCase();
      const vb = String(b[sortBy] || '').toLowerCase();
      return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    });

    const pg = paginateList(list, 'murid');
    document.getElementById('muridPageInfo').textContent =
      `Menampilkan ${pg.start} sampai ${pg.end} dari ${pg.total} murid (Halaman ${pg.page} dari ${pg.totalPages})`;
    document.getElementById('btnMuridPrev').disabled = pg.page <= 1;
    document.getElementById('btnMuridNext').disabled = pg.page >= pg.totalPages;

    const tbody = document.getElementById('muridTableBody');
    if (pg.items.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 28px; color: var(--text-muted);">Belum ada data murid ditemukan.</td></tr>';
      return;
    }

    tbody.innerHTML = pg.items.map(m => `
      <tr>
        <td class="mono">${esc(m.id)}</td>
        <td class="mono">${esc(m.nisn)}</td>
        <td class="mono"><strong>${esc(m.nis)}</strong></td>
        <td><strong>${esc(m.nama)}</strong></td>
        <td><span class="badge ${String(m.jenis_kelamin).toUpperCase() === 'P' ? 'badge-purple' : 'badge-info'}">${esc(m.jenis_kelamin)}</span></td>
        <td><span class="badge badge-success">${esc(m.kelas)}</span></td>
        <td style="text-align: right; white-space: nowrap;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="openMuridModal(${Number(m.id)})">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="handleDeleteMurid(${Number(m.id)}, '${esc(m.nama)}')">Hapus</button>
        </td>
      </tr>
    `).join('');
  }

  function openMuridModal(id = null) {
    document.getElementById('muridForm')?.reset();
    if (id) {
      const m = (APP.adminData.murid || []).find(item => Number(item.id) === Number(id));
      if (!m) return;
      document.getElementById('muridModalTitle').textContent = 'Edit Data Murid';
      document.getElementById('muridInputId').value = m.id;
      document.getElementById('muridInputNisn').value = m.nisn || '';
      document.getElementById('muridInputNis').value = m.nis || '';
      document.getElementById('muridInputNama').value = m.nama || '';
      document.getElementById('muridInputJk').value = String(m.jenis_kelamin).toUpperCase() === 'P' ? 'P' : 'L';
      document.getElementById('muridInputKelas').value = m.kelas || '';
    } else {
      document.getElementById('muridModalTitle').textContent = 'Tambah Data Murid';
      document.getElementById('muridInputId').value = '';
    }
    openModal('muridModal');
  }

  async function handleSaveMurid(e) {
    e.preventDefault();
    const payload = {
      id: document.getElementById('muridInputId').value || null,
      nisn: document.getElementById('muridInputNisn').value.trim(),
      nis: document.getElementById('muridInputNis').value.trim(),
      nama: document.getElementById('muridInputNama').value.trim(),
      jenis_kelamin: document.getElementById('muridInputJk').value,
      kelas: document.getElementById('muridInputKelas').value.trim()
    };

    showLoading('Menyimpan data murid...');
    try {
      const res = await callServer('saveMurid', APP.adminToken, payload);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan murid.', true);
        return;
      }
      APP.adminData.murid = res.murid;
      closeModal('muridModal');
      populateAllAdminClassDropdowns();
      renderMuridTable();
      showToast(res.message);
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleDeleteMurid(id, nama) {
    if (!confirm(`Hapus data murid "${nama}"?`)) return;
    showLoading('Menghapus data murid...');
    try {
      const res = await callServer('deleteMurid', APP.adminToken, id);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menghapus murid.', true);
        return;
      }
      APP.adminData.murid = res.murid;
      populateAllAdminClassDropdowns();
      renderMuridTable();
      showToast(res.message);
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  function downloadTemplateExcel() {
    if (typeof XLSX === 'undefined') {
      showToast('Library Excel (XLSX) belum termuat. Muat ulang halaman.', true);
      return;
    }
    const sample = [
      { NISN: '0081234561', NIS: '2026001', Nama: 'Budi Santoso', Jenis_Kelamin: 'L', Kelas: 'X-1' },
      { NISN: '0081234562', NIS: '2026002', Nama: 'Siti Aisyah', Jenis_Kelamin: 'P', Kelas: 'X-1' }
    ];
    const ws = XLSX.utils.json_to_sheet(sample);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template_Murid');
    XLSX.writeFile(wb, 'Template_Upload_Murid_INFORIA.xlsx');
    showToast('Template Excel berhasil diunduh.');
  }

  function handleImportExcel() {
    if (typeof XLSX === 'undefined') {
      showToast('Library Excel (XLSX) belum termuat. Muat ulang halaman.', true);
      return;
    }
    const fileInput = document.getElementById('importExcelInput');
    const file = fileInput.files[0];
    if (!file) {
      showToast('Pilih file Excel terlebih dahulu.', true);
      return;
    }

    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const data = new Uint8Array(ev.target.result);
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rawRows = XLSX.utils.sheet_to_json(ws);

        const formatted = rawRows.map(r => ({
          nisn: String(r.NISN || r.nisn || '').trim(),
          nis: normalizeNis(r.NIS || r.nis || ''),
          nama: String(r.Nama || r.nama || r.NAMA || '').trim(),
          jenis_kelamin: String(r.Jenis_Kelamin || r.jenis_kelamin || r.JK || r.jk || 'L').trim(),
          kelas: String(r.Kelas || r.kelas || r.KELAS || '').trim()
        })).filter(r => r.nis && r.nama);

        if (formatted.length === 0) {
          showToast('Tidak ada baris valid. Pastikan header: NISN, NIS, Nama, Jenis_Kelamin, Kelas.', true);
          return;
        }

        showLoading(`Mengunggah ${formatted.length} data murid...`);
        const res = await callServer('importMuridBatch', APP.adminToken, formatted);
        if (handleUnauthorized(res)) return;
        if (!res || !res.success) {
          showToast(res ? res.message : 'Gagal impor Excel.', true);
          return;
        }

        APP.adminData.murid = res.murid;
        fileInput.value = '';
        closeModal('importModal');
        populateAllAdminClassDropdowns();
        renderMuridTable();
        showToast(res.message);
      } catch (err) {
        showToast('Gagal membaca file Excel: ' + err.message, true);
      } finally {
        hideLoading();
      }
    };
    reader.readAsArrayBuffer(file);
  }

  /* ==========================================================================
     9. MENU 3: RANDOM TEAM GENERATOR
     ========================================================================== */
  function resetTeamResultPlaceholder() {
    const kelas = document.getElementById('teamKelasSelect')?.value || '';
    const grid = document.getElementById('teamResultGrid');
    if (!grid) return;
    grid.innerHTML = `
      <div class="card text-muted" style="grid-column: 1 / -1; text-align: center; padding: 32px;">
        ${kelas
          ? `Daftar siswa kelas <strong>${esc(kelas)}</strong> siap. Klik <strong>Acak Kelompok</strong> untuk menyusun tim.`
          : 'Pilih kelas terlebih dahulu untuk menampilkan daftar siswa, lalu klik <strong>Acak Kelompok</strong>.'}
      </div>
    `;
  }

  function renderTeamRoster() {
    const kelas = document.getElementById('teamKelasSelect')?.value || '';
    const card = document.getElementById('teamRosterCard');
    if (!card) return;

    if (!kelas) {
      card.classList.add('hidden');
      return;
    }

    card.classList.remove('hidden');
    const query = (document.getElementById('teamRosterSearch')?.value || '').toLowerCase().trim();
    const allInClass = (APP.adminData.murid || [])
      .filter(m => String(m.kelas).trim() === kelas)
      .sort((a, b) => String(a.nama || '').localeCompare(String(b.nama || '')));

    const activeAll = allInClass.filter(m => !APP.teamExcludedNis.has(normalizeNis(m.nis)));
    const excludedAll = allInClass.filter(m => APP.teamExcludedNis.has(normalizeNis(m.nis)));

    const activeFiltered = activeAll.filter(m =>
      !query ||
      String(m.nama || '').toLowerCase().includes(query) ||
      String(m.nis || '').toLowerCase().includes(query)
    );

    const activeL = activeAll.filter(m => String(m.jenis_kelamin).toUpperCase() !== 'P').length;
    const activeP = activeAll.length - activeL;

    document.getElementById('teamRosterTitle').textContent = `Daftar Peserta Kelas ${kelas}`;
    document.getElementById('teamRosterCountBadge').textContent =
      `${activeAll.length} dari ${allInClass.length} hadir (L:${activeL} P:${activeP})`;
    document.getElementById('btnResetTeamRoster')?.classList.toggle('hidden', excludedAll.length === 0);

    const rosterGrid = document.getElementById('teamRosterGrid');
    if (allInClass.length === 0) {
      rosterGrid.innerHTML = '<div class="text-muted" style="grid-column: 1 / -1; padding: 14px;">Belum ada data siswa di kelas ini.</div>';
    } else if (activeFiltered.length === 0) {
      rosterGrid.innerHTML = '<div class="text-muted" style="grid-column: 1 / -1; padding: 14px;">Tidak ada siswa aktif yang cocok dengan pencarian.</div>';
    } else {
      rosterGrid.innerHTML = activeFiltered.map(m => {
        const nis = normalizeNis(m.nis);
        const isP = String(m.jenis_kelamin).toUpperCase() === 'P';
        return `
          <div class="roster-chip">
            <div class="roster-chip-info">
              <span class="badge ${isP ? 'badge-purple' : 'badge-info'}" style="padding: 2px 6px; font-size: 10px;">${esc(m.jenis_kelamin || 'L')}</span>
              <span class="roster-chip-name" title="${esc(m.nama)}">${esc(m.nama)}</span>
            </div>
            <button type="button" class="roster-chip-remove" title="Keluarkan dari daftar acak (tidak masuk)" aria-label="Keluarkan ${esc(m.nama)}" onclick="excludeTeamStudent('${esc(nis)}')">
              <svg class="icon-svg" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        `;
      }).join('');
    }

    const excludedTray = document.getElementById('teamExcludedTray');
    const excludedList = document.getElementById('teamExcludedList');
    document.getElementById('teamExcludedCount').textContent = excludedAll.length;
    excludedTray.classList.toggle('hidden', excludedAll.length === 0);

    excludedList.innerHTML = excludedAll.map(m => {
      const nis = normalizeNis(m.nis);
      return `
        <button type="button" class="roster-excluded-pill" title="Klik untuk mengembalikan ke daftar acak" onclick="restoreTeamStudent('${esc(nis)}')">
          <span>${esc(m.nama)}</span>
          <svg class="icon-svg" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
        </button>
      `;
    }).join('');
  }

  function excludeTeamStudent(nis) {
    APP.teamExcludedNis.add(normalizeNis(nis));
    renderTeamRoster();
  }

  function restoreTeamStudent(nis) {
    APP.teamExcludedNis.delete(normalizeNis(nis));
    renderTeamRoster();
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function handleGenerateRandomTeam() {
    const kelas = document.getElementById('teamKelasSelect')?.value || '';
    const mode = document.getElementById('teamSplitMode')?.value || 'by_teams';
    const countVal = Math.max(1, Number(document.getElementById('teamCountValue')?.value) || 4);
    const balanceGender = Boolean(document.getElementById('teamBalanceGender')?.checked);

    if (!kelas) {
      showToast('Pilih kelas terlebih dahulu.', true);
      return;
    }

    const members = (APP.adminData.murid || [])
      .filter(m => String(m.kelas).trim() === kelas)
      .filter(m => !APP.teamExcludedNis.has(normalizeNis(m.nis)));

    if (members.length === 0) {
      showToast('Tidak ada siswa aktif di daftar peserta untuk diacak.', true);
      return;
    }

    const totalTeams = mode === 'by_teams'
      ? Math.min(countVal, members.length)
      : Math.max(1, Math.ceil(members.length / countVal));

    let ordered = [];
    if (balanceGender) {
      const males = shuffleArray(members.filter(m => String(m.jenis_kelamin).toUpperCase() !== 'P'));
      const females = shuffleArray(members.filter(m => String(m.jenis_kelamin).toUpperCase() === 'P'));
      ordered = [...males, ...females];
    } else {
      ordered = shuffleArray(members);
    }

    const teams = Array.from({ length: totalTeams }, (_, idx) => ({
      name: `Kelompok ${idx + 1}`,
      members: []
    }));

    ordered.forEach((student, idx) => {
      teams[idx % totalTeams].members.push(student);
    });

    const grid = document.getElementById('teamResultGrid');
    grid.innerHTML = teams.map(team => {
      const cntL = team.members.filter(m => String(m.jenis_kelamin).toUpperCase() !== 'P').length;
      const cntP = team.members.length - cntL;
      return `
        <div class="team-card">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <strong style="display: inline-flex; align-items: center; gap: 7px;">
              <span class="text-accent" style="display: inline-flex;">${UI_ICONS.siswa}</span>
              <span>${team.name}</span>
            </strong>
            <span class="badge badge-success">${team.members.length} siswa (L:${cntL} P:${cntP})</span>
          </div>
          <ul class="team-member-list">
            ${team.members.map((m, i) => `
              <li class="team-member-item">
                <span>${i + 1}. ${esc(m.nama)}</span>
                <span class="badge ${String(m.jenis_kelamin).toUpperCase() === 'P' ? 'badge-purple' : 'badge-info'}">${esc(m.jenis_kelamin)}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }).join('');
  }

  /* ==========================================================================
     10. MENU 4: INPUT NILAI SPREADSHEET, KETERANGAN TUGAS, & IMPORT EXCEL (NIS)
     ========================================================================== */
  function markUnsaved(nis) {
    APP.unsavedChanges = true;
    if (nis) APP.dirtyNisSet.add(normalizeNis(nis));
    document.getElementById('unsavedIndicator')?.classList.remove('hidden');
  }

  function resetUnsavedFlag() {
    APP.unsavedChanges = false;
    APP.dirtyNisSet.clear();
    document.getElementById('unsavedIndicator')?.classList.add('hidden');
  }

  function renderNilaiView() {
    renderMateriConfigBar();
    renderNilaiTable();
  }

  function renderMateriConfigBar() {
    const sem = APP.adminSem;
    const offset = sem === 1 ? 0 : 4;
    const semMateri = getActiveSemesterMateri(sem);
    const titleEl = document.getElementById('materiConfigTitle');
    if (titleEl) {
      titleEl.textContent = `Pengaturan Nama Materi, KKM, dan Keterangan Misi/Quiz (Semester ${sem})`;
    }

    const grid = document.getElementById('materiConfigGrid');
    if (!grid) return;
    grid.innerHTML = semMateri.map((m, idx) => {
      const numIdx = idx + 1 + offset;
      const meta = parseMateriMeta(m.nama_materi);
      return `
        <div class="materi-config-item">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="badge badge-info">${esc(m.kode_materi)}</span>
            <label style="font-size: 11px; color: var(--text-secondary);">
              KKM:
              <input type="number" class="form-control form-control-sm mono materi-kkm-input"
                data-kode="${esc(m.kode_materi)}" value="${Number(m.kkm) || 75}" min="0" max="100"
                style="width: 58px; display: inline-block; padding: 3px 5px; margin-left: 4px;">
            </label>
          </div>
          <input type="text" class="form-control form-control-sm materi-nama-input"
            data-kode="${esc(m.kode_materi)}" value="${esc(meta.nama)}" placeholder="Nama Materi ${numIdx}">

          <div class="materi-desc-stack">
            <div class="materi-desc-row">
              <label>Ket. Misi ${numIdx} (Tampil di Portal)</label>
              <input type="text" class="form-control form-control-sm materi-misi-desc-input"
                data-kode="${esc(m.kode_materi)}" value="${esc(meta.misiDesc)}"
                placeholder="Misal: Buku paket hal. 15">
            </div>
            <div class="materi-desc-row">
              <label>Ket. Quiz ${numIdx} (Tampil di Portal)</label>
              <input type="text" class="form-control form-control-sm materi-quiz-desc-input"
                data-kode="${esc(m.kode_materi)}" value="${esc(meta.quizDesc)}"
                placeholder="Misal: Quizizz Bab ${numIdx}">
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  async function handleSaveConfigMateri() {
    const updatedMateri = (APP.adminData.materi || []).map(m => Object.assign({}, m));

    document.querySelectorAll('.materi-nama-input').forEach(inp => {
      const kode = inp.getAttribute('data-kode');
      const target = updatedMateri.find(m => m.kode_materi === kode);
      if (!target) return;

      const misiInp = document.querySelector(`.materi-misi-desc-input[data-kode="${kode}"]`);
      const quizInp = document.querySelector(`.materi-quiz-desc-input[data-kode="${kode}"]`);
      const baseNama = inp.value.trim() || parseMateriMeta(target.nama_materi).nama;
      const misiDesc = misiInp ? misiInp.value.trim() : '';
      const quizDesc = quizInp ? quizInp.value.trim() : '';

      target.nama_materi = buildMateriMeta(baseNama, misiDesc, quizDesc);
    });

    document.querySelectorAll('.materi-kkm-input').forEach(inp => {
      const kode = inp.getAttribute('data-kode');
      const target = updatedMateri.find(m => m.kode_materi === kode);
      if (target) target.kkm = Number(inp.value) || 75;
    });

    showLoading('Menyimpan nama materi, KKM, dan keterangan tugas...');
    try {
      const res = await callServer('saveConfigMateri', APP.adminToken, updatedMateri);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan materi.', true);
        return;
      }
      APP.adminData.materi = res.materi;
      renderNilaiView();
      showToast('Materi, KKM, dan keterangan Misi/Quiz berhasil disimpan.');
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  function getValidNilaiFieldsForSemester(sem = APP.adminSem) {
    const offset = Number(sem) === 1 ? 0 : 4;
    const fields = [];
    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      fields.push('misi_' + idx, 'quiz_' + idx);
    }
    fields.push('active');
    return fields;
  }

  function downloadTemplateNilaiExcel() {
    if (typeof XLSX === 'undefined') {
      showToast('Library Excel (XLSX) belum termuat. Muat ulang halaman.', true);
      return;
    }

    const sem = APP.adminSem;
    const offset = sem === 1 ? 0 : 4;
    const selectedKelas = document.getElementById('nilaiKelasSelect')?.value || '';
    const nilaiMap = getNilaiMap(sem);

    let students = (APP.adminData.murid || []).filter(m =>
      !selectedKelas || String(m.kelas).trim() === selectedKelas
    );
    students.sort((a, b) =>
      String(a.kelas || '').localeCompare(String(b.kelas || '')) ||
      String(a.nama || '').localeCompare(String(b.nama || ''))
    );

    const rows = students.length > 0
      ? students.map(m => {
          const nis = normalizeNis(m.nis);
          const existing = nilaiMap[nis] || {};
          const obj = { NIS: nis, Nama: m.nama || '', Kelas: m.kelas || '' };
          for (let i = 1; i <= 4; i++) {
            const idx = i + offset;
            obj['Misi_' + idx] = existing['misi_' + idx] !== undefined ? existing['misi_' + idx] : '';
            obj['Quiz_' + idx] = existing['quiz_' + idx] !== undefined ? existing['quiz_' + idx] : '';
          }
          obj.Active = existing.active !== undefined ? existing.active : '';
          return obj;
        })
      : [{
          NIS: '2026001',
          Nama: 'Contoh Siswa',
          Kelas: 'X-1',
          ['Misi_' + (1 + offset)]: 85,
          ['Quiz_' + (1 + offset)]: 88,
          ['Misi_' + (2 + offset)]: '',
          ['Quiz_' + (2 + offset)]: '',
          ['Misi_' + (3 + offset)]: '',
          ['Quiz_' + (3 + offset)]: '',
          ['Misi_' + (4 + offset)]: '',
          ['Quiz_' + (4 + offset)]: '',
          Active: 5
        }];

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Nilai_Smt${sem}`);
    const klsLabel = selectedKelas ? selectedKelas.replace(/[^a-zA-Z0-9_-]/g, '') : 'Semua_Kelas';
    XLSX.writeFile(wb, `Template_Nilai_Smt${sem}_${klsLabel}.xlsx`);
    showToast(`Template Excel Nilai Semester ${sem} (${selectedKelas || 'Semua Kelas'}) berhasil diunduh.`);
  }

  function openImportNilaiModal() {
    const sem = APP.adminSem;
    const offset = sem === 1 ? 0 : 4;
    const colList = [];
    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      colList.push(`Misi_${idx}`, `Quiz_${idx}`);
    }
    colList.push('Active');

    document.getElementById('inforiaImpSemInfo').textContent =
      `Semester aktif: Semester ${sem} (Materi ${1 + offset} sampai ${4 + offset})`;
    document.getElementById('inforiaImpHeadersHint').textContent = `NIS, ${colList.join(', ')}`;
    document.getElementById('inforiaImpFileInput').value = '';
    document.getElementById('inforiaImpOverwriteEmpty').checked = false;
    document.getElementById('inforiaImpPreviewBox').classList.add('hidden');
    document.getElementById('inforiaBtnApplyImportNilai').disabled = true;
    APP.nilaiImportBuffer = null;

    openModal('inforiaImportNilaiModal');
  }

  function normalizeExcelNilaiHeader(rawHeader) {
    const clean = String(rawHeader || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

    if (clean === 'nis' || clean === 'no_induk' || clean === 'nomor_induk' || clean === 'no_induk_siswa') {
      return 'nis';
    }
    if (clean === 'active' || clean === 'aktif' || clean === 'keaktifan' || clean === 'nilai_active' || clean === 'nilai_aktif') {
      return 'active';
    }

    const misiMatch = clean.match(/^(?:misi|m)_?(\d+)$/);
    if (misiMatch) return 'misi_' + Number(misiMatch[1]);

    const quizMatch = clean.match(/^(?:quiz|kuis|q)_?(\d+)$/);
    if (quizMatch) return 'quiz_' + Number(quizMatch[1]);

    return null;
  }

  function formatImportedCellValue(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'number') {
      return isNaN(val) ? '' : String(Math.round(val * 100) / 100);
    }
    const str = String(val).trim();
    if (!str) return '';
    if (/^\d+,\d+$/.test(str)) return str.replace(',', '.');
    return str;
  }

  function handlePreviewImportNilaiFile() {
    if (typeof XLSX === 'undefined') {
      showToast('Library Excel (XLSX) belum termuat. Muat ulang halaman.', true);
      return;
    }

    const fileInput = document.getElementById('inforiaImpFileInput');
    const file = fileInput?.files?.[0];
    const previewBox = document.getElementById('inforiaImpPreviewBox');
    const btnApply = document.getElementById('inforiaBtnApplyImportNilai');

    if (!file) {
      previewBox?.classList.add('hidden');
      if (btnApply) btnApply.disabled = true;
      APP.nilaiImportBuffer = null;
      return;
    }

    const sem = APP.adminSem;
    const validFields = new Set(getValidNilaiFieldsForSemester(sem));
    const overwriteEmpty = Boolean(document.getElementById('inforiaImpOverwriteEmpty')?.checked);

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = new Uint8Array(ev.target.result);
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const matrix = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });

        if (!matrix || matrix.length < 2) {
          showToast('File Excel kosong atau tidak memiliki baris data.', true);
          previewBox.classList.add('hidden');
          btnApply.disabled = true;
          return;
        }

        let headerRowIdx = -1;
        let nisColIdx = -1;
        for (let r = 0; r < Math.min(10, matrix.length); r++) {
          const rowArr = matrix[r] || [];
          for (let c = 0; c < rowArr.length; c++) {
            if (normalizeExcelNilaiHeader(rowArr[c]) === 'nis') {
              headerRowIdx = r;
              nisColIdx = c;
              break;
            }
          }
          if (headerRowIdx !== -1) break;
        }

        if (headerRowIdx === -1 || nisColIdx === -1) {
          showToast('Kolom "NIS" tidak ditemukan di file Excel. Pastikan ada header NIS.', true);
          previewBox.classList.add('hidden');
          btnApply.disabled = true;
          return;
        }

        const headerRow = matrix[headerRowIdx];
        const colFieldMap = {};
        const detectedAppFields = [];

        headerRow.forEach((cellVal, colIdx) => {
          if (colIdx === nisColIdx) return;
          const norm = normalizeExcelNilaiHeader(cellVal);
          if (norm && validFields.has(norm)) {
            colFieldMap[colIdx] = norm;
            if (!detectedAppFields.includes(norm)) detectedAppFields.push(norm);
          }
        });

        if (detectedAppFields.length === 0 && sem === 2) {
          headerRow.forEach((cellVal, colIdx) => {
            if (colIdx === nisColIdx) return;
            const norm = normalizeExcelNilaiHeader(cellVal);
            if (!norm) return;
            const m = norm.match(/^(misi|quiz)_([1-4])$/);
            if (m) {
              const mapped = `${m[1]}_${Number(m[2]) + 4}`;
              if (validFields.has(mapped)) {
                colFieldMap[colIdx] = mapped;
                if (!detectedAppFields.includes(mapped)) detectedAppFields.push(mapped);
              }
            }
          });
        }

        if (detectedAppFields.length === 0) {
          const offset = sem === 1 ? 0 : 4;
          showToast(`Tidak ada kolom nilai Semester ${sem} ditemukan (misal: Misi_${1 + offset}, Quiz_${1 + offset}, Active).`, true);
          previewBox.classList.add('hidden');
          btnApply.disabled = true;
          return;
        }

        const muridByNis = new Map();
        const muridByTrimmedZero = new Map();
        (APP.adminData.murid || []).forEach(m => {
          const nis = normalizeNis(m.nis);
          if (!nis) return;
          muridByNis.set(nis, m);
          const stripped = nis.replace(/^0+/, '');
          if (stripped) {
            if (!muridByTrimmedZero.has(stripped)) muridByTrimmedZero.set(stripped, m);
            else muridByTrimmedZero.set(stripped, null);
          }
        });

        const matchedEntries = [];
        const skippedNisList = [];
        let dataRowCount = 0;

        for (let r = headerRowIdx + 1; r < matrix.length; r++) {
          const rowArr = matrix[r] || [];
          const rawNis = normalizeNis(rowArr[nisColIdx]);
          if (!rawNis) continue;
          dataRowCount++;

          let student = muridByNis.get(rawNis);
          if (!student) {
            const fallback = muridByTrimmedZero.get(rawNis.replace(/^0+/, ''));
            if (fallback) student = fallback;
          }

          if (!student) {
            skippedNisList.push(rawNis);
            continue;
          }

          const updates = {};
          let filledCount = 0;
          Object.keys(colFieldMap).forEach(cIdxStr => {
            const cIdx = Number(cIdxStr);
            const appField = colFieldMap[cIdxStr];
            const val = formatImportedCellValue(rowArr[cIdx]);
            if (val !== '' || overwriteEmpty) {
              updates[appField] = val;
              filledCount++;
            }
          });

          if (filledCount > 0) {
            matchedEntries.push({
              nis: normalizeNis(student.nis),
              nama: student.nama,
              kelas: student.kelas,
              updates,
              filledCount
            });
          }
        }

        APP.nilaiImportBuffer = {
          sem,
          detectedAppFields,
          matchedEntries,
          skippedNisList
        };

        document.getElementById('inforiaImpStatTotal').textContent = dataRowCount;
        document.getElementById('inforiaImpStatMatched').textContent = matchedEntries.length;
        document.getElementById('inforiaImpStatSkipped').textContent = skippedNisList.length;

        const labelCols = detectedAppFields.map(f => f.replace('_', ' ').toUpperCase()).join(', ');
        document.getElementById('inforiaImpDetectedCols').innerHTML =
          `Kolom terdeteksi untuk Semester ${sem}: <strong class="mono text-accent">${esc(labelCols)}</strong>`;

        const skipNotice = document.getElementById('inforiaImpSkippedNotice');
        if (skippedNisList.length > 0) {
          const sampleSkip = skippedNisList.slice(0, 6).join(', ') + (skippedNisList.length > 6 ? ', ...' : '');
          skipNotice.textContent = `NIS tidak ditemukan di Data Murid (akan dilewati): ${sampleSkip}`;
          skipNotice.classList.remove('hidden');
        } else {
          skipNotice.classList.add('hidden');
        }

        const prevBody = document.getElementById('inforiaImpPreviewBody');
        if (matchedEntries.length === 0) {
          prevBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 16px; color: var(--text-muted);">Tidak ada data nilai valid yang cocok dengan NIS murid.</td></tr>';
        } else {
          prevBody.innerHTML = matchedEntries.slice(0, 12).map(item => {
            const summaryPairs = Object.keys(item.updates)
              .slice(0, 4)
              .map(k => `${k.replace('_', '')}:${item.updates[k] === '' ? '(kosong)' : item.updates[k]}`)
              .join(', ');
            const more = Object.keys(item.updates).length > 4 ? ` (+${Object.keys(item.updates).length - 4})` : '';
            return `
              <tr>
                <td class="mono"><strong>${esc(item.nis)}</strong></td>
                <td>${esc(item.nama)}</td>
                <td><span class="badge badge-success">${esc(item.kelas)}</span></td>
                <td class="mono" style="font-size: 11.5px;">${esc(summaryPairs + more)}</td>
              </tr>
            `;
          }).join('') + (matchedEntries.length > 12
            ? `<tr><td colspan="4" style="text-align: center; color: var(--text-muted); font-size: 11.5px;">...dan ${matchedEntries.length - 12} siswa lainnya</td></tr>`
            : '');
        }

        previewBox.classList.remove('hidden');
        btnApply.disabled = matchedEntries.length === 0;
      } catch (err) {
        showToast('Gagal membaca file Excel: ' + err.message, true);
        previewBox.classList.add('hidden');
        btnApply.disabled = true;
      }
    };
    reader.readAsArrayBuffer(file);
  }

  async function handleApplyImportNilaiExcel() {
    const buf = APP.nilaiImportBuffer;
    if (!buf || !buf.matchedEntries || buf.matchedEntries.length === 0) return;

    const sem = buf.sem;
    const validFields = getValidNilaiFieldsForSemester(sem);
    const targetArr = getActiveNilaiArray(sem);
    const existingByNis = new Map();
    targetArr.forEach(r => existingByNis.set(normalizeNis(r.nis), r));

    const rowsToSaveMap = new Map();

    buf.matchedEntries.forEach(entry => {
      let rowObj = existingByNis.get(entry.nis);
      if (!rowObj) {
        rowObj = { nis: entry.nis };
        validFields.forEach(f => { rowObj[f] = ''; });
        targetArr.push(rowObj);
        existingByNis.set(entry.nis, rowObj);
      }
      Object.keys(entry.updates).forEach(field => {
        rowObj[field] = entry.updates[field];
      });
      rowsToSaveMap.set(entry.nis, rowObj);
    });

    const rowsToSave = Array.from(rowsToSaveMap.values());

    showLoading(`Menyimpan ${rowsToSave.length} baris nilai hasil import (Semester ${sem})...`);
    try {
      const res = await callServer('saveNilaiBatch', APP.adminToken, sem, rowsToSave);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan nilai hasil import.', true);
        return;
      }

      if (sem === 1) APP.adminData.nilaiSmt1 = res.nilai;
      else APP.adminData.nilaiSmt2 = res.nilai;

      resetUnsavedFlag();
      closeModal('inforiaImportNilaiModal');
      APP.nilaiImportBuffer = null;
      renderNilaiTable();

      const skipText = buf.skippedNisList.length > 0 ? ` (${buf.skippedNisList.length} NIS dilewati)` : '';
      showToast(`Berhasil mengimpor nilai untuk ${rowsToSave.length} siswa berdasarkan NIS${skipText}.`);
    } catch (err) {
      showToast('Kesalahan saat menyimpan import nilai: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  function renderNilaiTable() {
    const sem = APP.adminSem;
    const offset = sem === 1 ? 0 : 4;
    const semMateri = getActiveSemesterMateri(sem);
    const kls = document.getElementById('nilaiKelasSelect')?.value || '';
    const query = (document.getElementById('nilaiSearchInput')?.value || '').toLowerCase().trim();

    const headEl = document.getElementById('nilaiTableHead');
    const bodyEl = document.getElementById('nilaiTableBody');
    if (!headEl || !bodyEl) return;

    let r1 = `
      <tr>
        <th rowspan="2" class="sticky-col-1 sortable" onclick="sortNilaiTable('nis')">NIS ↕</th>
        <th rowspan="2" class="sticky-col-2 sortable" onclick="sortNilaiTable('nama')">Nama Siswa ↕</th>
    `;
    let r2 = '<tr>';

    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      const mat = semMateri[i - 1];
      const meta = mat ? parseMateriMeta(mat.nama_materi) : { nama: `Materi ${idx}`, misiDesc: '', quizDesc: '' };
      const title = mat ? `${mat.kode_materi}: ${meta.nama} (KKM ${mat.kkm})` : `Materi ${idx}`;
      r1 += `<th colspan="2" class="materi-group-head">${esc(title)}</th>`;
      r2 += `
        <th class="sortable" title="${esc(meta.misiDesc || 'Misi ' + idx)}" onclick="sortNilaiTable('misi_${idx}')">Misi ${idx} ↕</th>
        <th class="sortable" title="${esc(meta.quizDesc || 'Quiz ' + idx)}" onclick="sortNilaiTable('quiz_${idx}')">Quiz ${idx} ↕</th>
      `;
    }
    r1 += `
        <th rowspan="2" class="sortable" onclick="sortNilaiTable('active')">Active ↕</th>
        <th rowspan="2" class="sortable" onclick="sortNilaiTable('nilaiAkhir')">Nilai Akhir ↕</th>
      </tr>
    `;
    r2 += '</tr>';
    headEl.innerHTML = r1 + r2;

    if (!kls) {
      bodyEl.innerHTML = `
        <tr>
          <td colspan="12" style="text-align: center; padding: 36px; color: var(--text-muted);">
            Pilih kelas terlebih dahulu untuk membuka tabel input nilai, atau klik <strong>Import Excel Nilai</strong> untuk unggah massal berdasarkan NIS.
          </td>
        </tr>
      `;
      document.getElementById('nilaiPageInfo').textContent = 'Menampilkan 0 data';
      return;
    }

    const { rows } = computeAdminStats(sem);
    let list = rows
      .filter(r => r.kelas === kls)
      .filter(r => !query || r.nama.toLowerCase().includes(query) || r.nis.toLowerCase().includes(query));

    const { sortBy, sortDir } = APP.tables.nilai;
    list.sort((a, b) => {
      if (sortBy === 'nis' || sortBy === 'nama') {
        return sortDir === 'asc' ? a[sortBy].localeCompare(b[sortBy]) : b[sortBy].localeCompare(a[sortBy]);
      }
      if (sortBy === 'active' || sortBy === 'nilaiAkhir') {
        return sortDir === 'asc' ? (a[sortBy] - b[sortBy]) : (b[sortBy] - a[sortBy]);
      }
      const va = parseNumericScore(a.rawRow[sortBy]);
      const vb = parseNumericScore(b.rawRow[sortBy]);
      return sortDir === 'asc' ? (va - vb) : (vb - va);
    });

    const pg = paginateList(list, 'nilai');
    document.getElementById('nilaiPageInfo').textContent =
      `Menampilkan ${pg.start} sampai ${pg.end} dari ${pg.total} siswa (Halaman ${pg.page} dari ${pg.totalPages})`;
    document.getElementById('btnNilaiPrev').disabled = pg.page <= 1;
    document.getElementById('btnNilaiNext').disabled = pg.page >= pg.totalPages;

    if (pg.items.length === 0) {
      bodyEl.innerHTML = '<tr><td colspan="12" style="text-align: center; padding: 28px; color: var(--text-muted);">Siswa tidak ditemukan.</td></tr>';
      return;
    }

    bodyEl.innerHTML = pg.items.map((st, rowIdx) => {
      let cellsHtml = '';
      let colIdx = 0;

      for (let i = 1; i <= 4; i++) {
        const idx = i + offset;
        const kkm = semMateri[i - 1] ? (Number(semMateri[i - 1].kkm) || 75) : 75;
        ['misi_' + idx, 'quiz_' + idx].forEach(fKey => {
          const rawVal = st.rawRow[fKey] !== undefined && st.rawRow[fKey] !== null ? st.rawRow[fKey] : '';
          const numVal = parseNumericScore(rawVal);
          const isBelow = String(rawVal).trim() !== '' && numVal < kkm;
          cellsHtml += `
            <td class="${isBelow ? 'cell-below-kkm' : ''}">
              <input type="text" class="sheet-input"
                data-nis="${esc(st.nis)}" data-field="${fKey}" data-kkm="${kkm}"
                data-row="${rowIdx}" data-col="${colIdx}"
                value="${esc(rawVal)}"
                oninput="onNilaiCellInput(this)"
                onkeydown="onSheetKeyDown(event, this)">
            </td>
          `;
          colIdx++;
        });
      }

      const activeRaw = st.rawRow.active !== undefined && st.rawRow.active !== null ? st.rawRow.active : '';
      cellsHtml += `
        <td>
          <input type="text" class="sheet-input"
            data-nis="${esc(st.nis)}" data-field="active" data-kkm="0"
            data-row="${rowIdx}" data-col="${colIdx}"
            value="${esc(activeRaw)}"
            oninput="onNilaiCellInput(this)"
            onkeydown="onSheetKeyDown(event, this)">
        </td>
      `;

      const avgKkm = semMateri.length
        ? semMateri.reduce((a, m) => a + (Number(m.kkm) || 75), 0) / semMateri.length
        : 75;

      return `
        <tr data-nis-row="${esc(st.nis)}">
          <td class="sticky-col-1 mono">${esc(st.nis)}</td>
          <td class="sticky-col-2"><strong>${esc(st.nama)}</strong></td>
          ${cellsHtml}
          <td class="mono final-cell ${st.nilaiAkhir < avgKkm ? 'cell-below-kkm' : ''}" style="font-weight: 800;">${st.nilaiAkhir}</td>
        </tr>
      `;
    }).join('');
  }

  function sortNilaiTable(field) {
    toggleTableSort('nilai', field);
    renderNilaiTable();
  }

  function onNilaiCellInput(inputEl) {
    const nis = normalizeNis(inputEl.getAttribute('data-nis'));
    const field = inputEl.getAttribute('data-field');
    const kkm = Number(inputEl.getAttribute('data-kkm')) || 0;
    const val = inputEl.value.trim();

    const targetArr = getActiveNilaiArray(APP.adminSem);
    let rowObj = targetArr.find(r => normalizeNis(r.nis) === nis);
    if (!rowObj) {
      rowObj = { nis: nis };
      targetArr.push(rowObj);
    }
    rowObj[field] = val;
    markUnsaved(nis);

    const numVal = parseNumericScore(val);
    const isBelow = kkm > 0 && val !== '' && numVal < kkm;
    inputEl.parentElement.classList.toggle('cell-below-kkm', isBelow);

    const offset = APP.adminSem === 1 ? 0 : 4;
    let sumMat = 0;
    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      const mVal = parseNumericScore(rowObj['misi_' + idx]);
      const qVal = parseNumericScore(rowObj['quiz_' + idx]);
      sumMat += (0.30 * mVal) + (0.70 * qVal);
    }
    const activeVal = parseNumericScore(rowObj.active);
    const finalScore = Math.min(99, Math.round(((sumMat + activeVal) / 4) * 100) / 100);

    const semMateri = getActiveSemesterMateri(APP.adminSem);
    const avgKkm = semMateri.length
      ? semMateri.reduce((a, m) => a + (Number(m.kkm) || 75), 0) / semMateri.length
      : 75;

    const finalCell = inputEl.closest('tr').querySelector('.final-cell');
    if (finalCell) {
      finalCell.textContent = finalScore;
      finalCell.classList.toggle('cell-below-kkm', finalScore < avgKkm);
    }
  }

  function onSheetKeyDown(e, inputEl) {
    const r = Number(inputEl.getAttribute('data-row'));
    const c = Number(inputEl.getAttribute('data-col'));
    let nextR = r;
    let nextC = c;

    if (e.key === 'ArrowDown' || e.key === 'Enter') {
      e.preventDefault();
      nextR = r + 1;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      nextR = r - 1;
    } else if (e.key === 'ArrowRight' && inputEl.selectionStart === inputEl.value.length) {
      nextC = c + 1;
    } else if (e.key === 'ArrowLeft' && inputEl.selectionStart === 0) {
      nextC = c - 1;
    } else {
      return;
    }

    const nextEl = document.querySelector(`.sheet-input[data-row="${nextR}"][data-col="${nextC}"]`);
    if (nextEl) {
      nextEl.focus();
      nextEl.select();
    }
  }

  async function handleSaveNilaiBatch() {
    const sem = APP.adminSem;
    const allNilai = getActiveNilaiArray(sem);

    const rowsToSave = APP.dirtyNisSet.size > 0
      ? allNilai.filter(r => APP.dirtyNisSet.has(normalizeNis(r.nis)))
      : allNilai;

    if (rowsToSave.length === 0) {
      showToast('Tidak ada perubahan nilai untuk disimpan.');
      return;
    }

    showLoading(`Menyimpan ${rowsToSave.length} baris nilai Semester ${sem} secara batch...`);
    try {
      const res = await callServer('saveNilaiBatch', APP.adminToken, sem, rowsToSave);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan nilai.', true);
        return;
      }
      if (sem === 1) APP.adminData.nilaiSmt1 = res.nilai;
      else APP.adminData.nilaiSmt2 = res.nilai;

      resetUnsavedFlag();
      renderNilaiTable();
      showToast(res.message);
    } catch (err) {
      showToast('Kesalahan simpan batch: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  /* ==========================================================================
     11. MENU 5: RANKING
     ========================================================================== */
  function ensureRankingScopeOptions() {
    const sel = document.getElementById('rankScopeSelect');
    if (!sel) return;
    const existing = Array.from(sel.options).map(o => o.value);
    if (!existing.includes('antar_kelas_paralel')) {
      const opt1 = document.createElement('option');
      opt1.value = 'antar_kelas_paralel';
      opt1.textContent = 'Ranking Antar Kelas (Paralel)';
      sel.appendChild(opt1);
    }
    if (!existing.includes('antar_kelas_materi')) {
      const opt2 = document.createElement('option');
      opt2.value = 'antar_kelas_materi';
      opt2.textContent = 'Ranking Antar Kelas (Per Materi)';
      sel.appendChild(opt2);
    }
  }

  function renderRankingView() {
    ensureRankingScopeOptions();
    const semMateri = getActiveSemesterMateri(APP.adminSem);
    const matSel = document.getElementById('rankMateriSelect');
    if (matSel) {
      const prevMat = matSel.value;
      matSel.innerHTML = semMateri.map((m, idx) => {
        const meta = parseMateriMeta(m.nama_materi);
        return `<option value="${idx}">${esc(m.kode_materi)} - ${esc(meta.nama)}</option>`;
      }).join('');
      if (prevMat !== '' && Number(prevMat) < semMateri.length) matSel.value = prevMat;
    }

    updateRankingScopeControls();
    renderRankingTable();
  }

  function updateRankingScopeControls() {
    const scope = document.getElementById('rankScopeSelect')?.value || 'paralel';
    document.getElementById('rankKelasSelect')?.classList.toggle('hidden', scope !== 'kelas');
    document.getElementById('rankMateriSelect')?.classList.toggle(
      'hidden',
      scope !== 'materi' && scope !== 'antar_kelas_materi'
    );
  }

  function getFilteredRankingRows() {
    const sem = APP.adminSem;
    const scope = document.getElementById('rankScopeSelect')?.value || 'paralel';
    const selectedKelas = document.getElementById('rankKelasSelect')?.value || '';
    const selectedMatIdx = Number(document.getElementById('rankMateriSelect')?.value) || 0;
    const query = (document.getElementById('rankSearchInput')?.value || '').toLowerCase().trim();

    const { sortBy, sortDir } = APP.tables.ranking;

    // Mode Baru: Ranking Antar Kelas (Paralel / Per Materi)
    if (scope === 'antar_kelas_paralel' || scope === 'antar_kelas_materi') {
      const { classStats, semMateri } = computeClassRankingStats(sem);
      let list = classStats.map(c => ({
        ...c,
        rank: scope === 'antar_kelas_materi' ? c.rankMateri[selectedMatIdx] : c.rankParalel,
        mainScore: scope === 'antar_kelas_materi' ? c.mAvgScores[selectedMatIdx] : c.avgAkhir,
        maxScore: c.maxMateri[selectedMatIdx],
        minScore: c.minMateri[selectedMatIdx],
        pctTuntasActive: scope === 'antar_kelas_materi' ? c.pctTuntasMateri[selectedMatIdx] : c.pctTuntas
      }));

      if (query) {
        list = list.filter(c => c.kelas.toLowerCase().includes(query));
      }

      list.sort((a, b) => {
        if (sortBy === 'kelas') {
          return sortDir === 'asc' ? a.kelas.localeCompare(b.kelas) : b.kelas.localeCompare(a.kelas);
        }
        const av = Number(a[sortBy] ?? a.rank ?? 0);
        const bv = Number(b[sortBy] ?? b.rank ?? 0);
        return sortDir === 'asc' ? (av - bv) : (bv - av);
      });

      return { list, semMateri, scope, selectedMatIdx };
    }

    // Mode Siswa: Paralel, Per Kelas, Per Materi
    const { rows, semMateri } = computeAdminStats(sem);

    let list = rows.map(r => {
      let rank = r.rankParalel;
      let mainScore = r.nilaiAkhir;
      if (scope === 'kelas') rank = r.rankKelas;
      if (scope === 'materi') {
        rank = r.rankMateri[selectedMatIdx];
        mainScore = r.mScores[selectedMatIdx];
      }
      return { ...r, rank, mainScore };
    });

    if (scope === 'kelas' && selectedKelas) list = list.filter(r => r.kelas === selectedKelas);
    if (query) list = list.filter(r => r.nama.toLowerCase().includes(query) || r.nis.toLowerCase().includes(query));

    list.sort((a, b) => {
      if (sortBy === 'nis' || sortBy === 'nama' || sortBy === 'kelas') {
        return sortDir === 'asc' ? a[sortBy].localeCompare(b[sortBy]) : b[sortBy].localeCompare(a[sortBy]);
      }
      return sortDir === 'asc' ? (a[sortBy] - b[sortBy]) : (b[sortBy] - a[sortBy]);
    });

    return { list, semMateri, scope, selectedMatIdx };
  }

  function renderRankingTable() {
    const { list, semMateri, scope, selectedMatIdx } = getFilteredRankingRows();
    const headEl = document.getElementById('rankingTableHead');
    const bodyEl = document.getElementById('rankingTableBody');
    if (!headEl || !bodyEl) return;

    const isClassScope = scope === 'antar_kelas_paralel' || scope === 'antar_kelas_materi';
    const matName = semMateri[selectedMatIdx] ? parseMateriMeta(semMateri[selectedMatIdx].nama_materi).nama : 'Materi';

    if (scope === 'antar_kelas_paralel') {
      headEl.innerHTML = `
        <tr>
          <th class="sortable" onclick="sortRankingTable('rank')">Peringkat ↕</th>
          <th class="sortable" onclick="sortRankingTable('kelas')">Kelas ↕</th>
          <th class="sortable" onclick="sortRankingTable('jumlahSiswa')">Siswa ↕</th>
          <th class="sortable" onclick="sortRankingTable('m1')">Rata ${esc(semMateri[0]?.kode_materi || 'M1')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('m2')">Rata ${esc(semMateri[1]?.kode_materi || 'M2')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('m3')">Rata ${esc(semMateri[2]?.kode_materi || 'M3')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('m4')">Rata ${esc(semMateri[3]?.kode_materi || 'M4')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('active')">Rata Active ↕</th>
          <th class="sortable" onclick="sortRankingTable('pctTuntas')">Ketuntasan ↕</th>
          <th class="sortable" onclick="sortRankingTable('avgAkhir')">Rata Nilai Akhir ↕</th>
        </tr>
      `;
    } else if (scope === 'antar_kelas_materi') {
      headEl.innerHTML = `
        <tr>
          <th class="sortable" onclick="sortRankingTable('rank')">Peringkat ↕</th>
          <th class="sortable" onclick="sortRankingTable('kelas')">Kelas ↕</th>
          <th class="sortable" onclick="sortRankingTable('jumlahSiswa')">Siswa ↕</th>
          <th class="sortable" onclick="sortRankingTable('maxScore')">Tertinggi ↕</th>
          <th class="sortable" onclick="sortRankingTable('minScore')">Terendah ↕</th>
          <th class="sortable" onclick="sortRankingTable('pctTuntasActive')">Tuntas KKM ↕</th>
          <th class="sortable" onclick="sortRankingTable('mainScore')">Rata-rata ${esc(matName)} ↕</th>
        </tr>
      `;
    } else if (scope === 'materi') {
      headEl.innerHTML = `
        <tr>
          <th class="sortable" onclick="sortRankingTable('rank')">Peringkat ↕</th>
          <th class="sortable" onclick="sortRankingTable('nis')">NIS ↕</th>
          <th class="sortable" onclick="sortRankingTable('nama')">Nama Siswa ↕</th>
          <th class="sortable" onclick="sortRankingTable('kelas')">Kelas ↕</th>
          <th class="sortable" onclick="sortRankingTable('mainScore')">Nilai ${esc(matName)} ↕</th>
        </tr>
      `;
    } else {
      headEl.innerHTML = `
        <tr>
          <th class="sortable" onclick="sortRankingTable('rank')">Peringkat ↕</th>
          <th class="sortable" onclick="sortRankingTable('nis')">NIS ↕</th>
          <th class="sortable" onclick="sortRankingTable('nama')">Nama Siswa ↕</th>
          <th class="sortable" onclick="sortRankingTable('kelas')">Kelas ↕</th>
          <th class="sortable" onclick="sortRankingTable('m1')">${esc(semMateri[0]?.kode_materi || 'M1')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('m2')">${esc(semMateri[1]?.kode_materi || 'M2')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('m3')">${esc(semMateri[2]?.kode_materi || 'M3')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('m4')">${esc(semMateri[3]?.kode_materi || 'M4')} ↕</th>
          <th class="sortable" onclick="sortRankingTable('active')">Active ↕</th>
          <th class="sortable" onclick="sortRankingTable('nilaiAkhir')">Nilai Akhir ↕</th>
        </tr>
      `;
    }

    const pg = paginateList(list, 'ranking');
    const unitLabel = isClassScope ? 'kelas' : 'siswa';
    document.getElementById('rankPageInfo').textContent =
      `Menampilkan ${pg.start} sampai ${pg.end} dari ${pg.total} ${unitLabel} (Halaman ${pg.page} dari ${pg.totalPages})`;
    document.getElementById('btnRankPrev').disabled = pg.page <= 1;
    document.getElementById('btnRankNext').disabled = pg.page >= pg.totalPages;

    const colSpan = scope === 'antar_kelas_materi' ? 7 : (scope === 'materi' ? 5 : 10);
    if (pg.items.length === 0) {
      bodyEl.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 28px; color: var(--text-muted);">Belum ada data peringkat.</td></tr>`;
      return;
    }

    bodyEl.innerHTML = pg.items.map(r => {
      const rankBadge = r.rank <= 3 ? 'badge-success' : (r.rank <= 10 ? 'badge-info' : 'badge-warning');

      if (scope === 'antar_kelas_paralel') {
        const tuntasBadge = r.pctTuntas >= 75 ? 'badge-success' : (r.pctTuntas >= 50 ? 'badge-warning' : 'badge-danger');
        return `
          <tr>
            <td><span class="badge ${rankBadge}">#${r.rank}</span></td>
            <td><strong>Kelas ${esc(r.kelas)}</strong></td>
            <td class="mono">${r.jumlahSiswa}</td>
            <td class="mono">${r.m1}</td>
            <td class="mono">${r.m2}</td>
            <td class="mono">${r.m3}</td>
            <td class="mono">${r.m4}</td>
            <td class="mono">${r.active}</td>
            <td><span class="badge ${tuntasBadge}">${r.pctTuntas}%</span></td>
            <td class="mono text-accent"><strong>${r.avgAkhir}</strong></td>
          </tr>
        `;
      }

      if (scope === 'antar_kelas_materi') {
        const tuntasBadge = r.pctTuntasActive >= 75 ? 'badge-success' : (r.pctTuntasActive >= 50 ? 'badge-warning' : 'badge-danger');
        return `
          <tr>
            <td><span class="badge ${rankBadge}">#${r.rank}</span></td>
            <td><strong>Kelas ${esc(r.kelas)}</strong></td>
            <td class="mono">${r.jumlahSiswa}</td>
            <td class="mono">${r.maxScore}</td>
            <td class="mono">${r.minScore}</td>
            <td><span class="badge ${tuntasBadge}">${r.pctTuntasActive}%</span></td>
            <td class="mono text-accent"><strong>${r.mainScore}</strong></td>
          </tr>
        `;
      }

      if (scope === 'materi') {
        return `
          <tr>
            <td><span class="badge ${rankBadge}">#${r.rank}</span></td>
            <td class="mono">${esc(r.nis)}</td>
            <td><strong>${esc(r.nama)}</strong></td>
            <td>${esc(r.kelas)}</td>
            <td class="mono text-accent"><strong>${r.mainScore}</strong></td>
          </tr>
        `;
      }

      return `
        <tr>
          <td><span class="badge ${rankBadge}">#${r.rank}</span></td>
          <td class="mono">${esc(r.nis)}</td>
          <td><strong>${esc(r.nama)}</strong></td>
          <td>${esc(r.kelas)}</td>
          <td class="mono">${r.m1}</td>
          <td class="mono">${r.m2}</td>
          <td class="mono">${r.m3}</td>
          <td class="mono">${r.m4}</td>
          <td class="mono">${r.active}</td>
          <td class="mono text-accent"><strong>${r.nilaiAkhir}</strong></td>
        </tr>
      `;
    }).join('');
  }

  function sortRankingTable(field) {
    toggleTableSort('ranking', field);
    renderRankingTable();
  }

  function exportRankingToExcel() {
    if (typeof XLSX === 'undefined') {
      showToast('Library Excel (XLSX) belum termuat. Muat ulang halaman.', true);
      return;
    }
    const { list, semMateri, scope } = getFilteredRankingRows();
    if (list.length === 0) {
      showToast('Tidak ada data ranking untuk diekspor.', true);
      return;
    }

    const rows = list.map(r => {
      if (scope === 'materi') {
        return { Peringkat: r.rank, NIS: r.nis, Nama: r.nama, Kelas: r.kelas, Nilai_Materi: r.mainScore };
      }
      return {
        Peringkat: r.rank,
        NIS: r.nis,
        Nama: r.nama,
        Kelas: r.kelas,
        [semMateri[0]?.kode_materi || 'M1']: r.m1,
        [semMateri[1]?.kode_materi || 'M2']: r.m2,
        [semMateri[2]?.kode_materi || 'M3']: r.m3,
        [semMateri[3]?.kode_materi || 'M4']: r.m4,
        Active: r.active,
        Nilai_Akhir: r.nilaiAkhir
      };
    });

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Ranking_Smt${APP.adminSem}`);
    XLSX.writeFile(wb, `INFORIA_Ranking_Smt${APP.adminSem}_${scope}.xlsx`);
    showToast('File Excel ranking berhasil diunduh.');
  }

  /* ==========================================================================
     12. MENU 6: KONVERSI, KATROL, & PENGATURAN KATEGORI NILAI AKHIR
     ========================================================================== */
  function getSemesterColumnOptions(sem = APP.adminSem) {
    const offset = Number(sem) === 1 ? 0 : 4;
    const opts = [];
    for (let i = 1; i <= 4; i++) {
      const idx = i + offset;
      opts.push({ key: 'misi_' + idx, label: `Misi ${idx}` });
      opts.push({ key: 'quiz_' + idx, label: `Quiz ${idx}` });
    }
    opts.push({ key: 'active', label: 'Active (Nilai Tambah)' });
    return opts;
  }

  function renderKonversiView() {
    const map = getKonversiMap();
    document.getElementById('konversiMapGrid').innerHTML = Object.keys(map).map(grade => `
      <div class="konversi-box">
        <label>${esc(grade)}</label>
        <input type="number" class="form-control form-control-sm mono konv-val-input"
          data-grade="${esc(grade)}" value="${Number(map[grade])}" min="0" max="100" style="text-align: center;">
      </div>
    `).join('');

    const optHtml = getSemesterColumnOptions(APP.adminSem).map(o => `<option value="${o.key}">${o.label}</option>`).join('');
    document.getElementById('konvKolomSelect').innerHTML = optHtml;
    document.getElementById('katrolKolomSelect').innerHTML = optHtml;

    if (APP.adminData.profil.rumus_katrol) {
      document.getElementById('katrolFormulaInput').value = APP.adminData.profil.rumus_katrol;
    }

    document.getElementById('katrolPreviewWrapper')?.classList.add('hidden');
    document.getElementById('btnApplyKatrol').disabled = true;
    APP.katrolPreviewRows = [];

    populatePredikatForm('page');
  }

  function populatePredikatForm(mode = 'page') {
    const cfg = getPredikatConfig();
    if (mode === 'modal') {
      const sbEl = document.getElementById('modalPredSangatBaik');
      const bEl = document.getElementById('modalPredBaik');
      const cEl = document.getElementById('modalPredCukup');
      if (sbEl) sbEl.value = cfg.sangatBaik;
      if (bEl) bEl.value = cfg.baik;
      if (cEl) cEl.value = cfg.cukup;
    } else {
      const sbEl = document.getElementById('predInputSangatBaik');
      const bEl = document.getElementById('predInputBaik');
      const cEl = document.getElementById('predInputCukup');
      if (sbEl) sbEl.value = cfg.sangatBaik;
      if (bEl) bEl.value = cfg.baik;
      if (cEl) cEl.value = cfg.cukup;
    }
    updatePredikatPreviewUI(mode);
  }

  function updatePredikatPreviewUI(mode = 'page') {
    const isModal = mode === 'modal';
    const sb = Number(document.getElementById(isModal ? 'modalPredSangatBaik' : 'predInputSangatBaik')?.value) || 0;
    const b = Number(document.getElementById(isModal ? 'modalPredBaik' : 'predInputBaik')?.value) || 0;
    const c = Number(document.getElementById(isModal ? 'modalPredCukup' : 'predInputCukup')?.value) || 0;

    const rSb = document.getElementById(isModal ? 'modalRangeSangatBaik' : 'predRangeSangatBaik');
    const rB = document.getElementById(isModal ? 'modalRangeBaik' : 'predRangeBaik');
    const rC = document.getElementById(isModal ? 'modalRangeCukup' : 'predRangeCukup');
    const dispBim = document.getElementById(isModal ? 'modalPredBimbingan' : 'predDisplayBimbingan');
    const rBim = document.getElementById(isModal ? 'modalRangeBimbingan' : 'predRangeBimbingan');

    const maxBaik = Math.max(0, Math.round((sb - 0.01) * 100) / 100);
    const maxCukup = Math.max(0, Math.round((b - 0.01) * 100) / 100);
    const maxBim = Math.max(0, Math.round((c - 0.01) * 100) / 100);

    if (rSb) rSb.textContent = isModal ? `${sb} – 99` : `Rentang: ${sb} – 99`;
    if (rB) rB.textContent = isModal ? `${b} – ${maxBaik}` : `Rentang: ${b} – ${maxBaik}`;
    if (rC) rC.textContent = isModal ? `${c} – ${maxCukup}` : `Rentang: ${c} – ${maxCukup}`;
    if (dispBim) dispBim.value = `< ${c}`;
    if (rBim) rBim.textContent = isModal ? `0 – ${maxBim}` : `Rentang: 0 – ${maxBim}`;
  }

  function openPredikatModal() {
    populatePredikatForm('modal');
    openModal('predikatConfigModal');
  }

  async function handleSavePredikatConfig(source = 'page') {
    const isModal = source === 'modal';
    const sb = Number(document.getElementById(isModal ? 'modalPredSangatBaik' : 'predInputSangatBaik')?.value);
    const b = Number(document.getElementById(isModal ? 'modalPredBaik' : 'predInputBaik')?.value);
    const c = Number(document.getElementById(isModal ? 'modalPredCukup' : 'predInputCukup')?.value);

    if (isNaN(sb) || isNaN(b) || isNaN(c) || sb <= b || b <= c || c < 0 || sb > 100) {
      showToast('Urutan batas nilai tidak valid. Pastikan: Sangat Baik > Baik > Cukup / Tuntas.', true);
      return;
    }

    const newCfg = { sangatBaik: sb, baik: b, cukup: c };
    const jsonStr = JSON.stringify(newCfg);

    try { localStorage.setItem('inforia_kategori_nilai_json', jsonStr); } catch (e) { /* abaikan */ }
    if (APP.adminData.profil) APP.adminData.profil.kategori_nilai_json = jsonStr;

    showLoading('Menyimpan pengaturan kategori nilai akhir...');
    try {
      const res = await callServer('saveProfil', APP.adminToken, { kategori_nilai_json: jsonStr });
      if (handleUnauthorized(res)) return;
      if (res && res.success && res.profil) {
        APP.adminData.profil = Object.assign({}, res.profil, { kategori_nilai_json: jsonStr });
      }
      populatePredikatForm('page');
      populatePredikatForm('modal');
      if (isModal) closeModal('predikatConfigModal');
      if (APP.activeView === 'dashboard') renderDashboardCharts();
      showToast('Pengaturan kategori nilai akhir berhasil disimpan.');
    } catch (err) {
      if (isModal) closeModal('predikatConfigModal');
      if (APP.activeView === 'dashboard') renderDashboardCharts();
      showToast('Pengaturan diterapkan di browser, namun gagal sinkron ke server: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleSaveKonversiMap() {
    const newMap = {};
    document.querySelectorAll('.konv-val-input').forEach(inp => {
      newMap[inp.getAttribute('data-grade')] = Number(inp.value) || 0;
    });

    showLoading('Menyimpan tabel konversi huruf...');
    try {
      const res = await callServer('saveProfil', APP.adminToken, { konversi_huruf_json: JSON.stringify(newMap) });
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan tabel konversi.', true);
        return;
      }
      APP.adminData.profil = res.profil;
      showToast('Tabel konversi huruf berhasil disimpan.');
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleApplyKonversiHuruf() {
    const kls = document.getElementById('konvKelasSelect').value;
    const colKey = document.getElementById('konvKolomSelect').value;
    const map = {};
    document.querySelectorAll('.konv-val-input').forEach(inp => {
      map[inp.getAttribute('data-grade').toUpperCase()] = Number(inp.value) || 0;
    });

    const nisSet = new Set(
      (APP.adminData.murid || [])
        .filter(m => kls === 'ALL' || String(m.kelas).trim() === kls)
        .map(m => normalizeNis(m.nis))
    );

    const changedRows = [];
    getActiveNilaiArray(APP.adminSem).forEach(row => {
      const nis = normalizeNis(row.nis);
      if (!nisSet.has(nis)) return;
      const raw = String(row[colKey] || '').trim().toUpperCase();
      if (raw && map[raw] !== undefined) {
        row[colKey] = map[raw];
        changedRows.push(row);
      }
    });

    if (changedRows.length === 0) {
      showToast('Tidak ditemukan nilai huruf pada kolom dan kelas yang dipilih.', true);
      return;
    }

    showLoading(`Mengonversi ${changedRows.length} nilai huruf ke angka...`);
    try {
      const res = await callServer('saveNilaiBatch', APP.adminToken, APP.adminSem, changedRows);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan hasil konversi.', true);
        return;
      }
      if (APP.adminSem === 1) APP.adminData.nilaiSmt1 = res.nilai;
      else APP.adminData.nilaiSmt2 = res.nilai;
      showToast(`${changedRows.length} nilai huruf berhasil dikonversi menjadi angka.`);
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  function evaluateKatrolFormula(formulaStr, Nilai, MinAsli, MaxAsli, MinTarget, MaxTarget) {
    let expr = String(formulaStr || '').trim().replace(/^=/, '');
    const safeMaxAsli = MaxAsli === MinAsli ? MinAsli + 1 : MaxAsli;
    const fn = new Function('Nilai', 'MinAsli', 'MaxAsli', 'MinTarget', 'MaxTarget', 'Math', `return (${expr});`);
    const result = Number(fn(Nilai, MinAsli, safeMaxAsli, MinTarget, MaxTarget, Math));
    if (isNaN(result) || !isFinite(result)) return Nilai;
    return Math.min(100, Math.max(0, Math.round(result * 100) / 100));
  }

  function handlePreviewKatrol() {
    const kls = document.getElementById('katrolKelasSelect').value;
    const colKey = document.getElementById('katrolKolomSelect').value;
    const minTarget = Number(document.getElementById('katrolMinTarget').value);
    const maxTarget = Number(document.getElementById('katrolMaxTarget').value);
    const formula = document.getElementById('katrolFormulaInput').value.trim();

    const targetStudents = (APP.adminData.murid || []).filter(m => kls === 'ALL' || String(m.kelas).trim() === kls);
    const nilaiMap = getNilaiMap(APP.adminSem);

    const candidates = [];
    targetStudents.forEach(m => {
      const nis = normalizeNis(m.nis);
      const row = nilaiMap[nis];
      if (!row || row[colKey] === '' || row[colKey] === undefined || row[colKey] === null) return;
      const num = parseNumericScore(row[colKey]);
      if (num > 0) candidates.push({ nis, nama: m.nama, kelas: m.kelas, asli: num, rowRef: row });
    });

    if (candidates.length === 0) {
      showToast('Tidak ada data nilai (> 0) pada kolom dan kelas yang dipilih.', true);
      return;
    }

    const nilaiList = candidates.map(c => c.asli);
    const minAsli = Math.min(...nilaiList);
    const maxAsli = Math.max(...nilaiList);

    try {
      APP.katrolPreviewRows = candidates.map(c => {
        const baru = evaluateKatrolFormula(formula, c.asli, minAsli, maxAsli, minTarget, maxTarget);
        return { ...c, baru, selisih: Math.round((baru - c.asli) * 100) / 100 };
      });
      APP.katrolTargetField = colKey;

      document.getElementById('katrolPreviewBody').innerHTML = APP.katrolPreviewRows.map(item => `
        <tr>
          <td class="mono">${esc(item.nis)}</td>
          <td><strong>${esc(item.nama)}</strong></td>
          <td>${esc(item.kelas)}</td>
          <td class="mono">${item.asli}</td>
          <td class="mono text-accent"><strong>${item.baru}</strong></td>
          <td class="mono ${item.selisih >= 0 ? 'text-accent' : 'text-danger'}">${item.selisih >= 0 ? '+' : ''}${item.selisih}</td>
        </tr>
      `).join('');

      document.getElementById('katrolPreviewWrapper').classList.remove('hidden');
      document.getElementById('btnApplyKatrol').disabled = false;
      showToast(`Pratinjau selesai. Rentang asli: ${minAsli} sampai ${maxAsli}.`);
    } catch (err) {
      showToast('Rumus katrol tidak valid: ' + err.message, true);
    }
  }

  async function handleSaveFormulaKatrol() {
    const formula = document.getElementById('katrolFormulaInput').value.trim();
    if (!formula) return;
    showLoading('Menyimpan rumus katrol default...');
    try {
      const res = await callServer('saveProfil', APP.adminToken, { rumus_katrol: formula });
      if (handleUnauthorized(res)) return;
      if (res && res.success) {
        APP.adminData.profil = res.profil;
        showToast('Rumus katrol default berhasil disimpan.');
      }
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleApplyKatrol() {
    if (!APP.katrolPreviewRows.length || !APP.katrolTargetField) return;
    if (!confirm(`Terapkan hasil katrol pada ${APP.katrolPreviewRows.length} siswa dan simpan ke Google Sheets?`)) return;

    const field = APP.katrolTargetField;
    const updatedRows = APP.katrolPreviewRows.map(item => {
      const updated = Object.assign({}, item.rowRef);
      updated[field] = item.baru;
      return updated;
    });

    showLoading('Menyimpan nilai hasil katrol secara batch...');
    try {
      const res = await callServer('saveNilaiBatch', APP.adminToken, APP.adminSem, updatedRows);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan katrol.', true);
        return;
      }
      if (APP.adminSem === 1) APP.adminData.nilaiSmt1 = res.nilai;
      else APP.adminData.nilaiSmt2 = res.nilai;

      document.getElementById('katrolPreviewWrapper').classList.add('hidden');
      document.getElementById('btnApplyKatrol').disabled = true;
      APP.katrolPreviewRows = [];
      showToast('Nilai hasil katrol berhasil diterapkan dan disimpan.');
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  /* ==========================================================================
     13. MENU 7: MANAJEMEN APRESIASI (TERMASUK OPSI NILAI ACTIVE TERBANYAK)
     ========================================================================== */
  function renderApresiasiTable() {
    const sem = APP.adminSem;
    const list = (APP.adminData.apresiasi || []).filter(a => Number(a.semester) === sem);
    const tbody = document.getElementById('apresiasiTableBody');
    if (!tbody) return;

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 28px; color: var(--text-muted);">Belum ada aturan apresiasi pada Semester ${sem}.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(a => {
      const isTayang = String(a.status_tampil).trim() === 'Tayang';
      let targetInfo = '';
      if (a.kategori === 'Manual') {
        targetInfo = `NIS: ${a.penerima_manual_nis || '-'}`;
      } else if (a.kategori === 'Otomatis Materi') {
        targetInfo = `Materi ${a.target_materi} (Top ${a.batas_peringkat})`;
      } else if (a.kategori === 'Otomatis Active') {
        targetInfo = `Nilai Active Terbanyak (Top ${a.batas_peringkat})`;
      } else {
        targetInfo = `Paralel (Top ${a.batas_peringkat})`;
      }

      return `
        <tr>
          <td><strong>${esc(a.nama_penghargaan)}</strong></td>
          <td><span class="badge badge-info">${esc(a.kategori)}</span></td>
          <td class="mono" style="font-size: 12px;">${esc(targetInfo)}</td>
          <td>
            <span class="badge ${isTayang ? 'badge-success' : 'badge-warning'}">
              ${isTayang ? 'Tayang di Portal' : 'Sembunyi'}
            </span>
          </td>
          <td style="text-align: right; white-space: nowrap;">
            <button type="button" class="btn btn-secondary btn-sm"
              onclick="handleToggleAward('${esc(a.id_award)}', '${isTayang ? 'Sembunyi' : 'Tayang'}')">
              ${isTayang ? 'Sembunyikan' : 'Tayangkan'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="openAwardModal('${esc(a.id_award)}')">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="handleDeleteAward('${esc(a.id_award)}')">Hapus</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function openAwardModal(idAward = null) {
    setupApresiasiActiveOption();
    const semMateri = getActiveSemesterMateri(APP.adminSem);
    document.getElementById('awardInputMateri').innerHTML = semMateri.map(m => {
      const meta = parseMateriMeta(m.nama_materi);
      return `<option value="${esc(m.kode_materi)}">${esc(m.kode_materi)} - ${esc(meta.nama)}</option>`;
    }).join('');

    document.getElementById('awardForm')?.reset();

    if (idAward) {
      const aw = (APP.adminData.apresiasi || []).find(a => String(a.id_award) === String(idAward));
      if (!aw) return;
      document.getElementById('awardModalTitle').textContent = 'Edit Apresiasi';
      document.getElementById('awardInputId').value = aw.id_award;
      document.getElementById('awardInputNama').value = aw.nama_penghargaan || '';
      document.getElementById('awardInputKategori').value = aw.kategori || 'Otomatis Materi';
      document.getElementById('awardInputStatus').value = aw.status_tampil || 'Tayang';
      document.getElementById('awardInputMateri').value = aw.target_materi || (semMateri[0]?.kode_materi || 'M1');
      document.getElementById('awardInputBatas').value = Number(aw.batas_peringkat) || 1;
      document.getElementById('awardInputManualNis').value = aw.penerima_manual_nis || '';
    } else {
      document.getElementById('awardModalTitle').textContent = 'Tambah Apresiasi Baru';
      document.getElementById('awardInputId').value = '';
    }

    toggleAwardModalFields();
    openModal('awardModal');
  }

  function toggleAwardModalFields() {
    const kat = document.getElementById('awardInputKategori').value;
    document.getElementById('awardAutoFields').classList.toggle('hidden', kat === 'Manual');
    document.getElementById('awardMateriGroup').classList.toggle('hidden', kat !== 'Otomatis Materi');
    document.getElementById('awardManualGroup').classList.toggle('hidden', kat !== 'Manual');
  }

  async function handleSaveApresiasi(e) {
    e.preventDefault();
    const payload = {
      id_award: document.getElementById('awardInputId').value || null,
      semester: APP.adminSem,
      nama_penghargaan: document.getElementById('awardInputNama').value.trim(),
      kategori: document.getElementById('awardInputKategori').value,
      target_materi: document.getElementById('awardInputMateri').value,
      batas_peringkat: Number(document.getElementById('awardInputBatas').value) || 1,
      penerima_manual_nis: document.getElementById('awardInputManualNis').value.trim(),
      status_tampil: document.getElementById('awardInputStatus').value
    };

    showLoading('Menyimpan aturan apresiasi...');
    try {
      const res = await callServer('saveApresiasi', APP.adminToken, payload);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan apresiasi.', true);
        return;
      }
      APP.adminData.apresiasi = res.apresiasi;
      closeModal('awardModal');
      renderApresiasiTable();
      showToast(res.message);
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleToggleAward(idAward, newStatus) {
    showLoading('Mengubah status tayang...');
    try {
      const res = await callServer('toggleApresiasiStatus', APP.adminToken, idAward, newStatus);
      if (handleUnauthorized(res)) return;
      if (res && res.success) {
        APP.adminData.apresiasi = res.apresiasi;
        renderApresiasiTable();
        showToast(res.message);
      }
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  async function handleDeleteAward(idAward) {
    if (!confirm('Hapus penghargaan ini?')) return;
    showLoading('Menghapus penghargaan...');
    try {
      const res = await callServer('deleteApresiasi', APP.adminToken, idAward);
      if (handleUnauthorized(res)) return;
      if (res && res.success) {
        APP.adminData.apresiasi = res.apresiasi;
        renderApresiasiTable();
        showToast(res.message);
      }
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  /* ==========================================================================
     14. MENU 8: EDIT PROFIL DAN UPLOAD LOGO
     ========================================================================== */
  function updateLogoPreviewBox(dataUrl) {
    const box = document.getElementById('profLogoPreview');
    if (!box) return;
    if (dataUrl && dataUrl.trim() !== '') {
      box.innerHTML = `<img src="${esc(dataUrl)}" alt="Preview Logo">`;
    } else {
      box.textContent = 'IF';
    }
  }

  function populateProfilForm() {
    const p = APP.adminData.profil || {};
    document.getElementById('profNamaLembaga').value = p.nama_lembaga || '';
    document.getElementById('profNamaGuru').value = p.nama_guru || '';
    document.getElementById('profLogoData').value = p.logo_url || '';
    document.getElementById('profLogoFile').value = '';
    updateLogoPreviewBox(p.logo_url || '');
    document.getElementById('profAdminUser').value = p.admin_username || 'admin';
    document.getElementById('profAdminPass').value = '';
  }

  function handleLogoFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('File yang dipilih harus berupa gambar (PNG, JPG, atau WebP).', true);
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 160;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        let dataUrl = canvas.toDataURL('image/webp', 0.85);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/png');
        }
        if (dataUrl.length > 42000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        }

        document.getElementById('profLogoData').value = dataUrl;
        updateLogoPreviewBox(dataUrl);
        showToast('Logo berhasil dimuat. Klik "Simpan Perubahan Profil" untuk menerapkan.');
      };
      img.onerror = () => {
        showToast('Gagal memproses gambar logo.', true);
      };
      img.src = ev.target.result;
    };
    reader.readAsArrayBuffer(file);
  }

  function handleRemoveLogo() {
    document.getElementById('profLogoData').value = '';
    document.getElementById('profLogoFile').value = '';
    updateLogoPreviewBox('');
    showToast('Logo dihapus dari pratinjau. Klik "Simpan Perubahan Profil" untuk menyimpan.');
  }

  async function handleSaveProfil(e) {
    e.preventDefault();
    const payload = {
      nama_lembaga: document.getElementById('profNamaLembaga').value.trim(),
      nama_guru: document.getElementById('profNamaGuru').value.trim(),
      logo_url: document.getElementById('profLogoData').value.trim(),
      admin_username: document.getElementById('profAdminUser').value.trim(),
      admin_password: document.getElementById('profAdminPass').value.trim()
    };

    showLoading('Menyimpan profil lembaga dan guru...');
    try {
      const res = await callServer('saveProfil', APP.adminToken, payload);
      if (handleUnauthorized(res)) return;
      if (!res || !res.success) {
        showToast(res ? res.message : 'Gagal menyimpan profil.', true);
        return;
      }
      APP.adminData.profil = res.profil;
      document.getElementById('profAdminPass').value = '';
      renderAdminBranding();
      showToast(res.message);
    } catch (err) {
      showToast('Kesalahan: ' + err.message, true);
    } finally {
      hideLoading();
    }
  }

  /* ==========================================================================
     REVISI: CONTROLLER CARI PERINGKAT SAYA, FILTER DASHBOARD, & EKSPOR KELAS
     ========================================================================== */
  async function handleCariPeringkatSaya(e) {
    if (e) e.preventDefault();
    const inputEl = document.getElementById('pubMyRankInput');
    const resultEl = document.getElementById('pubMyRankResult');
    const btnCheck = document.getElementById('btnCheckMyRank');
    const btnReset = document.getElementById('btnResetMyRank');
    if (!inputEl || !resultEl) return;

    const keyword = inputEl.value.trim();
    if (keyword.length < 2) {
      resultEl.innerHTML = `
        <div class="my-rank-placeholder" style="border-color: var(--danger); color: var(--danger);">
          Masukkan NIS atau minimal 2 huruf nama lengkap kamu terlebih dahulu.
        </div>
      `;
      return;
    }

    if (btnCheck) {
      btnCheck.disabled = true;
      btnCheck.innerHTML = '<span>Mencari...</span>';
    }

    try {
      const res = await callServer('cariPeringkatSaya', APP.publicSem, keyword);
      if (btnReset) btnReset.classList.remove('hidden');

      if (!res || !res.success) {
        resultEl.innerHTML = `
          <div class="my-rank-placeholder" style="border-color: var(--danger); color: var(--danger);">
            ${esc(res?.message || 'Gagal mencari data peringkat.')}
          </div>
        `;
        return;
      }

      if (!res.results || res.results.length === 0) {
        resultEl.innerHTML = `
          <div class="my-rank-placeholder">
            Data dengan kata kunci <strong>"${esc(keyword)}"</strong> tidak ditemukan pada Semester ${res.semester}. Pastikan ejaan nama atau NIS sudah benar.
          </div>
        `;
        return;
      }

      const cardsHtml = res.results.map(item => {
        if (!item.hasScore || !item.rankParalel) {
          return `
            <div class="my-rank-hit no-score">
              <div class="my-rank-hit-left">
                <div class="my-rank-number-box">
                  <div class="big">-</div>
                  <div class="of">Belum Ada</div>
                </div>
                <div>
                  <div class="my-rank-student-name">${esc(item.nama)}</div>
                  <div class="my-rank-student-meta">NIS: ${esc(item.nis)} • Kelas ${esc(item.kelas)}</div>
                </div>
              </div>
              <span class="badge badge-warning">Belum Dinilai</span>
            </div>
          `;
        }

        const pctTop = res.totalDinilai > 0 ? Math.ceil((item.rankParalel / res.totalDinilai) * 100) : 100;
        let statusBadge = `<span class="badge badge-info">Top ${pctTop}% Angkatan</span>`;
        if (item.rankParalel <= 10) {
          statusBadge = `<span class="badge badge-success">Top 10 Paralel</span>`;
        } else if (pctTop <= 25) {
          statusBadge = `<span class="badge badge-success">Top ${pctTop}% Angkatan</span>`;
        }

        return `
          <div class="my-rank-hit">
            <div class="my-rank-hit-left">
              <div class="my-rank-number-box">
                <div class="big">#${item.rankParalel}</div>
                <div class="of">dari ${res.totalDinilai}</div>
              </div>
              <div>
                <div class="my-rank-student-name">${esc(item.nama)}</div>
                <div class="my-rank-student-meta">NIS: ${esc(item.nis)} • Kelas ${esc(item.kelas)} • Paralel Smt ${res.semester}</div>
              </div>
            </div>
            ${statusBadge}
          </div>
        `;
      }).join('');

      const multiNote = res.totalMatches > 1
        ? `<div class="my-rank-note">Menampilkan ${res.results.length} dari ${res.totalMatches} hasil cocok. Ketik <strong>NIS</strong> untuk hasil paling spesifik.</div>`
        : '';

      resultEl.innerHTML = cardsHtml + multiNote;
    } catch (err) {
      resultEl.innerHTML = `
        <div class="my-rank-placeholder" style="border-color: var(--danger); color: var(--danger);">
          Terjadi gangguan koneksi: ${esc(err.message)}
        </div>
      `;
    } finally {
      if (btnCheck) {
        btnCheck.disabled = false;
        btnCheck.innerHTML = '<span>Cek Peringkat</span>';
      }
    }
  }

  function resetCariPeringkatSaya() {
    const inputEl = document.getElementById('pubMyRankInput');
    const resultEl = document.getElementById('pubMyRankResult');
    const btnReset = document.getElementById('btnResetMyRank');
    if (inputEl) inputEl.value = '';
    if (btnReset) btnReset.classList.add('hidden');
    if (resultEl) {
      resultEl.innerHTML = `
        <div class="my-rank-placeholder">
          Masukkan <strong>NIS</strong> (lebih akurat) atau <strong>Nama</strong> untuk melihat peringkat paralelmu pada semester aktif. Angka nilai tetap bersifat privat.
        </div>
      `;
    }
  }

  function exportClassRankingExcel() {
    const { list, semMateri, scope, selectedMatIdx } = getFilteredRankingRows();
    if (!list || list.length === 0) {
      showToast('Tidak ada data ranking kelas untuk diekspor.', true);
      return;
    }

    let rowsForExcel = [];
    let fileName = `Ranking_Antar_Kelas_Smt${APP.adminSem}.xlsx`;

    if (scope === 'antar_kelas_materi') {
      const mCode = semMateri[selectedMatIdx]?.kode_materi || `M${selectedMatIdx + 1}`;
      fileName = `Ranking_Antar_Kelas_${mCode}_Smt${APP.adminSem}.xlsx`;
      rowsForExcel = list.map(r => ({
        'Peringkat': r.rank,
        'Kelas': r.kelas,
        'Jumlah Siswa': r.jumlahSiswa,
        'Nilai Tertinggi': r.maxScore,
        'Nilai Terendah': r.minScore,
        'Tuntas KKM (%)': r.pctTuntasActive,
        [`Rata-rata ${mCode}`]: r.mainScore
      }));
    } else {
      rowsForExcel = list.map(r => ({
        'Peringkat': r.rank,
        'Kelas': r.kelas,
        'Jumlah Siswa': r.jumlahSiswa,
        [`Rata ${semMateri[0]?.kode_materi || 'M1'}`]: r.m1,
        [`Rata ${semMateri[1]?.kode_materi || 'M2'}`]: r.m2,
        [`Rata ${semMateri[2]?.kode_materi || 'M3'}`]: r.m3,
        [`Rata ${semMateri[3]?.kode_materi || 'M4'}`]: r.m4,
        'Rata Active': r.active,
        'Ketuntasan (%)': r.pctTuntas,
        'Rata Nilai Akhir': r.avgAkhir
      }));
    }

    const ws = XLSX.utils.json_to_sheet(rowsForExcel);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Ranking_Kelas');
    XLSX.writeFile(wb, fileName);
    showToast('File Excel Ranking Antar Kelas berhasil diunduh.');
  }

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Filter per kelas & Top 5 Rank Kelas di Dashboard
    onEl('dashKelasFilter', 'change', () => renderDashboard());
    onEl('dashTop5KelasMode', 'change', () => renderDashboardTop5Kelas());

    // 2. Opsi Ranking Antar Kelas + intercept Ekspor Excel khusus Antar Kelas
    ensureRankingScopeOptions();
    const exportBtn = document.getElementById('btnExportRankingExcel');
    if (exportBtn) {
      exportBtn.addEventListener('click', (e) => {
        const scope = document.getElementById('rankScopeSelect')?.value || 'paralel';
        if (scope === 'antar_kelas_paralel' || scope === 'antar_kelas_materi') {
          e.preventDefault();
          e.stopImmediatePropagation();
          exportClassRankingExcel();
        }
      }, true);
    }

    // 3. Portal Publik: Form Cari Peringkat Saya & sinkronisasi tombol Semester
    onEl('pubMyRankForm', 'submit', handleCariPeringkatSaya);
    onEl('btnResetMyRank', 'click', resetCariPeringkatSaya);

    document.querySelectorAll('.pub-sem-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sem = Number(btn.dataset.sem) === 2 ? 2 : 1;
        const badge = document.getElementById('pubMyRankSemBadge');
        if (badge) badge.textContent = `Semester ${sem}`;
        const q = document.getElementById('pubMyRankInput')?.value.trim();
        if (q && q.length >= 2) {
          setTimeout(() => handleCariPeringkatSaya(), 80);
        }
      });
    });
  });

  /* ==========================================================================
     INFORIA PORTAL 3D ENGINE
     - 3D Wireframe Polyhedron + Constellation Particles + Cyber Grid Floor
     - 3-Destination Morph Router (Beranda / Report / Apresiasi)
     - Typewriter Tagline & Quote Synchronizer
     - Pointer Spotlight, 3D Tilt Cards, & Scroll Warp Beam
     ========================================================================== */
  (function initInforiaPortal3D() {
    const DEST_ORDER = ['beranda', 'report', 'apresiasi'];
    let activeDest = 'beranda';
    let isSwitching = false;
    let warpBoost = 0;

    // ------------------------------------------------------------------------
    // A. Typewriter Engine: Tagline Utama + Kutipan Tokoh Informatika
    // ------------------------------------------------------------------------
    const HERO_PHRASES = [
      'Pantau progres Misi dan Quiz secara real-time.',
      'Rayakan setiap apresiasi dan pencapaian terbaik.',
      'Cek posisi peringkat paralelmu secara privat.',
      'Eksplorasi dunia Informatika MAN 1 Jember.'
    ];

    function startHeroTypewriter() {
      const target = document.getElementById('p3dTypewriter');
      if (!target) return;
      let pIdx = 0;
      let cIdx = 0;
      let deleting = false;

      const tick = () => {
        const phrase = HERO_PHRASES[pIdx];
        if (!deleting) {
          cIdx++;
          target.textContent = phrase.slice(0, cIdx);
          if (cIdx >= phrase.length) {
            deleting = true;
            setTimeout(tick, 2200);
            return;
          }
          setTimeout(tick, 38);
        } else {
          cIdx--;
          target.textContent = phrase.slice(0, cIdx);
          if (cIdx <= 0) {
            deleting = false;
            pIdx = (pIdx + 1) % HERO_PHRASES.length;
            setTimeout(tick, 320);
            return;
          }
          setTimeout(tick, 18);
        }
      };
      tick();
    }

    function initQuoteTypewriterSync() {
      const srcEl = document.getElementById('pubQuoteText');
      const outEl = document.getElementById('p3dQuoteDisplay');
      if (!srcEl || !outEl) return;

      let typeTimer = null;
      let lastText = '';

      const playQuote = (raw) => {
        const clean = String(raw || '').trim();
        if (!clean || clean === lastText) return;
        lastText = clean;
        clearInterval(typeTimer);
        outEl.textContent = '';
        let i = 0;
        const step = Math.max(1, Math.ceil(clean.length / 80));
        typeTimer = setInterval(() => {
          i += step;
          outEl.textContent = clean.slice(0, i);
          if (i >= clean.length) clearInterval(typeTimer);
        }, 18);
      };

      playQuote(srcEl.textContent);
      const observer = new MutationObserver(() => playQuote(srcEl.textContent));
      observer.observe(srcEl, { childList: true, characterData: true, subtree: true });
    }

    // ------------------------------------------------------------------------
    // B. Telemetri Angka Melayang di Beranda (Dari Data Publik)
    // ------------------------------------------------------------------------
    function updateBerandaTelemetry() {
      const data = typeof APP !== 'undefined' ? APP.publicData : null;
      if (!data) return;
      const sem = Number(APP.publicSem) === 2 ? data.sem2 : data.sem1;
      const setNum = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined && val !== null) el.textContent = String(val);
      };
      setNum('p3dStatSiswa', sem?.totalSiswa ?? sem?.matrix?.length ?? 0);
      setNum('p3dStatKelas', Array.isArray(data.kelasList) ? data.kelasList.length : 0);
      const semMat = (data.materi || []).filter(m => Number(m.semester) === Number(APP.publicSem));
      setNum('p3dStatMateri', semMat.length || 4);
      setNum('p3dStatAward', Array.isArray(sem?.apresiasi) ? sem.apresiasi.length : 0);
    }

    // ------------------------------------------------------------------------
    // C. Morphing Nav Indicator & Destination Switcher
    // ------------------------------------------------------------------------
    function syncNavIndicator() {
      const nav = document.getElementById('pubDestNav');
      const pill = document.getElementById('pubNavIndicator');
      if (!nav || !pill) return;
      const activeBtn = nav.querySelector(`.p3d-nav-btn[data-dest="${activeDest}"]`);
      if (!activeBtn) return;
      const navRect = nav.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      pill.style.width = `${btnRect.width}px`;
      pill.style.transform = `translateX(${btnRect.left - navRect.left - 4}px)`;
    }

    function revealBlocksIn(container) {
      if (!container) return;
      container.querySelectorAll('.p3d-reveal').forEach((el, idx) => {
        el.classList.remove('in-view');
        setTimeout(() => el.classList.add('in-view'), 70 + idx * 90);
      });
    }

    function goToDestination(dest, instant = false) {
      if (!DEST_ORDER.includes(dest)) dest = 'beranda';
      if (dest === activeDest && !instant) return;
      if (isSwitching && !instant) return;

      const shell = document.getElementById('publicShell');
      const prevPanel = document.querySelector(`.p3d-dest[data-dest-panel="${activeDest}"]`);
      const nextPanel = document.querySelector(`.p3d-dest[data-dest-panel="${dest}"]`);
      if (!nextPanel || !shell) return;

      activeDest = dest;
      shell.setAttribute('data-active-dest', dest);
      warpBoost = instant ? 0 : 1;

      try { sessionStorage.setItem('inforia_pub_dest', dest); } catch (e) {}

      document.querySelectorAll('.p3d-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.dest === dest);
      });
      syncNavIndicator();

      if (instant) {
        document.querySelectorAll('.p3d-dest').forEach(p => p.classList.remove('is-active', 'is-leaving'));
        nextPanel.classList.add('is-active');
        revealBlocksIn(nextPanel);
        return;
      }

      isSwitching = true;
      if (prevPanel) {
        prevPanel.classList.remove('is-active');
        prevPanel.classList.add('is-leaving');
      }

      setTimeout(() => {
        if (prevPanel) prevPanel.classList.remove('is-leaving');
        nextPanel.classList.add('is-active');
        revealBlocksIn(nextPanel);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        isSwitching = false;
      }, 240);
    }

    // ------------------------------------------------------------------------
    // D. Pointer Spotlight, 3D Tilt Cards, & Scroll Progress Beam
    // ------------------------------------------------------------------------
    function initPointerAndScrollEffects() {
      const shell = document.getElementById('publicShell');
      const beam = document.getElementById('p3dScrollBeam');
      const isCoarse = window.matchMedia('(pointer: coarse)').matches;

      window.addEventListener('pointermove', (e) => {
        if (!shell || shell.classList.contains('hidden')) return;
        shell.style.setProperty('--mx', `${e.clientX}px`);
        shell.style.setProperty('--my', `${e.clientY}px`);
      }, { passive: true });

      if (!isCoarse && shell) {
        shell.addEventListener('pointermove', (e) => {
          const card = e.target.closest('.p3d-tilt, .award-card');
          if (!card) return;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-2px)`;
        });

        shell.addEventListener('pointerout', (e) => {
          const card = e.target.closest('.p3d-tilt, .award-card');
          if (card && !card.contains(e.relatedTarget)) {
            card.style.transform = '';
          }
        });
      }

      window.addEventListener('scroll', () => {
        if (!beam || !shell || shell.classList.contains('hidden')) return;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
        beam.style.width = `${pct}%`;
      }, { passive: true });

      window.addEventListener('resize', syncNavIndicator);
    }

    // ------------------------------------------------------------------------
    // E. Real-Time 3D Informatics Canvas (Pure HTML5 Canvas)
    // ------------------------------------------------------------------------
    function init3DCanvas() {
      const canvas = document.getElementById('p3dBgCanvas');
      const shell = document.getElementById('publicShell');
      if (!canvas || !shell) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let w = 0, h = 0, dpr = 1;
      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 1.8);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      // Titik-titik & rusuk Icosahedron 3D (Simbol Dunia Komputasi & Geometri 3D)
      const phi = (1 + Math.sqrt(5)) / 2;
      const rawVerts = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
      ].map(([x, y, z]) => {
        const len = Math.hypot(x, y, z);
        return { x: x / len, y: y / len, z: z / len };
      });

      const edges = [];
      for (let i = 0; i < rawVerts.length; i++) {
        for (let j = i + 1; j < rawVerts.length; j++) {
          const d = Math.hypot(
            rawVerts[i].x - rawVerts[j].x,
            rawVerts[i].y - rawVerts[j].y,
            rawVerts[i].z - rawVerts[j].z
          );
          if (d < 1.15) edges.push([i, j]);
        }
      }

      // Partikel konstelasi & bit biner mengambang
      const nodes = Array.from({ length: 44 }, (_, i) => ({
        x: (Math.random() - 0.5) * 1400,
        y: (Math.random() - 0.5) * 860,
        z: Math.random() * 720 - 160,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24,
        bit: i % 3 === 0 ? (i % 2 === 0 ? '1' : '0') : ''
      }));

      let mx = 0, my = 0, rotX = 0.25, rotY = 0;
      let shiftX = 0.22;

      window.addEventListener('pointermove', (e) => {
        mx = (e.clientX / Math.max(1, w) - 0.5) * 2;
        my = (e.clientY / Math.max(1, h) - 0.5) * 2;
      }, { passive: true });

      const project = (x, y, z, cx, cy, fov = 560) => {
        const scale = fov / Math.max(120, fov + z);
        return { sx: cx + x * scale, sy: cy + y * scale, scale };
      };

      const renderFrame = () => {
        requestAnimationFrame(renderFrame);
        if (shell.classList.contains('hidden')) return;

        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const emerald = isLight ? '0, 138, 66' : '0, 166, 80';
        const cyan = isLight ? '2, 132, 199' : '56, 189, 248';
        const amber = isLight ? '217, 119, 6' : '251, 191, 36';

        ctx.clearRect(0, 0, w, h);

        // Smooth morph posisi polyhedron sesuai destinasi aktif
        const targetShift = activeDest === 'beranda' ? 0.24 : (activeDest === 'report' ? -0.28 : 0.0);
        shiftX += (targetShift - shiftX) * 0.045;
        warpBoost *= 0.92;

        const speed = 0.0045 + warpBoost * 0.032;
        rotY += speed;
        rotX += (my * 0.45 - rotX) * 0.03 + warpBoost * 0.01;

        const scrollOffset = (window.scrollY || 0) * 0.14;

        // 1. Cyber Floor Grid 3D Perspektif
        ctx.save();
        ctx.strokeStyle = `rgba(${emerald}, ${isLight ? 0.11 : 0.13})`;
        ctx.lineWidth = 1;
        const horizonY = h * 0.78;
        const vCount = 12;
        for (let i = -vCount; i <= vCount; i++) {
          ctx.beginPath();
          ctx.moveTo(w / 2 + i * 28 - mx * 18, horizonY);
          ctx.lineTo(w / 2 + i * 165 - mx * 45, h + 40);
          ctx.stroke();
        }
        for (let r = 0; r < 6; r++) {
          const t = (r + ((performance.now() * 0.00018 + warpBoost * 0.08) % 1)) / 6;
          const y = horizonY + Math.pow(t, 2.2) * (h - horizonY + 40);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        ctx.restore();

        // 2. Icosahedron Wireframe 3D Mengambang
        const radius = activeDest === 'beranda'
          ? Math.min(w, h) * 0.28
          : Math.min(w, h) * 0.22;
        const cx = w * 0.5 + (w > 960 ? w * shiftX : 0) + mx * 22;
        const cy = h * 0.46 - scrollOffset * 0.25 + my * 18;

        const cosY = Math.cos(rotY + mx * 0.35), sinY = Math.sin(rotY + mx * 0.35);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const projectedVerts = rawVerts.map(v => {
          const rx = v.x * cosY - v.z * sinY;
          const rz1 = v.x * sinY + v.z * cosY;
          const ry = v.y * cosX - rz1 * sinX;
          const rz = v.y * sinX + rz1 * cosX;
          return project(rx * radius, ry * radius, rz * radius + 240, cx, cy);
        });

        const wireColor = activeDest === 'apresiasi' ? amber : (activeDest === 'report' ? cyan : emerald);
        ctx.strokeStyle = `rgba(${wireColor}, ${isLight ? 0.22 : 0.28})`;
        ctx.lineWidth = 1.25;
        edges.forEach(([a, b]) => {
          ctx.beginPath();
          ctx.moveTo(projectedVerts[a].sx, projectedVerts[a].sy);
          ctx.lineTo(projectedVerts[b].sx, projectedVerts[b].sy);
          ctx.stroke();
        });

        projectedVerts.forEach(p => {
          ctx.fillStyle = `rgba(${wireColor}, ${isLight ? 0.5 : 0.72})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(1.5, 3 * p.scale), 0, Math.PI * 2);
          ctx.fill();
        });

        // 3. Partikel Konstelasi & Simbol Biner 0/1
        ctx.font = '700 11px "JetBrains Mono", monospace';
        const projNodes = nodes.map(n => {
          n.x += n.vx;
          n.y += n.vy;
          n.z -= warpBoost * 14;
          if (n.x > 740 || n.x < -740) n.vx *= -1;
          if (n.y > 460 || n.y < -460) n.vy *= -1;
          if (n.z < -220) n.z = 560;
          return { n, p: project(n.x - mx * 32, n.y - scrollOffset * 0.4, n.z + 320, w / 2, h / 2) };
        });

        for (let i = 0; i < projNodes.length; i++) {
          const a = projNodes[i];
          if (a.n.bit) {
            ctx.fillStyle = `rgba(${emerald}, ${Math.min(0.45, 0.25 * a.p.scale)})`;
            ctx.fillText(a.n.bit, a.p.sx, a.p.sy);
          } else {
            ctx.fillStyle = `rgba(${cyan}, ${Math.min(0.55, 0.35 * a.p.scale)})`;
            ctx.beginPath();
            ctx.arc(a.p.sx, a.p.sy, Math.max(1, 2 * a.p.scale), 0, Math.PI * 2);
            ctx.fill();
          }

          for (let j = i + 1; j < projNodes.length; j++) {
            const b = projNodes[j];
            const dist = Math.hypot(a.p.sx - b.p.sx, a.p.sy - b.p.sy);
            if (dist < 118) {
              const alpha = (1 - dist / 118) * (isLight ? 0.1 : 0.15);
              ctx.strokeStyle = `rgba(${emerald}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(a.p.sx, a.p.sy);
              ctx.lineTo(b.p.sx, b.p.sy);
              ctx.stroke();
            }
          }
        }
      };

      requestAnimationFrame(renderFrame);
    }

    // ------------------------------------------------------------------------
    // F. Boot Portal 3D saat DOM siap
    // ------------------------------------------------------------------------
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('[data-dest], [data-go]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.dest || btn.dataset.go;
          if (target) goToDestination(target);
        });
      });

      document.querySelectorAll('.pub-sem-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          setTimeout(updateBerandaTelemetry, 120);
        });
      });

      // Pintasan keyboard 1/2/3 saat tidak sedang mengetik di input
      document.addEventListener('keydown', (e) => {
        const shell = document.getElementById('publicShell');
        if (!shell || shell.classList.contains('hidden')) return;
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        if (e.key === '1') goToDestination('beranda');
        if (e.key === '2') goToDestination('report');
        if (e.key === '3') goToDestination('apresiasi');
      });

      let savedDest = 'beranda';
      try { savedDest = sessionStorage.getItem('inforia_pub_dest') || 'beranda'; } catch (e) {}
      goToDestination(savedDest, true);

      startHeroTypewriter();
      initQuoteTypewriterSync();
      initPointerAndScrollEffects();
      init3DCanvas();

      // Sinkronkan telemetri angka begitu data publik selesai dimuat
      let tries = 0;
      const pollTimer = setInterval(() => {
        tries++;
        updateBerandaTelemetry();
        if ((typeof APP !== 'undefined' && APP.publicData) || tries > 45) {
          clearInterval(pollTimer);
        }
      }, 250);
    });
  })();

  /* Interaksi Bit Biner pada Aksen Informatika Beranda */
  document.addEventListener('DOMContentLoaded', () => {
    const bitRow = document.getElementById('p3dBinaryRow');
    const decEl = document.getElementById('p3dDecimalReadout');
    if (!bitRow || !decEl) return;

    const updateDec = () => {
      const bits = Array.from(bitRow.querySelectorAll('.p3d-bit'))
        .map(b => (b.dataset.bit === '1' ? '1' : '0'))
        .join('');
      decEl.textContent = 'DEC: ' + parseInt(bits, 2);
    };

    bitRow.addEventListener('click', (e) => {
      const btn = e.target.closest('.p3d-bit');
      if (!btn) return;
      const next = btn.dataset.bit === '1' ? '0' : '1';
      btn.dataset.bit = next;
      btn.textContent = next;
      btn.classList.toggle('is-one', next === '1');
      updateDec();
    });

    updateDec();
  });
</script>