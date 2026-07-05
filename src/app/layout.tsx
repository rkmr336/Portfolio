import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Rohit Kumar — Full Stack Developer",
  description:
    "Portfolio of Rohit Kumar — Full Stack Developer & AI/ML Engineer. Building innovative web applications, hackathon projects, and more.",
  keywords:
    "Rohit Kumar, Full Stack Developer, AI ML Engineer, React, Next.js, Node.js, portfolio, India, Kanpur",
  authors: [{ name: "Rohit Kumar" }],
  openGraph: {
    title: "Rohit Kumar — Full Stack Developer",
    description:
      "Full Stack Developer building real-world solutions.",
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head />
      <body className="min-h-screen flex flex-col transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
          storageKey="theme"
        >
          <Navbar />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
