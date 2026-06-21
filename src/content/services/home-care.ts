import type { Service } from "@/types/service";

export const homeCare: Service = {
  slug: "home-care",
  title: "Home Care",
  shortDescription: "Layanan perawatan kesehatan profesional di rumah Anda.",
  description: `Layanan Home Care dari Care One Medisline hadir sebagai solusi perawatan kesehatan profesional yang memberikan kenyamanan bagi pasien untuk mendapatkan pemulihan optimal di lingkungan rumah sendiri. Kami memahami bahwa bagi banyak pasien, terutama lansia atau mereka yang sedang dalam masa pemulihan pasca-operasi, berada di rumah bersama keluarga dapat mempercepat proses penyembuhan secara psikologis dan fisik. Home care bukan sekadar kunjungan medis, melainkan pendekatan holistik yang mengintegrasikan perawatan klinis dengan dukungan emosional dan sosial.

Tim kami terdiri dari perawat berlisensi dan tenaga medis bersertifikat yang memiliki pengalaman luas dalam menangani berbagai kondisi medis, mulai dari perawatan luka kronis (seperti luka diabetes), monitoring tanda-tanda vital secara rutin, hingga manajemen pemberian obat-obatan yang kompleks. Kami memastikan setiap pasien mendapatkan rencana perawatan yang dipersonalisasi sesuai dengan kebutuhan medis mereka dan rekomendasi dari dokter spesialis yang menangani.

Dengan layanan home care, keluarga tidak perlu lagi merasa terbebani dengan transportasi pasien yang sulit ke rumah sakit untuk perawatan rutin. Kami membawa standar pelayanan rumah sakit ke dalam rumah Anda, menjaga sterilitas, keamanan, dan kenyamanan pasien. Fokus utama kami adalah meningkatkan kualitas hidup pasien, menjaga kemandirian mereka sejauh mungkin, serta memberikan edukasi kepada anggota keluarga tentang cara perawatan pasien yang benar di rumah.`,
  icon: "HeartPulse",
  featuredImage: "/images/services/home-care.webp",
  metaTitle: "Layanan Home Care Bukittinggi — Care One Medisline",
  metaDescription: "Layanan home care profesional di Bukittinggi. Perawatan kesehatan di rumah oleh tim medis bersertifikat.",
  pricing: [
    { 
      name: "Paket Dasar", 
      description: "Kunjungan perawat 1x/hari, monitoring dasar, dan perawatan luka simpel.", 
      price: 150000 
    },
    { 
      name: "Paket Lengkap", 
      description: "Kunjungan 2x/hari, monitoring dokter mingguan, perawatan intensif, dan laporan perkembangan harian.", 
      price: 350000, 
      popular: true 
    },
  ],
  scope: [
    "Perawatan luka (Luka operasi, luka diabetes, dekubitus)",
    "Monitoring tanda-tanda vital (Tekanan darah, suhu, nadi, saturasi oksigen)",
    "Manajemen pemberian obat (Oral, injeksi, infus)",
    "Bantuan aktivitas harian (Personal hygiene, mobilisasi pasien)",
    "Pemantauan nutrisi dan diet harian pasien",
    "Dukungan psikologis dan pendampingan emosional bagi pasien dan keluarga"
  ],
  howToOrder: [
    "Hubungi Admin kami melalui WhatsApp untuk konsultasi awal.",
    "Sampaikan kondisi pasien dan kebutuhan perawatan yang diperlukan.",
    "Pilih paket layanan (Dasar atau Lengkap) yang sesuai dengan kebutuhan.",
    "Jadwalkan kunjungan perawat ke rumah Anda."
  ],
  faq: [
    {
      question: "Apakah perawat yang datang sudah bersertifikat?",
      answer: "Ya, semua tenaga medis kami memiliki STR (Surat Tanda Registrasi) aktif dan tersertifikasi secara profesional."
    },
    {
      question: "Berapa lama durasi setiap kunjungan?",
      answer: "Durasi kunjungan bervariasi tergantung kebutuhan pasien, umumnya berkisar antara 1-3 jam per sesi."
    },
    {
      question: "Apakah bisa memesan layanan untuk jangka panjang (bulanan)?",
      answer: "Tentu, kami menyediakan paket langganan bulanan dengan harga yang lebih terjangkau."
    }
  ],

};
