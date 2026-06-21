import Link from "next/link";
import { CLINIC_INFO, FOOTER_LINKS, WA_BASE_URL } from "@/lib/constants";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8.1V12h2.4V9.7c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .2 2 .2v2.3h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3.2A5.8 5.8 0 1 0 17.8 13 5.8 5.8 0 0 0 12 7.2zm0 2A3.8 3.8 0 1 1 8.2 13 3.8 3.8 0 0 1 12 9.2zM18 6.8a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 18 6.8z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.5 3.5A11 11 0 0 0 5 19.5L4 22l2.6-.9A11 11 0 0 0 20.5 3.5zM12 20a8 8 0 0 1-4-.9l-.5-.2-1.2.4.4-1.2-.2-.5A8 8 0 1 1 12 20zm4.4-6.1c-.2-.1-1.2-.6-1.4-.7s-.3-.1-.5.1-.7.7-.9.9-.3.2-.5.1a5.9 5.9 0 0 1-1.7-1.1A6.6 6.6 0 0 1 10 11.5c-.1-.2 0-.3.1-.4l.7-.8c.1-.1.2-.3.1-.5s-.5-1.2-.7-1.6-.3-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.7-.8 1.8s.8 2.1.9 2.2c.1.1 1.6 2.4 3.9 3.3 2.3.9 2.3.6 2.7.6s1.3-.5 1.5-1 .1-.9.1-1.1-.2-.3-.4-.4z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 relative overflow-hidden" aria-labelledby="footer-heading">
      <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-primary via-accent to-primary" />
      
      {/* Background glow */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8">
          {/* Kolom 1: Logo + Desc */}
          <div className="space-y-6 md:col-span-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-sm">
                  <span className="font-heading text-xl font-bold">C</span>
                </div>
                <div className="text-xl font-bold font-heading">CARE ONE MEDISLINE</div>
              </div>
              <div className="text-sm text-white/70 leading-relaxed max-w-xs">
                Home care profesional di Bukittinggi. Solusi perawatan medis terbaik langsung di rumah Anda.
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-full bg-white/5 p-3 hover:bg-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full bg-white/5 p-3 hover:bg-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={WA_BASE_URL}
                aria-label="WhatsApp"
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full bg-white/5 p-3 hover:bg-accent hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Kolom 2: Layanan */}
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-bold">Layanan Kami</h3>
            <nav className="space-y-3">
              {FOOTER_LINKS.services.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-white/70 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-md"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Kolom 3: Halaman */}
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-bold">Menu Cepat</h3>
            <nav className="space-y-3">
              {FOOTER_LINKS.quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-white/70 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-md"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Kolom 4: Kontak */}
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-bold">Hubungi Kami</h3>

            <div className="space-y-4 text-sm text-white/70">
              <div>
                <div className="font-medium text-white">Alamat</div>
                <div className="mt-1.5 leading-relaxed">{CLINIC_INFO.address}</div>
              </div>

              <div>
                <div className="font-medium text-white mb-1.5">Telepon & WhatsApp</div>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="block hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-md w-fit"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>

              <div className="pt-2">
                <div className="font-medium text-white mb-1.5">Jam Operasional</div>
                <ul className="space-y-1.5">
                  <li className="flex justify-between">
                    <span>Senin - Jumat:</span> <span>{CLINIC_INFO.hours.weekday}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sabtu - Minggu:</span> <span>{CLINIC_INFO.hours.weekend}</span>
                  </li>
                  <li className="flex justify-between text-accent font-medium mt-1 pt-1 border-t border-white/10">
                    <span>Emergency:</span> <span>{CLINIC_INFO.hours.emergency}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Hak Cipta Dilindungi.
          </div>
          <div className="flex gap-6 text-sm text-white/60">
            <Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
            <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
