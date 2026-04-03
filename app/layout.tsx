import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/themes/theme-provider";

// Premium, geometric sans-serif for headings and general UI text
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Crisp, technical monospace specifically for financial numbers, balances, and IDs
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FinFlow — Premium Finance Dashboard",
  description: "Modern, high-performance finance dashboard for tracking income, expenses, and insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // Added scroll-smooth to the HTML tag for luxurious anchor link navigation
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body 
        className={`
          ${jakarta.variable} 
          ${jetbrainsMono.variable} 
          min-h-screen 
          bg-background 
          text-foreground 
          font-sans 
          antialiased 
          overflow-x-hidden
          selection:bg-primary/20 
          selection:text-primary
        `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}