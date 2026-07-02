import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import icon from "@/assets/icon.webp";
import Button from "@/components/UI/button";

import { navigation } from "@/components/constants/navigation";
import DesktopDropdown from "./DesktopDropdown";
import MobileMenu from "./MobileMenu";

import { portalService } from "@/features/portal/services/portal.service";
import type { Portal } from "@/features/portal/types/portal.type";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portals, setPortals] = useState<Portal[]>([]);
  const [loadingPortal, setLoadingPortal] = useState(true);

useEffect(() => {
  console.log("🚀 FETCH PORTAL START");

  portalService
    .getActive()
    .then((res) => {
      console.log("✅ PORTAL SUCCESS:", res);
      setPortals(res);
    })
    .catch((err) => {
      console.error("❌ PORTAL ERROR:", err);
    })
    .finally(() => {
      console.log("🏁 FETCH DONE");
      setLoadingPortal(false);
    });
}, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur">
      <nav className="container-page">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 no-underline">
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

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {/* STATIC MENU */}
            {navigation.map((item) => (
              <DesktopDropdown key={item.label} item={item} />
            ))}

            {/* DYNAMIC PORTAL */}
            <div className="relative group">
              <button className="text-sm font-medium text-text transition hover:text-primary">
                Portal
              </button>

              <div className="absolute left-0 top-full mt-0 hidden w-60 rounded-xl border border-border bg-surface shadow-lg group-hover:block">
                {loadingPortal ? (
                  <div className="p-3 text-sm text-muted">
                    Loading...
                  </div>
                ) : portals.length === 0 ? (
                  <div className="p-3 text-sm text-muted">
                    Tidak ada portal
                  </div>
                ) : (
                  portals.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-2 text-sm text-text hover:bg-background"
                    >
                      {item.name}
                    </a>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <Link to="/auth/login" className="hidden lg:block">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 transition hover:bg-background lg:hidden"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        portals={portals}
      />
    </header>
  );
}