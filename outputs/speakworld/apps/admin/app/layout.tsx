import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpeakWorld Admin",
  description: "Moderation, analytics, subscriptions, and room management for SpeakWorld."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

