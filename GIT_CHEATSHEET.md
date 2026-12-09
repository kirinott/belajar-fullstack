# Git Cheat Sheet (5 Perintah Wajib Harian)

Jalankan perintah ini di dalam folder repo (`/home/kirinot/Documents/belajar-fullstack`).

## Rutinitas Selesai Belajar (Upload ke GitHub)

```bash
# 1. Cek file apa aja yang baru / berubah
git status

# 2. Masukkan semua perubahan ke daftar siap simpan (staging)
git add .

# 3. Simpan snapshot perubahan dengan pesan singkat & jelas
git commit -m "learn: day 1 variabel dan tipe data js"

# 4. Kirim ke GitHub
git push
```

## Perintah Tambahan yang Sering Kepake

```bash
# Ambil update terbaru dari GitHub (kalau sempat edit dari web/device lain)
git pull

# Lihat riwayat commit secara ringkas
git log --oneline -n 10

# Cek koneksi SSH ke GitHub
ssh -T git@github.com
```

## Format Pesan Commit yang Rapi
- `learn:` → catatan / latihan harian (`learn: day 2 if-else dan switch`)
- `feat:` → nambah fitur mini-project (`feat: tambah hitung total harian`)
- `fix:` → benerin bug/error (`fix: perbaiki rumus rata-rata`)
- `docs:` → update README / catatan (`docs: update catatan VLAN dan DHCP`)
- `chore:` → urusan setup/config (`chore: tambah .gitignore`)
