import Link from 'next/link';

const nav = [
  { href: '/inspector', label: 'Inspector' },
  { href: '/docs', label: 'Docs' },
  { href: '/docs/studio', label: 'Studio' },
];

/**
 * Shared top navigation used across the landing and docs. The inspector keeps
 * its own in-app header, so it is intentionally not wrapped here.
 */
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <Link href="/" className="text-base font-bold text-neutral-900 dark:text-white">
          OCPP DebugKit
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/ocpp-debugkit"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
