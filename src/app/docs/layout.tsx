import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

const docGroups = [
  {
    title: 'Toolkit',
    pages: [
      { href: '/docs/quickstart', label: 'Quick Start' },
      { href: '/docs/glossary', label: 'Glossary' },
      { href: '/docs/architecture', label: 'Architecture' },
      { href: '/docs/trace-format', label: 'Trace Format' },
      { href: '/docs/cli', label: 'CLI Reference' },
      { href: '/docs/scenarios', label: 'Scenarios' },
      { href: '/docs/scenario-assertions', label: 'Scenario Assertions' },
      { href: '/docs/trace-diffing', label: 'Trace Diffing' },
      { href: '/docs/ci-mode', label: 'CI Mode' },
      { href: '/docs/anonymize', label: 'Anonymize' },
      { href: '/docs/examples', label: 'Examples' },
    ],
  },
  {
    title: 'Studio',
    pages: [
      { href: '/docs/studio', label: 'Overview' },
      { href: '/docs/studio/install', label: 'Download & Install' },
    ],
  },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-6 py-8 flex gap-8">
        <nav className="w-48 shrink-0">
          {docGroups.map((group) => (
            <div key={group.title} className="mb-6">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
                {group.title}
              </p>
              <ul className="space-y-1">
                {group.pages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="block rounded px-3 py-1.5 text-sm text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <main className="flex-1 min-w-0 prose prose-neutral dark:prose-invert max-w-none">
          {children}
        </main>
      </div>
    </div>
  );
}
