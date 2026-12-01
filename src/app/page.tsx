interface SummaryItem {
  title: string;
  description: string;
  icon: "device" | "server" | "shield" | "key";
}

interface PermissionCard {
  title: string;
  tag: string;
  usedFor: string;
  safeguard: string;
}

const SUMMARY_ITEMS: SummaryItem[] = [
  {
    title: "Stored on your device",
    description:
      "Your finances, habits, notes, and vault records stay locally on your phone.",
    icon: "device",
  },
  {
    title: "No servers or selling",
    description:
      "We do not operate backend servers that collect, profile, or sell your personal data.",
    icon: "server",
  },
  {
    title: "Zero ads or tracking",
    description:
      "No third-party ad SDKs, no behavioral analytics, and no cross-app tracking.",
    icon: "shield",
  },
  {
    title: "You hold the keys",
    description:
      "Optional Google Drive backups are encrypted on your device with your passphrase.",
    icon: "key",
  },
];

const NAV_LINKS = [
  { href: "#local-data", label: "Local data" },
  { href: "#permissions", label: "Permissions" },
  { href: "#backups", label: "Encrypted backups" },
  { href: "#no-tracking", label: "No tracking" },
  { href: "#deletion", label: "Your control" },
  { href: "#children", label: "Children" },
  { href: "#changes", label: "Updates" },
  { href: "#contact", label: "Contact" },
];

const LOCAL_DATA_ITEMS = [
  "Transactions, budgets, and savings goals",
  "Recurring bills and IOUs",
  "Habits, streaks, and health check-ins",
  "Tasks, notes, and quick snippets",
  "Life admin expiries and encrypted Private Vault",
  "App settings and preferences",
];

const PERMISSION_CARDS: PermissionCard[] = [
  {
    title: "Notification Access (Payment Auto-Logger)",
    tag: "Optional · On-device",
    usedFor:
      "Reads incoming notifications only from the banking and e-wallet apps you select in Settings so transactions can be logged quickly.",
    safeguard:
      "All parsing runs 100% offline. OTPs and verification codes are automatically ignored and redacted, and notification contents never leave your device.",
  },
  {
    title: "Camera & Photos (Receipt & QR Scanner)",
    tag: "Optional · On-device",
    usedFor:
      "Scans receipts with local text recognition (OCR) to extract amounts and merchant names, and reads QR codes locally.",
    safeguard:
      "Receipt images and camera frames are processed on your device and are never uploaded to external servers.",
  },
  {
    title: "Biometric / Device Lock (App Lock & Private Vault)",
    tag: "Optional · On-device",
    usedFor:
      "Protects access to the app and your Private Vault using fingerprint, face unlock, or your device PIN.",
    safeguard:
      "Handled entirely by Android’s system authentication prompt. Kanso never receives, accesses, or stores your biometric data.",
  },
  {
    title: "Notifications (Local Reminders)",
    tag: "Optional · On-device",
    usedFor:
      "Sends daily habit check-ins, upcoming bill alerts, and document expiry reminders.",
    safeguard:
      "Scheduled locally on your phone via Android WorkManager—no remote push servers or device tokens are used.",
  },
];

function SummaryIcon({ kind }: { kind: SummaryItem["icon"] }) {
  switch (kind) {
    case "device":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <line x1="10.5" y1="18" x2="13.5" y2="18" />
        </svg>
      );
    case "server":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <line x1="3" y1="3" x2="21" y2="21" />
        </svg>
      );
    case "shield":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 3v5.5c0 4.5-3 8.3-7 9.5-4-1.2-7-5-7-9.5V6l7-3z" />
          <path d="M9.5 12.2l1.8 1.8 3.4-3.6" />
        </svg>
      );
    case "key":
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8.5" cy="14" r="3.5" />
          <path d="M11.3 11.7L19 4m0 0h-3.5M19 4v3.5" />
        </svg>
      );
  }
}

export default function PrivacyPolicyPage() {
  return (
    <main className="container">
      <article className="card">
        <header className="policy-header">
          <div className="brand-row">
            <span className="brand-name">Kanso</span>
            <span className="badge">com.kanso.money.life</span>
          </div>
          <h1>Privacy Policy</h1>
          <p className="subtitle">
            Your data stays on your device. No servers, no ads, no tracking.
          </p>
          <p className="meta">
            Effective &amp; last updated: December 1, 2026
          </p>
        </header>

        <section className="tldr-section" aria-label="Privacy at a glance">
          <div className="tldr-grid">
            {SUMMARY_ITEMS.map((item) => (
              <div key={item.title} className="tldr-card">
                <span className="tldr-icon">
                  <SummaryIcon kind={item.icon} />
                </span>
                <div>
                  <p className="tldr-title">{item.title}</p>
                  <p className="tldr-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <nav className="toc" aria-label="On this page">
          <span className="toc-label">Jump to</span>
          <div className="toc-links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="toc-link">
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <section id="local-data" className="policy-section">
          <div className="section-heading">
            <span className="section-num">01</span>
            <h2>Data Stored on Your Device</h2>
          </div>
          <p className="lead">
            Kanso is built offline-first. Everything you create stays in your
            device&rsquo;s local database and preferences storage—we never see
            or have access to it.
          </p>
          <ul className="pill-list">
            {LOCAL_DATA_ITEMS.map((item) => (
              <li key={item} className="pill-item">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="permissions" className="policy-section">
          <div className="section-heading">
            <span className="section-num">02</span>
            <h2>Optional Permissions &amp; Features</h2>
          </div>
          <p className="lead">
            Kanso only asks for permissions when you choose to enable an
            optional feature. Every feature below processes your data strictly
            on your device.
          </p>
          <div className="permission-list">
            {PERMISSION_CARDS.map((card) => (
              <div key={card.title} className="permission-card">
                <div className="permission-top">
                  <h3>{card.title}</h3>
                  <span className="tag">{card.tag}</span>
                </div>
                <p className="permission-row">
                  <span className="row-label">Why it&rsquo;s used:</span>{" "}
                  {card.usedFor}
                </p>
                <p className="safeguard">
                  <span className="row-label">Privacy safeguard:</span>{" "}
                  {card.safeguard}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="backups" className="policy-section">
          <div className="section-heading">
            <span className="section-num">03</span>
            <h2>Optional Encrypted Backups (Google Drive)</h2>
          </div>
          <p className="lead">
            If you want to back up or sync across devices, you can optionally
            connect your own Google Drive account.
          </p>
          <ul className="check-list">
            <li>
              <strong>Encrypted before upload:</strong> Backups are encrypted on
              your device using your sync passphrase before anything leaves your
              phone.
            </li>
            <li>
              <strong>Stored in your private app folder:</strong> Files are
              saved only to your personal Google Drive app data folder (
              <code>drive.appdata</code>), hidden from your main Drive files.
            </li>
            <li>
              <strong>Zero-knowledge access:</strong> We cannot read your
              backups or recover your passphrase, and you can disconnect Google
              Drive or delete your backup anytime.
            </li>
          </ul>
        </section>

        <section id="no-tracking" className="policy-section">
          <div className="section-heading">
            <span className="section-num">04</span>
            <h2>No Ads, No Analytics, No Tracking</h2>
          </div>
          <p className="lead">
            Kanso is designed to stay out of your way and never monetizes your
            activity.
          </p>
          <ul className="check-list">
            <li>No third-party advertising SDKs.</li>
            <li>No behavioral analytics or telemetry collection.</li>
            <li>No cross-app tracking or user profiling.</li>
          </ul>
        </section>

        <section id="deletion" className="policy-section">
          <div className="section-heading">
            <span className="section-num">05</span>
            <h2>Data Retention &amp; Deletion</h2>
          </div>
          <p className="lead">
            Because your records live on your device, you stay in full control
            of when and how they are deleted.
          </p>
          <ul className="check-list">
            <li>
              <strong>Individual items:</strong> Delete any transaction, note,
              habit, or vault entry directly inside Kanso.
            </li>
            <li>
              <strong>Notification log:</strong> Clear the 24-hour notification
              alert log anytime in Settings.
            </li>
            <li>
              <strong>Cloud backups:</strong> Disconnect Google Drive or remove
              your encrypted backup from Backup &amp; Settings.
            </li>
            <li>
              <strong>Everything at once:</strong> Clear app storage in Android
              Settings or uninstall Kanso to permanently remove all local data.
            </li>
          </ul>
        </section>

        <section id="children" className="policy-section">
          <div className="section-heading">
            <span className="section-num">06</span>
            <h2>Children&rsquo;s Privacy</h2>
          </div>
          <p>
            Kanso is not directed to children under 13, and we do not knowingly
            collect personal information from children.
          </p>
        </section>

        <section id="changes" className="policy-section">
          <div className="section-heading">
            <span className="section-num">07</span>
            <h2>Changes to This Policy</h2>
          </div>
          <p>
            We may update this Privacy Policy from time to time. Any updates
            will be posted on this page with an updated effective date.
          </p>
        </section>

        <section id="contact" className="policy-section">
          <div className="section-heading">
            <span className="section-num">08</span>
            <h2>Contact Us</h2>
          </div>
          <div className="contact-box">
            <p>
              Questions about how Kanso handles your privacy? Reach out or open
              an issue on GitHub.
            </p>
            <a
              className="contact-button"
              href="https://github.com/rifkymaulana/Kanso/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Kanso on GitHub
            </a>
          </div>
        </section>

        <footer>
          <span>Kanso · Offline-first personal finance &amp; life admin</span>
          <span>
            Package ID: <code>com.kanso.money.life</code>
          </span>
        </footer>
      </article>
    </main>
  );
}
