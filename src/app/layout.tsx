import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KANAKVERSE — A Universe of Her Own",
  description: "An interactive, award-winning digital universe crafted for Kanak Tiwari. 100 little reasons. Seven stars. Infinite memories.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Cinzel:wght@400..800&family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#100D1D] text-[#F8F1E9] antialiased overflow-x-hidden selection:bg-[#9A78D5] selection:text-[#100D1D]">
        {children}
      </body>
    </html>
  );
}
