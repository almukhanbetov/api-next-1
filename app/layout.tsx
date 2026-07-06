import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "People API",
  description: "Next.js API + PostgreSQL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}