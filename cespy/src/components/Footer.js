"use client";

import Link from "next/link";
import Image from "next/image";
import { servicesData } from "@/lib/servicesData";

export default function Footer() {
  return (
    <footer className="cespy-footer-sober">
      <div className="wrap">
        <div className="cespy-footer-grid-sober">
          {/* COLUMNA 1: IDENTIDAD Y AVAL LEGAL */}
          <div>
            <Link href="/" className="cespy-brand" style={{ marginBottom: "16px" }}>
              <div className="cespy-logo-badge">
                <Image
                  src="/images/cespy.webp"
                  alt="Logo CESPY"
                  width={40}
                  height={40}
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div className="cespy-brand-text">
                <span className="cespy-brand-name">CESPY</span>
                <span className="cespy-brand-tagline">Seguridad Privada</span>
              </div>
            </Link>

            <p style={{ fontSize: "14px", lineHeight: "1.7", color: "var(--cespy-text-muted)", margin: "16px 0" }}>
              Corporativo Especializado en Seguridad Privada Yucatán. Más de 6
              años de disciplina, compromiso y certeza legal en custodia y
              vigilancia física en Mérida y la península.
            </p>

            <div className="cespy-footer-meta">
              <div>Registro SSP Yucatán: Autorización Estatal Vigente</div>
              <div>Registro STPS: Padrón Oficial REPSE</div>
            </div>
          </div>

          {/* COLUMNA 2: LÍNEAS DE SERVICIO */}
          <div className="cespy-footer-col">
            <h5>Servicios</h5>
            <ul>
              {servicesData.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/servicios/${svc.slug}`}>{svc.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMNA 3: NAVEGACIÓN Y REDES */}
          <div className="cespy-footer-col">
            <h5>Navegación</h5>
            <ul>
              <li>
                <Link href="/">Inicio</Link>
              </li>
              <li>
                <Link href="/servicios">Portafolio de Servicios</Link>
              </li>
              <li>
                <Link href="/nosotros">Perfil y Cobertura</Link>
              </li>
              <li>
                <Link href="/contacto">Cotizaciones</Link>
              </li>
            </ul>

            <div style={{ marginTop: "20px" }}>
              <h5 style={{ marginBottom: "10px" }}>Redes Oficiales</h5>
              <div style={{ display: "flex", gap: "16px" }}>
                <a
                  href="https://www.facebook.com/share/1GDjJGMUT6/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "13px", color: "var(--cespy-text-light)" }}
                >
                  Facebook →
                </a>
                <a
                  href="https://www.instagram.com/corporativo_cespy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "13px", color: "var(--cespy-text-light)" }}
                >
                  Instagram →
                </a>
              </div>
            </div>
          </div>

          {/* COLUMNA 4: ATENCIÓN DIRECTA */}
          <div className="cespy-footer-col">
            <h5>Contacto Directo</h5>
            <ul>
              <li>
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--cespy-blue-light)",
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Línea Directa y Coordinación
                </span>
                <a
                  href="tel:+529994983427"
                  style={{
                    color: "var(--cespy-white)",
                    fontWeight: 700,
                    fontSize: "16px",
                  }}
                >
                  999 498 3427
                </a>
              </li>

              <li style={{ marginTop: "14px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--cespy-blue-light)",
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Correo Corporativo
                </span>
                <a
                  href="mailto:cespycorporativo@gmail.com"
                  style={{ fontSize: "13.5px" }}
                >
                  cespycorporativo@gmail.com
                </a>
              </li>

              <li style={{ marginTop: "14px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    color: "var(--cespy-blue-light)",
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Dirección
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    color: "var(--cespy-text-muted)",
                    display: "block",
                    lineHeight: "1.4",
                  }}
                >
                  Calle 65 No. 873 por 108 y 110, Los Almendros III Caucel,
                  Mérida Yuc.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* PIE DE PÁGINA SOBRIO */}
        <div className="cespy-footer-bottom-sober">
          <span>
            © {new Date().getFullYear()} CESPY · Corporativo Especializado en
            Seguridad Privada Yucatán.
          </span>
          <span>Mérida, Yucatán, México</span>
        </div>
      </div>
    </footer>
  );
}