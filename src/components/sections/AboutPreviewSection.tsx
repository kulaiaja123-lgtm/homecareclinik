import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Award, FileText, Star } from "lucide-react";

export function AboutPreviewSection() {
  return (
    <section className="bg-gradient-to-br from-white via-teal-50/70 to-teal-100/50 py-20 lg:py-28 overflow-hidden relative">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-teal-100 px-4 py-1.5 text-sm font-bold text-teal-800 border border-teal-200">
                Profil Klinik
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Klinik Terpercaya, Perawatan Nyata
              </h2>
              <p className="text-body text-muted-foreground leading-relaxed max-w-lg">
                Klinik Care One Medisline didirikan dengan komitmen memberikan layanan kesehatan komprehensif, mengutamakan kenyamanan pasien melalui layanan Home Care dan fasilitas klinik modern. Tim kami terdiri dari tenaga medis bersertifikat yang siap membantu Anda kapan saja.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Legalitas & Sertifikasi
              </h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-shadow">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-sm font-semibold">Izin Operasional Resmi</span>
                </div>
                <div className="flex items-center gap-2 bg-teal-700 text-white px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-shadow">
                  <Award className="w-5 h-5" />
                  <span className="text-sm font-semibold">Tim Medis Tersertifikasi</span>
                </div>
                <div className="flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-shadow">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm font-semibold">STR Aktif</span>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/tentang-kami"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors group"
              >
                Pelajari Lebih Lanjut Tentang Kami
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-2 gap-4 relative animate-fade-in">
            {/* Decorative background blur & pattern */}
            <div className="absolute -inset-10 bg-[url('/images/pattern-diagonal.svg')] bg-repeat opacity-[0.05] z-0" />
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full -z-10 animate-float" style={{ animationDuration: '8s' }} />
            
            {/* Floating Rating Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center gap-1 animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex gap-1 text-accent">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="font-bold text-slate-900 text-lg">5.0 / 5.0</span>
              <span className="text-xs font-medium text-slate-500">Pasien Puas</span>
            </div>

            <div className="space-y-4 pt-8 relative z-10">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-border">
                <Image
                  src="/images/clinic/ruang-tunggu.png"
                  alt="Ruang Tunggu Klinik Care One"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-border">
                <Image
                  src="/images/gallery/tim-bersama.png"
                  alt="Tim Medis Care One"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
            
            <div className="space-y-4 pb-8">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-border">
                <Image
                  src="/images/clinic/ruang-perawatan.png"
                  alt="Ruang Perawatan Klinik Care One"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border border-border">
                <Image
                  src="/images/clinic/eksterior-klinik.png"
                  alt="Eksterior Klinik Care One"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
