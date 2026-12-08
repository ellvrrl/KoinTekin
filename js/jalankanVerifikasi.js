function jalankanVerifikasi(f, F) {
  const titik = [0, 1, 2];
  const h = 1e-6;
  const tbody = document.getElementById("tabelVerifikasi");
  tbody.innerHTML = "";

  titik.forEach((x) => {
    const fx = f(x);
    const turunanFx = (F(x + h) - F(x - h)) / (2 * h);
    const selisih = Math.abs(fx - turunanFx);
    const tr = document.createElement("tr");

    if (isNaN(fx) || isNaN(turunanFx) || !isFinite(fx) || !isFinite(turunanFx)) {
      tr.innerHTML = `
        <td><strong>x = ${x}</strong></td>
        <td colspan="3">Tidak terdefinisi pada titik ini</td>
        <td><span class="badge-fail">DOMAIN ERROR</span></td>
      `;
    } else {
      const lulus = selisih < 1e-4;
      tr.innerHTML = `
        <td><strong>x = ${x}</strong></td>
        <td>${fmt(fx)}</td>
        <td>${fmt(turunanFx)}</td>
        <td>${selisih.toExponential(2)}</td>
        <td>${lulus ? '<span class="badge-pass">LULUS ✓</span>' : '<span class="badge-fail">GAGAL ✗</span>'}</td>
      `;
    }
    tbody.appendChild(tr);
  });
}
