import Link from 'next/link';

export default function StudioOverviewPage() {
  return (
    <div>
      <h1>OCPP DebugKit Studio</h1>
      <p>
        Studio is a native desktop debugger for OCPP charging sessions — the bench instrument of the
        OCPP DebugKit ecosystem. It sits between a charging station and its backend, decodes every
        frame live, flags protocol failures as they happen, and keeps a high-performance offline
        inspector for the traces you capture.
      </p>
      <p>
        It is built in <a href="https://ziglang.org">Zig</a> on the Native SDK — native-rendered, no
        browser, no Electron. It starts instantly, stays small, and does the things a browser tab
        fundamentally cannot: open raw sockets, watch the filesystem, and run for days as a
        background monitor.
      </p>

      <h2>What it does</h2>
      <ul>
        <li>
          <strong>Inspect</strong> — open JSON / JSONL / bare-array traces in a virtualized timeline
          that stays smooth past 500k events; unpack any message, see the session it correlates
          into, and search or filter by action, direction, type, or severity.
        </li>
        <li>
          <strong>Detect</strong> — the full OCPP 1.6J failure taxonomy (16 rules), conformant with
          the toolkit&apos;s reference, ranked critical to info with remediation steps.
        </li>
        <li>
          <strong>Watch</strong> — a live WebSocket proxy between a charge point and its CSMS: decode
          frames in flight, run detection as events stream, record to the canonical trace format,
          and get an OS notification the moment a critical failure appears.
        </li>
        <li>
          <strong>Prove</strong> — Markdown / HTML reports, semantic trace diffing,
          anonymize-on-export, and step-through replay.
        </li>
        <li>
          <strong>Scale</strong> — native performance with no garbage collector; stream-parse traces
          far past what a browser tab can hold.
        </li>
        <li>
          <strong>Script</strong> — the same binary is a headless CLI (
          <code>inspect</code>, <code>report</code>, <code>diff</code>, <code>anonymize</code>,{' '}
          <code>capture</code>, <code>ci</code>) for pipelines and automation.
        </li>
      </ul>

      <h2>Native, not a browser tab</h2>
      <p>
        Studio and the toolkit&apos;s web inspector share no code. They meet only at a conformance
        contract — the same trace format, the same normalized event model, and the same failure
        taxonomy — verified in CI on every change. A trace captured in Studio opens in the web
        inspector, and vice versa. See the{' '}
        <a
          href="https://github.com/ocpp-debugkit/studio/blob/main/docs/CONTRACT.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          conformance contract
        </a>
        .
      </p>

      <h2>Get Studio</h2>
      <ul>
        <li>
          <Link href="/docs/studio/install">Download &amp; install</Link> — macOS one-liner, Linux
          build, and release downloads.
        </li>
        <li>
          <a href="https://github.com/ocpp-debugkit/studio" target="_blank" rel="noopener noreferrer">
            Source on GitHub
          </a>{' '}
          ·{' '}
          <a
            href="https://github.com/ocpp-debugkit/studio/releases"
            target="_blank"
            rel="noopener noreferrer"
          >
            Releases
          </a>
        </li>
      </ul>
    </div>
  );
}
