import type { Service } from "@/types/service";

export const paketKhitan: Service = {
  slug: "paket-khitan",
  title: "Paket Khitan",
  shortDescription: "Layanan khitan profesional dengan paket lengkap dan harga transparan.",
  description: `Layanan Paket Khitan dari Care One Medisline menawarkan prosedur khitan yang dilakukan oleh dokter ahli dengan mengutamakan kenyamanan, keamanan, dan sterilitas. Kami memahami bahwa khitan merupakan momen penting bagi seorang anak dan keluarga, sehingga kami berupaya meminimalkan rasa takut dan nyeri melalui pendekatan yang ramah anak serta penggunaan teknik medis modern. Kami menyediakan berbagai pilihan metode khitan, mulai dari metode konvensional yang terstandar hingga metode modern yang menawarkan proses penyembuhan lebih cepat dan minim perdarahan.

Kualitas layanan kami tidak hanya berhenti pada tindakan khitan itu sendiri, tetapi mencakup perawatan komprehensif sebelum dan sesudah tindakan. Kami memberikan konsultasi pra-khitan untuk memastikan kondisi kesehatan pasien optimal dan memberikan edukasi kepada orang tua mengenai proses pemulihan. Setelah tindakan, kami memberikan paket obat-obatan lengkap dan jadwal kontrol rutin untuk memastikan luka sembuh dengan sempurna tanpa komplikasi.

Kami percaya bahwa pengalaman khitan yang positif akan memberikan dampak psikologis yang baik bagi anak. Oleh karena itu, kami menciptakan suasana yang suportif dan tidak menakutkan, didukung oleh peralatan medis yang steril dan sesuai standar kesehatan. Dengan transparansi harga melalui berbagai pilihan paket, orang tua dapat memilih layanan yang paling sesuai dengan kebutuhan dan anggaran mereka tanpa khawatir adanya biaya tersembunyi.`,
  icon: "Baby",
  featuredImage: "/images/services/paket-khitan.webp",
  metaTitle: "Paket Khitan Bukittinggi — Care One Medisline",
  metaDescription: "Paket khitan anak profesional di Bukittinggi. Harga transparan, dokter berpengalaman.",
  pricing: [
    { 
      name: "Paket Standar", 
      description: "Khitan + obat + kontrol 1x.", 
      price: 500000 
    },
    { 
      name: "Paket Premium", 
      description: "Khitan + obat + kontrol 3x + souvenir + sertifikat.", 
      price: 750000, 
      popular: true 
    },
  ],
  scope: [
    "Konsultasi medis pra-khitan untuk penilaian kesehatan",
    "Tindakan khitan oleh dokter ahli dengan metode modern/konvensional",
    "Pemberian anestesi yang tepat untuk meminimalkan nyeri",
    "Paket obat-obatan pasca-khitan (antibiotik, pereda nyeri)",
    "Layanan kontrol pasca-khitan untuk monitoring penyembuhan",
    "Pemberian sertifikat khitan dan souvenir menarik bagi anak"
  ],
  howToOrder: [
    "Hubungi Admin kami melalui WhatsApp untuk berkonsultasi.",
    "Pilih metode khitan dan paket layanan yang diinginkan.",
    "Tentukan jadwal tindakan yang sesuai dengan waktu keluarga.",
    "Datang ke klinik sesuai jadwal dan lakukan prosedur khitan."
  ],
  faq: [
    {
      question: "Apakah anak akan merasa sakit saat dikhitan?",
      answer: "Kami menggunakan teknik anestesi modern untuk meminimalkan nyeri selama prosedur, sehingga anak tetap merasa nyaman."
    },
    {
      question: "Berapa lama waktu pemulihan setelah khitan?",
      answer: "Umumnya luka akan mengering dalam 7-14 hari, tergantung pada metode yang digunakan dan perawatan di rumah."
    },
    {
      question: "Apakah bisa dilakukan kunjungan rumah (home service)?",
      answer: "Ya, kami menyediakan layanan khitan home service untuk kenyamanan anak di rumah sendiri."
    }
  ],

};
