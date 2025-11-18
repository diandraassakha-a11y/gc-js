let stok = [["Pensil", 10], ["Buku", 5], ["Penghapus", 8]];

for (let item of stok) {
  if (item[0] === "Buku") {
    item[1] += 3;
  }
}

console.log("Stok terbaru:", stok);
