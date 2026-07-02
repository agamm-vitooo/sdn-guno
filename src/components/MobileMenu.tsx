import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";

import { navigation } from "@/components/constants/navigation";
import Button from "@/components/UI/button";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div
      className={`overflow-hidden border-t border-border bg-surface transition-all duration-300 lg:hidden ${
        open ? "max-h-[700px]" : "max-h-0"
      }`}
    >
      <div className="container-page py-4">
        <div className="space-y-2">
          {navigation.map((item) => {
            // Menu biasa
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  to={item.to ?? "/"}
                  onClick={onClose}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-text transition hover:bg-primary/5 hover:text-primary"
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = expanded === item.label;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-border"
              >
                {/* Parent */}
                <button
                  onClick={() =>
                    setExpanded(isOpen ? null : item.label)
                  }
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-text"
                >
                  {item.label}

                  <ChevronDown
                    size={18}
                    className={`transition duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Children */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[500px]" : "max-h-0"
                  }`}
                >
                  <div className="border-t border-border bg-background py-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        onClick={onClose}
                        className="block px-8 py-3 text-sm text-text transition hover:bg-primary/5 hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Login */}
          <div className="pt-3">
            <Link
              to="/auth/login"
              onClick={onClose}
            >
              <Button
                className="w-full"
                variant="outline"
              >
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}