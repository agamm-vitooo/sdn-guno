import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";

import { adminNavigation } from "@/components/constants/admin-navigation";
import icon from "@/assets/icon.webp";

export default function AdminSidebar() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const [expanded, setExpanded] = useState<string | null>("Kabar");

  return (
    <aside className="hidden w-72 shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <img
          src={icon}
          alt="Logo SD Negeri 1 Guno"
          className="h-10 w-10 rounded-full"
        />

        <div>
          <h2 className="font-semibold text-text">
            SD Negeri 1 Guno
          </h2>

          <p className="text-xs text-muted-foreground">
            Admin Dashboard
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-2">
          {adminNavigation.map((item) => {
            // Menu tanpa children
            if (!item.children) {
              const Icon = item.icon;

              const active = pathname === item.to;

              return (
                <Link
                  key={item.label}
                  to={item.to!}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                    active
                      ? "bg-primary text-white"
                      : "text-text hover:bg-background"
                  }`}
                >
                  <Icon size={18} />

                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                </Link>
              );
            }

            const Icon = item.icon;

            const isOpen = expanded === item.label;

            return (
              <div
                key={item.label}
                className="rounded-xl"
              >
                {/* Parent */}
                <button
                  onClick={() =>
                    setExpanded(isOpen ? null : item.label)
                  }
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-text transition hover:bg-background"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} />

                    <span className="text-sm font-medium">
                      {item.label}
                    </span>
                  </div>

                  <ChevronDown
                    size={18}
                    className={`transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Children */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="mt-1 ml-4 border-l border-border pl-4">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;

                      const active = pathname === child.to;

                      return (
                        <Link
                          key={child.to}
                          to={child.to}
                          className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2 transition ${
                            active
                              ? "bg-primary text-white"
                              : "text-muted-foreground hover:bg-background hover:text-text"
                          }`}
                        >
                          <ChildIcon size={16} />

                          <span className="text-sm">
                            {child.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}