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

  function sejak(tgl) {
    const hari = Math.floor((Date.now() - tgl.getTime()) / 86400000);
    if (hari <= 0) return "hari ini";
    if (hari === 1) return "kemarin";
    if (hari < 7) return `${hari} hari lalu`;
    if (hari < 30) return `${Math.floor(hari / 7)} minggu lalu`;
    if (hari < 365) return `${Math.floor(hari / 30)} bulan lalu`;
    return `${Math.floor(hari / 365)} tahun lalu`;
  }

  function alamatPendek(url) {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }

  function ikon(id) {
    return `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  }

  function tombolRepo(w) {
    if (w.privat) {
      return `<span class="repo-privat">${ikon("i-gembok")} Repo privat</span>`;
    }
    const url = `https://github.com/${M.github}/${w.repo}`;
    return `<a class="plat-kecil" href="${url}" target="_blank" rel="noopener" aria-label="Repo ${w.nama} di GitHub">${ikon("i-kode")} Repo</a>`;
  }

  // ---------- papan atas ----------
  const daftar = $("[data-daftar]");
  const cetakan = $("#t-baris");
  const baris = new Map();

  for (const w of M.web) {
    const li = cetakan.content.firstElementChild.cloneNode(true);
    const foto = $(".pasfoto", li);
    if (w.foto) {
      foto.src = w.foto;
      foto.alt = `Tampilan depan ${w.nama}`;
    } else {
      foto.replaceWith(Object.assign(document.createElement("span"), { className: "pasfoto pasfoto-kosong" }));
    }
    const plat = $(".plat", li);
    plat.href = w.url;
    plat.setAttribute("aria-label", `Buka ${w.nama} (${alamatPendek(w.url)})`);
    $(".plat-nama", plat).textContent = w.nama;
    $(".plat-alamat span", plat).textContent = alamatPendek(w.url);
    $(".ket-catatan", li).textContent = w.catatan;
    $(".aksi", li).innerHTML = tombolRepo(w);
    daftar.append(li);
    baris.set(w.repo, { w, li });
  }

  // ---------- laci ----------
  const laci = $("[data-laci]");
  for (const w of M.belakangLayar || []) {
    const li = document.createElement("li");
    li.className = "laci-item";
    li.innerHTML = `
      <span class="label-laci"></span>
      <p class="laci-catatan"></p>
      <p class="laci-meta"><span class="laci-jenis"></span><span class="ket-tanggal"></span></p>
      <div class="aksi">${tombolRepo(w)}</div>`;
    $(".label-laci", li).textContent = w.nama;
    $(".laci-catatan", li).textContent = w.catatan;
    $(".laci-jenis", li).textContent = w.jenis;
    laci.append(li);
    baris.set(w.repo, { w, li });
  }

  // ---------- tanggal ----------
  function pasangTanggal(peta, dariGitHub) {
    let adaCadangan = false;
    for (const { w, li } of baris.values()) {
      const el = $(".ket-tanggal", li);
      const live = peta && peta[w.repo.toLowerCase()];
      const iso = live || w.diperbarui;
      if (!iso) continue;
      const d = new Date(live ? iso : `${iso}T12:00:00`);
      if (Number.isNaN(d.getTime())) continue;
      if (!live) adaCadangan = true;
      el.textContent = `diperbarui ${sejak(d)}`;
      el.title = live ? `Push terakhir ${singkat(d)} (dari GitHub)` : `Catatan ${singkat(d)}`;
      el.classList.toggle("cadangan", !live && !!w.privat);
    }
    const kaki = $("[data-catatan-tanggal]");
    if (!dariGitHub) {
      kaki.hidden = false;
      kaki.textContent = "GitHub lagi nggak bisa ditanya (offline atau kena batas), jadi tanggalnya pakai catatan terakhir.";
    } else {
      kaki.hidden = true;
    }
    return adaCadangan;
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
  const ringkas = $("[data-ringkas]");
  const tombolUlang = $("[data-cek-ulang]");

  function setStatus(li, status, nama) {
    li.dataset.status = status;
    const teks = { cek: "Lagi dicek…", ada: "Online", keluar: "Nggak bisa dibuka" }[status];
    $("[data-teks-status]", li).textContent = teks;
    $(".rel", li).setAttribute("aria-label", `Status ${nama}: ${teks}`);
  }

  async function cek(w) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), BATAS_CEK);
    try {
      // no-cors: jawaban apa pun (meski buram) berarti servernya menjawab.
      const sep = w.url.includes("?") ? "&" : "?";
      await fetch(`${w.url}${sep}cek=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctl.signal });
      return true;
    } catch (_) {
      return false;
    } finally {
      clearTimeout(t);
    }
  }

  function tulisRingkas(selesai, ada, total) {
    if (selesai < total) {
      ringkas.textContent = `Lagi absen satu-satu… ${selesai}/${total}`;
    } else if (ada === total) {
      ringkas.textContent = `Semua ${total} web lagi ada di tempat.`;
    } else if (ada === 0) {
      ringkas.textContent = navigator.onLine === false
        ? "Kamu lagi offline, jadi semua kelihatan keluar."
        : `Nggak ada satu pun yang jawab. Coba absen ulang sebentar lagi.`;
    } else {
      ringkas.textContent = `${ada} dari ${total} web lagi ada di tempat.`;
    }
  }

  async function absen() {
    tombolUlang.disabled = true;
    const isi = M.web.map((w) => baris.get(w.repo));
    let selesai = 0, ada = 0;
    for (const { w, li } of isi) setStatus(li, "cek", w.nama);
    tulisRingkas(0, 0, isi.length);
    await Promise.all(isi.map(async ({ w, li }) => {
      const ok = await cek(w);
      selesai++; if (ok) ada++;
      setStatus(li, ok ? "ada" : "keluar", w.nama);
      tulisRingkas(selesai, ada, isi.length);
    }));
    tombolUlang.disabled = false;
  }

  tombolUlang.addEventListener("click", absen);

  // ---------- jam & kalender ----------
  const strip = $("[data-strip]");
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const p = i % 3 === 0 ? 31 : 34;
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", 50 + Math.sin(a) * p);
    l.setAttribute("y1", 50 - Math.cos(a) * p);
    l.setAttribute("x2", 50 + Math.sin(a) * 38);
    l.setAttribute("y2", 50 - Math.cos(a) * 38);
    if (i % 3 === 0) l.setAttribute("class", "tebal");
    strip.append(l);
  }
  const jarum = { j: $("[data-j]"), m: $("[data-m]"), d: $("[data-d]") };
  const tenang = matchMedia("(prefers-reduced-motion: reduce)");

  function putar() {
    const n = new Date();
    const s = n.getSeconds(), m = n.getMinutes() + s / 60, h = (n.getHours() % 12) + m / 60;
    jarum.j.setAttribute("transform", `rotate(${h * 30} 50 50)`);
    jarum.m.setAttribute("transform", `rotate(${m * 6} 50 50)`);
    jarum.d.setAttribute("transform", `rotate(${s * 6} 50 50)`);
    $("[data-jam]").setAttribute("aria-label", `Jam dinding, pukul ${String(n.getHours()).padStart(2, "0")}.${String(n.getMinutes()).padStart(2, "0")}`);
    $("[data-hari]").textContent = HARI[n.getDay()];
    $("[data-tgl]").textContent = n.getDate();
    $("[data-bln]").textContent = BULAN[n.getMonth()];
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
