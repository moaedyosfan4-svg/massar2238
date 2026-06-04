import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Header from "./components/Header"
import { AppProvider } from "@/app/context/context";
 import logo from "./Imag/iconHead.png"
const geistSans = Geist({
  
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
 
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "منصة مسار",
  description: "منصة للتعلم والتأهيل المهني",
  icons: {
    icon: logo.src,
  }, 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}> 
      <body className="min-h-full flex flex-col">
         <AppProvider>
        <Header/>
          {children}
        <Footer />
         </AppProvider>
      </body>
    </html>
  );
}