function isiContoh(tipe) {
  if (tipe === "dasar1") {
    document.getElementById("jenisIntegral").value = "dasar";
    ubahTemplate();
    document.getElementById("batasA").value = 0;
    document.getElementById("batasB").value = 2;
    document.getElementById("coefP").value = 3;
    document.getElementById("coefQ").value = -2;
    document.getElementById("coefR").value = 0;
  } else if (tipe === "sub2") {
    document.getElementById("jenisIntegral").value = "sub2";
    ubahTemplate();
    document.getElementById("batasA").value = 0;
    document.getElementById("batasB").value = 1;
    document.getElementById("sub2A").value = 1;
    document.getElementById("sub2B").value = 1;
    document.getElementById("sub2N").value = 3;
  } else if (tipe === "parsial1") {
    document.getElementById("jenisIntegral").value = "parsial";
    ubahTemplate();
    document.getElementById("batasA").value = "";
    document.getElementById("batasB").value = "";
    document.getElementById("parA").value = 1;
    document.getElementById("parB").value = 1;
    document.getElementById("parN").value = 1;
  } else if (tipe === "terbalik") {
    document.getElementById("jenisIntegral").value = "dasar";
    ubahTemplate();
    document.getElementById("batasA").value = 2;
    document.getElementById("batasB").value = 0;
    document.getElementById("coefP").value = 0;
    document.getElementById("coefQ").value = 1;
    document.getElementById("coefR").value = 0;
  } else if (tipe === "tolak") {
    document.getElementById("jenisIntegral").value = "sub1";
    ubahTemplate();
    document.getElementById("batasA").value = "";
    document.getElementById("batasB").value = "";
    document.getElementById("sub1A").value = 2;
    document.getElementById("sub1B").value = 3;
    document.getElementById("sub1N").value = -1;
  }
  hitungIntegral();
}
