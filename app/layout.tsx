import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { LocaleProvider } from "@/lib/locale-context";
import { PixelCursor } from "@/components/pixel-cursor";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrefelipebarros.com"),

  title: "André Felipe | Full Stack Developer",

  description:
    "Full Stack Developer focused on Java, Spring Boot, and Angular, with experience building web applications, REST APIs, and process automations using Python, AWS, and Docker.",

  openGraph: {
    type: "website",
    url: "https://andrefelipebarros.com/",
    siteName: "André Felipe | Portfolio",
    title: "André Felipe | Full Stack Developer",
    description:
      "Full Stack Developer focused on Java, Spring Boot, and Angular, with experience building web applications, REST APIs, and process automations using Python, AWS, and Docker.",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "André Felipe | Full Stack Developer",
    description:
      "Full Stack Developer focused on Java, Spring Boot, and Angular, with experience building web applications, REST APIs, and process automations using Python, AWS, and Docker.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0eb" },
    { media: "(prefers-color-scheme: dark)", color: "#111010" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LocaleProvider>{children}</LocaleProvider>
          <PixelCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
