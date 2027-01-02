function cekDeadline(namaTugas, tanggalDeadline) {
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);

  const deadline = new Date(tanggalDeadline);
  deadline.setHours(0, 0, 0, 0);

  const selisihMs = deadline - hariIni;
  const sisaHari = Math.round(selisihMs / (1000 * 60 * 60 * 24));

  if (sisaHari < 0) {
    return namaTugas + ": udah lewat " + Math.abs(sisaHari) + " hari";
  }
  if (sisaHari === 0) {
    return namaTugas + ": deadline hari ini";
  }
  if (sisaHari <= 2) {
    return namaTugas + ": mepet, sisa " + sisaHari + " hari";
  }
  return namaTugas + ": aman, sisa " + sisaHari + " hari";
}

console.log(cekDeadline("Project Aljabar Linear", "2027-01-20"));
console.log(cekDeadline("Tugas Dasar Pemrograman", "2027-01-04"));
console.log(cekDeadline("Kuis Fisika Dasar", "2027-01-01"));
