const namaHotel = "RA Simatupang";
const namaTamu = "Tino";
const nomorKamar = "505";
const hargaPerMalam = 505000;
let lamaInap = 3;
const totalAwal = hargaPerMalam * lamaInap;
let sudahBayar = false;

console.log(`=== Check In Hotel ===`);
console.log(`Nama Hotel     : ${namaHotel}`);
console.log(`Nama Tamu      : ${namaTamu}`);
console.log(`Nomor Kamar    : ${nomorKamar}`);
console.log(`Lama Inap      : ${lamaInap} Malam`);
console.log(`Total Awal     : Rp${totalAwal},-`);
console.log(`Sudah Bayar    : ${sudahBayar}`);

lamaInap = lamaInap + 1;
sudahBayar = true;
const totalBaru = hargaPerMalam * lamaInap;

console.log(`\n=== Setelah Extend ===`);
console.log(`Lama Inap      : ${lamaInap} Malam`);
console.log(`Total Bayar    : Rp${totalBaru},-`);
console.log(`Sudah Bayar    : ${sudahBayar}`);
