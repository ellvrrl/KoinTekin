//rapiin angka desimalll rels biar  g muncul -0 atau koma komaan

function fmt(num) {
  if (Object.is(num, -0)) num = 0;
  return Number(num.toFixed(4)).toString();
}
