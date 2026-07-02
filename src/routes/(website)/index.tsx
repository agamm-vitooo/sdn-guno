import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero.webp";

import Button from "@/components/UI/button";

export const Route = createFileRoute("/(website)/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <section className="bg-background">
        <div className="container-page flex min-h-[calc(100svh-4rem)] items-center">
          <div className="grid w-full items-center gap-12 lg:grid-cols-2">
            {/* Left */}
            <div>
              <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                Website Resmi SD Negeri 1 Guno
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-text md:text-5xl">
                Mewujudkan Generasi
                <span className="block text-primary">
                  Berkarakter,
                </span>
                Berprestasi, dan
                <span className="block">
                  Berakhlak Mulia
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                Selamat datang di Website Resmi SD Negeri 1 Guno. Website ini
                menjadi media informasi sekolah, publikasi kegiatan,
                pengumuman, prestasi siswa, dan berbagai layanan pendidikan.
              </p>

              <div className="mt-8 flex gap-4">
                <Link to="/berita">
                  <Button>
                    Lihat Berita
                    <ArrowRight size={18} />
                  </Button>
                </Link>

                <Link to="/tentang/visi-misi">
                  <Button variant="outline">
                    Profil Sekolah
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right */}
            <div className="flex justify-center">
              <img
                src={heroImage}
                alt="SD Negeri 1 Guno"
                className="w-full max-w-lg rounded-2xl object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}