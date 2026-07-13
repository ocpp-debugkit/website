export default function StudioInstallPage() {
  return (
    <div>
      <h1>Download &amp; Install Studio</h1>
      <p>
        OCPP DebugKit Studio is a native desktop app. It is pre-1.0 (0.x) while Zig, the Native SDK,
        and the toolkit conformance reference are all pre-1.0.
      </p>

      <h2>macOS (Apple silicon)</h2>
      <p>Paste this into a terminal. It installs the latest Studio into Applications and opens it:</p>
      <pre>
        <code>{`curl -fsSL https://raw.githubusercontent.com/ocpp-debugkit/studio/main/scripts/install-macos.sh | bash`}</code>
      </pre>
      <p>
        The script downloads the latest release, verifies its SHA-256, installs the app, and
        launches it — no toolchain, no manual steps. Prefer to read it first? See{' '}
        <a
          href="https://github.com/ocpp-debugkit/studio/blob/main/scripts/install-macos.sh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <code>scripts/install-macos.sh</code>
        </a>
        .
      </p>

      <h2>Linux</h2>
      <p>
        Download the <code>.tar.gz</code> from the{' '}
        <a
          href="https://github.com/ocpp-debugkit/studio/releases"
          target="_blank"
          rel="noopener noreferrer"
        >
          Releases
        </a>{' '}
        page, extract it, and run the <code>studio</code> binary. Requires GTK 4 (
        <code>libgtk-4</code>, <code>libwebkitgtk-6.0</code>).
      </p>

      <h2>Build from source</h2>
      <p>
        Prerequisites: <a href="https://ziglang.org/download/">Zig</a> <code>0.16.0</code> and the
        Native SDK CLI (<code>npm install -g @native-sdk/cli</code>).
      </p>
      <pre>
        <code>{`git clone https://github.com/ocpp-debugkit/studio.git
cd studio
native build        # produces the release binary`}</code>
      </pre>

      <h2>All downloads</h2>
      <p>
        Every release, with checksums and platform assets, is on the{' '}
        <a
          href="https://github.com/ocpp-debugkit/studio/releases"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub Releases
        </a>{' '}
        page.
      </p>
    </div>
  );
}
