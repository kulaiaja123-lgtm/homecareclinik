import type { Service } from "@/types/service";

export const emergencyCaregiver: Service = {
  slug: "emergency-caregiver",
  title: "Emergency Caregiver",
  shortDescription: "Layanan caregiver mendadak 24 jam untuk kebutuhan darurat.",
  description: `Layanan Emergency Caregiver dari Care One Medisline adalah layanan respons cepat yang disediakan untuk situasi darurat di mana pasien membutuhkan pendampingan medis atau perawatan segera namun tidak memiliki pengasuh yang tersedia saat itu. Kami memahami bahwa situasi darurat dapat terjadi kapan saja—baik itu karena anggota keluarga yang tiba-tiba jatuh sakit, pengasuh utama yang berhalangan hadir secara mendadak, atau kebutuhan pendampingan saat pasien baru saja keluar dari IGD. Dalam situasi seperti ini, waktu adalah hal yang paling krusial.

Kami menyediakan tim caregiver siaga 24 jam yang siap dikirimkan ke lokasi Anda dalam waktu singkat. Tenaga kami telah dilatih untuk menangani situasi tekanan tinggi dan mampu melakukan penilaian awal terhadap kondisi pasien untuk memastikan stabilitas mereka sebelum perawatan rutin dimulai. Kami tidak hanya memberikan perawatan fisik, tetapi juga membantu keluarga dalam mengelola kepanikan dan memberikan arahan tentang langkah-langkah medis darurat yang harus diambil.

Layanan ini dirancang untuk memberikan ketenangan pikiran bagi keluarga, mengetahui bahwa ada profesional yang kompeten yang dapat mengambil alih tanggung jawab perawatan dalam waktu singkat. Kami memastikan bahwa transisi perawatan dari kondisi darurat ke perawatan jangka panjang berjalan dengan mulus, dengan menyediakan dokumentasi awal yang lengkap mengenai kondisi pasien saat ditemukan, yang kemudian dapat digunakan oleh dokter spesialis untuk menentukan rencana pengobatan selanjutnya.`,
  icon: "Siren",
  featuredImage: "/images/services/emergency-caregiver.webp",
  metaTitle: "Emergency Caregiver Bukittinggi — Care One Medisline",
  metaDescription: "Layanan emergency caregiver 24 jam di Bukittinggi. Respons cepat untuk kebutuhan mendadak.",
  pricing: [
    { 
      name: "Shift 12 Jam", 
      description: "Caregiver berpengalaman untuk penanganan darurat jangka pendek.", 
      price: 350000 
    },
    { 
      name: "Shift 24 Jam", 
      description: "Full pendampingan darurat dengan monitoring intensif selama satu hari penuh.", 
      price: 600000, 
      popular: true 
    },
  ],
  scope: [
    "Respons cepat pengiriman caregiver 24 jam",
    "Penilaian awal kondisi pasien dalam situasi darurat",
    "Stabilisasi dasar dan pendampingan intensif segera",
    "Bantuan mobilisasi darurat dan perawatan fisik dasar",
    "Koordinasi cepat dengan layanan ambulans atau IGD rumah sakit",
    "Dukungan psikologis bagi keluarga dalam situasi krisis"
  ],
  howToOrder: [
    "Hubungi Hotline Emergency kami melalui WhatsApp/Telepon.",
    "Informasikan kondisi darurat pasien dan lokasi saat ini.",
    "Caregiver terdekat akan segera dikirimkan ke lokasi Anda.",
    "Proses serah terima pasien dan memulai perawatan darurat di tempat."
  ],
  faq: [
    {
      question: "Berapa lama waktu respons pengiriman caregiver?",
      answer: "Kami mengusahakan pengiriman caregiver tercepat tergantung lokasi, biasanya dalam waktu 1-3 jam setelah konfirmasi."
    },
    {
      question: "Apakah caregiver emergency bisa memberikan tindakan medis berat?",
      answer: "Caregiver kami melakukan tindakan perawatan dan stabilisasi dasar. Untuk tindakan medis berat, kami akan membantu mengoordinasikan pemindahan pasien ke IGD."
    },
    {
      question: "Apakah layanan ini tersedia di hari libur?",
      answer: "Ya, layanan emergency kami tersedia 24 jam sehari, 7 hari seminggu, termasuk hari libur nasional."
    }
  ],

};
