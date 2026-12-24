import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Tears Ltd. — Enterprise IT Hardware & Technology Solutions",
  description:
    "Authorized computing, printing, networking, surveillance, and power hardware in Accra, Ghana. Direct WhatsApp inquiry and corporate procurement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-navy)] antialiased">
        {children}
      </body>
    </html>
  );
}
