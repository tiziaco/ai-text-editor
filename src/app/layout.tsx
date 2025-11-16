import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/styles/globals.css";

const InterFont = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

export const metadata: Metadata = {
  title: "AI Text Editor",
  description: "Next generation text editor powered by AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${InterFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
