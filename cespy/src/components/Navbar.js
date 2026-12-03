"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const isActive = (path) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="cespy-header">
      <div className="wrap cespy-nav-container">
        {/* LOGO & BRAND */}
        <Link href="/" className="cespy-brand" onClick={closeMobileMenu}>
          <div className="cespy-logo-badge">
            <Image
              src="/images/cespy.webp"
              alt="CESPY Seguridad Privada"
              width={44}
              height={44}
              priority
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className="cespy-brand-text">
            <span className="cespy-brand-name">CESPY</span>
            <span className="cespy-brand-tagline">Seguridad Privada</span>
          </div>
        </Link>

        {/* NAVEGACIÓN PRINCIPAL DESKTOP */}
        <nav className="cespy-nav-links">
          <Link
            href="/"
            className={`cespy-nav-item ${isActive("/") ? "active" : ""}`}
          >
            Inicio
          </Link>
          <Link
            href="/servicios"
            className={`cespy-nav-item ${isActive("/servicios") ? "active" : ""}`}
          >
            Servicios
          </Link>
          <Link
            href="/nosotros"
            className={`cespy-nav-item ${isActive("/nosotros") ? "active" : ""}`}
          >
            Nosotros
          </Link>
          <Link
            href="/contacto"
            className={`cespy-nav-item ${isActive("/contacto") ? "active" : ""}`}
          >
            Contacto
          </Link>
        </nav>

        {/* ACCIONES DIRECTAS */}
        <div className="cespy-nav-actions">
          <a
            href="tel:+529994983427"
            className="cespy-nav-phone d-none d-lg-inline-flex"
            title="Atención Telefónica CESPY"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>999 498 3427</span>
          </a>

          <Link href="/contacto" className="cespy-btn-primary">
            Cotizar Servicio
          </Link>

          {/* BOTÓN MÓVIL */}
          <button
            className="cespy-mobile-toggle d-lg-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MENÚ MÓVIL DESPLEGABLE */}
      {mobileMenuOpen && (
        <div className="cespy-mobile-dropdown d-lg-none">
          <Link
            href="/"
            className={`cespy-mobile-item ${isActive("/") ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Inicio
          </Link>
          <Link
            href="/servicios"
            className={`cespy-mobile-item ${isActive("/servicios") ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Servicios
          </Link>
          <Link
            href="/nosotros"
            className={`cespy-mobile-item ${isActive("/nosotros") ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Nosotros
          </Link>
          <Link
            href="/contacto"
            className={`cespy-mobile-item ${isActive("/contacto") ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Contacto
          </Link>
          <div style={{ paddingTop: "12px" }}>
            <Link
              href="/contacto"
              className="cespy-btn-primary w-100"
              onClick={closeMobileMenu}
            >
              Cotizar Servicio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
