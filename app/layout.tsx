import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Michael G. Kelley | Links",
  description:
    "Connect with Michael G. Kelley through LinkedIn, email, or scheduling.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
