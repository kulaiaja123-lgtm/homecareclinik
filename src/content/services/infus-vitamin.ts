import type { Service } from "@/types/service";

export const infusVitamin: Service = {
  slug: "infus-vitamin",
  title: "Infus Vitamin",
  shortDescription: "Terapi infus vitamin untuk menjaga stamina dan kesehatan tubuh.",
  description: `Layanan Infus Vitamin dari Care One Medisline menyediakan terapi nutrisi intravena yang dirancang untuk mengoptimalkan kesehatan, meningkatkan imunitas, dan memulihkan stamina tubuh secara efisien. Berbeda dengan suplemen vitamin oral yang harus melalui proses pencernaan sehingga penyerapannya tidak maksimal, terapi infus mengirimkan vitamin, mineral, dan antioksidan secara langsung ke dalam aliran darah. Hal ini memastikan tingkat bioavailabilitas yang jauh lebih tinggi, sehingga efek terapi dapat dirasakan lebih cepat oleh pasien.

Kami menawarkan berbagai kombinasi formula vitamin yang dapat disesuaikan dengan tujuan kesehatan masing masing individu. Bagi mereka yang sering merasa lelah akibat beban kerja tinggi, kami menyediakan paket stamina yang kaya akan Vitamin B Complex. Untuk mereka yang ingin memperkuat sistem imun di tengah cuaca ekstrem atau masa pemulihan sakit, paket Vitamin C dosis tinggi menjadi pilihan utama. Selain itu, kami juga menyediakan paket kombinasi lengkap yang menggabungkan berbagai mikronutrisi esensial untuk detoksifikasi dan pencerahan kulit dari dalam.

Seluruh prosedur dilakukan oleh perawat profesional di bawah pengawasan medis, dengan memastikan sterilitas alat dan ketepatan dosis. Layanan ini sangat cocok bagi profesional yang sibuk, atlet yang membutuhkan pemulihan cepat, atau siapa saja yang ingin menjaga kualitas hidup mereka melalui pendekatan preventif. Dengan fleksibilitas layanan home service, Anda dapat menikmati terapi infus vitamin di rumah atau kantor tanpa harus mengganggu jadwal harian Anda.`,
  icon: "Syringe",
  featuredImage: "/images/services/infus-vitamin.webp",
  metaTitle: "Infus Vitamin Bukittinggi — Care One Medisline",
  metaDescription: "Layanan infus vitamin di Bukittinggi. Vitamin C, B Complex, dan kombinasi untuk stamina optimal.",
  pricing: [
    { 
      name: "Vitamin C", 
      description: "Dosis tinggi untuk imun dan kesehatan kulit.", 
      price: 150000 
    },
    { 
      name: "Vitamin B Complex", 
      description: "Untuk meningkatkan energi dan metabolisme.", 
      price: 175000 
    },
    { 
      name: "Paket Kombinasi", 
      description: "Vitamin C + B Complex + Mineral untuk stamina optimal.", 
      price: 250000, 
      popular: true 
    },
  ],
  scope: [
    "Skrining kesehatan awal dan konsultasi medis",
    "Penentuan formula vitamin yang sesuai dengan kebutuhan pasien",
    "Pemasangan infus dan pemberian terapi oleh perawat profesional",
    "Monitoring reaksi tubuh selama proses infus berlangsung",
    "Pemberian rekomendasi gaya hidup sehat pasca-terapi",
    "Jadwal kunjungan yang fleksibel (Home Service)"
  ],
  howToOrder: [
    "Hubungi kami melalui WhatsApp untuk konsultasi awal.",
    "Sampaikan keluhan kesehatan atau tujuan yang ingin dicapai (misal: meningkatkan imun).",
    "Pilih paket vitamin yang direkomendasikan oleh tim medis kami.",
    "Tentukan jadwal dan lokasi kunjungan perawat."
  ],
  faq: [
    {
      question: "Apakah infus vitamin aman bagi semua orang?",
      answer: "Umumnya aman, namun kami tetap melakukan skrining awal. Pasien dengan gangguan ginjal atau alergi tertentu wajib berkonsultasi dengan dokter terlebih dahulu."
    },
    {
      question: "Berapa lama durasi satu kali sesi infus?",
      answer: "Durasi infus bervariasi tergantung dosis dan jenis vitamin, biasanya berkisar antara 30 hingga 60 menit."
    },
    {
      question: "Berapa kali dalam sebulan saya boleh melakukan infus vitamin?",
      answer: "Frekuensi ideal tergantung pada kondisi tubuh dan kebutuhan pasien, biasanya disarankan 1-2 kali sebulan untuk pemeliharaan."
    }
  ],

};
