// --- KONFIGURASI ---
const API_URL = "https://script.google.com/macros/s/AKfycbzyxLfmqst1okYpBLjjCaQhSZXtWZ9Q3kFRlPD2cS9wamH1G5EW2ueogflVH1fwVXFM/exec";
const TOKEN_KEY = "keuangan_retro_token";

let allData = [];
let myChart = null;
let rankDataCache = { masuk: [], keluar: [], saldo: [] };
let catArrayCache = [];
let katModalState = {
  kategori: '',
  jenis: '',
  data: [],
  sortCol: 'tanggal',
  sortDir: 'desc'
};

const katPemasukan = ["Gaji", "Fee", "Hasil Usaha", "THR", "Lain-lain"];
const katPengeluaran = [
  "Top Up DANA", "Ibuke", "Keperluan Pribadi", "Keperluan Rumah Tangga",
  "Keperluan Jajan", "Menabung", "Arisan", "Kondangan",
  "Liburan/Jalan-jalan", "Olahraga", "Zakat/Shodaqoh", "Lain-lain"
];

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeText(true);
  }
  document.getElementById("tanggal").valueAsDate = new Date();
  setupFilters();

  const savedToken = sessionStorage.getItem(TOKEN_KEY);
  if (savedToken) {
    fetchData();
  } else {
    showLoginScreen();
  }
});

// --- HELPER UI & API ---
function showLoading(isVisible) {
  document.getElementById('loadingOverlay').style.display = isVisible ? 'flex' : 'none';
}

function showLoginScreen(errorMessage = "") {
  const loginOverlay = document.getElementById('loginOverlay');
  const appContainer = document.getElementById('appContainer');
  const loginError = document.getElementById('loginError');
  const inputPassword = document.getElementById('loginPassword');

  appContainer.classList.add('hidden');
  loginOverlay.classList.remove('hidden');
  loginOverlay.classList.add('flex');

  if (errorMessage) {
    loginError.innerText = errorMessage;
    loginError.classList.remove('hidden');
  } else {
    loginError.innerText = "";
    loginError.classList.add('hidden');
  }

  inputPassword.focus();
}

function showAppContainer() {
  const loginOverlay = document.getElementById('loginOverlay');
  const appContainer = document.getElementById('appContainer');

  loginOverlay.classList.add('hidden');
  loginOverlay.classList.remove('flex');
  appContainer.classList.remove('hidden');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function apiCall(action, payload = {}, options = {}) {
  if (!API_URL || API_URL.includes("PASTE_URL_WEB_APP")) {
    throw new Error("API_URL di file app.js belum diisi dengan URL Web App Google Apps Script.");
  }

  const token = options.tokenOverride !== undefined
    ? options.tokenOverride
    : sessionStorage.getItem(TOKEN_KEY);

  const body = { action, ...payload };
  if (!options.skipToken && token) {
    body.token = token;
  }

  const response = await fetch(API_URL, {
    method: "POST",
    redirect: "follow",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(body)
  });

  const text = await response.text();
  let result;
  try {
    result = JSON.parse(text);
  } catch (err) {
    throw new Error("Respons server tidak valid. Pastikan URL Web App benar dan akses diset ke 'Anyone'.");
  }

  if (result.unauthorized && !options.ignoreUnauthorized) {
    forceLogout(result.message || "Sesi berakhir. Silakan login kembali.");
  }

  return result;
}

// --- AUTENTIKASI ---
function togglePasswordVisibility() {
  const input = document.getElementById('loginPassword');
  const btn = document.getElementById('btnTogglePassword');
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerText = 'TUTUP';
  } else {
    input.type = 'password';
    btn.innerText = 'LIHAT';
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const inputPassword = document.getElementById('loginPassword');
  const btnLogin = document.getElementById('btnLogin');
  const loginError = document.getElementById('loginError');

  const password = inputPassword.value;
  btnLogin.disabled = true;
  btnLogin.innerText = "MEMVERIFIKASI...";
  loginError.classList.add('hidden');

  try {
    const res = await apiCall('login', { password }, { skipToken: true, ignoreUnauthorized: true });
    if (res.success && res.token) {
      sessionStorage.setItem(TOKEN_KEY, res.token);
      inputPassword.value = "";
      inputPassword.type = "password";
      document.getElementById('btnTogglePassword').innerText = "LIHAT";
      await fetchData();
    } else {
      loginError.innerText = res.message || "Login gagal.";
      loginError.classList.remove('hidden');
      inputPassword.select();
    }
  } catch (err) {
    loginError.innerText = err.message || "Gagal terhubung ke server.";
    loginError.classList.remove('hidden');
  } finally {
    btnLogin.disabled = false;
    btnLogin.innerText = "MASUK";
  }
}

function forceLogout(errorMessage = "") {
  sessionStorage.removeItem(TOKEN_KEY);
  allData = [];
  catArrayCache = [];
  rankDataCache = { masuk: [], keluar: [], saldo: [] };
  if (myChart) {
    myChart.destroy();
    myChart = null;
  }
  closeKategoriModal();
  closeRankingModal();
  cancelEditMode();
  showLoading(false);
  showLoginScreen(errorMessage);
}

function logout() {
  const currentToken = sessionStorage.getItem(TOKEN_KEY);
  if (currentToken) {
    apiCall('logout', {}, { tokenOverride: currentToken, ignoreUnauthorized: true }).catch(() => {});
  }
  forceLogout("");
}

// --- TEMA ---
function toggleDarkMode() {
  const isDark = document.body.classList.toggle('dark-mode');
  updateThemeText(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  if (allData.length > 0 && !document.getElementById('appContainer').classList.contains('hidden')) {
    renderChart();
  }
}

function updateThemeText(isDark) {
  document.querySelectorAll('.theme-text').forEach(el => {
    el.innerText = isDark ? 'LIGHT MODE' : 'DARK MODE';
  });
}

// --- FORM & FORMATTER ---
function updateKategori(callbackValue = null) {
  const jenis = document.getElementById("jenis").value;
  const selectKategori = document.getElementById("kategori");

  selectKategori.innerHTML = '<option value="" disabled selected>Pilih Kategori</option>';
  const options = jenis === "Pemasukan" ? katPemasukan : katPengeluaran;
  options.forEach(opt => {
    selectKategori.innerHTML += `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`;
  });

  if (callbackValue) {
    if (options.includes(callbackValue)) {
      selectKategori.value = callbackValue;
    } else {
      selectKategori.value = "Lain-lain";
      document.getElementById("kategoriManual").value = callbackValue;
    }
  }
  checkLainLain();
}

function checkLainLain() {
  const kategori = document.getElementById("kategori").value;
  const divManual = document.getElementById("divKategoriManual");
  const inputManual = document.getElementById("kategoriManual");
  if (kategori === "Lain-lain") {
    divManual.classList.remove("hidden");
    inputManual.required = true;
  } else {
    divManual.classList.add("hidden");
    inputManual.required = false;
    inputManual.value = "";
  }
}

function formatRupiahInput(input) {
  let value = String(input.value).replace(/[^,\d]/g, '').toString();
  let split = value.split(',');
  let sisa = split[0].length % 3;
  let rupiah = split[0].substr(0, sisa);
  let ribuan = split[0].substr(sisa).match(/\d{3}/gi);
  if (ribuan) rupiah += (sisa ? '.' : '') + ribuan.join('.');
  rupiah = split[1] !== undefined ? rupiah + ',' + split[1] : rupiah;
  input.value = rupiah;
}

function formatRupiahText(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka);
}

function parseBulanTahun(yyyyMM) {
  const parts = yyyyMM.split('-');
  const bln = parseInt(parts[1], 10) - 1;
  const namaBulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
  return `${namaBulan[bln]} ${parts[0]}`;
}

// --- CRUD API ---
async function fetchData() {
  showLoading(true);
  try {
    const res = await apiCall('getData');
    if (res.unauthorized) return;

    if (!res.success) {
      Swal.fire({
        title: "Error!",
        text: "Gagal mengambil data: " + (res.message || "Terjadi kesalahan."),
        icon: "error",
        customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
        buttonsStyling: false
      });
      return;
    }

    allData = res.data || [];
    showAppContainer();
    renderUI();
    renderChart();
  } catch (err) {
    Swal.fire({
      title: "Error!",
      text: "Gagal mengambil data: " + err.message,
      icon: "error",
      customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
      buttonsStyling: false
    });
    if (document.getElementById('appContainer').classList.contains('hidden')) {
      showLoginScreen(err.message);
    }
  } finally {
    showLoading(false);
  }
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const formObj = {
    id: document.getElementById('transaksiId').value,
    tanggal: document.getElementById('tanggal').value,
    jenis: document.getElementById('jenis').value,
    kategori: document.getElementById('kategori').value,
    kategoriManual: document.getElementById('kategoriManual').value,
    keterangan: document.getElementById('keterangan').value,
    nominal: document.getElementById('nominal').value
  };

  const btn = document.getElementById('btnSubmit');
  const textLama = btn.innerText;
  btn.innerText = "PROSES...";
  btn.disabled = true;

  try {
    const res = await apiCall('saveData', { payload: formObj });
    if (res.unauthorized) {
      btn.innerText = textLama;
      btn.disabled = false;
      return;
    }

    if (res.success) {
      Swal.fire({
        title: 'BERHASIL!',
        text: res.message,
        icon: 'success',
        customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
        buttonsStyling: false
      });
      cancelEditMode();
      await fetchData();
    } else {
      Swal.fire({
        title: 'GAGAL!',
        text: res.message,
        icon: 'error',
        customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
        buttonsStyling: false
      });
      btn.innerText = textLama;
      btn.disabled = false;
    }
  } catch (err) {
    Swal.fire({
      title: 'GAGAL!',
      text: err.message,
      icon: 'error',
      customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
      buttonsStyling: false
    });
    btn.innerText = textLama;
    btn.disabled = false;
  }
}

function startEditTransaction(id) {
  const item = allData.find(row => row.id === id);
  if (!item) return;

  document.getElementById('transaksiId').value = item.id;
  document.getElementById('tanggal').value = item.tanggal;
  document.getElementById('jenis').value = item.jenis;
  document.getElementById('keterangan').value = item.keterangan;

  const elNominal = document.getElementById('nominal');
  elNominal.value = item.nominal;
  formatRupiahInput(elNominal);

  updateKategori(item.kategori);

  document.getElementById('formTitle').innerText = "Edit Transaksi #" + item.id;
  const btnSubmit = document.getElementById('btnSubmit');
  btnSubmit.innerText = "UPDATE DATA";
  document.getElementById('btnBatalEdit').classList.remove('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEditMode() {
  document.getElementById('financeForm').reset();
  document.getElementById('transaksiId').value = "";
  document.getElementById("tanggal").valueAsDate = new Date();

  document.getElementById('formTitle').innerText = "Input Transaksi";
  const btnSubmit = document.getElementById('btnSubmit');
  btnSubmit.innerText = "SIMPAN DATA";
  btnSubmit.disabled = false;

  document.getElementById('btnBatalEdit').classList.add('hidden');
  updateKategori();
}

function confirmDeleteTransaction(id) {
  Swal.fire({
    title: 'APAKAH ANDA YAKIN?',
    text: "Data transaksi baris #" + id + " akan dihapus permanen dari sistem!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'YA, HAPUS!',
    cancelButtonText: 'BATAL',
    customClass: {
      confirmButton: 'retro-btn-danger px-4 py-2 font-bold uppercase mx-2',
      cancelButton: 'retro-btn px-4 py-2 font-bold uppercase mx-2'
    },
    buttonsStyling: false
  }).then(async (result) => {
    if (!result.isConfirmed) return;

    showLoading(true);
    try {
      const res = await apiCall('deleteData', { id });
      if (res.unauthorized) return;

      if (res.success) {
        Swal.fire({
          title: 'TERHAPUS!',
          text: res.message,
          icon: 'success',
          customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
          buttonsStyling: false
        });
        if (document.getElementById('transaksiId').value == id) {
          cancelEditMode();
        }
        await fetchData();
      } else {
        Swal.fire({
          title: 'GAGAL!',
          text: res.message,
          icon: 'error',
          customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
          buttonsStyling: false
        });
        showLoading(false);
      }
    } catch (err) {
      Swal.fire({
        title: 'GAGAL!',
        text: err.message,
        icon: 'error',
        customClass: { confirmButton: 'retro-btn px-6 py-2 font-bold uppercase' },
        buttonsStyling: false
      });
      showLoading(false);
    }
  });
}

// --- MODAL DETAIL KATEGORI & SORTING ---
function openKategoriModal(index) {
  const target = catArrayCache[index];
  if (!target) return;

  const filtered = allData.filter(
    row => row.kategori === target.kategori && row.jenis === target.jenis
  );

  katModalState = {
    kategori: target.kategori,
    jenis: target.jenis,
    data: filtered,
    sortCol: 'tanggal',
    sortDir: 'desc'
  };

  const warnaJenis = target.jenis === "Pemasukan" ? "text-green-500" : "text-red-500";
  document.getElementById('katModalTitle').innerText = target.kategori;
  document.getElementById('katModalSubtitle').innerHTML =
    `<span class="${warnaJenis}">${escapeHtml(target.jenis.toUpperCase())}</span> • ${filtered.length} Transaksi • Total: ${formatRupiahText(target.total)}`;

  renderKategoriModalTable();

  const modal = document.getElementById('kategoriModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeKategoriModal() {
  const modal = document.getElementById('kategoriModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function sortKategoriModal(col) {
  if (katModalState.sortCol === col) {
    katModalState.sortDir = katModalState.sortDir === 'asc' ? 'desc' : 'asc';
  } else {
    katModalState.sortCol = col;
    katModalState.sortDir = col === 'keterangan' ? 'asc' : 'desc';
  }
  renderKategoriModalTable();
}

function renderKategoriModalTable() {
  const { data, sortCol, sortDir, jenis } = katModalState;

  ['tanggal', 'keterangan', 'nominal'].forEach(col => {
    const iconEl = document.getElementById('sortIcon-' + col);
    if (col === sortCol) {
      iconEl.innerText = sortDir === 'asc' ? '▲' : '▼';
      iconEl.classList.remove('opacity-50');
    } else {
      iconEl.innerText = '↕';
      iconEl.classList.add('opacity-50');
    }
  });

  const sorted = [...data].sort((a, b) => {
    let cmp = 0;
    if (sortCol === 'tanggal') {
      cmp = (a.tanggal || '').localeCompare(b.tanggal || '');
    } else if (sortCol === 'keterangan') {
      const ketA = (a.keterangan || '').toString().toLowerCase();
      const ketB = (b.keterangan || '').toString().toLowerCase();
      cmp = ketA.localeCompare(ketB);
    } else if (sortCol === 'nominal') {
      cmp = a.nominal - b.nominal;
    }
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const tbody = document.getElementById('katModalTbody');
  tbody.innerHTML = '';

  if (sorted.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" class="p-4 text-center italic opacity-70">Tidak ada transaksi pada kategori ini.</td></tr>`;
    return;
  }

  const warnaNominal = jenis === "Pemasukan" ? "text-green-500 font-bold" : "text-red-500 font-bold";
  const tanda = jenis === "Pemasukan" ? "+" : "-";

  sorted.forEach((row, index) => {
    const bgClass = index % 2 !== 0 ? "row-alt" : "";
    tbody.innerHTML += `
      <tr class="border-b ${bgClass}" style="border-color: var(--border-color);">
        <td class="p-2.5 whitespace-nowrap">${escapeHtml(row.tanggal)}</td>
        <td class="p-2.5">${escapeHtml(row.keterangan || '-')}</td>
        <td class="p-2.5 text-right whitespace-nowrap ${warnaNominal}">${tanda} ${formatRupiahText(row.nominal)}</td>
      </tr>
    `;
  });
}

// --- MODAL RANKING ---
function openRankingModal() {
  document.getElementById('rankingModal').classList.remove('hidden');
  document.getElementById('rankingModal').classList.add('flex');
}

function closeRankingModal() {
  document.getElementById('rankingModal').classList.add('hidden');
  document.getElementById('rankingModal').classList.remove('flex');
}

// --- FILTER & RENDER UI ---
function setupFilters() {
  const elBulan = document.getElementById("filterBulan");
  const elTahun = document.getElementById("filterTahun");
  const namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  namaBulan.forEach((b, idx) => {
    const monthValue = (idx + 1).toString().padStart(2, '0');
    elBulan.innerHTML += `<option value="${monthValue}">${b}</option>`;
  });

  const currYear = new Date().getFullYear();
  for (let i = 2020; i <= currYear + 1; i++) {
    elTahun.innerHTML += `<option value="${i}">${i}</option>`;
  }
  elBulan.value = (new Date().getMonth() + 1).toString().padStart(2, '0');
  elTahun.value = currYear.toString();
}

function renderUI() {
  const filBulan = document.getElementById("filterBulan").value;
  const filTahun = document.getElementById("filterTahun").value;
  const filterPrefix = `${filTahun}-${filBulan}`;

  let totalMasukAll = 0;
  let totalKeluarAll = 0;
  const monthlyStats = {};
  const kategoriAllTimeMap = {};

  allData.forEach(row => {
    if (row.jenis === "Pemasukan") totalMasukAll += row.nominal;
    else if (row.jenis === "Pengeluaran") totalKeluarAll += row.nominal;

    const keyKat = `${row.kategori}|${row.jenis}`;
    if (!kategoriAllTimeMap[keyKat]) {
      kategoriAllTimeMap[keyKat] = { kategori: row.kategori, jenis: row.jenis, total: 0 };
    }
    kategoriAllTimeMap[keyKat].total += row.nominal;

    const mKey = (row.tanggal || "").toString().substring(0, 7);
    if (!mKey) return;

    if (!monthlyStats[mKey]) {
      monthlyStats[mKey] = { label: parseBulanTahun(mKey), masuk: 0, keluar: 0, saldo: 0 };
    }

    if (row.jenis === 'Pemasukan') {
      monthlyStats[mKey].masuk += row.nominal;
      monthlyStats[mKey].saldo += row.nominal;
    } else {
      monthlyStats[mKey].keluar += row.nominal;
      monthlyStats[mKey].saldo -= row.nominal;
    }
  });

  document.getElementById("dashSaldoAll").innerText = formatRupiahText(totalMasukAll - totalKeluarAll);
  document.getElementById("totalPemasukanAllTime").innerText = formatRupiahText(totalMasukAll);
  document.getElementById("totalPengeluaranAllTime").innerText = formatRupiahText(totalKeluarAll);

  const jumlahBulan = Object.keys(monthlyStats).length || 1;
  document.getElementById("avgPemasukanAllTime").innerText = "AVG = " + formatRupiahText(totalMasukAll / jumlahBulan) + " / Bln";
  document.getElementById("avgPengeluaranAllTime").innerText = "AVG = " + formatRupiahText(totalKeluarAll / jumlahBulan) + " / Bln";

  // Rekapan Kategori
  const filterKatJenis = document.getElementById("filterKategoriJenis").value;
  const tbodyKategori = document.getElementById("kategoriTbody");
  tbodyKategori.innerHTML = "";

  catArrayCache = Object.values(kategoriAllTimeMap)
    .filter(item => filterKatJenis === "Semua" || item.jenis === filterKatJenis)
    .sort((a, b) => b.total - a.total);

  if (catArrayCache.length === 0) {
    tbodyKategori.innerHTML = `<tr><td colspan="4" class="p-4 text-center italic opacity-70">Belum ada data rekapan kategori.</td></tr>`;
  } else {
    catArrayCache.forEach((item, idx) => {
      const warnaJenis = item.jenis === "Pemasukan" ? "text-green-500" : "text-red-500";
      tbodyKategori.innerHTML += `
        <tr class="border-b bg-transparent" style="border-color: var(--border-color);">
          <td class="p-2 font-bold">${escapeHtml(item.kategori)}</td>
          <td class="p-2 text-sm font-bold ${warnaJenis}">${escapeHtml(item.jenis)}</td>
          <td class="p-2 text-right whitespace-nowrap">${formatRupiahText(item.total)}</td>
          <td class="p-2 text-center whitespace-nowrap">
            <button onclick="openKategoriModal(${idx})" class="retro-btn text-xs font-bold px-2.5 py-0.5 uppercase">Lihat</button>
          </td>
        </tr>
      `;
    });
  }

  // Peringkat
  const arrBulan = Object.values(monthlyStats);
  rankDataCache.masuk = [...arrBulan].sort((a, b) => b.masuk - a.masuk);
  rankDataCache.keluar = [...arrBulan].sort((a, b) => b.keluar - a.keluar);
  rankDataCache.saldo = [...arrBulan].sort((a, b) => b.saldo - a.saldo);

  const buildList = (arr, key) => arr.map((item, idx) =>
    `<li class="flex justify-between border-b border-dashed border-gray-400 py-1">
      <span>${idx + 1}. ${escapeHtml(item.label)}</span>
      <span>${formatRupiahText(item[key])}</span>
    </li>`
  ).join('');

  document.getElementById('top3Masuk').innerHTML = buildList(rankDataCache.masuk.slice(0, 3), 'masuk') || '<li>Belum ada data</li>';
  document.getElementById('top3Keluar').innerHTML = buildList(rankDataCache.keluar.slice(0, 3), 'keluar') || '<li>Belum ada data</li>';
  document.getElementById('top3Saldo').innerHTML = buildList(rankDataCache.saldo.slice(0, 3), 'saldo') || '<li>Belum ada data</li>';

  document.getElementById('modalMasukList').innerHTML = `<ul class="space-y-2 text-sm">${buildList(rankDataCache.masuk, 'masuk')}</ul>`;
  document.getElementById('modalKeluarList').innerHTML = `<ul class="space-y-2 text-sm">${buildList(rankDataCache.keluar, 'keluar')}</ul>`;
  document.getElementById('modalSaldoList').innerHTML = `<ul class="space-y-2 text-sm">${buildList(rankDataCache.saldo, 'saldo')}</ul>`;

  // Histori Transaksi Bulan Terpilih
  const filteredData = allData.filter(row => (row.tanggal || "").toString().startsWith(filterPrefix));

  let masukBulan = 0;
  let keluarBulan = 0;
  filteredData.forEach(row => {
    if (row.jenis === "Pemasukan") masukBulan += row.nominal;
    else keluarBulan += row.nominal;
  });

  document.getElementById("dashMasuk").innerText = formatRupiahText(masukBulan);
  document.getElementById("dashKeluar").innerText = formatRupiahText(keluarBulan);
  document.getElementById("dashSaldoBulan").innerText = formatRupiahText(masukBulan - keluarBulan);

  const tbodyHistori = document.getElementById("historiTbody");
  tbodyHistori.innerHTML = "";

  if (filteredData.length === 0) {
    tbodyHistori.innerHTML = `<tr><td colspan="6" class="p-4 text-center italic opacity-70">Tidak ada transaksi di bulan ini.</td></tr>`;
  } else {
    [...filteredData]
      .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
      .forEach((row, index) => {
        const bgClass = index % 2 !== 0 ? "row-alt" : "";
        const warnaNominal = row.jenis === "Pemasukan" ? "text-green-500 font-bold" : "text-red-500 font-bold";
        const tanda = row.jenis === "Pemasukan" ? "+" : "-";

        tbodyHistori.innerHTML += `
          <tr class="border-b ${bgClass}" style="border-color: var(--border-color);">
            <td class="p-2 whitespace-nowrap">${escapeHtml(row.tanggal)}</td>
            <td class="p-2">${escapeHtml(row.jenis)}</td>
            <td class="p-2">${escapeHtml(row.kategori)}</td>
            <td class="p-2">${escapeHtml(row.keterangan || '-')}</td>
            <td class="p-2 text-right ${warnaNominal}">${tanda} ${formatRupiahText(row.nominal)}</td>
            <td class="p-2 text-center whitespace-nowrap">
              <button onclick="startEditTransaction(${row.id})" class="retro-btn-warning text-xs font-bold px-2 py-0.5 mr-1 uppercase">Edit</button>
              <button onclick="confirmDeleteTransaction(${row.id})" class="retro-btn-danger text-xs font-bold px-2 py-0.5 uppercase">Del</button>
            </td>
          </tr>
        `;
      });
  }
}

// --- GRAFIK ---
function renderChart() {
  const ctx = document.getElementById('financeChart').getContext('2d');
  const chartFilter = document.getElementById('chartFilter').value;

  const isDark = document.body.classList.contains('dark-mode');
  const textColor = isDark ? '#f3f4f6' : '#111827';
  const gridColor = isDark ? '#374151' : '#e5e7eb';

  const dataBulan = {};
  allData.forEach(row => {
    const monthKey = (row.tanggal || "").toString().substring(0, 7);
    if (!monthKey) return;
    if (!dataBulan[monthKey]) dataBulan[monthKey] = { masuk: 0, keluar: 0, saldo: 0 };
    if (row.jenis === 'Pemasukan') {
      dataBulan[monthKey].masuk += row.nominal;
      dataBulan[monthKey].saldo += row.nominal;
    } else {
      dataBulan[monthKey].keluar += row.nominal;
      dataBulan[monthKey].saldo -= row.nominal;
    }
  });

  let sortedMonths = Object.keys(dataBulan).sort();
  if (chartFilter !== 'all') {
    const limit = parseInt(chartFilter, 10);
    sortedMonths = sortedMonths.slice(-limit);
  }

  const labels = sortedMonths.map(m => parseBulanTahun(m));
  const dataMasuk = sortedMonths.map(m => dataBulan[m].masuk);
  const dataKeluar = sortedMonths.map(m => dataBulan[m].keluar);
  const dataSaldo = sortedMonths.map(m => dataBulan[m].saldo);

  if (myChart) myChart.destroy();

  myChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Pemasukan',
          data: dataMasuk,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3
        },
        {
          label: 'Pengeluaran',
          data: dataKeluar,
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.3
        },
        {
          label: 'Saldo Bersih',
          data: dataSaldo,
          borderColor: '#3b82f6',
          borderWidth: 3,
          borderDash: [5, 5],
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: textColor,
            font: { family: "'Space Mono', monospace" }
          }
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.dataset.label + ': ' + formatRupiahText(context.parsed.y);
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: textColor, font: { family: "'Space Mono', monospace" } },
          grid: { color: gridColor }
        },
        y: {
          ticks: {
            color: textColor,
            font: { family: "'Space Mono', monospace" },
            callback: function (value) { return 'Rp ' + (value / 1000) + 'k'; }
          },
          grid: { color: gridColor }
        }
      }
    }
  });
}
