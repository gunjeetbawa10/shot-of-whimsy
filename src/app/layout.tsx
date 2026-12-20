import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shot of Whimsy Photography | Storytelling Portraits & Weddings — Austin, TX",
  description:
    "Tina Russell — 127 glowing reviews in Austin, Texas. Storytelling wedding, maternity, newborn, family, and bridal portraiture.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Fraunces:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-[#C46542] selection:text-[#FAF6F0]">{children}</body>
    </html>
  );
}
