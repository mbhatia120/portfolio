'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="group inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-all duration-200 hover:bg-accent hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Sun
        className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 dark:hidden"
        aria-hidden="true"
      />
      <Moon
        className="hidden h-4 w-4 transition-transform duration-300 group-hover:-rotate-12 dark:block"
        aria-hidden="true"
      />
    </button>
  );
}
