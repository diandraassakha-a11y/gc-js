let nilai = [80, 90, 75, 85, 95];
let total = 0;

for (let n of nilai) total += n;

let rata = total / nilai.length;
let max = Math.max(...nilai);
let min = Math.min(...nilai);

console.log("Rata-rata:", rata);
console.log("Nilai tertinggi:", max);
console.log("Nilai terendah:", min);
