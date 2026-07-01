import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Sekolah */}
          <div>
            <h3 className="text-lg font-bold text-text">
              SD Negeri 1 Guno
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted">
              Website resmi SD Negeri 1 Guno sebagai media informasi,
              publikasi kegiatan sekolah, dan layanan bagi siswa maupun
              masyarakat.
            </p>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-semibold text-text">
              Kontak
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-center gap-2">
                <MapPin size={18} />
                Wonogiri, Jawa Tengah
              </li>

              <li className="flex items-center gap-2">
                <Phone size={18} />
                (0273) XXXXXXX
              </li>

              <li className="flex items-center gap-2">
                <Mail size={18} />
                sdn1guno@example.com
              </li>
            </ul>
          </div>

          {/* Sosial Media */}
          <div>
            <h3 className="font-semibold text-text">
              Ikuti Kami
            </h3>

            <div className="mt-4 flex gap-3">
              <a
                href="#"
                className="rounded-lg border border-border p-2 transition hover:bg-primary hover:text-white"
              >
                <Facebook size={20} />
              </a>

              <a
                href="#"
                className="rounded-lg border border-border p-2 transition hover:bg-primary hover:text-white"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted">
          © {year} SD Negeri 1 Guno. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}