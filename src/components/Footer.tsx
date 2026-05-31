import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Heart, Mail, Globe } from 'lucide-react';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const footerLinks = [
  {
    heading: 'Product',
    links: [
      { label: 'Braille Scanner', href: '/braille-scanner' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Technology', href: '/technology-page' },
    ],
  },
  {
    heading: 'Learn',
    links: [
      { label: 'About Braille', href: '/about-page' },
      { label: 'How It Works', href: '/technology-page' },
      { label: 'Presentation', href: '/hackathon-presentation' },
    ],
  },
  {
    heading: 'Accessibility',
    links: [
      { label: 'WCAG Guidelines', href: '#' },
      { label: 'Screen Reader Support', href: '#' },
      { label: 'Keyboard Navigation', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto" role="contentinfo">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <AppLogo size={36} />
              <div className="flex flex-col leading-none">
                <span className="font-extrabold text-base tracking-tight text-white">BrailleVision</span>
                <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">AI</span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-4">
              Making the written world accessible to everyone through AI-powered Braille translation.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors" aria-label="GitHub repository">
                <GithubIcon size={16} />
              </a>
              <a href="mailto:hello@braillevision.ai" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors" aria-label="Contact email">
                <Mail size={16} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors" aria-label="Website">
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Links */}
          {footerLinks?.map(section => (
            <div key={`footer-section-${section?.heading}`}>
              <h3 className="text-sm font-700 tracking-wider uppercase text-white/50 mb-4">{section?.heading}</h3>
              <ul className="flex flex-col gap-2.5">
                {section?.links?.map(link => (
                  <li key={`footer-link-${link?.label}`}>
                    <Link href={link?.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-primary-foreground/50 flex items-center gap-1.5">
            Built with <Heart size={12} className="text-accent fill-accent" /> for accessibility — BrailleVision AI © 2026
          </p>
          <p className="text-xs text-primary-foreground/50">
            WCAG 2.1 AA Compliant · Open Source · Free to Use
          </p>
        </div>
      </div>
    </footer>
  );
}