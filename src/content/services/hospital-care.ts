import type { Service } from "@/types/service";

export const hospitalCare: Service = {
  slug: "hospital-care",
  title: "Hospital Care",
  shortDescription: "Pendampingan profesional selama rawat inap di rumah sakit.",
  description: `Layanan Hospital Care dari Care One Medisline adalah solusi pendampingan pasien rawat inap yang dirancang untuk memberikan dukungan penuh selama pasien berada di rumah sakit. Kami memahami bahwa proses perawatan di rumah sakit bisa menjadi pengalaman yang melelahkan dan penuh stres, tidak hanya bagi pasien tetapi juga bagi anggota keluarga yang mendampingi. Kehadiran caregiver profesional kami bertujuan untuk mengurangi beban keluarga sekaligus memastikan pasien mendapatkan perawatan dan perhatian yang konsisten selama 24 jam.

Caregiver kami bukan sekadar pendamping, tetapi tenaga terlatih yang mampu melakukan monitoring kondisi pasien secara berkala, membantu mobilisasi pasien (seperti membantu duduk, berpindah ke kursi roda, atau berjalan), serta memastikan asupan nutrisi dan hidrasi pasien terjaga sesuai dengan instruksi medis. Kami berperan sebagai jembatan komunikasi antara pasien, keluarga, dan staf medis rumah sakit, memastikan bahwa setiap instruksi dokter tersampaikan dan setiap perubahan kondisi pasien segera dilaporkan kepada perawat atau dokter yang bertugas.

Dengan Hospital Care, keluarga dapat tetap memberikan dukungan emosional kepada pasien tanpa harus merasa kelelahan fisik karena harus berjaga sepanjang malam. Kami mengedepankan aspek empati, kesabaran, dan profesionalisme dalam setiap tindakan, sehingga pasien merasa nyaman, aman, dan dihargai selama masa rawat inap mereka. Fokus kami adalah mempercepat proses pemulihan dengan meminimalkan risiko komplikasi akibat kurangnya pendampingan yang tepat di rumah sakit.`,
  icon: "Building2",
  featuredImage: "/images/services/hospital-care.webp",
  metaTitle: "Layanan Hospital Care Bukittinggi — Care One Medisline",
  metaDescription: "Pendampingan pasien rawat inap di rumah sakit oleh caregiver profesional.",
  pricing: [
    { 
      name: "Paket Harian", 
      description: "Pendampingan 12 jam/hari, bantuan aktivitas dasar, dan monitoring kondisi.", 
      price: 250000 
    },
    { 
      name: "Paket 24 Jam", 
      description: "Pendampingan penuh 24 jam, monitoring intensif, koordinasi medis, dan laporan harian detail.", 
      price: 450000, 
      popular: true 
    },
  ],
  scope: [
    "Pendampingan penuh rawat inap 12 atau 24 jam",
    "Monitoring tanda-tanda vital secara rutin",
    "Bantuan mobilisasi dan perubahan posisi pasien (mencegah dekubitus)",
    "Bantuan pemenuhan nutrisi, hidrasi, dan personal hygiene",
    "Koordinasi intensif dengan dokter dan perawat rumah sakit",
    "Pelaporan perkembangan kondisi pasien harian kepada keluarga"
  ],
  howToOrder: [
    "Hubungi kami melalui WhatsApp untuk konsultasi awal.",
    "Informasikan kondisi pasien, diagnosis, dan rumah sakit tempat perawatan.",
    "Pilih paket pendampingan (Harian atau 24 Jam) sesuai kebutuhan.",
    "Tentukan tanggal mulai layanan dan caregiver akan segera dikirim ke rumah sakit."
  ],
  faq: [
    {
      question: "Apakah caregiver bisa membantu memberikan obat?",
      answer: "Caregiver membantu mengingatkan dan memberikan obat sesuai dengan jadwal dan instruksi yang telah ditetapkan oleh dokter/perawat rumah sakit."
    },
    {
      question: "Apakah kami bisa memilih caregiver tertentu?",
      answer: "Kami akan menyesuaikan caregiver dengan kebutuhan pasien, namun jika Anda memiliki preferensi tertentu, silakan sampaikan kepada kami."
    },
    {
      question: "Bagaimana jika masa rawat inap diperpanjang?",
      answer: "Anda cukup menginformasikan kepada admin kami untuk memperpanjang jadwal pendampingan."
    }
  ],

};
