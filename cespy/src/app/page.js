import Link from "next/link";
import Image from "next/image";
import { servicesData } from "@/lib/servicesData";

export const metadata = {
  title: "CESPY | Seguridad Privada, Vigilancia y Custodia en Yucatán",
  description:
    "Corporativo Especializado en Seguridad Privada Yucatán. Guardias certificados SSP, vigilancia intramuros, seguridad residencial, escoltas ejecutivos y limpieza empresarial con REPSE.",
};

export default function Home() {
  return (
    <>
      {/* 1. PORTADA PROTAGONISTA (BANNER PANTALLA COMPLETA) */}
      <section className="cespy-hero">
        <div className="cespy-hero-stage">
          <div className="cespy-hero-banner-wrap">
            <Image
              src="/images/cespyfondo.jpg"
              alt="Corporativo CESPY - Seguridad Privada en Yucatán"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <div className="cespy-hero-overlay" aria-hidden="true" />
          </div>

          <div className="wrap cespy-hero-content-wrap">
            <div className="cespy-hero-text">
              <span className="cespy-sub-caption">
                Corporativo Especializado en Seguridad Privada Yucatán
              </span>

              <h1 className="cespy-hero-title">
                Seguridad privada, vigilancia y custodia especializada
              </h1>

              <p className="cespy-hero-lead">
                Tenemos el mejor costo-beneficio de operación en seguridad,
                coordinación de 24 horas y reacción inmediata a cualquier
                contingencia. Su tranquilidad es nuestro compromiso.
              </p>

              <div className="cespy-hero-ctas">
                <Link href="/contacto" className="cespy-btn-primary">
                  Solicitar Cotización
                </Link>
                <Link href="/servicios" className="cespy-btn-ghost">
                  Nuestros Servicios
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 2. REGISTROS Y CERTIFICACIONES (SEPARADORES FINOS) */}
        <div className="cespy-cert-bar">
          <div className="wrap">
            <div className="cespy-cert-grid">
              <div className="cespy-cert-item">
                <span className="cespy-cert-label">Registro Oficial</span>
                <span className="cespy-cert-val">
                  Secretaría de Seguridad Pública del Estado de Yucatán (SSP)
                </span>
              </div>
              <div className="cespy-cert-item">
                <span className="cespy-cert-label">Certeza Fiscal y Laboral</span>
                <span className="cespy-cert-val">
                  Registro REPSE ante la STPS con Deducibilidad Total
                </span>
              </div>
              <div className="cespy-cert-item">
                <span className="cespy-cert-label">Respuesta Inmediata</span>
                <span className="cespy-cert-val">
                  Central Operativa y Patrullas de Supervisión 24 Horas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LÍNEAS DE SERVICIO (ESTILO ARES: BLOQUES FOTOGRÁFICOS RECTANGULARES) */}
      <section className="cespy-section">
        <div className="wrap">
          <div className="cespy-section-header-sober centered">
            <span className="cespy-sub-caption">Portafolio Operativo</span>
            <h2>Servicios de Seguridad Privada</h2>
            <p>
              Diseñamos esquemas preventivos con consignas específicas para cada
              sector, combinando disciplina operativa, personal certificado y
              supervisión constante.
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

          <div style={{ textAlign: "center", marginTop: "44px" }}>
            <Link href="/servicios" className="cespy-btn-ghost">
              Ver Todos los Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* 4. GARANTÍA OPERATIVA (ESTILO SERPENS: AMPLITUD Y ESTRUCTURA SÓLIDA) */}
      <section className="cespy-section cespy-section-dark">
        <div className="wrap">
          <div className="cespy-guarantee-row">
            <div>
              <span className="cespy-sub-caption">Garantía Institucional</span>
              <h2 style={{ fontSize: "clamp(28px, 3.5vw, 40px)", margin: "8px 0 20px" }}>
                ¿Por qué Confiar la Seguridad de su Patrimonio a CESPY?
              </h2>
              <p style={{ color: "var(--cespy-text-muted)", fontSize: "16px", lineHeight: "1.75", marginBottom: "32px" }}>
                La seguridad privada formal exige apego estricto a la legalidad,
                evaluaciones permanentes y supervisión en campo. En CESPY
                garantizamos protocolos operativos auditables y certeza jurídica
                para su tranquilidad.
              </p>
              <div>
                <Link href="/nosotros" className="cespy-btn-primary">
                  Conocer Perfil Institucional
                </Link>
              </div>
            </div>

            <div className="cespy-guarantee-list">
              <div className="cespy-guarantee-item">
                <h4>
                  <span className="num">01.</span>
                  Validación y Legalidad Oficial
                </h4>
                <p>
                  Registro oficial ante la Secretaría de Seguridad Pública (SSP)
                  de Yucatán y registro REPSE ante la Secretaría del Trabajo y
                  Previsión Social (STPS).
                </p>
              </div>

              <div className="cespy-guarantee-item">
                <h4>
                  <span className="num">02.</span>
                  Filtros Médicos y Toxicológicos
                </h4>
                <p>
                  Evaluaciones psicométricas, verificación minuciosa de
                  antecedentes y pruebas antidoping periódicas a cada elemento en
                  activo.
                </p>
              </div>

              <div className="cespy-guarantee-item">
                <h4>
                  <span className="num">03.</span>
                  Coordinación 24 Horas y Supervisión
                </h4>
                <p>
                  Rondines de patrullaje continuo y enlace directo con cuerpos
                  de auxilio para respuesta y reacción inmediata ante cualquier
                  contingencia.
                </p>
              </div>

              <div className="cespy-guarantee-item">
                <h4>
                  <span className="num">04.</span>
                  Consignas a la Medida y Trazabilidad
                </h4>
                <p>
                  Manual de consignas adaptado a las características de su
                  inmueble, con control de bitácoras y supervisión presencial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LLAMADO A LA ACCIÓN SOBRIO */}
      <section className="cespy-cta-sober">
        <div className="wrap">
          <span className="cespy-sub-caption">Diagnóstico Sin Compromiso</span>
          <h2>Proteja sus Instalaciones con Especialistas Acreditados</h2>
          <p>
            Tenemos el mejor costo-beneficio de operación en seguridad.
            Analizamos los accesos y vulnerabilidades de su inmueble para
            diseñar una propuesta operativa a la medida.
          </p>
          <div className="cespy-cta-buttons-sober">
            <Link href="/contacto" className="cespy-btn-primary">
              Solicitar Cotización Formal
            </Link>
            <a href="tel:+529994983427" className="cespy-btn-ghost">
              Llamar a Coordinación: 999 498 3427
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
