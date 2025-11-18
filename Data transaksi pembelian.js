let transaksi = [
  ["Laptop", 2, 7000000],
  ["Mouse", 5, 150000],
  ["Keyboard", 3, 300000]
];

let totalKeseluruhan = 0;

for (let item of transaksi) {
  let total = item[1] * item[2];
  console.log(`${item[0]} - ${item[1]} x ${item[2]} = ${total}`);
  totalKeseluruhan += total;
}

console.log("Total transaksi =", totalKeseluruhan);
