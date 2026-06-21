export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  image: string;
  certifications: string[];
}

export const team: TeamMember[] = [
  {
    id: "1",
    name: "dr. Ahmad Fauzi",
    role: "Dokter Umum",
    specialization: "Kesehatan Keluarga",
    image: "/images/team/doctor-1.svg",
    certifications: ["STR No. 12345/2024", "Sertifikat ATLS"],
  },
  {
    id: "2",
    name: "dr. Siti Aminah",
    role: "Dokter Spesialis Anak",
    specialization: "Pediatri",
    image: "/images/team/doctor-2.svg",
    certifications: ["STR No. 67890/2023", "Diplomasi Pediatri"],
  },
  {
    id: "3",
    name: "Ns. Budi Santoso",
    role: "Perawat Senior",
    specialization: "Perawatan Luka",
    image: "/images/team/nurse-1.svg",
    certifications: ["STR No. 11223/2024", "BNSP Certified Wound Care"],
  },
  {
    id: "4",
    name: "Ns. Laila Sari",
    role: "Perawat",
    specialization: "Home Care",
    image: "/images/team/nurse-2.svg",
    certifications: ["STR No. 44556/2024", "Sertifikat Pelatihan Home Care"],
  },
];
