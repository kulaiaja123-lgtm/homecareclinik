export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  quote: string;
  initials: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "R.S.",
    initials: "RS",
    city: "Bukittinggi",
    rating: 5,
    quote: "Layanan home care-nya sangat profesional. Perawat datang tepat waktu dan sangat sabar dalam merawat orang tua saya. Sangat membantu bagi kami yang tidak bisa meninggalkan rumah.",
    image: "/images/testimonials/rina.png"
  },
  {
    id: "2",
    name: "D.A.",
    initials: "DA",
    city: "Bukittinggi",
    rating: 5,
    quote: "Sangat puas dengan layanan khitan untuk anak saya. Prosesnya cepat, minim rasa sakit, dan penanganannya sangat higienis. Anak saya merasa nyaman selama proses.",
    image: "/images/testimonials/dewi.png"
  },
  {
    id: "3",
    name: "P.B.",
    initials: "PB",
    city: "Bukittinggi",
    rating: 5,
    quote: "Layanan infus vitamin di rumah sangat praktis. Tidak perlu antre di klinik, tenaga medisnya ramah dan menjelaskan manfaat vitamin dengan detail. Badan terasa lebih segar.",
    image: "/images/testimonials/budi.png"
  },
];
