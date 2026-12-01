import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScholarOS — Your academic workspace",
  description: "A calm, focused workspace for students to plan, learn and grow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
