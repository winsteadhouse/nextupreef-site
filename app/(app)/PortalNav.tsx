'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/log', label: 'Log' },
  { href: '/my-reef', label: 'My Reef' },
  { href: '/my-reef/par-map', label: 'PAR Map' },
  { href: '/dosing', label: 'Dosing' },
  { href: '/control', label: 'Control & Integrations' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/settings', label: 'Settings' },
];

export default function PortalNav({ isAdmin = false }: { isAdmin?: boolean }) {
  const path = usePathname();
  const items = isAdmin ? [...ITEMS, { href: '/admin', label: 'Admin' }] : ITEMS;
  // The longest matching link wins, so /my-reef/par-map lights "PAR Map" and not "My Reef" too.
  const best = items.filter((it) => path === it.href || path.startsWith(it.href + '/')).sort((x, y) => y.href.length - x.href.length)[0];
  const isOn = (href: string) => best?.href === href;
  return (
    <>
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={'nav' + (isOn(it.href) ? ' on' : '')}>{it.label}</Link>
      ))}
    </>
  );
}
