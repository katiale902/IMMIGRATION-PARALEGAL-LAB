import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Immigration Paralegal Lab",
  description: "Responsive web app for immigration law training on iPad and desktop browsers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
