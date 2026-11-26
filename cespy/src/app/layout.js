import "bootstrap/dist/css/bootstrap.min.css";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import WhatsAppButton from "@/components/WhatsAppButton";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "CESPY | Seguridad Privada en Mérida y Yucatán",
    template: "%s | CESPY Seguridad Privada",
  },
  description:
    "Corporativo Especializado en Seguridad Privada Yucatán. Guardias certificados SSP, vigilancia intramuros, seguridad residencial, escoltas ejecutivos y limpieza empresarial con REPSE.",
  keywords: [
    "CESPY",
    "CESPY Seguridad Privada",
    "seguridad privada en Merida",
    "guardias de seguridad Merida",
    "vigilancia privada Yucatan",
    "seguridad residencial privada",
    "seguridad corporativa Merida",
    "limpieza empresarial REPSE",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${outfit.variable} ${plusJakartaSans.variable}`}>
        <SplashScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <BootstrapClient />
      </body>
    </html>
  );
}