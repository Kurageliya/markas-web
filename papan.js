(() => {
  "use strict";

  const M = window.MARKAS;
  const $ = (s, el = document) => el.querySelector(s);
  const BATAS_CEK = 8000; // ms sebelum web dianggap keluar
  const SIMPAN = "markas-repo-v1";
  const UMUR_SIMPAN = 10 * 60 * 1000; // pakai jawaban GitHub yang disimpan selama 10 menit

  const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const singkat = (d) => `${d.getDate()} ${BULAN[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;

  // Selisih hari kalender (dibanding tengah malam waktu lokal), bukan blok 24 jam.
  function sejak(tgl) {
    const tengahMalam = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const hari = Math.round((tengahMalam(new Date()) - tengahMalam(tgl)) / 86400000);
    if (hari <= 0) return "hari ini";
    if (hari === 1) return "kemarin";
    if (hari < 7) return `${hari} hari lalu`;
    if (hari < 30) return `${Math.floor(hari / 7)} minggu lalu`;
    if (hari < 365) return `${Math.min(11, Math.max(1, Math.floor(hari / 30)))} bulan lalu`;
    return `${Math.floor(hari / 365)} tahun lalu`;
  }

  function alamatPendek(url) {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }

  const SVG = "http://www.w3.org/2000/svg";
  function ikon(id) {
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(SVG, "use");
    use.setAttribute("href", `#${id}`);
    svg.append(use);
    return svg;
  }

  function tombolRepo(w) {
    if (!w.repo) return document.createTextNode("");
    if (w.privat) {
      const span = document.createElement("span");
      span.className = "repo-privat";
      span.append(ikon("i-gembok"), " Repo privat");
      return span;
    }
    const a = document.createElement("a");
    a.className = "plat-kecil";
    a.href = `https://github.com/${M.github}/${w.repo}`;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", `Repo ${w.nama} di GitHub`);
    a.append(ikon("i-kode"), " Repo");
    return a;
  }

  function el(tag, kelas, teks) {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks != null) e.textContent = teks;
    return e;
  }

  // ---------- papan atas ----------
  const daftar = $("[data-daftar]");
  const cetakan = $("#t-baris");
  const barisWeb = [];   // { w, li } untuk papan atas
  const barisLaci = [];  // { w, li } untuk laci

  for (const w of M.web) {
    const li = cetakan.content.firstElementChild.cloneNode(true);
    const foto = $(".pasfoto", li);
    if (w.foto) {
      foto.src = w.foto;
      foto.alt = `Tampilan depan ${w.nama}`;
    } else {
      foto.replaceWith(el("span", "pasfoto pasfoto-kosong"));
    }
    const plat = $(".plat", li);
    plat.href = w.url;
    plat.setAttribute("aria-label", `Buka ${w.nama} (${alamatPendek(w.url)})`);
    $(".plat-nama", plat).textContent = w.nama;
    // Alamat lengkap, boleh patah setelah "/" supaya tidak terpotong di ponsel.
    const alamat = $(".plat-alamat span", plat);
    alamatPendek(w.url).split("/").forEach((bagian, i) => {
      if (i) alamat.append("/", document.createElement("wbr"));
      alamat.append(bagian);
    });
    $(".ket-catatan", li).textContent = w.catatan || "";
    $(".aksi", li).append(tombolRepo(w));
    daftar.append(li);
    barisWeb.push({ w, li });
  }

  // ---------- laci ----------
  const laci = $("[data-laci]");
  for (const w of M.belakangLayar || []) {
    const li = el("li", "laci-item");
    const meta = el("p", "laci-meta");
    meta.append(el("span", "laci-jenis", w.jenis || ""), el("span", "ket-tanggal"));
    const aksi = el("div", "aksi");
    aksi.append(tombolRepo(w));
    li.append(el("span", "label-laci", w.nama), el("p", "laci-catatan", w.catatan || ""), meta, aksi);
    laci.append(li);
    barisLaci.push({ w, li });
  }

  // ---------- tanggal ----------
  function pasangTanggal(peta, dariGitHub) {
    for (const { w, li } of [...barisWeb, ...barisLaci]) {
      const elTgl = $(".ket-tanggal", li);
      const live = peta && peta[(w.repo || "").toLowerCase()];
      const iso = live || w.diperbarui;
      if (!elTgl || !iso) continue;
      const d = new Date(live ? iso : `${iso}T12:00:00`);
      if (Number.isNaN(d.getTime())) continue;
      elTgl.textContent = `diperbarui ${sejak(d)}`;
      elTgl.title = live ? `Push terakhir ${singkat(d)} (dari GitHub)` : `Catatan ${singkat(d)}`;
      elTgl.classList.toggle("cadangan", !live && !!w.privat);
    }
    const kaki = $("[data-catatan-tanggal]");
    kaki.hidden = dariGitHub;
    if (!dariGitHub) {
      kaki.textContent = "GitHub lagi nggak bisa ditanya (offline atau kena batas), jadi tanggalnya pakai catatan terakhir.";
    }
  }

  function bacaSimpanan() {
    try {
      const s = JSON.parse(localStorage.getItem(SIMPAN) || "null");
      if (s && s.peta && Date.now() - s.waktu < UMUR_SIMPAN) return s.peta;
    } catch (_) { /* penyimpanan diblokir: abaikan */ }
    return null;
  }

  async function ambilTanggal() {
    const simpanan = bacaSimpanan();
    if (simpanan) return pasangTanggal(simpanan, true);
    pasangTanggal(null, true);
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 10000);
      const r = await fetch(`https://api.github.com/users/${M.github}/repos?per_page=100&sort=pushed`, {
        headers: { Accept: "application/vnd.github+json" },
        signal: ctl.signal,
      });
      clearTimeout(t);
      if (!r.ok) throw new Error(`GitHub ${r.status}`);
      const repos = await r.json();
      const peta = {};
      for (const x of repos) peta[x.name.toLowerCase()] = x.pushed_at;
      try { localStorage.setItem(SIMPAN, JSON.stringify({ waktu: Date.now(), peta })); } catch (_) { /* abaikan */ }
      pasangTanggal(peta, true);
    } catch (_) {
      pasangTanggal(null, false);
    }
  }

  // ---------- status online ----------
  const ringkas = $("[data-ringkas]");      // live: hanya diisi kalau sudah selesai
  const kemajuan = $("[data-kemajuan]");    // tidak live: hitungan 1/7, 2/7, …
  const tombolUlang = $("[data-cek-ulang]");
  let sedangAbsen = false;

  function setStatus(li, status, nama) {
    li.dataset.status = status;
    const teks = { cek: "Lagi dicek…", ada: "Online", keluar: "Nggak bisa dibuka" }[status];
    $("[data-teks-status]", li).textContent = teks;
    $(".rel", li).setAttribute("aria-label", `Status ${nama}: ${teks}`);
  }

  // Gambar kecil di web itu: cuma kebuka kalau webnya benar-benar ada (bukan 404/500).
  function cekGambar(src) {
    return new Promise((selesai) => {
      const img = new Image();
      const t = setTimeout(() => { img.src = ""; selesai(false); }, BATAS_CEK);
      img.onload = () => { clearTimeout(t); selesai(true); };
      img.onerror = () => { clearTimeout(t); selesai(false); };
      img.src = src;
    });
  }

  // Tanpa gambar: minta halamannya lewat CORS dan lihat status HTTP-nya.
  async function cekHalaman(url) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), BATAS_CEK);
    try {
      const r = await fetch(url, { method: "HEAD", mode: "cors", cache: "no-store", signal: ctl.signal });
      return r.ok;
    } catch (_) {
      return false;
    } finally {
      clearTimeout(t);
    }
  }

  function cek(w) {
    const sep = (u) => (u.includes("?") ? "&" : "?");
    if (w.cek) {
      const src = new URL(w.cek, w.url).href;
      return cekGambar(`${src}${sep(src)}cek=${Date.now()}`);
    }
    return cekHalaman(w.url);
  }

  function tulisRingkas(ada, total) {
    if (ada === total) {
      ringkas.textContent = `Semua ${total} web lagi ada di tempat.`;
    } else if (ada === 0) {
      ringkas.textContent = navigator.onLine === false
        ? "Kamu lagi offline, jadi semua kelihatan keluar."
        : "Nggak ada satu pun yang jawab. Coba absen ulang sebentar lagi.";
    } else {
      ringkas.textContent = `${ada} dari ${total} web lagi ada di tempat.`;
    }
  }

  async function absen() {
    if (sedangAbsen) return;
    sedangAbsen = true;
    tombolUlang.setAttribute("aria-disabled", "true");
    const total = barisWeb.length;
    let selesai = 0, ada = 0;
    for (const { w, li } of barisWeb) setStatus(li, "cek", w.nama);
    ringkas.textContent = "";
    kemajuan.hidden = false;
    kemajuan.textContent = `Lagi absen satu-satu… 0/${total}`;
    await Promise.all(barisWeb.map(async ({ w, li }) => {
      const ok = await cek(w);
      selesai++; if (ok) ada++;
      setStatus(li, ok ? "ada" : "keluar", w.nama);
      kemajuan.textContent = `Lagi absen satu-satu… ${selesai}/${total}`;
    }));
    kemajuan.hidden = true;
    tulisRingkas(ada, total);
    tombolUlang.removeAttribute("aria-disabled");
    sedangAbsen = false;
  }

  tombolUlang.addEventListener("click", absen);

  // ---------- jam & kalender ----------
  const strip = $("[data-strip]");
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const p = i % 3 === 0 ? 31 : 34;
    const l = document.createElementNS(SVG, "line");
    l.setAttribute("x1", 50 + Math.sin(a) * p);
    l.setAttribute("y1", 50 - Math.cos(a) * p);
    l.setAttribute("x2", 50 + Math.sin(a) * 38);
    l.setAttribute("y2", 50 - Math.cos(a) * 38);
    if (i % 3 === 0) l.setAttribute("class", "tebal");
    strip.append(l);
  }
  const jarum = { j: $("[data-j]"), m: $("[data-m]"), d: $("[data-d]") };
  const jam = $("[data-jam]");
  const kal = { hari: $("[data-hari]"), tgl: $("[data-tgl]"), bln: $("[data-bln]") };
  const tenang = matchMedia("(prefers-reduced-motion: reduce)");

  function putar() {
    const n = new Date();
    const s = n.getSeconds(), m = n.getMinutes() + s / 60, h = (n.getHours() % 12) + m / 60;
    jarum.j.setAttribute("transform", `rotate(${h * 30} 50 50)`);
    jarum.m.setAttribute("transform", `rotate(${m * 6} 50 50)`);
    jarum.d.setAttribute("transform", `rotate(${s * 6} 50 50)`);
    jam.setAttribute("aria-label", `Jam dinding, pukul ${String(n.getHours()).padStart(2, "0")}.${String(n.getMinutes()).padStart(2, "0")}`);
    kal.hari.textContent = HARI[n.getDay()];
    kal.tgl.textContent = n.getDate();
    kal.bln.textContent = BULAN[n.getMonth()];
  }
  putar();
  let detak = null;
  function jalankanJam() {
    clearInterval(detak);
    document.documentElement.classList.toggle("tenang", tenang.matches);
    detak = setInterval(putar, tenang.matches ? 30000 : 1000);
  }
  jalankanJam();
  tenang.addEventListener?.("change", jalankanJam);

  ambilTanggal();
  absen();
})();
