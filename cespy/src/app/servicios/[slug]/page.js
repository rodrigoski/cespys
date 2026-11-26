import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { servicesData } from "@/lib/servicesData";

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Servicio no encontrado | CESPY Seguridad Privada",
    };
  }

  return {
    title: `${service.title} en Yucatán | CESPY`,
    description: service.summary,
  };
}

export default async function ServicioDetallePage({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/* 1. ENCABEZADO SOBRIO DEL SERVICIO */}
      <section className="cespy-internal-hero">
        <div className="wrap">
          <nav className="cespy-breadcrumb-sober">
            <Link href="/">Inicio</Link>
            <span className="sep">/</span>
            <Link href="/servicios">Servicios</Link>
            <span className="sep">/</span>
            <span className="current">{service.title}</span>
          </nav>

          <span className="cespy-sub-caption">{service.tag}</span>

          <h1 className="cespy-internal-title">
            {service.title}
          </h1>

          <p className="cespy-internal-lead">{service.subtitle}</p>
        </div>
      </section>

      {/* 2. REGISTROS CON SEPARADORES FINOS */}
      <div className="cespy-cert-bar">
        <div className="wrap">
          <div className="cespy-cert-grid">
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Certificación Oficial</span>
              <span className="cespy-cert-val">Personal Evaluado y Avalado por la SSP Yucatán</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Certeza Fiscal</span>
              <span className="cespy-cert-val">Registro REPSE STPS con Deducibilidad Total</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Disponibilidad Operativa</span>
              <span className="cespy-cert-val">Turnos de 12 y 24 Horas con Supervisión Permanente</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CONTENIDO PRINCIPAL Y COTIZADOR LATERAL */}
      <section className="cespy-section">
        <div className="wrap">
          <div className="row g-5">
            {/* COLUMNA IZQUIERDA: DETALLES Y PROTOCOLOS */}
            <div className="col-lg-8">
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  overflow: "hidden",
                  border: "1px solid var(--cespy-border)",
                  marginBottom: "36px",
                  backgroundColor: "#000",
                }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>

              <span className="cespy-sub-caption">Alcance del Servicio</span>
              <h2 style={{ fontSize: "28px", color: "var(--cespy-white)", marginBottom: "20px" }}>
                Protocolos y Especificaciones Técnicas
              </h2>

              <div style={{ color: "var(--cespy-text-light)", fontSize: "16px", lineHeight: "1.8", marginBottom: "36px" }}>
                {service.description.map((paragraph, idx) => (
                  <p key={idx} style={{ marginBottom: "16px" }}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* GRID DE CARACTERÍSTICAS TÉCNICAS */}
              <div className="row g-3 mb-5">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="col-md-6">
                    <div
                      style={{
                        backgroundColor: "var(--cespy-surface)",
                        border: "1px solid var(--cespy-border)",
                        padding: "24px",
                        height: "100%",
                      }}
                    >
                      <h4 style={{ fontSize: "16px", color: "var(--cespy-white)", marginBottom: "8px" }}>
                        {feat.title}
                      </h4>
                      <p style={{ color: "var(--cespy-text-muted)", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* EQUIPAMIENTO ASIGNADO */}
              {service.equipment && (
                <div style={{ marginBottom: "40px" }}>
                  <span className="cespy-sub-caption">Dotación Operativa</span>
                  <h3 style={{ fontSize: "22px", color: "var(--cespy-white)", marginBottom: "16px" }}>
                    Equipamiento y Consignas Asignadas
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    {service.equipment.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px 0",
                          borderBottom: "1px solid var(--cespy-border)",
                          fontSize: "14.5px",
                          color: "var(--cespy-text-light)",
                        }}
                      >
                        <span style={{ color: "var(--cespy-blue-light)", fontSize: "16px", fontWeight: 700 }}>
                          —
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTORES PROTEGIDOS */}
              <div>
                <span className="cespy-sub-caption">Aplicación</span>
                <h3 style={{ fontSize: "20px", color: "var(--cespy-white)", marginBottom: "16px" }}>
                  Sectores de Mayor Requerimiento
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {service.sectors.map((sec, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: "var(--cespy-surface)",
                        border: "1px solid var(--cespy-border)",
                        padding: "8px 16px",
                        fontSize: "13px",
                        color: "var(--cespy-text-light)",
                      }}
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMNA DERECHA: TARJETA DE COTIZACIÓN SOBRIA */}
            <div className="col-lg-4">
              <div
                style={{
                  backgroundColor: "var(--cespy-surface)",
                  border: "1px solid var(--cespy-border)",
                  borderTop: "3px solid var(--cespy-blue)",
                  padding: "32px",
                  position: "sticky",
                  top: "100px",
                }}
              >
                <span className="cespy-sub-caption">Cotización Inmediata</span>
                <h3 style={{ fontSize: "22px", color: "var(--cespy-white)", margin: "8px 0 12px" }}>
                  Solicite una Propuesta para este Servicio
                </h3>
                <p style={{ color: "var(--cespy-text-muted)", fontSize: "14px", lineHeight: "1.6", marginBottom: "24px" }}>
                  Analizamos el número de elementos, turnos y consignas
                  necesarias para emitir un presupuesto formal sin compromiso.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <Link
                    href={`/contacto?servicio=${service.slug}`}
                    className="cespy-btn-primary w-100"
                  >
                    Cotizar {service.title}
                  </Link>

                  <a
                    href="https://wa.me/529994983427"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cespy-btn-ghost w-100"
                  >
                    Consultar por WhatsApp
                  </a>
                </div>

                <div
                  style={{
                    marginTop: "28px",
                    paddingTop: "20px",
                    borderTop: "1px solid var(--cespy-border)",
                    fontSize: "13px",
                    color: "var(--cespy-text-muted)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div>
                    <strong>Línea Directa y Coordinación:</strong>{" "}
                    <a href="tel:+529994983427" style={{ color: "var(--cespy-blue-light)" }}>
                      999 498 3427
                    </a>
                  </div>
                  <div>Registro Oficial SSP Yucatán · REPSE STPS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA FINAL SOBRIO */}
      <section className="cespy-cta-sober">
        <div className="wrap">
          <span className="cespy-sub-caption">Protección Integral</span>
          <h2>Asegure sus Instalaciones con Personal Confiable</h2>
          <p>
            Tenemos el mejor costo-beneficio de operación en seguridad.
            Agende una visita de evaluación técnica con nuestra directiva
            operativa.
          </p>
          <div className="cespy-cta-buttons-sober">
            <Link
              href={`/contacto?servicio=${service.slug}`}
              className="cespy-btn-primary"
            >
              Solicitar Cotización Formal
            </Link>
            <Link href="/servicios" className="cespy-btn-ghost">
              Ver Todas las Líneas de Servicio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
