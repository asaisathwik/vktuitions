import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import HeroSection from "./components/herosection";
import ServicesSection from "./components/servicesection";
import AboutSection from "./components/aboutsection";
import ContactSection from "./components/contactform";
import Footer from "./components/footer";
import AuthModal from "./login/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "VK Tuitions",
  description: "Your go-to platform for quality education and personalized learning experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
        <Footer />

        <AuthModal />
      </body>
    </html>
  );
}
