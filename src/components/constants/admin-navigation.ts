import {
  LayoutDashboard,
  Newspaper,
  CalendarDays,
  Trophy,
  Megaphone,
  Images,
  BookOpen,
  ClipboardList,
  Target,
  History,
  School,
  Users,
  Network,
  Star,
  HeartHandshake,
  ShieldCheck,
  HandHeart,
  Sprout,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavigationChild {
  label: string;
  to: string;
  icon: LucideIcon;
}

export interface AdminNavigationItem {
  label: string;
  icon: LucideIcon;
  to?: string;
  children?: AdminNavigationChild[];
}

export const adminNavigation: AdminNavigationItem[] = [
  {
    label: "Dashboard",
    to: "/admin",
    icon: LayoutDashboard,
  },

      {
        label: "Portal",
        to: "/admin/portal",
        icon: BookOpen,
      },

  {
    label: "Kabar",
    icon: Newspaper,
    children: [
      {
        label: "Berita",
        to: "/admin/berita",
        icon: Newspaper,
      },
      {
        label: "Agenda",
        to: "/admin/agenda",
        icon: CalendarDays,
      },
      {
        label: "Prestasi",
        to: "/admin/prestasi",
        icon: Trophy,
      },
      {
        label: "Pengumuman",
        to: "/admin/pengumuman",
        icon: Megaphone,
      },
      {
        label: "Galeri",
        to: "/admin/galeri",
        icon: Images,
      },
    ],
  },

  {
    label: "Tentang ESGUJI",
    icon: School,
    children: [
      {
        label: "Perangkat Pembelajaran",
        to: "/admin/perangkat-pembelajaran",
        icon: BookOpen,
      },
      {
        label: "Jadwal Pelajaran",
        to: "/admin/jadwal-pelajaran",
        icon: ClipboardList,
      },
      {
        label: "Visi & Misi",
        to: "/admin/visi-misi",
        icon: Target,
      },
      {
        label: "Sejarah Singkat",
        to: "/admin/sejarah-singkat",
        icon: History,
      },
      {
        label: "Fasilitas",
        to: "/admin/fasilitas",
        icon: School,
      },
      {
        label: "Ekstrakurikuler",
        to: "/admin/ekstrakurikuler",
        icon: Users,
      },
      {
        label: "Struktur Organisasi",
        to: "/admin/struktur-organisasi",
        icon: Network,
      },
    ],
  },

  {
    label: "Program Unggulan",
    icon: Star,
    children: [
      {
        label: "Sekolah Penggerak",
        to: "/admin/sekolah-penggerak",
        icon: Star,
      },
      {
        label: "Sekolah Damai",
        to: "/admin/sekolah-damai",
        icon: HeartHandshake,
      },
      {
        label: "Sekolah Ramah Anak",
        to: "/admin/sekolah-ramah-anak",
        icon: ShieldCheck,
      },
      {
        label: "Narasi Tali Hati",
        to: "/admin/narasi-tali-hati",
        icon: HandHeart,
      },
      {
        label: "Ketahanan Pangan",
        to: "/admin/ketahanan-pangan",
        icon: Sprout,
      },
    ],
  },
];
