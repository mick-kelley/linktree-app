import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Michael G. Kelley | Links",
  description:
    "Connect with Michael G. Kelley through LinkedIn, email, or scheduling.",
};

const links = [
  {
    label: "LinkedIn",
    detail: "Professional profile",
    href: "https://www.linkedin.com/in/michaelgkelley",
    mark: "in",
    external: true,
  },
  {
    label: "michael.g.kelley@outlook.com",
    detail: "Personal email",
    href: "mailto:michael.g.kelley@outlook.com?subject=Connecting%20with%20Michael%20G.%20Kelley",
    mark: "@",
  },
  {
    label: "mike@aicfo.co",
    detail: "AI CFO email",
    href: "mailto:mike@aicfo.co?subject=Connecting%20with%20Michael%20G.%20Kelley",
    mark: "@",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="link-tree" aria-labelledby="page-title">
        <div className="identity-mark" aria-hidden="true">
          MK
        </div>

        <p className="eyebrow">Calm, grounded wisdom</p>
        <h1 id="page-title">Michael G. Kelley</h1>
        <p className="intro">
          Practical perspective for thoughtful work, clearer decisions, and
          conversations that stay steady.
        </p>

        <nav className="links" aria-label="Primary links">
          {links.map((link) => (
            <a
              className="link-card"
              href={link.href}
              key={link.href}
              rel={link.external ? "noopener noreferrer" : undefined}
              target={link.external ? "_blank" : undefined}
            >
              <span className="link-mark" aria-hidden="true">
                {link.mark}
              </span>
              <span className="link-copy">
                <span className="link-label">{link.label}</span>
                <span className="link-detail">{link.detail}</span>
              </span>
            </a>
          ))}

          <div
            className="link-card link-card-disabled"
            role="link"
            aria-disabled="true"
            aria-label="Calendly scheduling link coming soon"
          >
            <span className="link-mark" aria-hidden="true">
              cal
            </span>
            <span className="link-copy">
              <span className="link-label">Schedule a conversation</span>
              <span className="link-detail">Calendly link coming soon</span>
            </span>
          </div>
        </nav>

        <p className="footer-note">Direct ways to connect, without the noise.</p>
      </section>
    </main>
  );
}
