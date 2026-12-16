# Nur Fadilah Zulfi: Panduan Logo "Fajar"

## 1. Logo

**Ide:** huruf **n** kecil sebagai gerbang, dengan matahari terbit di dalamnya. *Nur* berarti cahaya. Gerbangnya
terbuka, jadi pengunjung diajak masuk.

| Versi | Kapan dipakai | File (latar terang / latar gelap) |
|---|---|---|
| **Horizontal** (utama) | Header situs, README, email, slide | `fajar-horizontal.svg` / `fajar-horizontal-dark.svg` |
| **Bertumpuk** | Ruang yang tinggi: kartu, poster, halaman sampul | `fajar-stacked.svg` / `fajar-stacked-dark.svg` |
| **Simbol** | Foto profil, avatar, ikon, cap kecil | `fajar-symbol.svg` / `fajar-symbol-dark.svg` |
| **Simbol kecil** | Di bawah 48 px: favicon, ikon tab | `fajar-symbol-small.svg` / `fajar-symbol-small-dark.svg` |
| **Wordmark** | Saat simbol sudah tampil di tempat lain pada halaman yang sama | `fajar-wordmark.svg` / `fajar-wordmark-dark.svg` |

Di logo horizontal, garis dasar nama sejajar dengan kaki gerbang dan dasar matahari: nama berdiri di cakrawala yang
sama. Jarak dan ukuran antarbagian sudah dikunci. Jangan disusun ulang.

## 2. Ruang kosong

Sisakan ruang kosong minimal **1 × r** di semua sisi logo. **r** = jari-jari matahari pada ukuran logo yang sedang
dipakai, kira-kira seperempat lebar simbol. Ruang ini ikut membesar dan mengecil bersama logo.

## 3. Ukuran minimum

| Versi | Layar | Cetak |
|---|---|---|
| Horizontal | 120 px lebar | 30 mm lebar |
| Bertumpuk | 64 px tinggi (di bawah itu titik huruf *i* hilang) | 18 mm tinggi |
| Simbol | 48 px. Di bawahnya pakai **simbol kecil** (berlaku sampai 16 px) | 8 mm (simbol kecil sampai 5 mm) |

## 4. Warna

| Nama | HEX | RGB | CMYK (perkiraan) | Peran |
|---|---|---|---|---|
| **Fajar** | `#E4572E` | 228 87 46 | 0 62 80 11 | Matahari. Hanya untuk matahari, bukan untuk lengkung atau teks |
| **Tinta** | `#171717` | 23 23 23 | 0 0 0 91 | Lengkung dan nama di latar terang (sama dengan `--foreground` situs) |
| **Tinta terang** | `#EDEDED` | 237 237 237 | 0 0 0 7 | Lengkung dan nama di latar gelap (sama dengan `--foreground` mode gelap) |
| **Kertas** | `#F9F9F9` | 249 249 249 | 0 0 0 2 | Latar terang situs |

- Kontras Fajar: 3,50 : 1 di atas #F9F9F9 dan 5,38 : 1 di atas #0A0A0A, jadi lolos ambang 3 : 1 untuk grafis di kedua
  mode.
- **Pantone belum ditentukan.** Kandidat terdekat ada di sekitar Pantone 7417 C. Cocokkan dulu dengan buku warna fisik
  sebelum mencetak.
- **Pasangan logo dan latar yang disetujui:** berwarna di atas putih atau Kertas · versi `-dark` di atas Tinta atau
  #0A0A0A · hitam polos (`export/*-black.svg`) · putih polos (`export/*-white.svg`) di atas foto yang tenang · satu
  warna Fajar (`export/*-mono-e4572e.svg`) di atas putih.

## 5. Tipografi

- Nama di logo: **Geist SemiBold (600)**, tracking −1,5 %, sudah diubah jadi path. Jangan mengetik ulang nama itu
  sebagai teks.
- Situs: Geist dan Geist Mono, lewat `next/font/google`.
- Lisensi: Geist memakai SIL Open Font License, jadi boleh dipakai untuk logo.

## 6. Jangan

Jangan menarik atau memampatkan logo · jangan mewarnai di luar palet · jangan mewarnai lengkung dengan Fajar · jangan
memutar logo · jangan menambah bayangan, garis tepi, gradien, atau efek lain · jangan memindah atau mengubah ukuran
bagian-bagian logo horizontal · jangan menaruh logo di latar yang ramai tanpa wadah · jangan memakai simbol besar di
bawah 48 px (pakai simbol kecil).

## 7. Isi folder

```
final/
  fajar-*.svg                master (berwarna, -dark untuk latar gelap)
  export/                    hitam, putih, satu warna Fajar, versi persegi, PNG 1200 px logo horizontal
  web/                       favicon.ico, favicon.svg (ikut tema terang/gelap), ikon PNG 16–512, apple-touch-icon,
                             maskable, site.webmanifest, head-snippet.html
  board/                     board.html dan slides/*.png (presentasi beserta contoh penerapannya)
```

## 8. Pemasangan di situs (Next.js 16, App Router)

Sesuai `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/app-icons.md`:

| Salin dari | Ke | Hasilnya |
|---|---|---|
| `web/favicon.ico` | `app/favicon.ico` | Favicon (16/32/48), hanya boleh di tingkat teratas `app/` |
| `web/favicon.svg` | `app/icon.svg` | Ikon tab modern, otomatis berganti warna di tab gelap |
| `web/apple-touch-icon.png` | `app/apple-icon.png` | Ikon layar utama iPhone/iPad |

Next.js membuat tag `<link>` sendiri dari file-file itu, jadi `head-snippet.html` tidak perlu dipakai. Untuk header
situs, pakai `fajar-horizontal.svg` di mode terang dan `fajar-horizontal-dark.svg` di mode gelap, atau pakai satu SVG
inline dengan `fill="currentColor"` pada lengkung dan nama.

## 9. Catatan

- Desain ini **belum dicek merek dagangnya**. Sebelum dipakai secara komersial, cek dulu di PDKI (pdki-indonesia.dgip.go.id)
  dan lakukan reverse image search.
- Teks di contoh penerapan (domain `nurfadilahzulfi.com`, handle sosial) hanya contoh tampilan.
