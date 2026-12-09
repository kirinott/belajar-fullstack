const hargaKamar = 450000;
const lamaInap = 3;
const punyaVoucher = false;
const tamuVIP = true;

const subtotal = hargaKamar * lamaInap;
const pajak = subtotal * 0.1;
const totalTagihan = subtotal + pajak;
const lamaInapGenap = lamaInap % 2 === 0;

const minimalDuaMalam = lamaInap >= 2;
const dapatFreeBreakfast = minimalDuaMalam && tamuVIP;
const dapatDiskonTambahan = punyaVoucher || tamuVIP;
const bukanPemegangVoucher = !punyaVoucher;

console.log(`=== Rincian Pesanan ===`);
console.log(`Harga Kamar                : Rp${hargaKamar.toLocaleString("id-ID")},-`);
console.log(`Lama Inap                  : ${lamaInap} Malam`);

console.log(`\n=== Syarat Benefit ===`);
console.log(`Tamu Vip                   : ${tamuVIP}`);
console.log(`Pakai Voucher              : ${punyaVoucher}`);
console.log(`Lama Inap Genap            : ${lamaInapGenap}`);
console.log(`Menginap Minimal 2 Malam   : ${minimalDuaMalam}`);

console.log(`\n=== Benefit ===`);
console.log(`Free Breakfast             : ${dapatFreeBreakfast}`);
console.log(`Dapat Diskon               : ${dapatDiskonTambahan}`);
console.log(`Tanpa Voucher              : ${bukanPemegangVoucher}`);

console.log(`\n=== Rincian Harga ===`);
console.log(`Sub Total                  : Rp${subtotal.toLocaleString("id-ID")},-`);
console.log(`Pajak                      : Rp${pajak.toLocaleString("id-ID")},-`);
console.log(`Total Tagihan              : Rp${totalTagihan.toLocaleString("id-ID")},-`);
