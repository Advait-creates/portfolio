"use client";

import { useEffect, useState } from "react";
import { navItems, site } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navItems.map((item) => item.href.slice(1));

    function updateActive() {
      if (window.scrollY < 72) {
        setActive("");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 12;
      if (nearBottom) {
        setActive("#contact");
        return;
      }

      const offset = 96;
      let current = "";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top - offset <= 0) {
          current = `#${id}`;
        }
      }
      setActive(current);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <a href="#top" className="font-medium tracking-tight">
          {site.name}
        </a>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <nav aria-label="Section" className="flex flex-wrap gap-x-4 gap-y-1">
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? "text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
