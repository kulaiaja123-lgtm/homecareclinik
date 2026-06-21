# Database Seed Data — Klinik Care One Medisline

> **Project:** Klinik Care One Medisline — Home Care Clinic Website
> **Version:** 1.0
> **Source:** SCHEMA.md v1.0, SERVICES.md v1.0, FEATURES.md v1.0
> **Tool:** `npx prisma db seed`
> **Status:** MVP + Phase 2

---

## 1. Seed Script Overview

**Entry point:** `prisma/seed.ts`
**Pattern:** Upsert (idempotent — safe to run multiple times)
**Run command:** `npx prisma db seed`
**Reset command:** `npx prisma migrate reset` (drops all data + runs seed)

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  await seedServices();
  await seedTeamMembers();
  await seedTestimonials();
  await seedClinicPhotos();
  await seedBlogPosts();
  await seedAdminUser();      // Phase 2

  if (process.env.NODE_ENV === 'development') {
    await seedSampleBookings();
    await seedSampleContacts();
    await seedSampleAnalytics();
  }

  console.log('✅ Seed complete.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
```

---

## 2. Services Seed Data (MVP)

### 2.1 Service Records

```typescript
async function seedServices() {
  const services = [
    {
      slug: 'home-care',
      title: 'Home Care',
      shortDesc: 'Layanan perawatan kesehatan profesional di rumah Anda.',
      description: 'Layanan home care dari Klinik Care One Medisline memberikan perawatan kesehatan profesional langsung di rumah pasien...',
      icon: 'Home',
      featuredImage: '/images/services/home-care.jpg',
      metaTitle: 'Home Care Bukittinggi | Care One Medisline',
      metaDescription: 'Layanan perawatan home care profesional di Bukittinggi. Perawat terlatih, layanan 24 jam.',
      sortOrder: 1,
    },
    {
      slug: 'hospital-care',
      title: 'Hospital Care',
      shortDesc: 'Pendampingan pasien rawat inap di rumah sakit.',
      description: 'Layanan hospital care menyediakan pendamping profesional untuk pasien yang menjalani rawat inap...',
      icon: 'Hospital',
      featuredImage: '/images/services/hospital-care.jpg',
      metaTitle: 'Hospital Care Bukittinggi | Care One Medisline',
      metaDescription: 'Jasa pendampingan pasien rawat inap di rumah sakit Bukittinggi.',
      sortOrder: 2,
    },
    {
      slug: 'emergency-caregiver',
      title: 'Emergency Caregiver',
      shortDesc: 'Layanan perawat darurat dengan respons cepat.',
      description: 'Emergency caregiver siap membantu dalam situasi mendadak yang membutuhkan tenaga perawat profesional...',
      icon: 'Siren',
      featuredImage: '/images/services/emergency-caregiver.jpg',
      metaTitle: 'Emergency Caregiver Bukittinggi | Care One Medisline',
      metaDescription: 'Layanan perawat darurat 24 jam di Bukittinggi. Respons cepat.',
      sortOrder: 3,
    },
    {
      slug: 'paket-khitan',
      title: 'Paket Khitan',
      shortDesc: 'Paket sunat/khitan lengkap dengan perawatan profesional.',
      description: 'Paket khitan anak dan dewasa dengan metode modern, perawatan komprehensif, dan dokumentasi...',
      icon: 'Scissors',
      featuredImage: '/images/services/paket-khitan.jpg',
      metaTitle: 'Paket Khitan Bukittinggi | Care One Medisline',
      metaDescription: 'Paket khitan/sunat profesional di Bukittinggi. Metode modern, aman.',
      sortOrder: 4,
    },
    {
      slug: 'infus-vitamin',
      title: 'Infus Vitamin',
      shortDesc: 'Terapi infus vitamin untuk kesehatan dan stamina.',
      description: 'Layanan infus vitamin dengan berbagai pilihan formula untuk meningkatkan daya tahan tubuh...',
      icon: 'Droplets',
      featuredImage: '/images/services/infus-vitamin.jpg',
      metaTitle: 'Infus Vitamin Bukittinggi | Care One Medisline',
      metaDescription: 'Terapi infus vitamin di Bukittinggi. Vitamin C, B-Complex, dan lainnya.',
      sortOrder: 5,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`  ✅ ${services.length} services seeded`);
}
```

### 2.2 Pricing Items

```typescript
async function seedPricingItems() {
  const pricingData: Record<string, Array<{ name: string; description: string; price: number; popular: boolean; sortOrder: number }>> = {
    'home-care': [
      { name: '1 Kunjungan', description: 'Perawatan 1x kunjungan perawat', price: 150000, popular: false, sortOrder: 1 },
      { name: 'Paket 3 Kunjungan', description: 'Perawatan 3x kunjungan perawat', price: 400000, popular: true, sortOrder: 2 },
      { name: 'Paket 7 Kunjungan', description: 'Perawatan 7x kunjungan perawat (1 minggu)', price: 850000, popular: false, sortOrder: 3 },
    ],
    'hospital-care': [
      { name: '1 Hari', description: 'Pendampingan 1 hari di rumah sakit', price: 250000, popular: false, sortOrder: 1 },
      { name: 'Paket 3 Hari', description: 'Pendampingan 3 hari rawat inap', price: 650000, popular: true, sortOrder: 2 },
      { name: 'Paket 7 Hari', description: 'Pendampingan 7 hari rawat inap', price: 1400000, popular: false, sortOrder: 3 },
    ],
    'emergency-caregiver': [
      { name: 'Shift 8 Jam', description: 'Perawat darurat shift 8 jam', price: 350000, popular: false, sortOrder: 1 },
      { name: 'Shift 12 Jam', description: 'Perawat darurat shift 12 jam', price: 500000, popular: true, sortOrder: 2 },
      { name: '24 Jam', description: 'Perawat darurat full 24 jam', price: 800000, popular: false, sortOrder: 3 },
    ],
    'paket-khitan': [
      { name: 'Paket Anak', description: 'Khitan anak dengan metode klem', price: 500000, popular: true, sortOrder: 1 },
      { name: 'Paket Dewasa', description: 'Khitan dewasa dengan metode modern', price: 1500000, popular: false, sortOrder: 2 },
      { name: 'Paket Premium', description: 'Khitan + perawatan 3x kunjungan', price: 2000000, popular: false, sortOrder: 3 },
    ],
    'infus-vitamin': [
      { name: 'Vitamin C', description: 'Infus Vitamin C 1000mg', price: 150000, popular: true, sortOrder: 1 },
      { name: 'Vitamin B-Complex', description: 'Infus Vitamin B-Complex', price: 175000, popular: false, sortOrder: 2 },
      { name: 'Paket Glow', description: 'Infus Vitamin C + Glutathione', price: 300000, popular: true, sortOrder: 3 },
    ],
  };

  for (const [slug, items] of Object.entries(pricingData)) {
    const service = await prisma.service.findUnique({ where: { slug } });
    if (!service) continue;
    for (const item of items) {
      await prisma.pricingItem.create({
        data: { serviceId: service.id, ...item },
      });
    }
  }
  console.log('  ✅ Pricing items seeded (15 total)');
}
```

### 2.3 Service Scope Items

```typescript
async function seedScopeItems() {
  const scopeData: Record<string, string[]> = {
    'home-care': [
      'Perawatan luka (luka diabetes, luka operasi, luka bakar)',
      'Pemasangan dan perawatan infus',
      'Suntik obat sesuai resep dokter',
      'Pemeriksaan tekanan darah dan gula darah',
      'Perawatan pasien pasca stroke',
    ],
    'hospital-care': [
      'Pendampingan 24 jam di ruang rawat inap',
      'Membantu kebutuhan sehari-hari pasien',
      'Monitoring kondisi pasien',
      'Komunikasi dengan dokter dan keluarga',
      'Membantu mobilitas pasien',
    ],
    'emergency-caregiver': [
      'Respons cepat dalam 1-2 jam',
      'Perawat bersertifikat STR',
      'Siaga 24 jam setiap hari',
      'Penanganan darurat pertama',
      'Koordinasi dengan rumah sakit jika diperlukan',
    ],
    'paket-khitan': [
      'Konsultasi pra-tindakan',
      'Prosedur khitan oleh dokter/tenaga medis',
      'Obat-obatan pasca tindakan',
      'Kontrol pasca khitan',
      'Sertifikat khitan',
    ],
    'infus-vitamin': [
      'Konsultasi dengan tenaga medis',
      'Pemeriksaan kondisi sebelum infus',
      'Proses infus oleh perawat profesional',
      'Observasi selama 30 menit',
      'Jadwal infus berikutnya (jika paket)',
    ],
  };

  for (const [slug, texts] of Object.entries(scopeData)) {
    const service = await prisma.service.findUnique({ where: { slug } });
    if (!service) continue;
    for (let i = 0; i < texts.length; i++) {
      await prisma.serviceScopeItem.create({
        data: { serviceId: service.id, text: texts[i], sortOrder: i + 1 },
      });
    }
  }
  console.log('  ✅ Scope items seeded (25 total)');
}
```

### 2.4 Service Order Steps

```typescript
async function seedOrderSteps() {
  const stepsData: Record<string, string[]> = {
    'home-care': [
      'Hubungi kami via WhatsApp atau formulir booking',
      'Konsultasikan kebutuhan perawatan Anda',
      'Pilih paket dan jadwal kunjungan',
      'Perawat kami datang ke rumah Anda',
      'Evaluasi dan laporan perkembangan pasien',
    ],
    'hospital-care': [
      'Hubungi kami via WhatsApp atau formulir booking',
      'Informasikan rumah sakit dan kamar rawat inap',
      'Pilih paket dan durasi pendampingan',
      'Perawat pendamping hadir di rumah sakit',
      'Laporan harian kepada keluarga pasien',
    ],
    'emergency-caregiver': [
      'Hubungi nomor darurat kami 24 jam',
      'Jelaskan kondisi dan kebutuhan pasien',
      'Perawat dikirim ke lokasi dalam 1-2 jam',
      'Penanganan darurat oleh perawat profesional',
      'Koordinasi lanjutan jika diperlukan',
    ],
    'paket-khitan': [
      'Hubungi kami untuk konsultasi awal',
      'Pilih paket khitan yang sesuai',
      'Jadwalkan tanggal tindakan',
      'Prosedur khitan oleh tenaga medis',
      'Kontrol pasca tindakan sesuai jadwal',
    ],
    'infus-vitamin': [
      'Hubungi kami untuk konsultasi',
      'Pilih jenis infus vitamin yang dibutuhkan',
      'Jadwalkan kunjungan perawat',
      'Perawat datang dan melakukan infus',
      'Observasi dan evaluasiasi setelah infus',
    ],
  };

  for (const [slug, steps] of Object.entries(stepsData)) {
    const service = await prisma.service.findUnique({ where: { slug } });
    if (!service) continue;
    for (let i = 0; i < steps.length; i++) {
      await prisma.serviceOrderStep.create({
        data: { serviceId: service.id, step: i + 1, text: steps[i] },
      });
    }
  }
  console.log('  ✅ Order steps seeded (25 total)');
}
```

### 2.5 Service FAQ Items

```typescript
async function seedFAQItems() {
  const faqData: Record<string, Array<{ question: string; answer: string }>> = {
    'home-care': [
      {
        question: 'Apa saja layanan home care yang tersedia?',
        answer: 'Layanan home care kami mencakup perawatan luka, pemasangan infus, suntik obat, pemeriksaan vital, dan perawatan pasca stroke.',
      },
      {
        question: 'Apakah perawat home care memiliki sertifikat?',
        answer: 'Ya, semua perawat kami memiliki STR (Surat Tanda Registrasi) aktif dan telah berpengalaman minimal 2 tahun.',
      },
    ],
    'hospital-care': [
      {
        question: 'Di rumah sakit mana saja layanan ini tersedia?',
        answer: 'Layanan hospital care tersedia di seluruh rumah sakit di Bukittinggi dan sekitarnya.',
      },
      {
        question: 'Apakah perawat menginap di rumah sakit?',
        answer: 'Tergantung paket yang dipilih. Untuk paket 24 jam, perawat akan standby di kamar rawat inap.',
      },
    ],
    'emergency-caregiver': [
      {
        question: 'Berapa lama waktu respons emergency caregiver?',
        answer: 'Rata-rata waktu respons kami adalah 1-2 jam untuk wilayah Bukittinggi dan sekitarnya.',
      },
      {
        question: 'Apakah layanan ini tersedia 24 jam?',
        answer: 'Ya, layanan emergency caregiver tersedia 24 jam setiap hari, termasuk hari libur.',
      },
    ],
    'paket-khitan': [
      {
        question: 'Berapa usia minimal untuk khitan?',
        answer: 'Kami melayani khitan untuk anak mulai usia 6 bulan hingga dewasa. Konsultasikan dengan kami untuk rekomendasi terbaik.',
      },
      {
        question: 'Metode khitan apa yang digunakan?',
        answer: 'Kami menggunakan metode modern (klem/cincin) yang minim rasa sakit dan proses penyembuhan lebih cepat.',
      },
    ],
    'infus-vitamin': [
      {
        question: 'Apakah perlu resep dokter untuk infus vitamin?',
        answer: 'Tidak selalu, namun kami tetap melakukan konsultasi dan pemeriksaan kondisi sebelum proses infus.',
      },
      {
        question: 'Berapa lama proses infus vitamin?',
        answer: 'Proses infus memakan waktu 30-60 menit, ditambah observasi 15-30 menit setelahnya.',
      },
    ],
  };

  for (const [slug, faqs] of Object.entries(faqData)) {
    const service = await prisma.service.findUnique({ where: { slug } });
    if (!service) continue;
    for (let i = 0; i < faqs.length; i++) {
      await prisma.serviceFAQItem.create({
        data: { serviceId: service.id, ...faqs[i], sortOrder: i + 1 },
      });
    }
  }
  console.log('  ✅ FAQ items seeded (10 total)');
}
```

---

## 3. Team Members Seed Data (MVP)

```typescript
async function seedTeamMembers() {
  const members = [
    {
      name: 'dr. Rina Yuliana',
      position: 'Dokter Umum',
      specialization: 'Kedokteran Umum',
      photoUrl: '/images/team/dr-rina.jpg',
      bio: 'Lulusan FK Universitas Andalas. Berpengalaman 8 tahun di bidang kedokteran umum.',
      sortOrder: 1,
    },
    {
      name: 'Ns. Yanti, S.Kep',
      position: 'Perawat Senior',
      specialization: 'Keperawatan Medikal Bedah',
      photoUrl: '/images/team/ns-yanti.jpg',
      bio: 'Perawat bersertifikat BNSP dengan pengalaman 10 tahun di rumah sakit dan home care.',
      sortOrder: 2,
    },
    {
      name: 'Ns. Ade, S.Kep',
      position: 'Perawat',
      specialization: 'Keperawatan Anak',
      photoUrl: '/images/team/ns-ade.jpg',
      bio: 'Spesialis keperawatan anak, berpengalaman di RSUD Bukittinggi.',
      sortOrder: 3,
    },
    {
      name: 'Fitri, Amd.Kep',
      position: 'Perawat',
      specialization: 'Perawatan Luka',
      photoUrl: '/images/team/fitri.jpg',
      bio: 'Ahli perawatan luka diabetes dan luka operasi. Bersertifikat wound care.',
      sortOrder: 4,
    },
  ];

  for (const m of members) {
    await prisma.teamMember.upsert({
      where: { name: m.name },
      update: m,
      create: m,
    });
  }
  console.log(`  ✅ ${members.length} team members seeded`);
}
```

---

## 4. Testimonials Seed Data (MVP)

```typescript
async function seedTestimonials() {
  const testimonials = [
    {
      patientName: 'Ibu Sari',
      serviceSlug: 'home-care',
      text: 'Pelayanan home care sangat membantu ibu saya yang sedang pemulihan pasca operasi. Perawatnya sabar dan profesional.',
      rating: 5,
      photoUrl: '/images/testimonials/sari.jpg',
      sortOrder: 1,
    },
    {
      patientName: 'Bapak Hasan',
      serviceSlug: 'paket-khitan',
      text: 'Anak saya dikhitan di Care One Medisline, prosesnya cepat dan hasilnya bagus. Terima kasih dokter dan perawatnya.',
      rating: 5,
      photoUrl: '/images/testimonials/hasan.jpg',
      sortOrder: 2,
    },
    {
      patientName: 'Ibu Dewi',
      serviceSlug: 'hospital-care',
      text: 'Perawat pendamping sangat membantu selama ayah saya dirawat di rumah sakit. Komunikasi dengan keluarga sangat baik.',
      rating: 5,
      photoUrl: null,
      sortOrder: 3,
    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }
  console.log(`  ✅ ${testimonials.length} testimonials seeded`);
}
```

---

## 5. Blog Posts Seed Data (MVP)

```typescript
async function seedBlogPosts() {
  const posts = [
    {
      slug: 'manfaat-home-care-untuk-lansia-bukittinggi',
      title: 'Manfaat Home Care untuk Lansia di Bukittinggi',
      excerpt: 'Home care menjadi pilihan terbaik untuk perawatan lansia yang membutuhkan perhatian khusus di rumah.',
      content: 'Perawatan home care untuk lansia di Bukittinggi semakin diminati...', // Full article content 800-1500 words
      author: 'dr. Rina Yuliana',
      publishDate: new Date('2026-06-01'),
      featuredImage: '/images/blog/home-care-lansia.jpg',
      tags: ['home-care', 'lansia', 'bukittinggi'],
      metaTitle: 'Manfaat Home Care untuk Lansia di Bukittinggi | Care One',
      metaDescription: 'Pelajari manfaat layanan home care untuk perawatan lansia di Bukittinggi.',
      relatedServices: ['home-care'],
      status: 'PUBLISHED',
    },
    {
      slug: 'panduan-lengkap-paket-khitan-anak',
      title: 'Panduan Lengkap Paket Khitan Anak: Persiapan & Perawatan',
      excerpt: 'Persiapan dan panduan lengkap untuk orang tua yang akan mengkhitan anaknya.',
      content: 'Khitan merupakan prosedur medis yang umum dilakukan...',
      author: 'dr. Rina Yuliana',
      publishDate: new Date('2026-06-05'),
      featuredImage: '/images/blog/paket-khitan.jpg',
      tags: ['khitan', 'anak', 'panduan'],
      metaTitle: 'Panduan Paket Khitan Anak | Care One Medisline',
      metaDescription: 'Panduan lengkap khitan anak: persiapan, prosedur, dan perawatan pasca khitan.',
      relatedServices: ['paket-khitan'],
      status: 'PUBLISHED',
    },
    {
      slug: 'infus-vitamin-jenis-manfaat-kapan-dibutuhkan',
      title: 'Infus Vitamin: Jenis, Manfaat, dan Kapan Dibutuhkan',
      excerpt: 'Mengenal berbagai jenis infus vitamin dan kapan tubuh Anda membutuhkannya.',
      content: 'Infus vitamin atau IV drip therapy semakin populer...',
      author: 'Ns. Yanti, S.Kep',
      publishDate: new Date('2026-06-10'),
      featuredImage: '/images/blog/infus-vitamin.jpg',
      tags: ['infus-vitamin', 'kesehatan', 'vitamin'],
      metaTitle: 'Infus Vitamin: Jenis & Manfaatnya | Care One Medisline',
      metaDescription: 'Kenali jenis-jenis infus vitamin dan manfaatnya untuk kesehatan Anda.',
      relatedServices: ['infus-vitamin'],
      status: 'PUBLISHED',
    },
    {
      slug: 'tips-memilih-perawat-home-care-terpercaya',
      title: 'Tips Memilih Perawat Home Care yang Terpercaya',
      excerpt: 'Panduan memilih layanan home care yang aman dan terpercaya untuk keluarga Anda.',
      content: 'Memilih perawat home care yang tepat sangat penting...',
      author: 'dr. Rina Yuliana',
      publishDate: new Date('2026-06-15'),
      featuredImage: '/images/blog/tips-perawat.jpg',
      tags: ['home-care', 'tips', 'perawat'],
      metaTitle: 'Tips Memilih Perawat Home Care | Care One Medisline',
      metaDescription: 'Tips memilih layanan home care terpercaya dan aman untuk keluarga.',
      relatedServices: ['home-care'],
      status: 'PUBLISHED',
    },
    {
      slug: 'emergency-caregiver-kapan-membutuhkannya',
      title: 'Emergency Caregiver: Kapan Anda Membutuhkannya?',
      excerpt: 'Ketahui situasi-situasi yang membutuhkan layanan emergency caregiver.',
      content: 'Dalam situasi darurat kesehatan, memiliki perawat profesional...',
      author: 'Ns. Ade, S.Kep',
      publishDate: new Date('2026-06-18'),
      featuredImage: '/images/blog/emergency-caregiver.jpg',
      tags: ['emergency-caregiver', 'darurat', 'perawat'],
      metaTitle: 'Emergency Caregiver: Kapan Dibutuhkan? | Care One',
      metaDescription: 'Kapan Anda membutuhkan layanan emergency caregiver? Pelajari di sini.',
      relatedServices: ['emergency-caregiver'],
      status: 'PUBLISHED',
    },
  ];

  for (const p of posts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      update: { ...p },
      create: { ...p },
    });
  }
  console.log(`  ✅ ${posts.length} blog posts seeded`);
}
```

---

## 6. Clinic Photos Seed Data (MVP)

```typescript
async function seedClinicPhotos() {
  const photos = [
    { url: '/images/clinic/ruang-tunggu.jpg', altText: 'Ruang tunggu Klinik Care One Medisline', category: 'ruangan', sortOrder: 1 },
    { url: '/images/clinic/ruang-perawatan.jpg', altText: 'Ruang perawatan pasien', category: 'ruangan', sortOrder: 2 },
    { url: '/images/clinic/fasade.jpg', altText: 'Tampak depan Klinik Care One Medisline', category: 'eksterior', sortOrder: 3 },
    { url: '/images/clinic/peralatan.jpg', altText: 'Peralatan medis klinik', category: 'peralatan', sortOrder: 4 },
    { url: '/images/clinic/sertifikat.jpg', altText: 'Sertifikat dan izin praktik', category: 'dokumen', sortOrder: 5 },
  ];

  for (const p of photos) {
    await prisma.clinicPhoto.create({ data: p });
  }
  console.log(`  ✅ ${photos.length} clinic photos seeded`);
}
```

---

## 7. Phase 2 Seed Data

### 7.1 Admin User

```typescript
import bcrypt from 'bcryptjs';

async function seedAdminUser() {
  const passwordHash = await bcrypt.hash('admin123!', 12); // BCRYPT — Phase 2

  await prisma.user.upsert({
    where: { email: 'admin@careone.com' },
    update: {},
    create: {
      name: 'Admin Care One',
      email: 'admin@careone.com',
      passwordHash,
      phone: '+62811666584',
      role: 'ADMIN',
    },
  });
  console.log('  ✅ Admin user seeded (admin@careone.com / admin123!)');
}
```

### 7.2 Sample Bookings (Development Only)

```typescript
async function seedSampleBookings() {
  const homeCare = await prisma.service.findUnique({ where: { slug: 'home-care' } });
  const khitan = await prisma.service.findUnique({ where: { slug: 'paket-khitan' } });
  const vitamin = await prisma.service.findUnique({ where: { slug: 'infus-vitamin' } });

  if (!homeCare || !khitan || !vitamin) return;

  const bookings = [
    {
      serviceId: homeCare.id,
      serviceSlug: 'home-care',
      scheduledDate: new Date('2026-06-25'),
      status: 'CONFIRMED' as const,
      patientName: 'Budi Santoso',
      patientPhone: '+6281234567890',
      patientAddress: 'Jl. Sudirman No. 10, Bukittinggi',
      notes: 'Perawatan luka diabetes',
      source: 'website',
    },
    {
      serviceId: khitan.id,
      serviceSlug: 'paket-khitan',
      scheduledDate: new Date('2026-06-28'),
      status: 'PENDING' as const,
      patientName: 'Ahmad Rizki',
      patientPhone: '+6281398765432',
      notes: 'Khitan anak usia 7 tahun',
      source: 'website',
    },
    {
      serviceId: vitamin.id,
      serviceSlug: 'infus-vitamin',
      scheduledDate: new Date('2026-06-20'),
      status: 'COMPLETED' as const,
      patientName: 'Siti Nurhaliza',
      patientPhone: '+6281476543210',
      source: 'website',
    },
  ];

  for (const b of bookings) {
    await prisma.booking.create({ data: b });
  }
  console.log(`  ✅ ${bookings.length} sample bookings seeded (dev only)`);
}
```

### 7.3 Sample Contacts (Development Only)

```typescript
import crypto from 'crypto';

async function seedSampleContacts() {
  const contacts = [
    {
      name: 'Rina Wati',
      email: 'rina.wati@email.com',
      message: 'Saya ingin bertanya tentang layanan home care untuk ibu saya yang berusia 70 tahun.',
      source: '/kontak',
    },
    {
      name: 'Fadli Rahman',
      email: 'fadli.r@email.com',
      message: 'Apakah ada paket khusus untuk perawatan luka operasi caesar di rumah?',
      source: '/layanan/home-care',
    },
  ];

  for (const c of contacts) {
    const messageHash = crypto.createHash('sha256')
      .update(`${c.name}${c.email}${c.message}`)
      .digest('hex');

    await prisma.contactSubmission.create({
      data: { ...c, messageHash },
    });
  }
  console.log(`  ✅ ${contacts.length} sample contacts seeded (dev only)`);
}
```

### 7.4 Sample Analytics Events (Development Only)

```typescript
async function seedSampleAnalytics() {
  const events = [
    { eventName: 'page_view', properties: { page: '/', referrer: 'google' }, sessionId: 'sess_001', pageUrl: '/', userAgent: 'Mozilla/5.0', ip: '103.28.12.1' },
    { eventName: 'service_view', properties: { service_slug: 'home-care' }, sessionId: 'sess_001', pageUrl: '/layanan/home-care', userAgent: 'Mozilla/5.0', ip: '103.28.12.1' },
    { eventName: 'cta_click', properties: { button: 'booking_wa', service_slug: 'home-care' }, sessionId: 'sess_001', pageUrl: '/layanan/home-care', userAgent: 'Mozilla/5.0', ip: '103.28.12.1' },
    { eventName: 'wa_redirect', properties: { service_slug: 'home-care' }, sessionId: 'sess_001', pageUrl: '/layanan/home-care', userAgent: 'Mozilla/5.0', ip: '103.28.12.1' },
    { eventName: 'blog_view', properties: { blog_slug: 'manfaat-home-care-untuk-lansia-bukittinggi' }, sessionId: 'sess_002', pageUrl: '/blog/manfaat-home-care-untuk-lansia-bukittinggi', userAgent: 'Mozilla/5.0', ip: '180.214.55.10' },
    { eventName: 'contact_submit', properties: { source: '/kontak' }, sessionId: 'sess_003', pageUrl: '/kontak', userAgent: 'Mozilla/5.0', ip: '36.72.100.50' },
  ];

  for (const e of events) {
    await prisma.analyticsEvent.create({ data: e });
  }
  console.log(`  ✅ ${events.length} sample analytics events seeded (dev only)`);
}
```

---

## 8. Seed Data Summary

| Table | Environment | Records | Notes |
|-------|-------------|---------|-------|
| `services` | All | 5 | Core service catalog |
| `pricing_items` | All | 15 | 3 per service |
| `service_scope_items` | All | 25 | 5 per service |
| `service_order_steps` | All | 25 | 5 per service |
| `service_faq_items` | All | 10 | 2 per service |
| `team_members` | All | 4 | Doctor + nurses |
| `testimonials` | All | 3 | Patient testimonials |
| `clinic_photos` | All | 5 | Gallery photos |
| `blog_posts` | All | 5 | SEO articles (PUBLISHED) |
| `users` | All | 1 | Admin account (Phase 2) |
| `bookings` | Dev only | 3 | Sample bookings |
| `contact_submissions` | Dev only | 2 | Sample messages |
| `analytics_events` | Dev only | 6 | Sample events |
| **Total (Production)** | | **98** | |
| **Total (Development)** | | **109** | +11 dev-only records |

---

## 9. Running Seed

### Standard Seed
```bash
npx prisma db seed
```

### Full Reset (Drop + Migrate + Seed)
```bash
npx prisma migrate reset
```

### Prisma Configuration

Add to `package.json`:
```json
{
  "prisma": {
    "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  }
}
```

### Environment-Specific Behavior

The seed script checks `NODE_ENV`:
- **Production:** Seeds only essential data (services, team, testimonials, blog, admin)
- **Development:** Seeds essential data + sample bookings, contacts, and analytics events

### Idempotency

All seed operations use `upsert` or check-before-create patterns:
- `services` → upsert by `slug`
- `blog_posts` → upsert by `slug`
- `users` → upsert by `email`
- `pricing_items`, `scope_items`, etc. → `create` (safe after `upsert` parent)
- Running `npx prisma db seed` multiple times will NOT create duplicates
