export default function ScenariosPage() {
  return (
    <div>
      <h1>Scenarios</h1>
      <p>
        Scenarios are predefined trace fixtures that test the analysis engine. Each scenario pairs a
        trace with the failures it is expected to produce, so the detection engine can be checked
        against known-good and known-bad sessions.
      </p>

      <h2>Built-in Scenarios</h2>
      <p>The toolkit ships 15 scenarios:</p>
      <ul>
        <li>
          <strong>normal-session</strong> — a complete session (boot, authorize, start, meter
          values, stop) with no failures expected.
        </li>
        <li>
          <strong>failed-auth</strong> — the idTag is rejected by the CSMS; StartTransaction is not
          attempted. <code>FAILED_AUTHORIZATION</code>
        </li>
        <li>
          <strong>connector-fault</strong> — the connector faults mid-charging and the transaction
          stops with a fault reason. <code>CONNECTOR_FAULT</code>
        </li>
        <li>
          <strong>station-offline</strong> — a StartTransaction with no StopTransaction to follow.{' '}
          <code>STATION_OFFLINE_DURING_SESSION</code>
        </li>
        <li>
          <strong>meter-value-gap</strong> — an active transaction with no MeterValues between start
          and stop. <code>METER_VALUE_GAP</code>
        </li>
        <li>
          <strong>invalid-stop-reason</strong> — a StopTransaction reason not in the OCPP 1.6
          specification. <code>INVALID_STOP_REASON</code>
        </li>
        <li>
          <strong>unexpected-start</strong> — a StartTransaction with no preceding BootNotification
          or Authorize. <code>UNEXPECTED_START</code>
        </li>
        <li>
          <strong>status-transition-violation</strong> — an invalid OCPP 1.6 connector status
          transition (Available directly to Finishing). <code>STATUS_TRANSITION_VIOLATION</code>
        </li>
        <li>
          <strong>diagnostics-failure</strong> — a DiagnosticsStatusNotification reporting
          DiagnosisFailed. <code>DIAGNOSTICS_FAILURE</code>
        </li>
        <li>
          <strong>slow-csms-response</strong> — the CSMS takes 15s to answer a BootNotification.{' '}
          <code>SLOW_RESPONSE</code>
        </li>
        <li>
          <strong>meter-anomaly</strong> — meter values decrease during a transaction
          (non-monotonic). <code>METER_VALUE_ANOMALY</code>
        </li>
        <li>
          <strong>short-session</strong> — a session lasting only ~10 seconds.{' '}
          <code>SUSPICIOUS_SESSION_DURATION</code>
        </li>
        <li>
          <strong>heartbeat-irregular</strong> — heartbeats at irregular intervals (300s expected,
          600s observed). <code>HEARTBEAT_INTERVAL_VIOLATION</code>
        </li>
        <li>
          <strong>unresponsive-csms</strong> — a Call is sent but the CSMS never answers.{' '}
          <code>UNRESPONSIVE_CSMS</code>
        </li>
        <li>
          <strong>unexpected-stop-reason</strong> — a parser/timeline-only fixture (no detection
          rule matches) that validates handling of stop events with error payloads.
        </li>
      </ul>

      <h2>Failure Detection Rules</h2>
      <p>
        The detection engine implements 16 rules covering the OCPP 1.6J failure taxonomy, ranked by
        severity:
      </p>
      <ul>
        <li>
          <code>FAILED_AUTHORIZATION</code> — Authorize rejected by the CSMS
        </li>
        <li>
          <code>CONNECTOR_FAULT</code> — connector reports Faulted during an active session
        </li>
        <li>
          <code>STATION_OFFLINE_DURING_SESSION</code> — station drops offline mid-transaction, or a
          transaction never stops
        </li>
        <li>
          <code>UNRESPONSIVE_CSMS</code> — a Call is sent but never answered (no CallResult or
          CallError)
        </li>
        <li>
          <code>SLOW_RESPONSE</code> — a response exceeds the expected latency budget
        </li>
        <li>
          <code>TIMEOUT_NO_HEARTBEAT</code> — no heartbeat within the expected window
        </li>
        <li>
          <code>HEARTBEAT_INTERVAL_VIOLATION</code> — heartbeats arrive outside the configured
          interval
        </li>
        <li>
          <code>REPEATED_BOOT_NOTIFICATION</code> — repeated boots suggest a reboot loop
        </li>
        <li>
          <code>METER_VALUE_GAP</code> — an active transaction with no MeterValues
        </li>
        <li>
          <code>METER_VALUE_ANOMALY</code> — meter values decrease during a transaction
        </li>
        <li>
          <code>STATUS_TRANSITION_VIOLATION</code> — an invalid connector status transition
        </li>
        <li>
          <code>UNEXPECTED_START</code> — a StartTransaction without a preceding boot or authorize
        </li>
        <li>
          <code>INVALID_STOP_REASON</code> — a StopTransaction reason outside the OCPP 1.6 spec
        </li>
        <li>
          <code>SUSPICIOUS_SESSION_DURATION</code> — a session ends suspiciously quickly
        </li>
        <li>
          <code>DIAGNOSTICS_FAILURE</code> — a diagnostics upload reports failure
        </li>
        <li>
          <code>FIRMWARE_UPDATE_FAILURE</code> — a firmware update reports failure
        </li>
      </ul>

      <h2>Running Scenarios</h2>
      <pre>
        <code>{`# List all scenarios
ocpp-debugkit scenario list

# Run a specific scenario
ocpp-debugkit scenario run connector-fault`}</code>
      </pre>
      <p>The CLI reports detected vs expected failures and shows a pass/fail result.</p>

      <h2>Synthetic Data</h2>
      <p>
        All scenario data is fully synthetic. No real station identifiers, transaction IDs, idTag
        values, or personal data are used.
      </p>
    </div>
  );
}
