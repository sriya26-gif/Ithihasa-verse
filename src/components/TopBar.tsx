import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavSection } from '../types/library';

interface TopBarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenDailyShloka: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'library', label: 'Library' },
  { id: 'compare', label: 'Compare' },
  { id: 'topics', label: 'Topics' },
  { id: 'learn', label: 'Learn' },
  { id: 'saved', label: 'Saved' },
];

export function TopBar({ activeSection, onNavigate, onOpenDailyShloka }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#141210]">
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('library')}
          className="font-display text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] rounded-sm"
        >
          Ithihasa Verse
        </button>

        {/* Zone 2: 5 single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412] ${
                  isActive
                    ? 'text-[#9A3412] dark:text-[#E07A48] border-[#9A3412] dark:border-[#E07A48]'
                    : 'text-stone-600 dark:text-stone-400 border-transparent hover:text-stone-900 dark:hover:text-stone-100 hover:border-stone-300 dark:hover:border-stone-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDailyShloka();
            }}
            className="px-4 py-2 text-xs font-semibold tracking-wide bg-[#9A3412] hover:bg-[#7C2D12] text-[#FBF9F5] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9A3412]"
          >
            Daily Shloka
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (non-sticky, expands cleanly) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-stone-200 dark:border-stone-800 px-6 py-3 flex flex-wrap gap-x-6 gap-y-2 bg-[#F6F2EA] dark:bg-[#1B1815]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#9A3412] dark:text-[#E07A48] underline underline-offset-4'
                    : 'text-stone-700 dark:text-stone-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
