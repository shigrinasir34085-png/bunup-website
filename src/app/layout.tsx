import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const sauceTomato = localFont({
  src: "./fonts/SauceTomato.otf",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BUNUP — Stack It. Flame It. Bunup.",
  description:
    "Bold Buns, Fire-Kissed Steaks & Ice-Cold Sips. An interactive culinary showcase by Bunup.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${sauceTomato.variable} scroll-smooth`}
    >
      <body className="bg-[#141815] font-sans text-[#1A1F1B] antialiased selection:bg-[#F7E9A0] selection:text-[#141815]">
        {children}
      </body>
    </html>
  );
}
