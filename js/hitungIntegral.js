function hitungIntegral() {
  const jenis = document.getElementById("jenisIntegral").value;
  const batasAStr = document.getElementById("batasA").value.trim();
  const batasBStr = document.getElementById("batasB").value.trim();

  const errorBox = document.getElementById("errorBox");
  const resultSection = document.getElementById("resultSection");
  errorBox.style.display = "none";
  resultSection.style.display = "none";

  if ((batasAStr !== "" && batasBStr === "") || (batasAStr === "" && batasBStr !== "")) {
    tampilkanError("Batas integral tidak lengkap! Isi kedua kotak batas (a dan b) untuk integral tentu, atau kosongkan keduanya untuk integral tak tentu.");
    return;
  }

  const adalahTentu = batasAStr !== "" && batasBStr !== "";
  const aBatas = adalahTentu ? parseFloat(batasAStr) : null;
  const bBatas = adalahTentu ? parseFloat(batasBStr) : null;

  let soalTeks = "";
  let langkah = [];
  let rumusTakTentu = "";
  let f;
  let F;

  // =====================================================
  // 1. INTEGRAL DASAR POLINOMIAL: ∫ (px^2 + qx + r) dx
  // =====================================================
  if (jenis === "dasar") {
    const p = parseFloat(document.getElementById("coefP").value) || 0;
    const q = parseFloat(document.getElementById("coefQ").value) || 0;
    const r = parseFloat(document.getElementById("coefR").value) || 0;

    soalTeks = adalahTentu
      ? `∫_[${fmt(aBatas)}]^${fmt(bBatas)} (${fmt(p)}x² + ${fmt(q)}x + ${fmt(r)}) dx`
      : `∫ (${fmt(p)}x² + ${fmt(q)}x + ${fmt(r)}) dx`;

    langkah.push(buatLangkah(
      "Step 1 — Identifikasi Bentuk & Sifat Linearitas",
      "Fungsi integran berbentuk polinomial derajat maksimal 2. Berdasarkan sifat linearitas integral, integral dari penjumlahan/pengurangan fungsi sama dengan jumlah/selisih dari masing-masing integral sukunya.",
      `∫ (${fmt(p)}x² + ${fmt(q)}x + ${fmt(r)}) dx = ∫ ${fmt(p)}x² dx + ∫ ${fmt(q)}x dx + ∫ ${fmt(r)} dx`
    ));

    langkah.push(buatLangkah(
      "Step 2 — Penerapan Kaidah Pangkat Per Suku",
      "Untuk setiap suku berpangkat xⁿ (dengan n ≠ -1), gunakan rumus ∫ xⁿ dx = [1 / (n + 1)] xⁿ⁺¹. Konstanta r diintegralkan menjadi r·x (karena r = r·x⁰).",
      `• Suku x² (n = 2): koefisien baru = ${fmt(p)} / (2 + 1) = ${fmt(p / 3)}, pangkat baru = 3\n` +
      `• Suku x¹ (n = 1): koefisien baru = ${fmt(q)} / (1 + 1) = ${fmt(q / 2)}, pangkat baru = 2\n` +
      `• Suku konstanta (n = 0): hasil = ${fmt(r)}x`
    ));

    langkah.push(buatLangkah(
      "Step 3 — Penyusunan Antiturunan F(x) dan Konstanta C",
      "Gabungkan seluruh suku hasil integrasi. Karena ini merupakan antiturunan umum, tambahkan konstanta integrasi C (yang nilainya akan saling meniadakan saat dihitung pada integral tentu).",
      `F(x) + C = ${fmt(p / 3)}x³ + ${fmt(q / 2)}x² + ${fmt(r)}x + C`
    ));

    if (adalahTentu) {
      langkah.push(buatLangkah(
        "Step 4 — Teorema Dasar Kalkulus (Evaluasi Batas)",
        "Substitusikan batas atas b dan batas bawah a ke dalam fungsi antiturunan F(x), lalu hitung selisih F(b) - F(a).",
        `F(${fmt(bBatas)}) - F(${fmt(aBatas)})`
      ));
    }

    rumusTakTentu = `${fmt(p / 3)}x³ + ${fmt(q / 2)}x² + ${fmt(r)}x + C`;
    f = (x) => p * x * x + q * x + r;
    F = (x) => (p / 3) * Math.pow(x, 3) + (q / 2) * Math.pow(x, 2) + r * x;
  }

  // =====================================================
  // 2. SUBSTITUSI 1: ∫ (ax + b)^n dx
  // =====================================================
  else if (jenis === "sub1") {
    const a = parseFloat(document.getElementById("sub1A").value);
    const b = parseFloat(document.getElementById("sub1B").value) || 0;
    const n = parseFloat(document.getElementById("sub1N").value);

    if (isNaN(a) || isNaN(n)) {
      tampilkanError("Pastikan nilai koefisien a dan pangkat n terisi angka yang valid.");
      return;
    }
    if (a === 0) {
      tampilkanError("Input ditolak: Koefisien a = 0 tidak valid pada templat substitusi ini karena dx = du / a akan membagi dengan nol.");
      return;
    }
    if (n === -1) {
      tampilkanError("Input ditolak: Pangkat n = -1 tidak didukung pada rumus kaidah pangkat substitusi karena (n + 1) = 0. Kasus n = -1 menghasilkan ln|ax + b|.");
      return;
    }

    soalTeks = adalahTentu
      ? `∫_[${fmt(aBatas)}]^${fmt(bBatas)} (${fmt(a)}x + ${fmt(b)})^${fmt(n)} dx`
      : `∫ (${fmt(a)}x + ${fmt(b)})^${fmt(n)} dx`;

    const pangkatBaru = n + 1;
    const penyebut = a * pangkatBaru;

    langkah.push(buatLangkah(
      "Step 1 — Pemilihan Variabel Substitusi (u) dan Diferensial (dx)",
      "Pilih bagian dalam pangkat sebagai u agar bentuk pangkat menjadi sederhana. Lalu turunkan u terhadap x untuk menyatakan dx dalam bentuk du.",
      `Misal u = ${fmt(a)}x + ${fmt(b)}  ⟹  du/dx = ${fmt(a)}  ⟹  dx = du / ${fmt(a)}`
    ));

    langkah.push(buatLangkah(
      "Step 2 — Substitusi ke Dalam Integral",
      "Ganti (ax + b) dengan u dan dx dengan du / a, kemudian keluarkan konstanta 1/a ke depan tanda integral.",
      `∫ u^${fmt(n)} · (du / ${fmt(a)}) = (1 / ${fmt(a)}) ∫ u^${fmt(n)} du`
    ));

    langkah.push(buatLangkah(
      "Step 3 — Integrasi Terhadap u dengan Kaidah Pangkat",
      `Terapkan kaidah pangkat pada u^${fmt(n)} menjadi u^(${fmt(n)}+1) / (${fmt(n)}+1) = u^${fmt(pangkatBaru)} / ${fmt(pangkatBaru)}, lalu kalikan dengan faktor 1/${fmt(a)}.`,
      `(1 / ${fmt(a)}) · [ u^${fmt(pangkatBaru)} / ${fmt(pangkatBaru)} ] = u^${fmt(pangkatBaru)} / ${fmt(penyebut)}`
    ));

    langkah.push(buatLangkah(
      "Step 4 — Substitusi Balik Variabel u ke x",
      "Kembalikan variabel u ke bentuk semula dalam x untuk memperoleh fungsi antiturunan F(x).",
      `F(x) + C = (${fmt(a)}x + ${fmt(b)})^${fmt(pangkatBaru)} / ${fmt(penyebut)} + C`
    ));

    if (adalahTentu) {
      const uA = a * aBatas + b;
      const uB = a * bBatas + b;
      langkah.push(buatLangkah(
        "Step 5 — Perubahan Batas Integrasi & Evaluasi Tentu",
        "Jika menggunakan variabel u, batas bawah x = a berubah menjadi u(a) dan batas atas x = b berubah menjadi u(b), atau langsung substitusikan batas x ke F(x).",
        `Batas u: u(${fmt(aBatas)}) = ${fmt(uA)} dan u(${fmt(bBatas)}) = ${fmt(uB)}  |  Hitung F(${fmt(bBatas)}) - F(${fmt(aBatas)})`
      ));
    }

    rumusTakTentu = `(${fmt(a)}x + ${fmt(b)})^${fmt(pangkatBaru)} / ${fmt(penyebut)} + C`;
    f = (x) => Math.pow(a * x + b, n);
    F = (x) => Math.pow(a * x + b, pangkatBaru) / penyebut;
  }

  // =====================================================
  // 3. SUBSTITUSI 2: ∫ x(ax^2 + b)^n dx
  // =====================================================
  else if (jenis === "sub2") {
    const a = parseFloat(document.getElementById("sub2A").value);
    const b = parseFloat(document.getElementById("sub2B").value) || 0;
    const n = parseFloat(document.getElementById("sub2N").value);

    if (isNaN(a) || isNaN(n)) {
      tampilkanError("Pastikan nilai koefisien a dan pangkat n terisi angka yang valid.");
      return;
    }
    if (a === 0) {
      tampilkanError("Input ditolak: Koefisien a = 0 tidak valid karena turunan u = ax² + b menjadi 0 sehingga x dx = du / (2ax) tidak terdefinisi.");
      return;
    }
    if (n === -1) {
      tampilkanError("Input ditolak: Pangkat n = -1 tidak didukung pada rumus kaidah pangkat substitusi karena penyebut (n + 1) = 0.");
      return;
    }

    soalTeks = adalahTentu
      ? `∫_[${fmt(aBatas)}]^${fmt(bBatas)} x(${fmt(a)}x² + ${fmt(b)})^${fmt(n)} dx`
      : `∫ x(${fmt(a)}x² + ${fmt(b)})^${fmt(n)} dx`;

    const pangkatBaru = n + 1;
    const penyebut = 2 * a * pangkatBaru;

    langkah.push(buatLangkah(
      "Step 1 — Pemilihan u dan Hubungan dengan Faktor x dx",
      "Perhatikan bahwa turunan dari (ax² + b) memuat faktor x, yang cocok dengan faktor x di depan tanda kurung.",
      `Misal u = ${fmt(a)}x² + ${fmt(b)}  ⟹  du = ${fmt(2 * a)}x dx  ⟹  x dx = du / ${fmt(2 * a)}`
    ));

    langkah.push(buatLangkah(
      "Step 2 — Transformasi Integral ke Variabel u",
      "Substitusikan (ax² + b) = u dan x dx = du / (2a) ke dalam soal.",
      `∫ u^${fmt(n)} · (du / ${fmt(2 * a)}) = (1 / ${fmt(2 * a)}) ∫ u^${fmt(n)} du`
    ));

    langkah.push(buatLangkah(
      "Step 3 — Integrasi Kaidah Pangkat & Penyederhanaan Penyebut",
      `Integralkan u^${fmt(n)} menjadi u^${fmt(pangkatBaru)} / ${fmt(pangkatBaru)}, lalu kalikan penyebut dengan ${fmt(2 * a)}.`,
      `(1 / ${fmt(2 * a)}) · [ u^${fmt(pangkatBaru)} / ${fmt(pangkatBaru)} ] = u^${fmt(pangkatBaru)} / ${fmt(penyebut)}`
    ));

    langkah.push(buatLangkah(
      "Step 4 — Substitusi Balik u = ax² + b",
      "Kembalikan u ke dalam bentuk x untuk mendapatkan hasil integral tak tentu.",
      `F(x) + C = (${fmt(a)}x² + ${fmt(b)})^${fmt(pangkatBaru)} / ${fmt(penyebut)} + C`
    ));

    if (adalahTentu) {
      const uA = a * aBatas * aBatas + b;
      const uB = a * bBatas * bBatas + b;
      langkah.push(buatLangkah(
        "Step 5 — Perubahan Batas & Perhitungan Integral Tentu",
        "Hitung nilai u pada batas x dan evaluasi selisih antiturunan F(b) - F(a).",
        `u(${fmt(aBatas)}) = ${fmt(uA)}, u(${fmt(bBatas)}) = ${fmt(uB)}  |  Hasil tentu = F(${fmt(bBatas)}) - F(${fmt(aBatas)})`
      ));
    }

    rumusTakTentu = `(${fmt(a)}x² + ${fmt(b)})^${fmt(pangkatBaru)} / ${fmt(penyebut)} + C`;
    f = (x) => x * Math.pow(a * x * x + b, n);
    F = (x) => Math.pow(a * x * x + b, pangkatBaru) / penyebut;
  }

  // =====================================================
  // 4. INTEGRAL PARSIAL: ∫ x(ax + b)^n dx
  // =====================================================
  else if (jenis === "parsial") {
    const a = parseFloat(document.getElementById("parA").value);
    const b = parseFloat(document.getElementById("parB").value) || 0;
    const n = parseFloat(document.getElementById("parN").value);

    if (isNaN(a) || isNaN(n)) {
      tampilkanError("Pastikan nilai koefisien a dan pangkat n terisi angka yang valid.");
      return;
    }
    if (a === 0) {
      tampilkanError("Input ditolak: Koefisien a = 0 tidak valid karena pembagian dengan a tidak terdefinisi.");
      return;
    }
    if (n === -1 || n === -2) {
      tampilkanError(`Input ditolak: Pangkat n = ${n} tidak didukung pada rumus polinomial parsial ini karena menghasilkan pembagian dengan nol pada penyebut (n + 1) atau (n + 2).`);
      return;
    }

    soalTeks = adalahTentu
      ? `∫_[${fmt(aBatas)}]^${fmt(bBatas)} x(${fmt(a)}x + ${fmt(b)})^${fmt(n)} dx`
      : `∫ x(${fmt(a)}x + ${fmt(b)})^${fmt(n)} dx`;

    const p1 = n + 1;
    const p2 = n + 2;
    const peny1 = a * p1;
    const peny2 = a * a * p1 * p2;

    langkah.push(buatLangkah(
      "Step 1 — Pemilihan u dan dv pada Rumus ∫ u dv = u·v - ∫ v du",
      "Pilih u = x agar saat diturunkan menjadi du = dx (lebih sederhana), dan pilih sisanya sebagai dv agar mudah diintegralkan menjadi v.",
      `u = x  ⟹  du = dx\ndv = (${fmt(a)}x + ${fmt(b)})^${fmt(n)} dx  ⟹  v = (${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)}`
    ));

    langkah.push(buatLangkah(
      "Step 2 — Penerapan Rumus Integral Parsial",
      "Substitusikan u, v, dan du ke dalam rumus dasar integrasi parsial.",
      `∫ x(${fmt(a)}x + ${fmt(b)})^${fmt(n)} dx = [ x(${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)} ] - ∫ [ (${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)} ] dx`
    ));

    langkah.push(buatLangkah(
      "Step 3 — Menyelesaikan Integral Sisa ∫ v du",
      `Integralkan kembali bentuk berpangkat (${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)} terhadap x.`,
      `∫ [ (${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)} ] dx = (${fmt(a)}x + ${fmt(b)})^${fmt(p2)} / ${fmt(peny2)}`
    ));

    langkah.push(buatLangkah(
      "Step 4 — Menggabungkan Hasil Akhir F(x) + C",
      "Kurangkan hasil integral sisa dari suku pertama u·v lalu tambahkan konstanta integrasi C.",
      `F(x) + C = [ x(${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)} ] - [ (${fmt(a)}x + ${fmt(b)})^${fmt(p2)} / ${fmt(peny2)} ] + C`
    ));

    if (adalahTentu) {
      langkah.push(buatLangkah(
        "Step 5 — Evaluasi Batas Integral Tentu",
        "Hitung nilai F(b) - F(a) dengan memasukkan batas atas dan batas bawah ke fungsi antiturunan yang diperoleh.",
        `Hasil tentu = F(${fmt(bBatas)}) - F(${fmt(aBatas)})`
      ));
    }

    rumusTakTentu = `[ x(${fmt(a)}x + ${fmt(b)})^${fmt(p1)} / ${fmt(peny1)} ] - [ (${fmt(a)}x + ${fmt(b)})^${fmt(p2)} / ${fmt(peny2)} ] + C`;
    f = (x) => x * Math.pow(a * x + b, n);
    F = (x) => (x * Math.pow(a * x + b, p1)) / peny1 - Math.pow(a * x + b, p2) / peny2;
  }

  // Tampilkan Soal & Kotretan Langkah
  document.getElementById("soalDisplay").textContent = soalTeks;
  document.getElementById("hasilTakTentu").textContent = rumusTakTentu;

  const langkahContainer = document.getElementById("langkahContainer");
  langkahContainer.innerHTML = "";
  langkah.forEach((item) => {
    const div = document.createElement("div");
    div.className = "step-card";
    div.innerHTML = `
      <div class="step-title">${item.judul}</div>
      <div class="step-detail">${item.penjelasan}</div>
      <div class="step-math">${item.rumus.replace(/\n/g, "<br/>")}</div>
    `;
    langkahContainer.appendChild(div);
  });

  // Evaluasi Integral Tentu
  const blokTentu = document.getElementById("blokTentu");
  if (adalahTentu) {
    const fB = F(bBatas);
    const fA = F(aBatas);
    const hasilTentu = fB - fA;

    if (isNaN(hasilTentu) || !isFinite(hasilTentu)) {
      tampilkanError("Hasil integral tentu tidak terdefinisi pada batas yang dimasukkan.");
      return;
    }

    const ketTerbalik = aBatas > bBatas ? " (Batas bawah > batas atas: nilai bertanda negatif sesuai sifat integral tentu)" : "";
    document.getElementById("hasilTentu").textContent =
      `F(${fmt(bBatas)}) - F(${fmt(aBatas)}) = (${fmt(fB)}) - (${fmt(fA)}) = ${fmt(hasilTentu)}${ketTerbalik}`;
    blokTentu.style.display = "block";
  } else {
    blokTentu.style.display = "none";
  }

  // Verifikasi Turunan Numerik di x = 0, 1, 2
  jalankanVerifikasi(f, F);
  resultSection.style.display = "block";
}
