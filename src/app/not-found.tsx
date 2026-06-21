import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-9xl font-bold text-primary/20">404</p>
      <h1 className="mt-4 text-h2 font-heading font-bold text-foreground">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-body text-muted-foreground max-w-md">
        Maaf, halaman yang Anda cari tidak ditemukan. Silakan kembali ke beranda.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg bg-primary px-6 py-3 text-body font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
