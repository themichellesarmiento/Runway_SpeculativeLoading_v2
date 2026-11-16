import type { Metadata } from "next";
import { Hanken_Grotesk, Anton } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/Header";
import { PerfModeProvider } from "@/context/PerformanceContext";
import PerfOverlay from "@/components/Performance/PerformanceOverlay";
import { CartProvider } from "@/context/CartContext";

const hankenGrotesk = Hanken_Grotesk({
  variable: '--font-hanken-grotesk',
  subsets: ["latin"],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  display: "swap",
});

const anton = Anton({
  variable: '--font-anton',
  weight: ['400',],
});

export const metadata: Metadata = {
  title: "Runway",
  description: "Speculative Loading / Optimistic UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior='smooth'
      className={`${hankenGrotesk.variable} ${anton.variable} h-full antialiased font-sans`}>
      <body className="min-h-full flex flex-col">
        <PerfModeProvider>
          <CartProvider>
            <Header />
            <main className="w-full mx-auto px-6 py-4">
              {children}
            </main>
            <PerfOverlay />
          </CartProvider>
        </PerfModeProvider>
      </body>
    </html>
  );
}
