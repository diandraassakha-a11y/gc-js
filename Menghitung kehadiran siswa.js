let kehadiran = ["Hadir", "Hadir", "Izin", "Hadir", "Alpa", "Hadir", "Izin"];
let hadir = 0, izin = 0, alpa = 0;

for (let status of kehadiran) {
  if (status === "Hadir") hadir++;
  else if (status === "Izin") izin++;
  else if (status === "Alpa") alpa++;
}

console.log("Hadir:", hadir);
console.log("Izin:", izin);
console.log("Alpa:", alpa);
