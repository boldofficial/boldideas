'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CurrencySwitch } from '@/components/site/CurrencySwitch';
import { useStaffMode } from '@/components/site/useStaffMode';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Build a package' },
  { href: '/projects', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { showStaffLinks, onLogoClick, signOut } = useStaffMode();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const handleSignOut = async () => {
    await signOut();
    setOpen(false);
    router.push('/');
  };

  const staffLinks = showStaffLinks && (
    <>
      <Link href="/admin" className="text-sm font-semibold text-brand-navy hover:underline">Admin</Link>
      <button type="button" onClick={handleSignOut} className="text-sm font-semibold text-ink-soft hover:text-red-700">Sign out</button>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b-2 border-brand-navy bg-paper">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center gap-6 px-5 md:px-8">
        <Link
          href="/"
          onClick={(e) => { onLogoClick(e); setOpen(false); }}
          className="relative block h-9 w-32 shrink-0"
          aria-label="Bold Ideas, home"
        >
          <Image src="/boldideas_logo.png" alt="Bold Ideas" fill priority className="object-contain object-left" sizes="128px" />
        </Link>

        <nav aria-label="Main" className="ml-4 hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={cn(
                'border-b-2 py-1 text-sm font-semibold transition-colors',
                isActive(l.href) ? 'border-brand-gold text-brand-navy' : 'border-transparent text-ink-soft hover:text-brand-navy',
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-5 lg:flex">
          {staffLinks}
          <CurrencySwitch />
          <Link href="/book" className="bg-brand-navy px-4 py-2 text-sm font-bold text-paper transition-colors hover:bg-ink">
            Book a call
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="ml-auto p-2 text-brand-navy lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="sheet-grid fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t-2 border-brand-navy px-5 py-6 lg:hidden">
          <nav aria-label="Main" className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className="font-display border-b border-rule py-4 text-2xl font-bold text-brand-navy"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <CurrencySwitch />
            {staffLinks}
          </div>
          <Link href="/book" onClick={() => setOpen(false)} className="mt-6 block bg-brand-navy px-4 py-3.5 text-center font-bold text-paper">
            Book a call
          </Link>
        </div>
      )}
    </header>
  );
}
