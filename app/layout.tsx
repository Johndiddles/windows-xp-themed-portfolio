import type { Metadata } from "next";
import { Kode_Mono, Lato } from "next/font/google";
import "./globals.css";

const firaCode = Lato({
  variable: "--font-secondary",
  // subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

const kodeMono = Kode_Mono({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "John Adepelumi",
  description: "Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${firaCode.variable} ${kodeMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
