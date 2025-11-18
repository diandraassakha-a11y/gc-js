let jadwal = [
  ["Senin", "Belajar JS"],
  ["Selasa", "Ngoding Python"],
  ["Rabu", "UI/UX"]
];

jadwal.push(["Kamis", "Belajar React"]);
jadwal.push(["Jumat", "Review Project"]);

for (let j of jadwal) {
  console.log(`${j[0]}: ${j[1]}`);
}
