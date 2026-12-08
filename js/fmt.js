function fmt(num) {
  if (Object.is(num, -0)) num = 0;
  return Number(num.toFixed(4)).toString();
}
