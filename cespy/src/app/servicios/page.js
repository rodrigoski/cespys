import Link from "next/link";
import Image from "next/image";
import { servicesData } from "@/lib/servicesData";

export const metadata = {
  title: "Servicios de Seguridad Privada y Vigilancia en Yucatán | CESPY",
  description:
    "Soluciones profesionales de seguridad privada para empresas, privadas residenciales y comercios en Mérida y Yucatán. Guardias certificados SSP, vigilancia intramuros y limpieza con REPSE.",
};

export default function ServiciosPage() {
  return (
    <>
      {/* 1. HERO SOBRIO DE SERVICIOS */}
      <section className="cespy-internal-hero">
        <div className="wrap">
          <nav className="cespy-breadcrumb-sober">
            <Link href="/">Inicio</Link>
            <span className="sep">/</span>
            <span className="current">Servicios</span>
          </nav>

          <span className="cespy-sub-caption">
            Portafolio Especializado de Protección
          </span>

          <h1 className="cespy-internal-title">
            Servicios Diseñados para su Tranquilidad
          </h1>

          <p className="cespy-internal-lead">
            Protegemos instalaciones corporativas, comunidades residenciales,
            parques industriales y comercios en Mérida y la península de
            Yucatán mediante esquemas a la medida, personal avalado por la SSP y
            supervisión continua las 24 horas.
          </p>
        </div>
      </section>

      {/* 2. REGISTROS CON SEPARADORES FINOS */}
      <div className="cespy-cert-bar">
        <div className="wrap">
          <div className="cespy-cert-grid">
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Personal Calificado</span>
              <span className="cespy-cert-val">Guardias Acreditados ante SSP Yucatán con Capacitación Continua</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Supervisión Móvil</span>
              <span className="cespy-cert-val">Patrullas Operativas y Control de Bitácoras las 24 Horas</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Certeza Fiscal</span>
              <span className="cespy-cert-val">Registro REPSE STPS para Deducibilidad del 100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CATÁLOGO RECTANGULAR ESTILO ARES */}
      <section className="cespy-section">
        <div className="wrap">
          <div className="cespy-section-header-sober centered">
            <span className="cespy-sub-caption">Especialidades Operativas</span>
            <h2>Nuestras Líneas de Servicio</h2>
            <p>
              Diseñamos cada esquema de seguridad considerando las características
              y vulnerabilidades de su entorno. Conozca cada servicio a detalle o
              solicite una evaluación técnica sin compromiso.
            </p>
          </div>

          <div className="cespy-services-grid">
            {servicesData.map((svc) => (
              <div key={svc.slug} className="cespy-service-card-rect">
                <div className="cespy-service-card-image">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="cespy-service-card-body">
                  <span className="cespy-service-card-tag">{svc.tag}</span>
                  <h3>{svc.title}</h3>
                  <p>{svc.summary}</p>

                  <div className="cespy-service-card-divider">
                    <Link
                      href={`/servicios/${svc.slug}`}
                      className="cespy-service-card-link"
                    >
                      Detalles del Servicio →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. METODOLOGÍA (CÓMO TRABAJAMOS) CON SEPARADORES FINOS */}
      <section className="cespy-section cespy-section-dark">
        <div className="wrap">
          <div className="cespy-section-header-sober">
            <span className="cespy-sub-caption">Metodología Operativa</span>
            <h2>Proceso de Implementación en 3 Etapas</h2>
            <p>
              Garantizamos una transición ordenada y segura hacia nuestro esquema
              de custodia desde el primer día.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div
                style={{
                  backgroundColor: "var(--cespy-surface)",
                  border: "1px solid var(--cespy-border)",
                  borderTop: "3px solid var(--cespy-blue)",
                  padding: "32px",
                  height: "100%",
                }}
              >
                <span className="cespy-sub-caption">Fase 01</span>
                <h3 style={{ fontSize: "20px", marginBottom: "12px", color: "var(--cespy-white)" }}>
                  Diagnóstico y Vulnerabilidades
                </h3>
                <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", lineHeight: "1.65" }}>
                  Inspección física del predio para identificar puntos ciegos,
                  flujos de acceso peatonal/vehicular y requerimientos de
                  equipamiento.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div
                style={{
                  backgroundColor: "var(--cespy-surface)",
                  border: "1px solid var(--cespy-border)",
                  borderTop: "3px solid var(--cespy-blue)",
                  padding: "32px",
                  height: "100%",
                }}
              >
                <span className="cespy-sub-caption">Fase 02</span>
                <h3 style={{ fontSize: "20px", marginBottom: "12px", color: "var(--cespy-white)" }}>
                  Diseño de Consignas y Selección
                </h3>
                <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", lineHeight: "1.65" }}>
                  Redacción del manual de consignas específicas y asignación de
                  elementos evaluados con el perfil idóneo para su instalación.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div
                style={{
                  backgroundColor: "var(--cespy-surface)",
                  border: "1px solid var(--cespy-border)",
                  borderTop: "3px solid var(--cespy-blue)",
                  padding: "32px",
                  height: "100%",
                }}
              >
                <span className="cespy-sub-caption">Fase 03</span>
                <h3 style={{ fontSize: "20px", marginBottom: "12px", color: "var(--cespy-white)" }}>
                  Despliegue y Supervisión 24/7
                </h3>
                <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", lineHeight: "1.65" }}>
                  Puesta en marcha del servicio con supervisión presencial en
                  turnos diurnos y nocturnos, además de reportes periódicos de
                  novedades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA FINAL SOBRIO */}
      <section className="cespy-cta-sober">
        <div className="wrap">
          <span className="cespy-sub-caption">Asesoría Profesional</span>
          <h2>Diseñemos una Estrategia a la Medida de su Empresa</h2>
          <p>
            Tenemos el mejor costo-beneficio de operación en seguridad.
            Contáctenos para cotizar su requerimiento específico.
          </p>
          <div className="cespy-cta-buttons-sober">
            <Link href="/contacto" className="cespy-btn-primary">
              Solicitar Cotización
            </Link>
            <a href="tel:+529994983427" className="cespy-btn-ghost">
              Llamar Directamente: 999 498 3427
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
