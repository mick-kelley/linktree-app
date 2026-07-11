import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Michael G. Kelley | Links",
  description:
    "Connect with Michael G. Kelley through LinkedIn, email, or scheduling.",
};

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/michaelgkelley",
    mark: "in",
    external: true,
  },
  {
    label: "michael.g.kelley@outlook.com",
    href: "mailto:michael.g.kelley@outlook.com?subject=Connecting%20with%20Michael%20G.%20Kelley",
    mark: "@",
  },
  {
    label: "mike@aicfo.co",
    href: "mailto:mike@aicfo.co?subject=Connecting%20with%20Michael%20G.%20Kelley",
    mark: "@",
  },
  {
    label: "Schedule a conversation",
    href: "https://calendly.com/aicfo/30min",
    mark: "cal",
    external: true,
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
            className="profile-photo"
            src="/mgk-linkedin.jpg"
            alt="Michael G. Kelley"
          />
        </a>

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
              </span>
            </a>
          ))}
        </nav>

        <p className="footer-note">Direct ways to connect, without the noise.</p>
      </section>
    </main>
  );
}
