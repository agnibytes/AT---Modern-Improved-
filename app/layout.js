import "./globals.css";
import CursorFollower from "@/components/CursorFollower";
import { Plus_Jakarta_Sans, Space_Grotesk, Inter } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: "--font-plus-jakarta",
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-space-grotesk",
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

export const metadata = {
  title: "Aaditya Tiwari | Portfolio",
  description: "High-end AI startup landing page with smooth animations and premium interactions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${plusJakartaSans.variable} ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="antialiased font-sans selection:bg-purple-500/30">
        <div className="noise-overlay" />
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}
