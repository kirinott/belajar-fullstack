const modalAkun = 1000000;
const risikoPersen = 1.5;
const rewardMultiplier = 3;
const sesi = "Asia";
const adaCISD = true;
const adaNewsMerah = false;
const nomorTradeHariIni = 3;

const risikoRupiah = modalAkun * (risikoPersen / 100);
const potensiProfit = risikoRupiah * rewardMultiplier;
const saldoJikaTP = modalAkun + potensiProfit;
const saldoJikaSL = modalAkun - risikoRupiah;
const tradeGanjil = nomorTradeHariIni % 2 !== 0;

const sesiValid = sesi === "London" || sesi === "New York";
const amanDariNews = !adaNewsMerah;
const riskAman = risikoPersen <= 2;
const bolehEntry = sesiValid && adaCISD && amanDariNews && riskAman;

console.log(`=== Statistik ===`);
console.log(`Modal Akun : Rp${modalAkun.toLocaleString("id-ID")},-`);

console.log(`\n=== Rules Trading ===`);
console.log(`Resiko : ${risikoPersen}`);
console.log(`Risk Reward : 1:${rewardMultiplier}`);
console.log(`Sesi Entry : ${sesi}`);

console.log(`\n=== Tinjau Sebelum Entry ===`);
console.log(`Sesi Saat Ini : ${sesiValid}`);
console.log(`Ada CISD : ${adaCISD}`);
console.log(`High Impact News : ${adaNewsMerah}`);
console.log(`Aman Dari News : ${amanDariNews}`);
console.log(`Jumlah Trade Hari Ini : ${nomorTradeHariIni}`);
console.log(`Entry Ganjil : ${tradeGanjil}`);
console.log(`Resiko Entry Saat Ini : Rp${risikoRupiah.toLocaleString("id-ID")},-`);
console.log(`Reward Entry Saat Ini : Rp${potensiProfit.toLocaleString("id-ID")},-`);
console.log(`Apakah RR Aman : ${riskAman}`);
console.log(`Saldo Jika TP : Rp${saldoJikaTP.toLocaleString("id-ID")},-`);
console.log(`Saldo Jika SL : Rp${saldoJikaSL.toLocaleString("id-ID")},-`);

console.log(`\n=== Kesimpulan ===`);
console.log(`Entry : ${bolehEntry}`);