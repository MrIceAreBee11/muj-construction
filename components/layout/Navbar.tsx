'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { LocaleSwitch } from '@/components/layout/LocaleSwitch';
import { navItems, type NavItem } from '@/lib/data/navigation';
import type { Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionary';
import { href } from '@/lib/i18n/routes';
import { cn } from '@/lib/utils';

const SCROLL_THRESHOLD = 20;

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

/**
 * Satu-satunya navbar aplikasi, dipasang di layout per bahasa.
 *
 * Sebelum migrasi, tujuh halaman masing-masing membawa salinan header ini dan
 * perilakunya sudah menyimpang satu sama lain. State navigasi sekarang berasal
 * dari `usePathname`, bukan prop yang dioper turun.
 */
export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const nav = dict.nav;

  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenDropdown(null);
      setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  /* Tutup semua panel saat rute berubah, termasuk lewat tombol back. Reset
     dilakukan saat render, bukan di useEffect: menyetel state di dalam effect
     memaksa render kedua dan panel sempat terlihat di halaman baru. */
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setOpenDropdown(null);
    setIsMobileOpen(false);
    setMobileSubmenu(null);
  }

  const isActive = (item: NavItem) => {
    const target = href(locale, item.route);
    if (item.children) {
      return item.children.some((child) => pathname === href(locale, child));
    }
    return item.route === 'home' ? pathname === target : pathname.startsWith(target);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          isScrolled
            ? 'border-b border-white/5 bg-black/80 py-4 backdrop-blur-md'
            : 'bg-transparent py-6 md:py-8',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 md:px-16">
          <Logo href={href(locale, 'home')} priority />

          <nav aria-label={nav.label} className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item);
              const expanded = openDropdown === item.labelKey;

              return (
                <div
                  key={item.labelKey}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.labelKey)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  {item.children ? (
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-haspopup="menu"
                      onClick={() => setOpenDropdown(expanded ? null : item.labelKey)}
                      className="group flex cursor-pointer items-center gap-1 py-1 font-sans text-xs font-semibold tracking-wide text-gray-300 transition-colors hover:text-white md:text-sm"
                    >
                      <NavLabel label={nav[item.labelKey]} active={active} />
                      <ChevronDown size={12} className="text-gray-500 transition-colors group-hover:text-white" />
                    </button>
                  ) : (
                    <Link
                      href={href(locale, item.route)}
                      aria-current={active ? 'page' : undefined}
                      className="group flex py-1 font-sans text-xs font-semibold tracking-wide text-gray-300 transition-colors hover:text-white md:text-sm"
                    >
                      <NavLabel label={nav[item.labelKey]} active={active} />
                    </Link>
                  )}

                  {item.children && (
                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 z-50 mt-2 w-52 -translate-x-1/2 rounded-md border border-neutral-900 bg-neutral-950/95 py-1.5 shadow-2xl backdrop-blur-md"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child}
                              href={href(locale, child)}
                              role="menuitem"
                              aria-current={pathname === href(locale, child) ? 'page' : undefined}
                              className={cn(
                                'block px-4 py-2.5 font-sans text-xs font-semibold tracking-wide transition-colors hover:bg-white/5 hover:text-white',
                                pathname === href(locale, child) ? 'text-white' : 'text-gray-400',
                              )}
                            >
                              {nav[child]}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <LocaleSwitch current={locale} label={nav.switchLabel} />
            <span aria-hidden="true" className="h-4 w-px bg-white/15" />
            <Link
              href={href(locale, 'contact')}
              className="clip-chamfer bg-brand-blue px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-brand-blue-bright"
            >
              {nav.quoteCta}
            </Link>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <LocaleSwitch current={locale} label={nav.switchLabel} />
            <button
              type="button"
              onClick={() => setIsMobileOpen((open) => !open)}
              aria-expanded={isMobileOpen}
              aria-label={isMobileOpen ? nav.closeMenu : nav.openMenu}
              className="cursor-pointer rounded border border-neutral-900 bg-neutral-950 p-1.5 text-gray-400 transition-colors hover:text-white"
            >
              {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 z-45 bg-black/90 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              data-lenis-prevent
              className="fixed inset-y-0 right-0 z-46 flex w-4/5 max-w-[340px] flex-col justify-between overflow-y-auto border-l border-neutral-900 bg-neutral-950 p-6 pt-24 lg:hidden"
            >
              <nav aria-label={nav.mobileLabel} className="flex flex-col gap-5">
                <span className="block border-b border-neutral-900 pb-2 font-mono text-[10px] tracking-wider text-gray-500 uppercase">
                  {nav.mobileLabel}
                </span>

                {navItems.map((item) => {
                  const active = isActive(item);
                  const expanded = mobileSubmenu === item.labelKey;

                  return (
                    <div key={item.labelKey} className="space-y-2">
                      {item.children ? (
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setMobileSubmenu(expanded ? null : item.labelKey)}
                          className="flex w-full cursor-pointer items-center justify-between font-display text-lg font-bold tracking-tight text-gray-300 transition-colors hover:text-white"
                        >
                          <span className="flex items-center gap-2">
                            {active && <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />}
                            {nav[item.labelKey]}
                          </span>
                          <ChevronDown
                            size={16}
                            className={cn(
                              'text-neutral-500 transition-transform duration-300',
                              expanded && 'rotate-180 text-white',
                            )}
                          />
                        </button>
                      ) : (
                        <Link
                          href={href(locale, item.route)}
                          aria-current={active ? 'page' : undefined}
                          className="group flex items-center justify-between font-display text-lg font-bold tracking-tight text-gray-300 transition-colors hover:text-white"
                        >
                          <span className="flex items-center gap-2">
                            {active && <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />}
                            {nav[item.labelKey]}
                          </span>
                          <ChevronRight
                            size={16}
                            className="text-neutral-700 transition-all group-hover:translate-x-1 group-hover:text-brand-blue"
                          />
                        </Link>
                      )}

                      {item.children && expanded && (
                        <div className="mt-2 flex flex-col gap-3.5 border-l border-neutral-900 pl-4">
                          {item.children.map((child) => (
                            <Link
                              key={child}
                              href={href(locale, child)}
                              className="font-sans text-sm font-semibold text-gray-400 transition-colors hover:text-white"
                            >
                              {nav[child]}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="space-y-5 border-t border-neutral-900 pt-6">
                <p className="font-mono text-[10px] leading-normal text-gray-500">
                  {nav.mobileQuoteNote}
                </p>
                <Link
                  href={href(locale, 'contact')}
                  className="clip-chamfer flex w-full items-center justify-center gap-2 bg-brand-blue py-4 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition-colors hover:bg-brand-blue-bright"
                >
                  <span>{nav.quoteCta}</span>
                  <ChevronRight size={14} className="stroke-[3px]" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLabel({ label, active }: { label: string; active: boolean }) {
  return (
    <span className="relative">
      {label}
      {active ? (
        <span className="absolute -bottom-2 right-0 left-0 flex h-[2px]">
          <span className="h-full w-1/2 bg-brand-red" />
          <span className="h-full w-1/2 bg-white" />
        </span>
      ) : (
        <span className="absolute -bottom-2 left-1/2 h-[2px] w-0 origin-center -translate-x-1/2 bg-white/60 transition-all duration-300 group-hover:w-full" />
      )}
    </span>
  );
}
