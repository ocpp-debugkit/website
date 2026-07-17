import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      <SiteHeader />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-6xl">
          OCPP DebugKit
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          Open-source DevTools for debugging OCPP charging sessions. Parse, analyze, and diagnose
          traces from a browser tab, your CI pipeline, or a native desktop instrument.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link
            href="/inspector"
            className="rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            Try the Inspector
          </Link>
          <Link
            href="/docs/studio/install"
            className="rounded-lg border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-900"
          >
            Download Studio
          </Link>
        </div>
      </section>

      {/* Two products */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          Two tools, one trace format
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600 dark:text-neutral-400">
          The OCPP DebugKit family is two independent products that share the same trace format,
          event model, and failure taxonomy. Use one, or both.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ProductCard
            eyebrow="TypeScript · npm · CLI · browser"
            title="Toolkit"
            tagline="The library and CI brain."
            description="Parse, analyze, and report OCPP traces anywhere JavaScript runs — in the browser inspector, a Node CLI, or your test suite."
            bullets={[
              '16 detection rules across the OCPP 1.6J failure taxonomy',
              '15 built-in scenarios with expected-failure assertions',
              'Trace diffing, anonymize-on-export, CI mode, step-through replay',
              'Zero-install web inspector — traces never leave your browser',
            ]}
            links={[
              { href: '/inspector', label: 'Open the web inspector' },
              { href: '/docs', label: 'Read the docs' },
            ]}
          />
          <ProductCard
            eyebrow="Zig · Native SDK · desktop"
            title="Studio"
            tagline="The instrument on the bench."
            description="A native desktop debugger that sits between a charge point and its backend, decodes every frame live, and flags protocol failures the moment they happen."
            bullets={[
              'Live WebSocket capture between a charge point and its CSMS',
              'Virtualized timeline that stays smooth past 500k events',
              'OS notifications the instant a critical failure appears',
              'The same binary is a headless CLI for pipelines',
            ]}
            links={[
              { href: '/docs/studio/install', label: 'Download for macOS' },
              { href: '/docs/studio', label: 'Studio overview' },
            ]}
          />
        </div>
      </section>

      {/* Comparison */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800">
                <th className="py-3 pr-4 font-semibold text-neutral-900 dark:text-white"> </th>
                <th className="py-3 pr-4 font-semibold text-neutral-900 dark:text-white">Toolkit</th>
                <th className="py-3 font-semibold text-neutral-900 dark:text-white">Studio</th>
              </tr>
            </thead>
            <tbody className="text-neutral-600 dark:text-neutral-400">
              <ComparisonRow label="Language" toolkit="TypeScript" studio="Zig" />
              <ComparisonRow label="Runs in" toolkit="Browser, Node, CI" studio="Native desktop (macOS, Linux)" />
              <ComparisonRow
                label="Surface"
                toolkit="npm library, CLI, web inspector"
                studio="GUI app + headless CLI"
              />
              <ComparisonRow
                label="Best for"
                toolkit="Analysis anywhere, automation, sharing"
                studio="Live capture, native performance, OS integration"
              />
              <ComparisonRow label="Install" toolkit="npm install -g @ocpp-debugkit/toolkit" studio="One-line macOS installer" />
            </tbody>
          </table>
        </div>
      </section>

      {/* Interop */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Capture in one, open in the other
        </h2>
        <p className="mx-auto mt-4 text-neutral-600 dark:text-neutral-400">
          A trace captured in Studio opens in the toolkit&apos;s web inspector, and vice versa. The
          two are independent implementations checked against the same{' '}
          <a
            href="https://github.com/ocpp-debugkit/studio/blob/main/docs/CONTRACT.md"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-neutral-900 dark:hover:text-white"
          >
            conformance contract
          </a>{' '}
          in CI — same format, same normalized events, same failure taxonomy.
        </p>
      </section>

      {/* Open trace format */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Move traces between tools
        </h2>
        <p className="mx-auto mt-4 text-neutral-600 dark:text-neutral-400">
          The toolkit reads and writes the vendor-neutral{' '}
          <a
            href="https://github.com/open-ocpp-trace/specification"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-neutral-900 dark:hover:text-white"
          >
            Open OCPP Trace
          </a>{' '}
          format, so a trace from a simulator, proxy, or CSMS test suite opens in
          the inspector, and DebugKit can write the format back out for them. The
          parser and exporter are checked against the format&apos;s conformance
          fixtures in CI.
        </p>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          What it does
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            title="Inspect"
            description="Normalize OCPP 1.6J traces into events, sessions, and a timeline you can search and filter."
          />
          <FeatureCard
            title="Detect"
            description="16 detection rules flag failures — failed auth, connector faults, offline stations, meter gaps, and more."
          />
          <FeatureCard
            title="Diff"
            description="Semantic diffing of two traces to see exactly what changed between runs."
          />
          <FeatureCard
            title="Report"
            description="Export a session analysis as a Markdown or HTML report."
          />
          <FeatureCard
            title="Replay"
            description="Step forward and back through a session deterministically, at any speed."
          />
          <FeatureCard
            title="Anonymize"
            description="Strip station IDs, transaction IDs, and idTags before sharing a trace."
          />
          <FeatureCard
            title="Test"
            description="15 built-in scenarios with expected-failure assertions for the analysis engine."
          />
          <FeatureCard
            title="Automate"
            description="Run scenario checks in CI and fail the build on regressions."
          />
        </div>
      </section>

      {/* What it's not */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          What it&apos;s not
        </h2>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <NotBadge text="Not a CSMS" />
          <NotBadge text="Not a simulator" />
          <NotBadge text="Not a compliance tool" />
        </div>
      </section>

      {/* Quick start */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-neutral-900 dark:text-white">
          Quick Start
        </h2>
        <div className="mt-8 rounded-lg bg-neutral-900 p-6 dark:bg-neutral-900">
          <pre className="overflow-x-auto text-sm text-neutral-100">
            <code>{`# Install the toolkit CLI
npm install -g @ocpp-debugkit/toolkit

# Inspect a trace
ocpp-debugkit inspect trace.json

# Generate a report
ocpp-debugkit report trace.json --output report.md

# Run a scenario
ocpp-debugkit scenario run failed-auth`}</code>
          </pre>
        </div>
        <p className="mt-4 text-center text-sm text-neutral-500">
          Or try the{' '}
          <Link
            href="/inspector"
            className="underline hover:text-neutral-700 dark:hover:text-neutral-300"
          >
            web inspector
          </Link>{' '}
          — no installation required.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto max-w-5xl px-6 py-8 flex flex-wrap gap-6 justify-between items-center">
          <p className="text-sm text-neutral-500">Apache 2.0 License</p>
          <div className="flex flex-wrap gap-6">
            <a
              href="https://github.com/ocpp-debugkit/toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            >
              Toolkit
            </a>
            <a
              href="https://github.com/ocpp-debugkit/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            >
              Studio
            </a>
            <a
              href="https://www.npmjs.com/package/@ocpp-debugkit/toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            >
              npm
            </a>
            <Link
              href="/docs"
              className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
            >
              Docs
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({
  eyebrow,
  title,
  tagline,
  description,
  bullets,
  links,
}: {
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  links: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-col rounded-xl border border-neutral-200 p-8 dark:border-neutral-800">
      <p className="text-xs font-medium uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-2xl font-bold text-neutral-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm font-medium text-neutral-500">{tagline}</p>
      <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span aria-hidden className="text-neutral-400">
              -
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-4 pt-2">
        {links.map((link) => (
          <Link
            key={link.href + link.label}
            href={link.href}
            className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600 dark:text-white dark:hover:text-neutral-300"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function ComparisonRow({
  label,
  toolkit,
  studio,
}: {
  label: string;
  toolkit: string;
  studio: string;
}) {
  return (
    <tr className="border-b border-neutral-100 dark:border-neutral-900">
      <td className="py-3 pr-4 font-medium text-neutral-900 dark:text-white">{label}</td>
      <td className="py-3 pr-4">{toolkit}</td>
      <td className="py-3">{studio}</td>
    </tr>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 p-6 dark:border-neutral-800">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{description}</p>
    </div>
  );
}

function NotBadge({ text }: { text: string }) {
  return (
    <span className="rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">
      {text}
    </span>
  );
}
