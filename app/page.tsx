import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Michael G. Kelley | Links",
  description:
    "Connect with Michael G. Kelley through LinkedIn, email, or scheduling.",
};

const links = [
  {
    label: "LinkedIn",
    detail: "linkedin.com/in/michaelgkelley",
    href: "https://www.linkedin.com/in/michaelgkelley",
    mark: "in",
    external: true,
  },
  {
    label: "Schedule a conversation",
    detail: "30 min - Calendly",
    href: "https://calendly.com/aicfo/30min",
    mark: "cal",
    external: true,
  },
  {
    label: "mike@aicfo.co",
    detail: "Work",
    href: "mailto:mike@aicfo.co?subject=Connecting%20with%20Michael%20G.%20Kelley",
    mark: "@",
  },
  {
    label: "michael.g.kelley@outlook.com",
    detail: "Personal",
    href: "mailto:michael.g.kelley@outlook.com?subject=Connecting%20with%20Michael%20G.%20Kelley",
    mark: "@",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="link-tree" aria-labelledby="page-title">
        <a
          className="profile-link"
          href="https://www.linkedin.com/in/michaelgkelley"
          rel="noopener noreferrer"
          target="_blank"
          aria-label="Open Michael G. Kelley on LinkedIn"
        >
          <img
            className="profile-mark"
            src="/mgk-monogram.png"
            alt="Michael G. Kelley monogram"
          />
        </a>

        <h1 id="page-title">Michael G. Kelley</h1>
        <p className="intro">A few direct ways to get in touch.</p>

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
                <span className="link-meta">{link.detail}</span>
              </span>
              <span className="link-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="footer-note">{"\u00a9 2026 Michael G. Kelley"}</p>
      </section>
    </main>
  );
}
