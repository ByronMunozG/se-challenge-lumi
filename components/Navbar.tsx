"use client";

import { useTheme } from "./ThemeProvider";
import type { Theme } from "./ThemeProvider";
import type { PersonRole } from "@/lib/types";

interface NavbarProps {
  personName?: string;
  personRole?: PersonRole;
}

const roleColors: Record<string, string> = {
  Learner:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  Facilitator:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
};

const themeOrder: Theme[] = ["system", "light", "dark"];

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

const themeIcons: Record<Theme, React.ReactNode> = {
  light: <SunIcon />,
  dark: <MoonIcon />,
  system: <MonitorIcon />,
};

const themeLabels: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

export default function Navbar({ personName, personRole }: NavbarProps) {
  const { theme, setTheme } = useTheme();

  function cycleTheme() {
    const idx = themeOrder.indexOf(theme);
    setTheme(themeOrder[(idx + 1) % themeOrder.length]);
  }

  return (
    <nav className="w-full bg-surface border-b border-border sticky top-0 z-20 shadow-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Lumi logo */}
        <a href="/" className="flex items-center gap-1.5 select-none group">
          <span className="text-lumi text-lg leading-none">✦</span>
          <span className="text-lg font-bold tracking-tight text-foreground group-hover:text-lumi transition-colors">
            Lumi
          </span>
        </a>

        <div className="flex items-center gap-3">
          {/* Person info */}
          {personName && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground hidden sm:block">
                {personName}
              </span>
              {personRole && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${roleColors[personRole] ?? "bg-stone-100 text-stone-600"}`}
                >
                  {personRole}
                </span>
              )}
            </div>
          )}

          {/* Theme toggle */}
          <button
            onClick={cycleTheme}
            title={`Theme: ${themeLabels[theme]}`}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-muted hover:text-foreground hover:bg-border/50 transition-colors text-xs"
          >
            {themeIcons[theme]}
            <span className="hidden sm:block">{themeLabels[theme]}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
