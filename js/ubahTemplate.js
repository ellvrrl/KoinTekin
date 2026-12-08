function ubahTemplate() {
  const jenis = document.getElementById("jenisIntegral").value;
  document.getElementById("templateDasar").style.display = jenis === "dasar" ? "inline-flex" : "none";
  document.getElementById("templateSub1").style.display = jenis === "sub1" ? "inline-flex" : "none";
  document.getElementById("templateSub2").style.display = jenis === "sub2" ? "inline-flex" : "none";
  document.getElementById("templateParsial").style.display = jenis === "parsial" ? "inline-flex" : "none";
}
