import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import Button from "./UI/button";
import icon from "@/assets/icon.webp";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 no-underline"
        >
<img
  src={icon}
  alt="Logo SD Negeri 1 Guno"
  className="h-11 w-11 rounded-full object-cover"
/>

          <div className="hidden sm:block">
            <h1 className="text-base font-bold text-text">
              SD Negeri 1 Guno
            </h1>
          </div>
        </Link>

        {/* Menu */}
        <div className="hidden items-center gap-8 lg:flex">
          <Link
            to="/"
            className="[&.active]:text-primary text-sm font-medium text-text transition hover:text-primary"
            activeProps={{ className: "active" }}
          >
            Home
          </Link>

          <button className="flex items-center gap-1 text-sm font-medium text-text transition hover:text-primary">
            Portal
            <ChevronDown size={16} />
          </button>

          <button className="flex items-center gap-1 text-sm font-medium text-text transition hover:text-primary">
            Kabar
            <ChevronDown size={16} />
          </button>

          <button className="flex items-center gap-1 text-sm font-medium text-text transition hover:text-primary">
            Tentang ESGUJI
            <ChevronDown size={16} />
          </button>

          <button className="flex items-center gap-1 text-sm font-medium text-text transition hover:text-primary">
            Program Unggulan
            <ChevronDown size={16} />
          </button>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          <Link to="/login" className="hidden lg:block">
            <Button variant="outline" size="sm">
              Login
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}