'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { ScanLine, LayoutDashboard, Info, Cpu, Presentation, Menu, X, Moon, Sun, Eye, Type, Contrast, ChevronDown } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  { href: '/', label: 'Home', icon: ScanLine },
  { href: '/braille-scanner', label: 'Scanner', icon: ScanLine },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/about-page', label: 'About', icon: Info },
  { href: '/technology-page', label: 'Technology', icon: Cpu },
  { href: '/hackathon-presentation', label: 'Presentation', icon: Presentation },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDark = () => {
    setIsDark(prev => {
      const next = !prev;
      document.documentElement?.classList?.toggle('dark', next);
      return next;
    });
  };

  const toggleHighContrast = () => {
    setIsHighContrast(prev => {
      const next = !prev;
      document.documentElement?.classList?.toggle('high-contrast', next);
      return next;
    });
  };

  const toggleLargeText = () => {
    setIsLargeText(prev => {
      const next = !prev;
      document.documentElement?.classList?.toggle('large-text', next);
      return next;
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-card/95 backdrop-blur-sm border-b border-border shadow-sm'
            : 'bg-card border-b border-border'
        }`}
        role="banner"
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="BrailleVision AI — Home">
              <AppLogo size={36} />
              <div className="flex flex-col leading-none">
                <span className="font-extrabold text-base tracking-tight text-primary">BrailleVision</span>
                <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">AI</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navItems?.map(item => {
                const isActive = pathname === item?.href;
                return (
                  <Link
                    key={`nav-${item?.href}`}
                    href={item?.href}
                    className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item?.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Accessibility Menu */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setAccessOpen(prev => !prev)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-all duration-150 text-sm font-medium"
                  aria-label="Accessibility settings"
                  aria-expanded={accessOpen}
                  aria-haspopup="true"
                >
                  <Eye size={16} />
                  <span className="hidden xl:inline">Accessibility</span>
                  <ChevronDown size={14} className={`transition-transform duration-150 ${accessOpen ? 'rotate-180' : ''}`} />
                </button>

                {accessOpen && (
                  <div
                    className="absolute right-0 top-full mt-1.5 w-56 bg-card border border-border rounded-xl shadow-card-lg p-2 z-50"
                    role="menu"
                    aria-label="Accessibility options"
                  >
                    <button
                      onClick={toggleDark}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm font-medium text-foreground"
                      role="menuitem"
                    >
                      {isDark ? <Sun size={16} className="text-warning" /> : <Moon size={16} className="text-primary" />}
                      <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                      <span className={`ml-auto w-8 h-4 rounded-full transition-colors ${isDark ? 'bg-primary' : 'bg-muted'}`}>
                        <span className={`block w-3 h-3 bg-white rounded-full mt-0.5 transition-transform ${isDark ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'}`} />
                      </span>
                    </button>
                    <button
                      onClick={toggleHighContrast}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm font-medium text-foreground"
                      role="menuitem"
                    >
                      <Contrast size={16} className="text-primary" />
                      <span>High Contrast</span>
                      <span className={`ml-auto w-8 h-4 rounded-full transition-colors ${isHighContrast ? 'bg-primary' : 'bg-muted'}`}>
                        <span className={`block w-3 h-3 bg-white rounded-full mt-0.5 transition-transform ${isHighContrast ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'}`} />
                      </span>
                    </button>
                    <button
                      onClick={toggleLargeText}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm font-medium text-foreground"
                      role="menuitem"
                    >
                      <Type size={16} className="text-primary" />
                      <span>Large Text</span>
                      <span className={`ml-auto w-8 h-4 rounded-full transition-colors ${isLargeText ? 'bg-primary' : 'bg-muted'}`}>
                        <span className={`block w-3 h-3 bg-white rounded-full mt-0.5 transition-transform ${isLargeText ? 'translate-x-4 ml-0.5' : 'translate-x-0.5'}`} />
                      </span>
                    </button>
                  </div>
                )}
              </div>

              <Link href="/braille-scanner" className="btn-accent hidden md:inline-flex text-sm px-4 py-2">
                <ScanLine size={15} />
                Start Scanning
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(prev => !prev)}
                className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            className="fixed top-16 left-0 right-0 z-50 bg-card border-b border-border shadow-card-lg lg:hidden animate-slide-in-right"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="section-container py-4 flex flex-col gap-1">
              {navItems?.map(item => {
                const isActive = pathname === item?.href;
                const Icon = item?.icon;
                return (
                  <Link
                    key={`mobile-nav-${item?.href}`}
                    href={item?.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-secondary text-primary' :'text-muted-foreground hover:bg-secondary hover:text-primary'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} />
                    {item?.label}
                  </Link>
                );
              })}
              <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2">
                <button onClick={toggleDark} className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-secondary hover:text-primary transition-colors">
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <button onClick={toggleHighContrast} className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-secondary hover:text-primary transition-colors">
                  <Contrast size={18} />
                  High Contrast Mode
                </button>
                <button onClick={toggleLargeText} className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-secondary hover:text-primary transition-colors">
                  <Type size={18} />
                  Large Text Mode
                </button>
                <Link href="/braille-scanner" onClick={() => setMobileOpen(false)} className="btn-accent mt-2 justify-center">
                  <ScanLine size={16} />
                  Start Scanning
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
}