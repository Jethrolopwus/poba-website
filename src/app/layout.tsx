import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://poba.org.ng"),
  title: "POBA | Pankshin Old Boys Association - Government College Pankshin",
  description:
    "Official portal of the Pankshin Old Boys Association (POBA). Motto: 'Knowledge is Light'. Uniting alumni, supporting Government College Pankshin, and driving educational and infrastructural excellence in Plateau State, Nigeria.",
  keywords: [
    "POBA",
    "Pankshin Old Boys Association",
    "Government College Pankshin",
    "Old Boys",
    "Alumni",
    "Plateau State",
    "Knowledge is Light",
    "Tersoo Aga",
    "Rambon James Nimkwam",
    "Japheth Mafeng Pam"
  ],
  icons: {
    icon: "/poba-logo.jpg",
    apple: "/poba-logo.jpg",
  },
  openGraph: {
    title: "Pankshin Old Boys Association (POBA)",
    description: "Official portal of Government College Pankshin alumni. Motto: 'Knowledge is Light'.",
    url: "https://poba.org.ng",
    siteName: "POBA",
    images: [
      {
        url: "/poba-logo.jpg",
        width: 800,
        height: 800,
        alt: "POBA Logo",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
