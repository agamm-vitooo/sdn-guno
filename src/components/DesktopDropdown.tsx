import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";

import type { NavigationItem } from "@/components/constants/navigation";

interface Props {
  item: NavigationItem;
}

export default function DesktopDropdown({ item }: Props) {
  // Menu tanpa dropdown (contoh: Home)
  if (!item.children) {
    return (
      <Link
        to={item.to ?? "/"}
        activeProps={{
          className: "text-primary",
        }}
        className="text-sm font-medium text-text transition hover:text-primary"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      {/* Trigger */}
      <button className="flex items-center gap-1 text-sm font-medium text-text transition hover:text-primary">
        {item.label}

        <ChevronDown
          size={16}
          className="transition duration-200 group-hover:rotate-180"
        />
      </button>

      {/* Dropdown */}
      <div
        className="
          invisible absolute left-0 top-full z-50 mt-3
          w-72 overflow-hidden rounded-xl border border-border
          bg-surface shadow-xl opacity-0
          transition-all duration-200
          group-hover:visible
          group-hover:translate-y-0
          group-hover:opacity-100
          translate-y-2
        "
      >
        <div className="py-2">
          {item.children.map((child) => (
            <Link
              key={child.to}
              to={child.to}
              activeProps={{
                className:
                  "bg-primary/10 text-primary font-semibold",
              }}
              className="
                block
                px-5
                py-3
                text-sm
                text-text
                transition
                hover:bg-primary/5
                hover:text-primary
              "
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}