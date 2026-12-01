export default function PrivacyPolicyPage() {
  return (
    <main className="container">
      <article className="card">
        <span className="badge">Kanso · com.kanso.money.life</span>
        <h1>Privacy Policy</h1>
        <p className="meta">
          Effective date: December 1, 2026 · Last updated: December 1, 2026
        </p>

        <p>
          Kanso (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the app&rdquo;)
          is an offline-first personal finance, habit tracking, and life
          administration application. Your privacy is fundamental to how Kanso
          is built: your data stays on your device, and we do not operate
          backend servers that collect, sell, or profile your personal
          information.
        </p>

        <h2>1. Data Stored on Your Device</h2>
        <p>
          All records you create in Kanso—including transactions, budgets,
          savings goals, bills, IOUs, habits, tasks, notes, and preferences—are
          stored locally on your device using Android&rsquo;s local database and
          preferences storage. We do not have access to this data.
        </p>

        <h2>2. Optional Permissions &amp; Features</h2>
        <ul>
          <li>
            <strong>Notification Access (Payment Auto-Logger):</strong> If you
            explicitly enable the Payment Auto-Logger, Kanso reads incoming
            notifications from the banking and e-wallet apps you choose in
            Settings. All parsing happens 100% offline on your device. OTPs and
            verification codes are automatically ignored and redacted, and
            notification contents are never transmitted to any external server.
          </li>
          <li>
            <strong>Camera &amp; Photos (Receipt Scanner):</strong> If you use
            the receipt scanner, images are processed on-device using local
            text recognition (OCR) to extract transaction amounts and merchant
            names. Receipt images are not uploaded to our servers.
          </li>
          <li>
            <strong>Biometric / Device Lock:</strong> If you enable App Lock,
            authentication is handled by Android&rsquo;s system biometric/device
            credential prompt. Kanso never receives or stores your biometric
            data.
          </li>
        </ul>

        <h2>3. Optional Google Drive Encrypted Backup</h2>
        <p>
          You may optionally connect your own Google Drive account to back up
          and restore your Kanso data. Backups are encrypted on your device
          using your passphrase before being uploaded to your personal Google
          Drive app data folder. We cannot read your backups or recover your
          passphrase. You can disconnect Google Drive or delete your backup at
          any time.
        </p>

        <h2>4. No Ads, No Analytics, No Tracking</h2>
        <p>
          Kanso contains no third-party advertising SDKs, no behavioral
          analytics, and no cross-app tracking.
        </p>

        <h2>5. Data Retention &amp; Deletion</h2>
        <p>
          Because your data is stored locally on your device, you have full
          control over it. You can delete individual entries, clear the 24-hour
          notification alert log in Settings, or delete all app data by
          uninstalling Kanso or clearing app storage in Android Settings.
        </p>

        <h2>6. Children&rsquo;s Privacy</h2>
        <p>
          Kanso is not directed to children under 13, and we do not knowingly
          collect personal information from children.
        </p>

        <h2>7. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any updates will
          be posted on this page with an updated effective date.
        </p>

        <h2>8. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, you can reach us
          via the{" "}
          <a
            href="https://github.com/rifkymaulana/Kanso/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kanso GitHub repository
          </a>
          .
        </p>

        <footer>
          Kanso · Package ID: <code>com.kanso.money.life</code>
        </footer>
      </article>
    </main>
  );
}
