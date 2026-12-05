// =========================================================================
// DATA BAWAAN (DEFAULT) RAYON CICURUG 9 - SMK WIKRAMA BOGOR
// =========================================================================
const DEFAULT_DATA = {
  struktur: [
    {
      id: "sec-1",
      nama: "Pembimbing Rayon",
      deskripsi: "Guru pembina karakter, kedisiplinan, dan penghubung orang tua siswa Rayon Cicurug 9",
      level: "pembina",
      anggota: [
        { id: "ang-101", nama: "Ibu Siti Rahmawati, S.Pd.", rombel: "Guru Pembimbing Rayon" }
      ]
    },
    {
      id: "sec-2",
      nama: "Ketua Rayon",
      deskripsi: "Pemimpin utama siswa rayon, koordinator apel pagi/sore dan kegiatan rayon",
      level: "inti",
      anggota: [
        { id: "ang-102", nama: "Muhammad Fajar Ramadhan", rombel: "PPLG XI-2" }
      ]
    },
    {
      id: "sec-3",
      nama: "Wakil Ketua Rayon",
      deskripsi: "Membantu tugas Ketua Rayon dan mengoordinasikan pelaksanaan program antar-seksi",
      level: "inti",
      anggota: [
        { id: "ang-103", nama: "Nadia Putri Salsabila", rombel: "MPLB XI-1" }
      ]
    },
    {
      id: "sec-4",
      nama: "Sekretaris Rayon",
      deskripsi: "Rekap absensi kehadiran harian rayon, notulensi rapat, dan pendataan anggota",
      level: "inti",
      anggota: [
        { id: "ang-104", nama: "Alya Zahra Maharani", rombel: "DKV XI-3" },
        { id: "ang-105", nama: "Raka Aditya Pratama", rombel: "TJKT X-2" }
      ]
    },
    {
      id: "sec-5",
      nama: "Bendahara Rayon",
      deskripsi: "Pengelolaan kas rayon secara transparan dan keperluan sosial/kebersihan",
      level: "inti",
      anggota: [
        { id: "ang-106", nama: "Keyla Ananda Putri", rombel: "PMN XI-2" }
      ]
    },
    {
      id: "sec-6",
      nama: "Seksi K5 (Kebersihan & Lingkungan)",
      deskripsi: "Mengawasi jalannya piket harian, budaya Clean & Green, dan kerapihan ruangan rayon",
      level: "seksi",
      anggota: [
        { id: "ang-107", nama: "Dimas Saputra", rombel: "TJKT XI-1" },
        { id: "ang-108", nama: "Salma Khairunnisa", rombel: "KLN X-1" }
      ]
    },
    {
      id: "sec-7",
      nama: "Seksi Kedisiplinan & Kerapihan",
      deskripsi: "Pengecekan kelengkapan atribut seragam, nametag, dan ketepatan waktu apel rayon",
      level: "seksi",
      anggota: [
        { id: "ang-109", nama: "Reza Pahlevi", rombel: "PPLG XII-1" },
        { id: "ang-110", nama: "Intan Permatasari", rombel: "HTL XI-1" }
      ]
    },
    {
      id: "sec-8",
      nama: "Seksi Kerohanian & Keagamaan",
      deskripsi: "Koordinator tadarus pagi, kultum, shalat berjamaah, dan infak Jumat rayon",
      level: "seksi",
      anggota: [
        { id: "ang-111", nama: "Ahmad Fauzan", rombel: "PPLG X-3" }
      ]
    }
  ],
  piket: [
    { id: "pik-1", hari: "Senin", nama: "Raka Aditya Pratama", rombel: "TJKT X-2", tugas: "Menyapu Ruangan Rayon", selesai: false },
    { id: "pik-2", hari: "Senin", nama: "Salma Khairunnisa", rombel: "KLN X-1", tugas: "Merapikan Meja & Kursi", selesai: false },
    { id: "pik-3", hari: "Selasa", nama: "Ahmad Fauzan", rombel: "PPLG X-3", tugas: "Mengepel & Bersihkan Teras", selesai: false },
    { id: "pik-4", hari: "Selasa", nama: "Nadia Putri Salsabila", rombel: "MPLB XI-1", tugas: "Cek Kebersihan Kaca & Papan", selesai: false },
    { id: "pik-5", hari: "Rabu", nama: "Dimas Saputra", rombel: "TJKT XI-1", tugas: "Menyapu & Buang Sampah", selesai: false },
    { id: "pik-6", hari: "Kamis", nama: "Alya Zahra Maharani", rombel: "DKV XI-3", tugas: "Merapikan Ruangan & Absensi", selesai: false },
    { id: "pik-7", hari: "Jumat", nama: "Keyla Ananda Putri", rombel: "PMN XI-2", tugas: "Jumat Bersih & K5 Menyeluruh", selesai: false },
    { id: "pik-8", hari: "Jumat", nama: "Intan Permatasari", rombel: "HTL XI-1", tugas: "Mengepel & Rapikan Perlengkapan", selesai: false }
  ]
};

const STORAGE_KEY = "rayon_cicurug_9_wikrama_data_v1";
const APPEARANCE_STORAGE_KEY = "rayon_cicurug_9_wikrama_appearance_v2";
const SHARED_CONFIG_STORAGE_KEY = "rayon_cicurug_9_wikrama_shared_config_v1";
const SHARED_DATA_ENDPOINT = "/rest/v1/rayon_data";
const SHARED_SYNC_INTERVAL = 5000;
const HARI_LIST = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
const DEFAULT_APPEARANCE = {
  theme: "light",
  homeBackgroundColor: "",
  homeBackgroundImage: ""
};

let appData = loadData();
let appearance = loadAppearance();
let sharedStorageConfig = loadSharedStorageConfig();
let isAdminMode = true;
let activeHariFilter = "Semua";
let isAppInitialized = false;
let isSharedStorageReady = false;
let sharedLastUpdatedAt = "";
let pendingSharedWrites = 0;
let sharedWriteQueue = Promise.resolve();
let sharedPollingTimer = null;

// =========================================================================
// INISIALISASI & PENYIMPANAN LOCALSTORAGE
// =========================================================================
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Gagal membaca localStorage:", e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  updateStats();
  queueSharedDataSave();
}

function normalizeSupabaseUrl(value) {
  try {
    const url = new URL(value);
    const isLocalHttp = url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1");
    if ((url.protocol !== "https:" && !isLocalHttp) || url.pathname !== "/" || url.search || url.hash) {
      return "";
    }
    return url.origin;
  } catch (e) {
    return "";
  }
}

function loadSharedStorageConfig() {
  try {
    const saved = localStorage.getItem(SHARED_CONFIG_STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    const url = normalizeSupabaseUrl(parsed.url || "");
    return url && typeof parsed.anonKey === "string" && parsed.anonKey.trim()
      ? { url, anonKey: parsed.anonKey.trim() }
      : null;
  } catch (e) {
    console.error("Gagal membaca konfigurasi sinkronisasi:", e);
    return null;
  }
}

function setSharedStorageStatus(state, message) {
  const status = document.getElementById("sharedDataStatus");
  status.className = `cloud-status cloud-status-${state}`;
  status.textContent = message;
}

function isValidSharedData(data) {
  return Boolean(data && Array.isArray(data.struktur) && Array.isArray(data.piket));
}

async function sharedStorageRequest(path, options) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  const headers = {
    apikey: sharedStorageConfig.anonKey,
    ...(options.headers || {})
  };
  if (/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(sharedStorageConfig.anonKey)) {
    headers.Authorization = `Bearer ${sharedStorageConfig.anonKey}`;
  }

  try {
    const response = await fetch(`${sharedStorageConfig.url}${path}`, {
      ...options,
      signal: controller.signal,
      headers
    });
    if (!response.ok) {
      const details = (await response.text()).slice(0, 180);
      throw new Error(`Supabase ${response.status}: ${details || response.statusText}`);
    }
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchSharedData() {
  const response = await sharedStorageRequest(
    `${SHARED_DATA_ENDPOINT}?id=eq.main&select=data,updated_at`,
    { method: "GET" }
  );
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error("Respons data Supabase tidak valid.");
  return rows[0] || null;
}

async function upsertSharedData(data) {
  const response = await sharedStorageRequest(
    `${SHARED_DATA_ENDPOINT}?on_conflict=id`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=representation"
      },
      body: JSON.stringify({ id: "main", data })
    }
  );
  const rows = await response.json();
  if (!Array.isArray(rows) || !rows[0] || !rows[0].updated_at) {
    throw new Error("Supabase tidak mengembalikan waktu pembaruan data.");
  }
  return rows[0];
}

function applySharedDataRecord(record, notify) {
  if (!isValidSharedData(record.data)) {
    throw new Error("Data bersama di Supabase memiliki format yang tidak valid.");
  }
  appData = record.data;
  sharedLastUpdatedAt = record.updated_at || "";
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  if (isAppInitialized) {
    renderAll();
    if (notify) showToast("Data rayon diperbarui dari perangkat lain.");
  }
}

function queueSharedDataSave() {
  if (!isSharedStorageReady) return;
  const snapshot = JSON.parse(JSON.stringify(appData));
  pendingSharedWrites += 1;
  sharedWriteQueue = sharedWriteQueue.then(async () => {
    const record = await upsertSharedData(snapshot);
    sharedLastUpdatedAt = record.updated_at;
    pendingSharedWrites -= 1;
    setSharedStorageStatus("connected", "Tersambung · sinkron otomatis");
  }).catch(error => {
    pendingSharedWrites -= 1;
    console.error("Gagal menyinkronkan data rayon:", error);
    setSharedStorageStatus("error", "Gagal sinkron · perubahan lokal tetap tersimpan");
    showToast("Perubahan tersimpan di perangkat, tetapi gagal disinkronkan.");
  });
}

async function pollSharedData() {
  if (!isSharedStorageReady || pendingSharedWrites > 0) return;
  try {
    const record = await fetchSharedData();
    if (!record) throw new Error("Data bersama di Supabase tidak ditemukan.");
    if (record.updated_at !== sharedLastUpdatedAt) {
      applySharedDataRecord(record, true);
      setSharedStorageStatus("connected", "Tersambung · sinkron otomatis");
    }
  } catch (error) {
    console.error("Gagal memeriksa pembaruan data bersama:", error);
    setSharedStorageStatus("error", "Koneksi terganggu · mencoba lagi otomatis");
  }
}

async function connectSharedStorage() {
  isSharedStorageReady = false;
  setSharedStorageStatus("connecting", "Menghubungkan ke Supabase…");
  const record = await fetchSharedData();
  if (record) {
    applySharedDataRecord(record, false);
  } else {
    const created = await upsertSharedData(appData);
    sharedLastUpdatedAt = created.updated_at;
  }
  isSharedStorageReady = true;
  setSharedStorageStatus("connected", "Tersambung · sinkron otomatis");
  if (!sharedPollingTimer) {
    sharedPollingTimer = setInterval(pollSharedData, SHARED_SYNC_INTERVAL);
  }
  if (isAppInitialized) renderAll();
}

async function initializeSharedStorage() {
  if (sharedStorageConfig) {
    document.getElementById("supabaseUrlInput").value = sharedStorageConfig.url;
    document.getElementById("supabaseAnonKeyInput").value = sharedStorageConfig.anonKey;
    try {
      await connectSharedStorage();
    } catch (error) {
      console.error("Gagal menghubungkan ke Supabase:", error);
      setSharedStorageStatus("error", `Gagal terhubung: ${error.message.slice(0, 100)}`);
    }
  } else {
    setSharedStorageStatus("disconnected", "Belum terhubung · data hanya di perangkat ini");
  }
}

async function configureSharedStorage(event) {
  event.preventDefault();
  const url = normalizeSupabaseUrl(document.getElementById("supabaseUrlInput").value.trim());
  const anonKey = document.getElementById("supabaseAnonKeyInput").value.trim();
  if (!url || !anonKey) {
    showToast("Masukkan Project URL HTTPS dan anon/public key yang valid.");
    return;
  }

  sharedStorageConfig = { url, anonKey };
  try {
    localStorage.setItem(SHARED_CONFIG_STORAGE_KEY, JSON.stringify(sharedStorageConfig));
  } catch (error) {
    console.error("Gagal menyimpan konfigurasi sinkronisasi:", error);
    setSharedStorageStatus("error", "Konfigurasi gagal disimpan di browser");
    showToast("Konfigurasi cloud tidak dapat disimpan di browser ini.");
    return;
  }

  try {
    await connectSharedStorage();
    showToast("Data rayon berhasil disinkronkan dengan Supabase.");
  } catch (error) {
    console.error("Gagal menghubungkan ke Supabase:", error);
    setSharedStorageStatus("error", `Gagal terhubung: ${error.message.slice(0, 100)}`);
    showToast("Gagal menghubungkan. Periksa URL, key, dan tabel Supabase.");
  }
}

function isValidBackgroundImage(image) {
  if (!image) return true;
  if (/^data:image\/(?:png|jpeg|webp|gif);base64,[a-z0-9+/]+=*$/i.test(image)) return true;

  try {
    const url = new URL(image);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (e) {
    return false;
  }
}

function loadAppearance() {
  try {
    const saved = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    if (!saved) return { ...DEFAULT_APPEARANCE };

    const parsed = JSON.parse(saved);
    return {
      theme: parsed.theme === "dark" ? "dark" : "light",
      homeBackgroundColor: /^#[0-9a-f]{6}$/i.test(parsed.homeBackgroundColor)
        ? parsed.homeBackgroundColor
        : DEFAULT_APPEARANCE.homeBackgroundColor,
      homeBackgroundImage: isValidBackgroundImage(parsed.homeBackgroundImage)
        ? parsed.homeBackgroundImage || ""
        : ""
    };
  } catch (e) {
    console.error("Gagal membaca pengaturan tampilan:", e);
    return { ...DEFAULT_APPEARANCE };
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("currentYear").textContent = new Date().getFullYear();
  applyAppearance();
  syncAppearanceControls();
  await initializeSharedStorage();
  renderAll();
  isAppInitialized = true;
});

function applyAppearance() {
  document.body.classList.toggle("dark-mode", appearance.theme === "dark");
  const hero = document.getElementById("beranda");
  const hasCustomBackground = Boolean(appearance.homeBackgroundColor || appearance.homeBackgroundImage);
  hero.classList.toggle("custom-hero-background", hasCustomBackground);

  if (appearance.homeBackgroundImage) {
    const overlay = appearance.theme === "dark" ? "0.48" : "0.28";
    hero.style.background = `linear-gradient(rgba(15, 23, 42, ${overlay}), rgba(15, 23, 42, ${overlay})), url(${JSON.stringify(appearance.homeBackgroundImage)}) center / cover no-repeat`;
  } else if (appearance.homeBackgroundColor) {
    const overlay = appearance.theme === "dark" ? "0.28" : "0";
    hero.style.background = `linear-gradient(rgba(15, 23, 42, ${overlay}), rgba(15, 23, 42, ${overlay})), ${appearance.homeBackgroundColor}`;
  } else {
    hero.style.background = "";
  }

  const themeButton = document.getElementById("themeToggleBtn");
  const themeText = document.getElementById("themeToggleText");
  const themeIcon = document.getElementById("themeToggleIcon");
  const isDark = appearance.theme === "dark";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  themeText.textContent = isDark ? "Mode Terang" : "Mode Gelap";
  themeIcon.setAttribute("data-lucide", isDark ? "sun" : "moon");
  lucide.createIcons();
}

function syncAppearanceControls() {
  document.getElementById("backgroundColorInput").value = appearance.homeBackgroundColor || "#ea580c";
  const imageInput = document.getElementById("backgroundImageInput");
  imageInput.value = appearance.homeBackgroundImage.startsWith("http")
    ? appearance.homeBackgroundImage
    : "";
  imageInput.placeholder = appearance.homeBackgroundImage.startsWith("data:image/")
    ? "Foto pribadi tersimpan"
    : "https://contoh.com/foto.jpg";
}

function saveAppearance(successMessage) {
  applyAppearance();
  syncAppearanceControls();
  try {
    localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance));
    showToast(successMessage);
  } catch (e) {
    console.error("Gagal menyimpan pengaturan tampilan:", e);
    showToast("Tampilan diterapkan, tetapi gagal disimpan di browser ini.");
  }
}

function toggleTheme() {
  appearance.theme = appearance.theme === "dark" ? "light" : "dark";
  saveAppearance(`Mode ${appearance.theme === "dark" ? "gelap" : "terang"} diaktifkan.`);
}

function applyBackground(event) {
  event.preventDefault();
  const color = document.getElementById("backgroundColorInput").value;
  const imageUrl = document.getElementById("backgroundImageInput").value.trim();
  const fileInput = document.getElementById("backgroundFileInput");
  const imageFile = fileInput.files[0];

  if (!/^#[0-9a-f]{6}$/i.test(color)) {
    showToast("Pilih warna background yang valid.");
    return;
  }
  if (!imageFile && imageUrl && !isValidBackgroundImage(imageUrl)) {
    showToast("URL gambar harus menggunakan alamat HTTP atau HTTPS yang valid.");
    return;
  }

  appearance.homeBackgroundColor = color;
  if (!imageFile) {
    appearance.homeBackgroundImage = imageUrl;
    saveAppearance("Tampilan Beranda berhasil diperbarui.");
    return;
  }

  const allowedTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
  if (!allowedTypes.includes(imageFile.type)) {
    showToast("Gunakan gambar PNG, JPG, WEBP, atau GIF.");
    return;
  }
  if (imageFile.size > 3 * 1024 * 1024) {
    showToast("Ukuran gambar maksimal 3 MB.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result !== "string" || !isValidBackgroundImage(reader.result)) {
      showToast("Gambar tidak dapat digunakan sebagai background.");
      return;
    }
    appearance.homeBackgroundImage = reader.result;
    fileInput.value = "";
    saveAppearance("Foto berhasil diterapkan ke Beranda.");
  };
  reader.onerror = () => {
    console.error("Gagal membaca file background:", reader.error);
    showToast("Gagal membaca file gambar.");
  };
  reader.readAsDataURL(imageFile);
}

function resetBackground() {
  appearance.homeBackgroundColor = DEFAULT_APPEARANCE.homeBackgroundColor;
  appearance.homeBackgroundImage = "";
  document.getElementById("backgroundFileInput").value = "";
  saveAppearance("Tampilan Beranda dikembalikan ke pengaturan awal.");
}

function renderAll() {
  renderStruktur();
  renderPiket();
  updateStats();
  lucide.createIcons();
}

function updateStats() {
  const totalSeksi = appData.struktur.length;
  const totalPengurus = appData.struktur.reduce((acc, sec) => acc + sec.anggota.length, 0);
  const totalPiket = appData.piket.length;

  document.getElementById("statTotalSeksi").textContent = totalSeksi;
  document.getElementById("statTotalPengurus").textContent = totalPengurus;
  document.getElementById("statTotalPiket").textContent = totalPiket;
}

// =========================================================================
// MODE KELOLA (ADMIN TOGGLE)
// =========================================================================
function toggleAdminMode() {
  isAdminMode = !isAdminMode;
  const btn = document.getElementById("toggleAdminBtn");
  const text = document.getElementById("adminBtnText");

  if (isAdminMode) {
    document.body.classList.remove("view-only");
    btn.className = "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm border bg-brand-600 text-white border-brand-600 hover:bg-brand-700";
    text.textContent = "Mode Kelola: ON";
    showToast("Mode Kelola aktif — Anda bisa menambah, mengedit, dan menggeser urutan.");
  } else {
    document.body.classList.add("view-only");
    btn.className = "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm border bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200";
    text.textContent = "Mode Lihat";
    showToast("Mode Lihat aktif — Tombol edit disembunyikan.");
  }
}

// =========================================================================
// RENDER & KELOLA STRUKTUR RAYON (TAMBAH, EDIT NAMA, GESER URUTAN)
// =========================================================================
function renderStruktur() {
  const container = document.getElementById("strukturContainer");
  if (appData.struktur.length === 0) {
    container.innerHTML = `
      <div class="bg-white border-2 border-dashed border-brand-200 rounded-2xl p-10 text-center">
        <p class="text-slate-500 font-semibold">Belum ada struktur rayon yang ditambahkan.</p>
        <button onclick="openSeksiModal()" class="mt-3 px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-bold">+ Buat Struktur Pertama</button>
      </div>
    `;
    return;
  }

  container.innerHTML = appData.struktur.map((seksi, index) => {
    // Styling berbeda berdasarkan tingkatan
    let badgeClass = "bg-brand-100 text-brand-700 border-brand-200";
    let badgeLabel = "Seksi Rayon";
    let cardBorder = "border-brand-200/80 bg-white";

    if (seksi.level === "pembina") {
      badgeClass = "bg-gradient-to-r from-brand-600 to-amber-500 text-white border-transparent";
      badgeLabel = "Pembina Utama";
      cardBorder = "border-brand-400 bg-gradient-to-r from-brand-50/90 to-white ring-1 ring-brand-300/60";
    } else if (seksi.level === "inti") {
      badgeClass = "bg-amber-100 text-amber-800 border-amber-300";
      badgeLabel = "Pengurus Inti";
      cardBorder = "border-brand-200 bg-white";
    }

    const isFirst = index === 0;
    const isLast = index === appData.struktur.length - 1;

    const anggotaHTML = seksi.anggota.length > 0
      ? seksi.anggota.map(ang => `
          <div class="flex items-center justify-between gap-3 bg-brand-50/70 hover:bg-brand-100/70 border border-brand-200/60 rounded-xl px-3.5 py-2.5 transition-colors group">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
                ${getInitials(ang.nama)}
              </div>
              <div class="truncate">
                <div class="font-bold text-slate-900 text-sm truncate">${escapeHTML(ang.nama)}</div>
                <div class="text-xs font-semibold text-brand-700 truncate">${escapeHTML(ang.rombel)}</div>
              </div>
            </div>

            <!-- Tombol Edit & Hapus Anggota -->
            <div class="admin-only flex items-center gap-1 shrink-0">
              <button onclick="openAnggotaModal('${seksi.id}', '${ang.id}')" title="Ubah Nama / Rombel" class="p-1.5 rounded-lg text-slate-500 hover:text-brand-600 hover:bg-white transition-colors">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="deleteAnggota('${seksi.id}', '${ang.id}')" title="Hapus Anggota" class="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-white transition-colors">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        `).join("")
      : `<div class="text-xs text-slate-400 italic py-2">Belum ada nama yang diinput pada bagian ini.</div>`;

    return `
      <div class="struktur-card ${seksi.level === "pembina" ? "pembina-card" : ""} rounded-2xl border ${cardBorder} p-5 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${badgeClass}">
                #${index + 1} • ${badgeLabel}
              </span>
              <h3 class="text-lg font-extrabold text-slate-900">${escapeHTML(seksi.nama)}</h3>
              
              <!-- Tombol Ubah Nama Struktur -->
              <button onclick="openSeksiModal('${seksi.id}')" title="Ubah Nama Struktur / Jabatan" class="admin-only inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors">
                <i data-lucide="edit-3" class="w-3 h-3"></i>
                Ubah Nama
              </button>
            </div>
            ${seksi.deskripsi ? `<p class="text-xs text-slate-500">${escapeHTML(seksi.deskripsi)}</p>` : ""}
          </div>

          <!-- Kontrol Urutan & Tambah Anggota -->
          <div class="admin-only flex items-center gap-1.5 self-start sm:self-center shrink-0">
            <!-- Geser Naik -->
            <button onclick="moveSeksi(${index}, -1)" ${isFirst ? "disabled" : ""} title="Geser ke Atas" class="p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-brand-50 hover:text-brand-600 disabled:opacity-30 disabled:pointer-events-none transition-colors">
              <i data-lucide="arrow-up" class="w-4 h-4"></i>
            </button>
            <!-- Geser Turun -->
            <button onclick="moveSeksi(${index}, 1)" ${isLast ? "disabled" : ""} title="Geser ke Bawah" class="p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-brand-50 hover:text-brand-600 disabled:opacity-30 disabled:pointer-events-none transition-colors">
              <i data-lucide="arrow-down" class="w-4 h-4"></i>
            </button>
            <!-- Tambah Nama Anggota -->
            <button onclick="openAnggotaModal('${seksi.id}')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition-colors">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              Tambah Nama
            </button>
            <!-- Hapus Seksi -->
            <button onclick="deleteSeksi('${seksi.id}')" title="Hapus Seksi Ini" class="p-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Daftar Nama di dalam Struktur -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
          ${anggotaHTML}
        </div>
      </div>
    `;
  }).join("");
}

// Geser Urutan Struktur Naik / Turun
function moveSeksi(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= appData.struktur.length) return;

  const temp = appData.struktur[index];
  appData.struktur[index] = appData.struktur[newIndex];
  appData.struktur[newIndex] = temp;

  saveData();
  renderAll();
  showToast("Urutan struktur berhasil diperbarui!");
}

// Modal Tambah / Ubah Nama Struktur (Seksi/Jabatan)
function openSeksiModal(seksiId = null) {
  const modal = document.getElementById("seksiModal");
  const title = document.getElementById("seksiModalTitle");
  const editIdInput = document.getElementById("editSeksiId");
  const namaInput = document.getElementById("seksiNamaInput");
  const deskripsiInput = document.getElementById("seksiDeskripsiInput");
  const levelInput = document.getElementById("seksiLevelInput");

  if (seksiId) {
    const seksi = appData.struktur.find(s => s.id === seksiId);
    if (!seksi) return;
    title.textContent = "Ubah Nama & Detail Struktur";
    editIdInput.value = seksi.id;
    namaInput.value = seksi.nama;
    deskripsiInput.value = seksi.deskripsi || "";
    levelInput.value = seksi.level || "seksi";
  } else {
    title.textContent = "Tambah Seksi / Jabatan Baru";
    editIdInput.value = "";
    namaInput.value = "";
    deskripsiInput.value = "";
    levelInput.value = "seksi";
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  namaInput.focus();
}

function saveSeksi(event) {
  event.preventDefault();
  const editId = document.getElementById("editSeksiId").value;
  const nama = document.getElementById("seksiNamaInput").value.trim();
  const deskripsi = document.getElementById("seksiDeskripsiInput").value.trim();
  const level = document.getElementById("seksiLevelInput").value;

  if (!nama) return;

  if (editId) {
    const seksi = appData.struktur.find(s => s.id === editId);
    if (seksi) {
      seksi.nama = nama;
      seksi.deskripsi = deskripsi;
      seksi.level = level;
      showToast(`Nama struktur diubah menjadi "${nama}"`);
    }
  } else {
    appData.struktur.push({
      id: "sec-" + Date.now(),
      nama,
      deskripsi,
      level,
      anggota: []
    });
    showToast(`Struktur "${nama}" berhasil ditambahkan!`);
  }

  saveData();
  renderAll();
  closeModal("seksiModal");
}

function deleteSeksi(seksiId) {
  const seksi = appData.struktur.find(s => s.id === seksiId);
  if (!seksi) return;

  if (confirm(`Hapus bagian "${seksi.nama}" beserta seluruh daftar nama di dalamnya?`)) {
    appData.struktur = appData.struktur.filter(s => s.id !== seksiId);
    saveData();
    renderAll();
    showToast("Bagian struktur berhasil dihapus.");
  }
}

// Modal Tambah / Edit Nama Anggota dalam Struktur
function openAnggotaModal(seksiId, anggotaId = null) {
  const modal = document.getElementById("anggotaModal");
  const title = document.getElementById("anggotaModalTitle");
  const targetSeksiInput = document.getElementById("targetSeksiId");
  const editAnggotaInput = document.getElementById("editAnggotaId");
  const namaInput = document.getElementById("anggotaNamaInput");
  const rombelInput = document.getElementById("anggotaRombelInput");

  targetSeksiInput.value = seksiId;

  if (anggotaId) {
    const seksi = appData.struktur.find(s => s.id === seksiId);
    const anggota = seksi?.anggota.find(a => a.id === anggotaId);
    if (!anggota) return;

    title.textContent = "Ubah Data Personel";
    editAnggotaInput.value = anggota.id;
    namaInput.value = anggota.nama;
    rombelInput.value = anggota.rombel;
  } else {
    title.textContent = "Tambah Nama ke Struktur";
    editAnggotaInput.value = "";
    namaInput.value = "";
    rombelInput.value = "";
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  namaInput.focus();
}

function saveAnggota(event) {
  event.preventDefault();
  const seksiId = document.getElementById("targetSeksiId").value;
  const anggotaId = document.getElementById("editAnggotaId").value;
  const nama = document.getElementById("anggotaNamaInput").value.trim();
  const rombel = document.getElementById("anggotaRombelInput").value.trim();

  const seksi = appData.struktur.find(s => s.id === seksiId);
  if (!seksi || !nama) return;

  if (anggotaId) {
    const anggota = seksi.anggota.find(a => a.id === anggotaId);
    if (anggota) {
      anggota.nama = nama;
      anggota.rombel = rombel;
      showToast("Data personel berhasil diperbarui!");
    }
  } else {
    seksi.anggota.push({
      id: "ang-" + Date.now(),
      nama,
      rombel
    });
    showToast(`${nama} ditambahkan ke ${seksi.nama}`);
  }

  saveData();
  renderAll();
  closeModal("anggotaModal");
}

function deleteAnggota(seksiId, anggotaId) {
  const seksi = appData.struktur.find(s => s.id === seksiId);
  if (!seksi) return;

  if (confirm("Hapus nama ini dari struktur?")) {
    seksi.anggota = seksi.anggota.filter(a => a.id !== anggotaId);
    saveData();
    renderAll();
    showToast("Personel dihapus dari struktur.");
  }
}

// =========================================================================
// RENDER & KELOLA JADWAL PIKET HARIAN (SENIN - JUMAT)
// =========================================================================
function filterHari(hari) {
  activeHariFilter = hari;
  document.querySelectorAll(".hari-tab").forEach(btn => {
    if (btn.dataset.hari === hari) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  renderPiket();
  lucide.createIcons();
}

function renderPiket() {
  const container = document.getElementById("piketContainer");
  const hariToRender = activeHariFilter === "Semua" ? HARI_LIST : [activeHariFilter];

  container.innerHTML = hariToRender.map(hari => {
    const daftarSiswa = appData.piket.filter(p => p.hari === hari);
    const selesaiCount = daftarSiswa.filter(p => p.selesai).length;

    const listHTML = daftarSiswa.length > 0
      ? daftarSiswa.map(item => `
          <div class="flex items-start justify-between gap-2.5 p-3 rounded-xl border transition-all ${item.selesai ? "bg-emerald-50/70 border-emerald-200" : "bg-brand-50/50 border-brand-100 hover:border-brand-300"}">
            <label class="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">
              <input type="checkbox" ${item.selesai ? "checked" : ""} onchange="togglePiketStatus('${item.id}')" class="mt-1 w-4 h-4 rounded accent-brand-600 cursor-pointer shrink-0" />
              <div class="min-w-0">
                <div class="font-bold text-sm ${item.selesai ? "line-through text-slate-400" : "text-slate-900"} truncate">
                  ${escapeHTML(item.nama)}
                </div>
                <div class="text-xs font-semibold text-brand-700">${escapeHTML(item.rombel)}</div>
                <div class="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <i data-lucide="sparkles" class="w-3 h-3 text-amber-500 shrink-0"></i>
                  <span class="truncate">${escapeHTML(item.tugas)}</span>
                </div>
              </div>
            </label>

            <div class="admin-only flex items-center gap-1 shrink-0">
              <button onclick="openPiketModal('${item.id}')" title="Ubah Jadwal Siswa" class="p-1 text-slate-400 hover:text-brand-600 rounded">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="deletePiket('${item.id}')" title="Hapus dari Jadwal" class="p-1 text-slate-400 hover:text-rose-600 rounded">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        `).join("")
      : `<div class="text-center py-6 text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">Belum ada siswa terjadwal piket hari ${hari}.</div>`;

    return `
      <div class="bg-white rounded-2xl border border-brand-200 shadow-sm overflow-hidden flex flex-col">
        <!-- Header Kartu Hari -->
        <div class="bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3.5 text-white flex items-center justify-between">
          <div>
            <h3 class="font-extrabold text-base tracking-wide">${hari}</h3>
            <span class="text-xs text-brand-100">${selesaiCount}/${daftarSiswa.length} selesai piket</span>
          </div>
          <button onclick="openPiketModal(null, '${hari}')" title="Tambah Siswa ke Hari ${hari}" class="admin-only w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors">
            <i data-lucide="plus" class="w-4 h-4"></i>
          </button>
        </div>

        <!-- Body Daftar Piket -->
        <div class="p-4 space-y-2.5 flex-1">
          ${listHTML}
        </div>
      </div>
    `;
  }).join("");
}

function openPiketModal(piketId = null, defaultHari = "Senin") {
  const modal = document.getElementById("piketModal");
  const title = document.getElementById("piketModalTitle");
  const editIdInput = document.getElementById("editPiketId");
  const hariInput = document.getElementById("piketHariInput");
  const namaInput = document.getElementById("piketNamaInput");
  const rombelInput = document.getElementById("piketRombelInput");
  const tugasInput = document.getElementById("piketTugasInput");

  if (piketId) {
    const item = appData.piket.find(p => p.id === piketId);
    if (!item) return;
    title.textContent = "Ubah Data Jadwal Piket";
    editIdInput.value = item.id;
    hariInput.value = item.hari;
    namaInput.value = item.nama;
    rombelInput.value = item.rombel;
    tugasInput.value = item.tugas;
  } else {
    title.textContent = "Input Siswa ke Jadwal Piket";
    editIdInput.value = "";
    hariInput.value = defaultHari;
    namaInput.value = "";
    rombelInput.value = "";
    tugasInput.value = "";
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  namaInput.focus();
}

function savePiket(event) {
  event.preventDefault();
  const editId = document.getElementById("editPiketId").value;
  const hari = document.getElementById("piketHariInput").value;
  const nama = document.getElementById("piketNamaInput").value.trim();
  const rombel = document.getElementById("piketRombelInput").value.trim();
  const tugas = document.getElementById("piketTugasInput").value.trim();

  if (!nama) return;

  if (editId) {
    const item = appData.piket.find(p => p.id === editId);
    if (item) {
      item.hari = hari;
      item.nama = nama;
      item.rombel = rombel;
      item.tugas = tugas;
      showToast("Data jadwal piket berhasil diperbarui!");
    }
  } else {
    appData.piket.push({
      id: "pik-" + Date.now(),
      hari,
      nama,
      rombel,
      tugas,
      selesai: false
    });
    showToast(`${nama} ditambahkan ke jadwal piket hari ${hari}`);
  }

  saveData();
  renderAll();
  closeModal("piketModal");
}

function togglePiketStatus(piketId) {
  const item = appData.piket.find(p => p.id === piketId);
  if (item) {
    item.selesai = !item.selesai;
    saveData();
    renderAll();
  }
}

function deletePiket(piketId) {
  if (confirm("Hapus siswa ini dari jadwal piket?")) {
    appData.piket = appData.piket.filter(p => p.id !== piketId);
    saveData();
    renderAll();
    showToast("Siswa dihapus dari jadwal piket.");
  }
}

function resetChecklistPiket() {
  appData.piket.forEach(p => (p.selesai = false));
  saveData();
  renderAll();
  showToast("Semua centang piket berhasil di-reset untuk pekan baru!");
}

// =========================================================================
// EKSPOR, IMPOR & RESET DATA
// =========================================================================
function exportDataJSON() {
  const dataStr = JSON.stringify(appData, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rayon-cicurug-9-wikrama-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("File backup JSON berhasil diunduh!");
}

function importDataJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported.struktur && imported.piket) {
        appData = imported;
        saveData();
        renderAll();
        showToast("Data backup berhasil dimuat!");
      } else {
        alert("Format file JSON tidak sesuai.");
      }
    } catch (err) {
      alert("Gagal membaca file JSON.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function resetAllToDefault() {
  if (confirm("Kembalikan seluruh struktur dan jadwal piket ke pengaturan awal?")) {
    appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData();
    renderAll();
    showToast("Data berhasil dikembalikan ke pengaturan awal.");
  }
}

// =========================================================================
// HELPER UTILITIES
// =========================================================================
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function getInitials(name) {
  return name
    .replace(/^(Ibu|Bapak|Pak|Bu)\s+/i, "")
    .split(" ")
    .slice(0, 2)
    .map(n => n[0])
    .join("")
    .toUpperCase();
}

function escapeHTML(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMessage");
  toastMsg.textContent = message;

  toast.classList.remove("translate-y-20", "opacity-0");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0");
  }, 3000);
}