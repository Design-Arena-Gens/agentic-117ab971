import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shop Inventory & Sales Management",
  description: "Complete inventory and sales management system for your shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">{children}</body>
    </html>
  );
}
