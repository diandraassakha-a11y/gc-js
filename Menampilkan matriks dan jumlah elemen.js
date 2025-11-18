let matriks = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
let total = 0;

for (let row of matriks) {
  console.log(row.join(" "));
  for (let num of row) total += num;
}

console.log("Jumlah semua elemen:", total);
