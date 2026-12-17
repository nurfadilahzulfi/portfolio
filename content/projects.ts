import type { Localized } from "@/lib/i18n";

export type Project = {
  // Dipakai di URL: /id/projects/<slug>. Huruf kecil dan tanda hubung saja.
  slug: string;
  title: Localized;
  summary: Localized;
  role: Localized;
  year: string;
  tech: string[];
  // Gambar di public/, misalnya "/projects/nama-proyek.jpg"
  cover?: string;
  // Isi kalau proyek ini tampil di "Proyek pilihan" halaman utama (urutannya ikut daftar ini).
  // image: screenshot yang paling menjelaskan isi aplikasinya; summary: satu kalimat pendek;
  // tech: 3–4 teknologi yang paling mewakili.
  featured?: { kind: Localized; image: string; summary: Localized; tech: string[] };
  links?: { repo?: string; demo?: string };
  // Isi dokumentasi. Pisahkan paragraf di dalam body dengan baris kosong (\n\n).
  sections: { heading: Localized; body: Localized }[];
  // Screenshot tambahan di bawah dokumentasi. width/height = ukuran asli file.
  gallery?: { src: string; width: number; height: number; caption: Localized }[];
};

// Proyek paling baru taruh paling atas.
//
// Contoh:
// {
//   slug: "sistem-inventaris",
//   title: { id: "Sistem Inventaris", en: "Inventory System" },
//   summary: { id: "Ringkasan satu kalimat.", en: "One-sentence summary." },
//   role: { id: "Full-stack Developer", en: "Full-stack Developer" },
//   year: "2025",
//   tech: ["Next.js", "PostgreSQL"],
//   cover: "/projects/sistem-inventaris.jpg",
//   links: { repo: "https://github.com/nurfadilahzulfi/..." },
//   sections: [
//     { heading: { id: "Masalah", en: "Problem" }, body: { id: "...", en: "..." } },
//     { heading: { id: "Solusi", en: "Solution" }, body: { id: "...", en: "..." } },
//     { heading: { id: "Hasil", en: "Results" }, body: { id: "...", en: "..." } },
//   ],
// },
export const projects: Project[] = [
  {
    slug: "hris",
    title: {
      id: "HRIS Tanimas Group",
      en: "Tanimas Group HRIS",
    },
    summary: {
      id: "Sistem informasi SDM untuk Tanimas Group: data karyawan, absensi dari mesin finger, cuti, lembur, payroll, dan PPh 21 dalam satu aplikasi, ditambah papan Kabar SDM untuk ponsel karyawan dan TV pabrik.",
      en: "A human resource information system for Tanimas Group: employee records, attendance from the fingerprint terminals, leave, overtime, payroll, and income tax in one app, plus a Kabar SDM board for employees' phones and the factory TV.",
    },
    role: { id: "Full-stack Developer", en: "Full-stack Developer" },
    year: "2026",
    tech: [
      "Django REST Framework",
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Celery",
      "Redis",
      "PostgreSQL",
      "WeasyPrint",
      "Nginx",
      "Docker Compose",
      "k6",
    ],
    cover: "/projects/hris/login.jpg",
    featured: {
      kind: { id: "Aplikasi web", en: "Web app" },
      image: "/projects/hris/dashboard.jpg",
      summary: {
        id: "Data karyawan, absensi dari mesin finger, cuti, lembur, payroll, dan PPh 21 dalam satu aplikasi.",
        en: "Employee records, attendance from the fingerprint terminals, leave, overtime, payroll, and income tax in one app.",
      },
      tech: ["Django REST Framework", "React", "PostgreSQL", "Celery"],
    },
    links: { demo: "https://hris.tanimas.my.id" },
    sections: [
      {
        heading: { id: "Latar belakang", en: "Background" },
        body: {
          id: "HRIS ini saya bangun untuk Tanimas Group, tempat saya bekerja sebagai IT Specialist Staff. Tujuannya agar data karyawan, absensi, cuti, payroll, dan pajak dikelola dalam satu sistem untuk semua entitas perusahaan.\n\nSetiap pengguna masuk dengan email kantor dan melihat menu sesuai perannya: Super Admin, HR Manager, HR Staff, Manager, atau Employee. Karyawan bisa melihat jadwal dan slip gaji, mengajukan cuti, dan memperbarui data dirinya sendiri, lalu HR yang menyetujuinya.",
          en: "I built this HRIS for Tanimas Group, where I work as an IT Specialist Staff. It brings employee records, attendance, leave, payroll, and tax for every company entity into one system.\n\nEveryone signs in with their work email and sees the menus for their role: Super Admin, HR Manager, HR Staff, Manager, or Employee. Employees can check their schedule and salary slips, request leave, and update their own details for HR to approve.",
        },
      },
      {
        heading: { id: "Cakupan", en: "What it covers" },
        body: {
          id: "Selain data karyawan dan kontrak (PKWT, PKWTT, dan BHL), HRIS ini mencakup struktur organisasi, jadwal kerja dan hari libur nasional, cuti, pengajuan lembur (SPL), kasbon dan klaim biaya yang dipotong lewat payroll, KPI, pelatihan, assessment, dan karyawan teladan.\n\nUntuk hubungan kerja, HR bisa menerbitkan surat peringatan dalam PDF, mencatat mutasi dan promosi, mengelola papan rekrutmen, dan menjalankan checklist offboarding.",
          en: "Beyond employee records and contracts (PKWT, PKWTT, and BHL), it covers the org chart, work schedules and national holidays, leave, overtime requests, cash advances and expense claims settled through payroll, KPIs, training, assessments, and employee of the month.\n\nFor employee relations, HR can issue warning letters as PDFs, record transfers and promotions, run a recruitment board, and work through an offboarding checklist.",
        },
      },
      {
        heading: { id: "Payroll dan pajak", en: "Payroll and tax" },
        body: {
          id: "PPh 21 dihitung sesuai PP 58/2023 dan PMK 168/2023: bulan Januari sampai November memakai tarif efektif rata-rata (TER), lalu di bulan terakhir pajak setahun dihitung ulang dengan tarif Pasal 17. Di akhir tahun sistem menyiapkan bukti potong 1721-A1 beserta data untuk Coretax.\n\nSlip gaji dibuat sebagai PDF di latar belakang dengan Celery dan WeasyPrint, lalu dikunci dengan tanggal lahir karyawan sebelum dikirim.",
          en: "Income tax (PPh 21) follows PP 58/2023 and PMK 168/2023: January to November use the average effective rate (TER), and the last month recalculates the whole year with the Article 17 brackets. At year end the system prepares the 1721-A1 withholding slips and the data for Coretax.\n\nSalary slips are generated as PDFs in the background with Celery and WeasyPrint, then locked with the employee's birth date before they are sent.",
        },
      },
      {
        heading: { id: "Integrasi mesin finger", en: "Fingerprint terminals" },
        body: {
          id: "Log absensi ditarik langsung dari terminal Hikvision melalui ISAPI. Sistem menyusun rekap bulanan, menandai nomor terminal yang belum terdaftar ke karyawan, dan mencocokkan setiap pengajuan lembur dengan catatan finger.",
          en: "Attendance logs are pulled straight from the Hikvision terminals over ISAPI. The system builds the monthly recap, flags terminal numbers not yet linked to an employee, and checks every overtime request against the fingerprint records.",
        },
      },
      {
        heading: { id: "Kabar SDM", en: "Kabar SDM" },
        body: {
          id: "Kabar SDM adalah halaman publik berisi pengumuman, apresiasi karyawan, dan info ketenagakerjaan, yang tampil di ponsel karyawan dan di TV pabrik. Berita diambil setiap jam dari sumber yang dipilih HR, dan tidak ada yang tayang sebelum disetujui HR.\n\nKarena HR bisa menempelkan link apa saja, server hanya mau terhubung ke alamat internet publik dan menolak alamat jaringan internal, supaya sebuah link tidak bisa dipakai untuk membaca jaringan kantor. Halaman publiknya di-cache dan dibatasi 60 permintaan per menit untuk setiap alamat.",
          en: "Kabar SDM is a public board with announcements, employee recognition, and labour news, shown on employees' phones and the factory TV. News is fetched every hour from sources HR picks, and nothing goes live until HR approves it.\n\nBecause HR can paste any link, the server only connects to public internet addresses and refuses internal ones, so a link cannot be used to read the office network. The public page is cached and limited to 60 requests per minute per address.",
        },
      },
      {
        heading: { id: "Arsitektur dan performa", en: "Architecture and performance" },
        body: {
          id: "Backend dibangun dengan Django REST Framework dan frontend dengan React, TypeScript, dan Vite. Tipe data di frontend dibuat otomatis dari skema OpenAPI backend. Tugas latar belakang dijalankan Celery dengan antrean terpisah untuk tugas mendesak dan tugas massal, dengan Redis sebagai broker dan PostgreSQL untuk penyimpanan data. Di produksi semuanya berjalan dengan Docker Compose di belakang Nginx dan Gunicorn, dan backend dijaga oleh 541 test otomatis.\n\nSistem ini juga saya uji beban dengan k6 menggunakan pola halaman yang direkam dari aplikasi aslinya. Dengan 100 pengguna bersamaan, median waktu buka halaman karyawan awalnya 19,9 detik. Setelah koneksi database dipakai ulang antar-request dan batas CPU per service dilonggarkan, angkanya turun menjadi 52 milidetik, dan 95% halaman terbuka dalam 0,33 detik.",
          en: "The backend is built with Django REST Framework and the frontend with React, TypeScript, and Vite. The frontend's types are generated from the backend's OpenAPI schema. Background work runs on Celery with separate queues for urgent and bulk tasks, with Redis as the broker and PostgreSQL for storage. In production everything runs with Docker Compose behind Nginx and Gunicorn, and the backend is covered by 541 automated tests.\n\nI also load-tested the system with k6, replaying the page patterns recorded from the real app. With 100 concurrent users, employee pages first took a median of 19.9 seconds to load. After reusing database connections across requests and relaxing the per-service CPU limits, that dropped to 52 milliseconds, with 95% of pages loading within 0.33 seconds.",
        },
      },
    ],
    gallery: [
      {
        src: "/projects/hris/dashboard.jpg",
        width: 1600,
        height: 1133,
        caption: {
          id: "Dashboard HR: kehadiran hari ini, hal yang perlu diurus, kontrak yang akan berakhir, dan grafik keterlambatan.",
          en: "HR dashboard: today's attendance, items to handle, contracts about to end, and the lateness chart.",
        },
      },
      {
        src: "/projects/hris/jadwal-saya.jpg",
        width: 1600,
        height: 1144,
        caption: {
          id: "Kalender Jadwal saya untuk karyawan, lengkap dengan tanggal merah dan cuti bersama.",
          en: "The employee's own schedule calendar, with public holidays and collective leave days.",
        },
      },
      {
        src: "/projects/hris/hari-libur.jpg",
        width: 1600,
        height: 1017,
        caption: {
          id: "Hari libur nasional dan cuti bersama, bisa diambil langsung dari kalender nasional.",
          en: "National holidays and collective leave days, which can be pulled from the national calendar.",
        },
      },
      {
        src: "/projects/hris/info-ketenagakerjaan.jpg",
        width: 1600,
        height: 852,
        caption: {
          id: "Info ketenagakerjaan: berita yang diambil tiap jam menunggu persetujuan HR sebelum tayang.",
          en: "Labour news: headlines fetched every hour wait for HR approval before going live.",
        },
      },
      {
        src: "/projects/hris/kabar-sdm.jpg",
        width: 1600,
        height: 856,
        caption: {
          id: "Halaman publik Kabar SDM, yang juga tampil di TV pabrik.",
          en: "The public Kabar SDM page, also shown on the factory TV.",
        },
      },
    ],
  },
  {
    slug: "it-inventory",
    title: {
      id: "IT Inventory: Integrasi SAP Business One ke INSW",
      en: "IT Inventory: Connecting SAP Business One to INSW",
    },
    summary: {
      id: "Aplikasi IT Inventory untuk Kawasan Ekonomi Khusus yang menarik dokumen persediaan dari SAP Business One, mengecek kelengkapan data pabeannya, lalu menyiapkannya untuk dikirim ke INSW.",
      en: "An IT Inventory app for a Special Economic Zone that pulls inventory documents from SAP Business One, checks their customs data, and prepares them to be sent to INSW.",
    },
    role: { id: "Full-stack Developer", en: "Full-stack Developer" },
    year: "2026",
    tech: [
      ".NET 10",
      "ASP.NET Core",
      "Entity Framework Core",
      "PostgreSQL",
      "React",
      "Vite",
      "SAP Business One",
      "INSW API",
      "ClosedXML",
      "PDFsharp-MigraDoc",
      "xUnit",
    ],
    cover: "/projects/it-inventory/login.jpg",
    featured: {
      kind: { id: "Aplikasi web", en: "Web app" },
      image: "/projects/it-inventory/dashboard.jpg",
      summary: {
        id: "Menarik dokumen persediaan dari SAP Business One, mengecek data pabeannya, lalu menyiapkannya untuk INSW.",
        en: "Pulls inventory documents from SAP Business One, checks their customs data, and prepares them for INSW.",
      },
      tech: [".NET 10", "React", "SAP Business One", "INSW API"],
    },
    links: { demo: "https://it-inventory.tanimas.my.id" },
    sections: [
      {
        heading: { id: "Latar belakang", en: "Background" },
        body: {
          id: "Perusahaan di Kawasan Ekonomi Khusus (KEK) melaporkan pergerakan barangnya ke Indonesia National Single Window (INSW) melalui aplikasi IT Inventory, mengikuti Pedoman Integrasi Aplikasi (PIA) dari LNSW. Laporannya mencakup saldo awal, pemasukan, pengeluaran, stock opname, dan adjustment.\n\nAplikasi ini saya bangun untuk PT Tanimas Resources International. Datanya sudah ada di SAP Business One, jadi tugas aplikasinya adalah menarik dokumen dari SAP, memastikan datanya lengkap sesuai PIA, dan menyiapkannya untuk dikirim ke INSW.",
          en: "Companies in a Special Economic Zone (KEK) report their goods movements to the Indonesia National Single Window (INSW) through an IT Inventory app, following LNSW's integration guide (PIA). The reports cover opening balances, goods in, goods out, stock counts, and adjustments.\n\nI built this app for PT Tanimas Resources International. The data already lives in SAP Business One, so the app's job is to pull documents from SAP, make sure their data meets the PIA, and prepare them to be sent to INSW.",
        },
      },
      {
        heading: { id: "Dari SAP ke INSW", en: "From SAP to INSW" },
        body: {
          id: "Sebuah worker menarik dokumen dari SAP setiap 5 menit: GRPO dan Goods Receipt menjadi pemasukan, Delivery dan Goods Issue menjadi pengeluaran, ditambah stock opname dan adjustment. Setiap field yang diminta PIA dipetakan ke UDO, UDF, atau field standar SAP berdasarkan metadata yang dibaca lewat Service Layer, tanpa mengubah apa pun di SAP.\n\nSetiap dokumen langsung dicek otomatis, misalnya kode atau nomor dokumen pabean yang kosong, satuan INSW yang belum diisi, atau kode dokumen tanpa angka 0 di depan. Dokumen yang bermasalah masuk daftar perbaikan, sedangkan yang lolos dikelompokkan ke batch persetujuan sebelum dikirim ke INSW. Status fasilitas pabean di SAP menentukan dokumen mana yang dikirim.",
          en: "A worker pulls documents from SAP every 5 minutes: GRPOs and Goods Receipts become goods in, Deliveries and Goods Issues become goods out, along with stock counts and adjustments. Every field the PIA asks for is mapped to a UDO, UDF, or standard SAP field, based on metadata read through the Service Layer without changing anything in SAP.\n\nEach document is checked automatically, for example for an empty customs document code or number, a missing INSW unit, or a document code missing its leading zero. Documents with problems go to a list to fix, while the ones that pass are grouped into approval batches before being sent to INSW. The customs facility status in SAP decides which documents are sent.",
        },
      },
      {
        heading: { id: "Laporan dan pemantauan", en: "Reports and monitoring" },
        body: {
          id: "Laporan Mutasi Barang menampilkan saldo awal, pemasukan, pengeluaran, penyesuaian, dan saldo buku per barang, dengan format yang sama seperti laporan di INSW, dan bisa diunduh ke Excel. Karena mutasi dan pengiriman ke INSW bergantung pada saldo awal, aplikasi terus mengingatkan pengguna selama saldo awal belum ditetapkan final.\n\nUntuk barang curah, halaman Stok Tangki menampilkan isi setiap tangki sebagai tangki 3D beranimasi di samping grafik pergerakan harian, lengkap dengan riwayat masuk dan keluar per dokumen. Animasinya otomatis mati untuk pengguna yang mematikan animasi di perangkatnya. Setiap aktivitas pengguna dicatat, disimpan selama 45 hari, dan bisa diekspor ke Excel.",
          en: "The Stock Movement report shows the opening balance, goods in, goods out, adjustments, and book balance for each item, in the same format as the INSW report, and can be downloaded as Excel. Because movements and INSW submissions depend on the opening balance, the app keeps reminding users until the opening balance is finalised.\n\nFor bulk goods, the Tank Stock page shows each tank's contents as an animated 3D tank next to a daily movement chart, with the in and out history per document. The animation turns off for users who have reduced motion on their device. Every user action is logged, kept for 45 days, and can be exported to Excel.",
        },
      },
      {
        heading: { id: "Arsitektur", en: "Architecture" },
        body: {
          id: "Backend ditulis dengan .NET 10 dan dipisah menjadi lapisan Domain, Application, Infrastructure, API, dan Worker. Worker penarik data SAP berjalan sebagai Windows Service terpisah dari API. Data disimpan di PostgreSQL lewat Entity Framework Core, laporan Excel dibuat dengan ClosedXML, dan PDF dengan PDFsharp-MigraDoc. Frontend dibangun dengan React dan Vite.\n\nPengujian memakai xUnit, termasuk test arsitektur yang menjaga batas antar-lapisan. Build menganggap setiap peringatan compiler sebagai error, dan versi semua paket diatur dari satu tempat.",
          en: "The backend is written in .NET 10 and split into Domain, Application, Infrastructure, API, and Worker layers. The worker that pulls SAP data runs as a Windows Service, separate from the API. Data is stored in PostgreSQL through Entity Framework Core, Excel reports are built with ClosedXML, and PDFs with PDFsharp-MigraDoc. The frontend is built with React and Vite.\n\nTesting uses xUnit, including architecture tests that guard the boundaries between layers. The build treats every compiler warning as an error, and all package versions are managed in one place.",
        },
      },
    ],
    gallery: [
      {
        src: "/projects/it-inventory/dashboard.jpg",
        width: 1600,
        height: 933,
        caption: {
          id: "Dashboard: dokumen yang ditarik dari SAP, yang perlu diperbaiki, yang siap direview, dan kesalahan data yang paling sering muncul.",
          en: "Dashboard: documents pulled from SAP, those needing fixes, those ready for review, and the most common data errors.",
        },
      },
      {
        src: "/projects/it-inventory/pemasukan.jpg",
        width: 1331,
        height: 745,
        caption: {
          id: "Daftar pemasukan dari GRPO dan Goods Receipt beserta status fasilitas dan hasil cek otomatis (vendor dan nomor pabean diburamkan).",
          en: "Goods-in list from GRPOs and Goods Receipts with their facility status and automatic check result (vendors and customs numbers blurred).",
        },
      },
      {
        src: "/projects/it-inventory/detail-dokumen.jpg",
        width: 1600,
        height: 849,
        caption: {
          id: "Detail dokumen dengan data pabean, hasil cek otomatis, dan satuan SAP yang sudah dipetakan ke satuan INSW (data vendor dan nilai diburamkan).",
          en: "Document detail with customs data, the automatic check result, and the SAP unit mapped to its INSW unit (vendor details and value blurred).",
        },
      },
      {
        src: "/projects/it-inventory/mutasi-barang.jpg",
        width: 1600,
        height: 846,
        caption: {
          id: "Laporan Mutasi Barang per barang dengan format laporan INSW, bisa diunduh ke Excel (jumlah stok diburamkan).",
          en: "Stock Movement report per item in the INSW report format, downloadable as Excel (stock quantities blurred).",
        },
      },
    ],
  },
  {
    slug: "weighbridge",
    title: {
      id: "Weighbridge: Aplikasi Jembatan Timbang untuk SAP Business One",
      en: "Weighbridge: A Truck Scale App for SAP Business One",
    },
    summary: {
      id: "Aplikasi desktop jembatan timbang untuk timbang masuk penerimaan dan timbang keluar penjualan, yang membaca berat langsung dari timbangan dan membuat GRPO atau Delivery di SAP Business One.",
      en: "A desktop truck scale app for weighing incoming receipts and outgoing sales, reading the weight straight from the scale and creating GRPOs or Deliveries in SAP Business One.",
    },
    role: { id: "Desktop & SAP B1 Developer", en: "Desktop & SAP B1 Developer" },
    year: "2026",
    tech: [
      "C#",
      ".NET Framework 4.7.2",
      "Windows Forms",
      "SAP Business One DI API",
      "SAP HANA",
      "Crystal Reports",
      "EPPlus",
      "log4net",
      "RS-232",
      "MSTest",
    ],
    cover: "/projects/weighbridge/login.jpg",
    featured: {
      kind: { id: "Aplikasi desktop", en: "Desktop app" },
      image: "/projects/weighbridge/timbang-keluar.jpg",
      summary: {
        id: "Jembatan timbang yang membaca berat langsung dari timbangan dan membuat GRPO atau Delivery di SAP.",
        en: "A truck scale app that reads the weight straight from the scale and creates GRPOs or Deliveries in SAP.",
      },
      tech: ["C#", "Windows Forms", "SAP B1 DI API", "SAP HANA"],
    },
    sections: [
      {
        heading: { id: "Latar belakang", en: "Background" },
        body: {
          id: "Weighbridge dipakai di jembatan timbang PT Tanimas Resources International, seperti timbangan truk di perusahaan pada umumnya: timbang masuk untuk penerimaan barang dari PO, dan timbang keluar untuk penjualan dari SO.\n\nBerat truk dibaca langsung dari indikator timbangan lewat port serial (RS-232), lalu hasilnya disinkronkan ke SAP Business One di atas SAP HANA: GRPO untuk PO dan Delivery untuk SO. Operator masuk dengan akunnya, dan hanya Super User yang bisa membuka menu konfigurasi.",
          en: "Weighbridge runs at the truck scale of PT Tanimas Resources International, like the truck scales most companies have: weigh-in for goods received against a PO, and weigh-out for sales against an SO.\n\nThe truck's weight is read straight from the scale indicator over a serial port (RS-232), and the result is synced to SAP Business One on SAP HANA: a GRPO for a PO and a Delivery for an SO. Operators sign in with their own account, and only a Super User can open the configuration menu.",
        },
      },
      {
        heading: { id: "Alur penimbangan", en: "Weighing flow" },
        body: {
          id: "Saat timbang masuk, operator memilih dokumen dasar (PO atau SO), sistem mengecek sisa kuotanya, membaca berat dari timbangan, lalu menyimpan tiket ke UDO di SAP dan mencetaknya. Hasil uji lab seperti FFA, moisture, IV, DOBI, dan carotene ikut dicatat di tiket.\n\nSaat timbang keluar, tiket yang masih pending diambil kembali, netto dihitung dari selisih berat masuk dan keluar, lalu GRPO atau Delivery dibuat di SAP dan status tiket diperbarui. Tiket bisa dicetak ulang atau diekspor ke PDF lewat Crystal Reports, dan laporan per komoditas dan tanggal bisa diekspor ke Excel.",
          en: "On weigh-in, the operator picks the base document (PO or SO), the system checks its remaining quota, reads the weight from the scale, then saves the ticket to a UDO in SAP and prints it. Lab results such as FFA, moisture, IV, DOBI, and carotene are recorded on the ticket.\n\nOn weigh-out, the pending ticket is brought back, the net weight is the difference between the two weighings, and a GRPO or Delivery is created in SAP while the ticket's status is updated. Tickets can be reprinted or exported to PDF through Crystal Reports, and reports by commodity and date can be exported to Excel.",
        },
      },
      {
        heading: { id: "Dari versi pertama ke split kontrak", en: "From the first version to contract splits" },
        body: {
          id: "Versi pertama yang saya buat sudah bisa menimbang, mencari dokumen PO, SO, dan DO, lalu menyinkronkannya ke SAP. Setelah aplikasi dipakai dan operator dilatih, saya menambahkan fitur yang dibutuhkan di lapangan. Yang terbesar adalah split kontrak: satu truk bisa dibagi ke dua atau tiga kontrak, lalu netto dialokasikan dan GRPO dibuat untuk setiap kontrak.\n\nSaya juga menambahkan validasi kuota PO yang ikut menghitung truk lain yang masih pending di PO yang sama. Bila netto melebihi sisa kuota, operator memilih untuk membatalkan, tetap membuat GRPO, atau meneruskan kelebihannya ke kontrak berikutnya. Data pabean (nomor aju, kode dokumen, status jalur Hijau, Kuning, Merah, atau MITA, dan fasilitas) kini terisi otomatis dari dokumen SAP dan divalidasi sebelum disimpan, dan tiket timbang masuk serta timbang keluar punya template cetak sendiri.",
          en: "The first version I built could already weigh trucks, look up PO, SO, and DO documents, and sync them to SAP. Once it was in use and the operators had been trained, I added what the weighbridge floor needed. The biggest addition is contract splitting: one truck can be split across two or three contracts, with the net weight allocated and a GRPO created for each contract.\n\nI also added PO quota validation that counts other trucks still pending on the same PO. When the net weight exceeds the remaining quota, the operator chooses to cancel, create the GRPO anyway, or carry the excess over to the next contract. Customs data (submission number, document code, the green, yellow, red, or MITA lane status, and facility) is now filled in from the SAP document and validated before saving, and weigh-in and weigh-out tickets each have their own print template.",
        },
      },
      {
        heading: { id: "Struktur kode dan pengujian", en: "Code structure and testing" },
        body: {
          id: "Sebelumnya banyak logika bisnis berada di dalam form Windows Forms. Saya memindahkannya ke lapisan Core yang terdiri dari service, repository untuk akses SAP dan HANA, model, dan helper, supaya logika bisnisnya bisa diuji tanpa membuka form.\n\nHasilnya, aplikasi ini kini punya 258 unit test MSTest yang mencakup perhitungan netto, kuota PO, alokasi split dua dan tiga kontrak, validasi pabean, pencarian dokumen dan tiket, serta hak akses per role.",
          en: "Much of the business logic used to live inside the Windows Forms forms. I moved it into a Core layer of services, repositories for SAP and HANA access, models, and helpers, so the business logic can be tested without opening a form.\n\nThe app now has 258 MSTest unit tests covering the net weight calculation, PO quotas, two- and three-contract split allocation, customs validation, document and ticket search, and per-role permissions.",
        },
      },
    ],
    gallery: [
      {
        src: "/projects/weighbridge/cari-kontrak.jpg",
        width: 1600,
        height: 945,
        caption: {
          id: "Timbang masuk: mencari kontrak penjualan beserta kuota dan sisanya langsung dari SAP (nama customer diburamkan).",
          en: "Weigh-in: searching sales contracts with their quota and remaining balance straight from SAP (customer name blurred).",
        },
      },
      {
        src: "/projects/weighbridge/split-kontrak.jpg",
        width: 1600,
        height: 938,
        caption: {
          id: "Split kontrak: satu truk dibagi ke kontrak kedua, dan sisa kuotanya dicek ke SAP (nomor pabean diburamkan).",
          en: "Contract split: one truck is split onto a second contract, with its remaining quota checked in SAP (customs numbers blurred).",
        },
      },
      {
        src: "/projects/weighbridge/timbang-keluar.jpg",
        width: 1600,
        height: 945,
        caption: {
          id: "Timbang keluar untuk dua kontrak: tara, bruto, dan netto dihitung untuk setiap kontrak (nomor pabean diburamkan).",
          en: "Weigh-out across two contracts: tare, gross, and net weight are worked out for each contract (customs numbers blurred).",
        },
      },
      {
        src: "/projects/weighbridge/tiket-reject.jpg",
        width: 1600,
        height: 944,
        caption: {
          id: "Tiket yang tidak timbang keluar dalam 48 jam sejak timbang masuk otomatis ditolak, sehingga tidak bisa dibuatkan GRPO atau DO.",
          en: "A ticket not weighed out within 48 hours of weigh-in is rejected automatically, so no GRPO or DO can be created from it.",
        },
      },
    ],
  },
  {
    slug: "sage",
    title: {
      id: "SAGE: Smart Automated Grader for Essay",
      en: "SAGE: Smart Automated Grader for Essay",
    },
    summary: {
      id: "Aplikasi web berbasis AI yang menilai ujian esai secara otomatis dengan LLM Qwen3 8B hasil fine-tuning, dilengkapi pengawasan ujian untuk menjaga integritas ujian.",
      en: "An AI-powered web app that grades essay exams automatically with a fine-tuned Qwen3 8B LLM, with built-in proctoring to protect exam integrity.",
    },
    role: { id: "AI & Full-stack Developer", en: "AI & Full-stack Developer" },
    year: "2026",
    tech: [
      "Qwen3 8B",
      "LoRA",
      "Ollama",
      "Django REST Framework",
      "Vue.js",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Docker Compose",
    ],
    cover: "/projects/sage/dashboard-dosen.jpg",
    sections: [
      {
        heading: { id: "Latar belakang", en: "Background" },
        body: {
          id: "SAGE adalah proyek pribadi yang saya bangun untuk membantu dosen di Politeknik Negeri Lhokseumawe agar penilaian ujian esai mahasiswa menjadi lebih mudah, konsisten, dan sesuai rubrik.",
          en: "SAGE is a personal project I built to help lecturers at Politeknik Negeri Lhokseumawe grade students' essay exams more easily, consistently, and in line with their rubrics.",
        },
      },
      {
        heading: { id: "Model AI", en: "AI model" },
        body: {
          id: "Penilaian esai dijalankan oleh Large Language Model Qwen3 (8B) yang telah di-fine-tune. Model di-fine-tune dengan LoRA menggunakan dataset khusus yang berisi soal esai, jawaban referensi, dan rubrik penilaian yang ditentukan dosen, sehingga hasil penilaiannya lebih konsisten dan sesuai rubrik.\n\nSetiap jawaban mendapat nilai beserta catatan AI yang menjelaskan alasan penilaiannya, lalu dirangkum dalam laporan hasil ujian berformat PDF.",
          en: "Essays are assessed by a fine-tuned Qwen3 (8B) Large Language Model. The model was fine-tuned with LoRA on a custom dataset of essay questions, reference answers, and lecturer-defined grading rubrics to produce more consistent, rubric-aligned evaluations.\n\nEvery answer receives a score along with an AI note explaining the reasoning, and the results are compiled into a PDF exam report.",
        },
      },
      {
        heading: { id: "Arsitektur", en: "Architecture" },
        body: {
          id: "Backend dibangun dengan Django REST Framework dan frontend dengan Vue.js. Inferensi AI berjalan secara lokal melalui Ollama, sementara Celery dan Redis menangani proses penilaian esai secara asinkron.\n\nSeluruh sistem dikemas dalam container dengan Docker Compose dan menggunakan PostgreSQL untuk penyimpanan data.",
          en: "The backend is built with Django REST Framework and the frontend with Vue.js. AI inference runs locally through Ollama, while Celery and Redis handle essay evaluation asynchronously.\n\nThe entire system is containerized with Docker Compose and uses PostgreSQL for persistent data storage.",
        },
      },
      {
        heading: { id: "Pengawasan ujian", en: "Exam proctoring" },
        body: {
          id: "Sistem memantau aktivitas mahasiswa selama ujian berlangsung. Lembar ujian terkunci dalam mode layar penuh, perpindahan tab atau jendela browser terdeteksi, dan fitur copy-paste dinonaktifkan pada lembar esai.\n\nTindakan yang tidak diizinkan, seperti meninggalkan halaman ujian atau mencoba menyalin dan menempel isi ujian, otomatis terdeteksi dan dicatat sebagai pelanggaran. Akun mahasiswa langsung dibatasi untuk menjaga integritas ujian, dan dosen dapat meninjaunya melalui log pelanggaran.",
          en: "The system monitors student activity throughout the exam. The exam sheet is locked in fullscreen mode, switching tabs or browser windows is detected, and copy and paste are disabled on the essay sheet.\n\nUnauthorized actions, such as leaving the exam page or trying to copy and paste exam content, are automatically detected and recorded as violations. The student's account is restricted immediately to preserve exam integrity, and lecturers can review it in the violation log.",
        },
      },
    ],
    gallery: [
      {
        src: "/projects/sage/dashboard-mahasiswa.jpg",
        width: 1600,
        height: 768,
        caption: {
          id: "Dashboard mahasiswa dengan daftar ujian yang tersedia dan aturan proctoring AI.",
          en: "Student dashboard with available exams and the AI proctoring rules.",
        },
      },
      {
        src: "/projects/sage/lembar-ujian.jpg",
        width: 1351,
        height: 762,
        caption: {
          id: "Lembar ujian esai dalam mode layar penuh terkunci, dengan copy-paste dinonaktifkan.",
          en: "Essay exam sheet in locked fullscreen mode, with copy and paste disabled.",
        },
      },
      {
        src: "/projects/sage/ujian-dihentikan.jpg",
        width: 1600,
        height: 768,
        caption: {
          id: "Ujian otomatis dihentikan dan akun dikunci saat mahasiswa keluar dari layar penuh.",
          en: "The exam stops and the account is locked as soon as a student leaves fullscreen.",
        },
      },
      {
        src: "/projects/sage/laporan-pdf.jpg",
        width: 830,
        height: 732,
        caption: {
          id: "Laporan hasil ujian dalam PDF, berisi nilai dan catatan AI untuk setiap soal (data mahasiswa diburamkan).",
          en: "PDF exam report with the score and AI note for each question (student details blurred).",
        },
      },
    ],
  },
];
