"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Github, Home, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

function DockTooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative group flex items-center justify-center">
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground opacity-0 shadow-sm transition-all duration-150 group-hover:opacity-100 group-hover:-translate-y-0.5">
        {label}
      </span>
    </div>
  );
}

/**
 * Fixed bottom floating dock navigation with magnification and theme toggle.
 */
export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const iconLinkClass = cn(
    "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
    "hover:bg-accent hover:text-accent-foreground rounded-full size-10"
  );

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14">
      <div className="fixed bottom-0 inset-x-0 h-16 w-full bg-background/80 backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)]" />
      <Dock className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-1.5 bg-background/95 [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] transform-gpu dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]">
        <DockIcon>
          <DockTooltip label="Home">
            <Link href="#hero" aria-label="Home" className={iconLinkClass}>
              <Home className="size-4" />
            </Link>
          </DockTooltip>
        </DockIcon>

        <DockIcon>
          <DockTooltip label="Contact">
            <Link href="#contact" aria-label="Contact" className={iconLinkClass}>
              <Mail className="size-4" />
            </Link>
          </DockTooltip>
        </DockIcon>

        <div
          role="separator"
          aria-orientation="vertical"
          className="shrink-0 bg-border w-[1px] h-6 mx-1"
        />

        <DockIcon>
          <DockTooltip label="GitHub">
            <a
              href={DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={iconLinkClass}
            >
              <Github className="size-4" />
            </a>
          </DockTooltip>
        </DockIcon>

        <DockIcon>
          <DockTooltip label="LinkedIn">
            <a
              href={DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={iconLinkClass}
            >
              <Linkedin className="size-4" />
            </a>
          </DockTooltip>
        </DockIcon>

        <div
          role="separator"
          aria-orientation="vertical"
          className="shrink-0 bg-border w-[1px] h-6 mx-1"
        />

        <DockIcon>
          <DockTooltip label="Theme">
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className={iconLinkClass}
            >
              {mounted && resolvedTheme === "light" ? (
                <Sun className="size-4 text-neutral-800" />
              ) : (
                <Moon className="size-4 text-neutral-200" />
              )}
            </button>
          </DockTooltip>
        </DockIcon>
      </Dock>
    </div>
  );
}
