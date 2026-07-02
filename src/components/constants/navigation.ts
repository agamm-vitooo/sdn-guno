import type { LucideIcon } from "lucide-react";

export interface NavigationChild {
  label: string;
  to: string;
  icon?: LucideIcon;
}

export interface NavigationItem {
  label: string;
  to?: string;
  children?: NavigationChild[];
}

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    to: "/",
  },

  {
    label: "Kabar",
    children: [
      {
        label: "Berita",
        to: "/kabar/berita",
      },
      {
        label: "Agenda",
        to: "/kabar/agenda",
      },
      {
        label: "Prestasi",
        to: "/kabar/prestasi",
      },
      {
        label: "Pengumuman",
        to: "/kabar/pengumuman",
      },
      {
        label: "Galeri",
        to: "/kabar/galeri",
      },
    ],
  },

  {
    label: "Tentang ESGUJI",
    children: [
      {
        label: "Perangkat Pembelajaran",
        to: "/tentang/perangkat-pembelajaran",
      },
      {
        label: "Jadwal Pelajaran Terbaru",
        to: "/tentang/jadwal-pelajaran",
      },
      {
        label: "Visi & Misi",
        to: "/tentang/visi-misi",
      },
      {
        label: "Sejarah Singkat",
        to: "/tentang/sejarah-singkat",
      },
      {
        label: "Fasilitas",
        to: "/tentang/fasilitas",
      },
      {
        label: "Daftar Ekstrakurikuler",
        to: "/tentang/ekstrakurikuler",
      },
      {
        label: "Struktur Organisasi",
        to: "/tentang/struktur-organisasi",
      },
    ],
  },

  {
    label: "Program Unggulan",
    children: [
      {
        label: "Sekolah Penggerak",
        to: "/program/sekolah-penggerak",
      },
      {
        label: "Sekolah Damai",
        to: "/program/sekolah-damai",
      },
      {
        label: "Sekolah Ramah Anak",
        to: "/program/sekolah-ramah-anak",
      },
      {
        label: "Narasi Tali Hati",
        to: "/program/narasi-tali-hati",
      },
      {
        label: "Ketahanan Pangan Sekolah",
        to: "/program/ketahanan-pangan",
      },
    ],
  },
];