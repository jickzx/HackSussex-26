import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gatwick Plane Hunt",
  description: "AR-lite plane spotting game at the gate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}