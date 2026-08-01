// src/app/layout.tsx
import type { Metadata } from "next";
import Navbar from "@/components/navbar"; 
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahsan Habib — AI Engineer & Automation Specialist",
  description: "Portfolio of Ahsan Habib, specializing in Artificial Intelligence engineering, autonomous automation workflows, and high-performance web systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="bg-[#FAF8F5] text-[#1E293B] font-sans antialiased selection:bg-[#A16207]/20 selection:text-[#1E293B] overflow-x-hidden">
        <Navbar />
        {children}
      </body>
    </html>
  );
}