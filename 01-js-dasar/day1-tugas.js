const namaDriver = "Tino";
const tarifOrderan = 12000;
let jumlahOrderan = 8;
const uangBensin = 25000;
let targetTercapai = false;

const penghasilanKotor = tarifOrderan * jumlahOrderan;
const penghasilanBersih = penghasilanKotor - uangBensin;

console.log(`=== Statistik Hasil Narik ===`);
console.log(`Nama Driver        : ${namaDriver}`);
console.log(`Uang Bensin Tetap  : Rp${uangBensin},-`);
console.log(`Tarif per Orderan  : Rp${tarifOrderan},-`);
console.log(`=============================`);
console.log(`Jumlah Orderan     : ${jumlahOrderan} Orderan`);
console.log(`Penghasilan Kotor  : Rp${penghasilanKotor},-`);
console.log(`Penghasilan Bersih : Rp${penghasilanBersih},-`);
console.log(`Target Tercapai    : ${targetTercapai}`);

jumlahOrderan = jumlahOrderan + 4;
targetTercapai = true;
const penghasilanKotorBaru = tarifOrderan * jumlahOrderan;
const penghasilanBersihBaru = penghasilanKotorBaru - uangBensin;

console.log(`\n=== Update Hasil Narik ===`);
console.log(`Jumlah Orderan     : ${jumlahOrderan} Orderan`);
console.log(`Penghasilan Kotor  : Rp${penghasilanKotorBaru},-`);
console.log(`Penghasilan Bersih : Rp${penghasilanBersihBaru},-`);
console.log(`Target Tercapai    : ${targetTercapai}`);