import { useEffect, useState } from 'react';
import type { ThemeMode } from '../controllers/useThemeController';
import type { NavItem } from '../models/profile';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface NavbarProps {
  brandInitials: string;
  brandLogoUrl?: string;
  brandName: string;
  navItems: readonly NavItem[];
  theme: ThemeMode;
  onToggleTheme: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export function Navbar({
  brandInitials,
  brandLogoUrl,
  brandName,
  navItems,
  theme,
  onToggleTheme,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: NavbarProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMobileMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, onCloseMobileMenu]);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="neu-raised rounded-[20px] px-4 py-2.5 sm:px-6 flex items-center justify-between gap-3">
          <a
            href="#about"
            onClick={onCloseMobileMenu}
            className="flex items-center gap-3 min-h-11 pr-2 rounded-[14px] text-neu-ink hover:text-neu-accent transition-colors"
          >
            <span
              className="neu-inset-sm size-11 rounded-full overflow-hidden flex items-center justify-center font-display font-bold text-sm text-neu-accent shrink-0"
              aria-hidden="true"
            >
              {brandLogoUrl && !logoFailed ? (
                <img
                  src={brandLogoUrl}
                  alt=""
                  width={44}
                  height={44}
                  decoding="async"
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-cover object-center rounded-full scale-[1.75]"
                />
              ) : (
                brandInitials
              )}
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight truncate">
              {brandName}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="neu-nav-link min-h-11 px-4 inline-flex items-center rounded-[14px] text-sm font-medium text-neu-secondary hover:text-neu-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Switch to light neumorphism theme' : 'Switch to dark neumorphism theme'}
              className="neu-btn min-h-11 px-3.5 rounded-[14px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neu-ink"
            >
              {isDark ? (
                <SunIcon className="size-4 text-neu-accent shrink-0" size={16} />
              ) : (
                <MoonIcon className="size-4 text-neu-accent shrink-0" size={16} />
              )}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden neu-btn min-h-11 px-3.5 rounded-[14px] inline-flex items-center gap-2 text-xs font-semibold text-neu-ink"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="size-4 shrink-0" size={16} />
              ) : (
                <MenuIcon className="size-4 shrink-0" size={16} />
              )}
              <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden mt-3 neu-raised rounded-[20px] p-3 flex flex-col gap-2"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onCloseMobileMenu}
                className="neu-btn min-h-11 px-4 rounded-[14px] flex items-center text-sm font-medium text-neu-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

