import React, { useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandCrest } from './BrandMark';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Pharmacology', href: '#module-pharmacology' },
  { label: 'Physiology', href: '#module-physiology' },
  { label: 'Equipments', href: '#module-equipments' },
  { label: 'Anaesthesiology', href: '#module-final' },
  { label: 'ICU', href: '#module-icu' },
  { label: 'Pain', href: '#module-pain' },
  { label: 'Past Years Questions', href: '#past-years' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenSearch,
  onNavigateSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(href.replace('#', ''));
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/96 dark:bg-[#0D0804]/95 lg:backdrop-blur-md lg:bg-[#FFFFFF]/88 lg:dark:bg-[#0D0804]/85 border-b border-[#D59F0F]/25 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59F0F] rounded-md"
        >
          <BrandCrest size="sm" />
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF] group-hover:text-[#D59F0F] transition-colors">
            Dr. Anam&apos;s Notes
          </span>
        </a>

        {/* Zone 2: Core Curriculum Links */}
        <nav
          aria-label="Primary Curriculum Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#5C5852] dark:text-[#A39E93]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#231F20] dark:hover:text-[#FFFFFF] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#D59F0F] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:text-[#D59F0F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Quick Search & Theme Switch */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#231F20]/80 text-xs font-medium text-[#231F20] dark:text-[#FFFFFF] hover:border-[#D59F0F] hover:text-[#D59F0F] dark:hover:text-[#E5B83B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59F0F]"
            aria-label="Open quick search"
          >
            <Search className="w-3.5 h-3.5 text-[#D59F0F]" />
            <span className="hidden sm:inline">Search Notes</span>
            <kbd className="hidden md:inline-block font-mono text-[11px] text-[#5C5852] dark:text-[#A39E93] border border-[#D59F0F]/25 rounded px-1.5 py-0.5 leading-none">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="relative w-10 h-10 rounded-lg border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#231F20]/80 flex items-center justify-center text-[#231F20] dark:text-[#E5B83B] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59F0F]"
          >
            <span
              className={`absolute transition-all duration-200 ${
                theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`}
            >
              <Sun className="w-4 h-4" />
            </span>
            <span
              className={`absolute transition-all duration-200 ${
                theme === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-75'
              }`}
            >
              <Moon className="w-4 h-4 text-[#231F20]" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-lg border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#231F20]/80 flex items-center justify-center text-[#231F20] dark:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804] px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block py-2.5 text-sm font-medium text-[#231F20] dark:text-[#FFFFFF] hover:text-[#D59F0F] border-b border-[#D59F0F]/10 last:border-none"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
