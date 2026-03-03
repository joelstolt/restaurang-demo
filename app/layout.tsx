import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Wok House - Asiatisk restaurang i Hässleholm",
  description: "Den bästa asiatiska upplevelsen i Hässleholm sedan 2008. Lunchbuffé, mongolisk buffé och sushi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className="bg-neutral-950 text-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}