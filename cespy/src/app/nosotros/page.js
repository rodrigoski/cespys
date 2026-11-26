import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Nosotros · Perfil, Misión, Visión y Valores | Corporativo CESPY",
  description:
    "Corporativo CESPY de Yucatán. Perfil de empresa, misión, visión y valores. Seguridad privada intramuros, coordinación 24 horas y el mejor costo-beneficio en Mérida y Yucatán.",
};

export default function NosotrosPage() {
  const guardGallery = [
    {
      title: "Guardias Intramuros",
      sector: "Seguridad Física y Accesos",
      image: "/images/vigilancia.png",
      desc: "Personal homologado con estricta disciplina, presentación formal y registro oficial ante la SSP.",
    },
    {
      title: "Control de Accesos",
      sector: "Sector Residencial e Industrial",
      image: "/images/residencial.png",
      desc: "Filtros rigurosos para visitantes, residentes y transporte con apego estricto a consignas específicas.",
    },
    {
      title: "Seguridad Corporativa",
      sector: "Control y Custodia Empresarial",
      image: "/images/oficinas.png",
      desc: "Control de accesos para empleados y proveedores, registro de bitácoras y protección perimetral.",
    },
    {
      title: "Custodia y Patrullaje",
      sector: "Supervisión Móvil y Traslados",
      image: "/images/escolta.png",
      desc: "Unidades operativas de apoyo con radiocomunicación directa a central y reacción inmediata.",
    },
  ];

  return (
    <>
      {/* 1. ENCABEZADO SOBRIO */}
      <section className="cespy-internal-hero">
        <div className="wrap">
          <nav className="cespy-breadcrumb-sober">
            <Link href="/">Inicio</Link>
            <span className="sep">/</span>
            <span className="current">Nosotros</span>
          </nav>

          <span className="cespy-sub-caption">
            Corporativo Especializado en Seguridad Privada Yucatán
          </span>

          <h1 className="cespy-internal-title">
            Compromiso, Disciplina y Certeza Jurídica
          </h1>

          <p className="cespy-internal-lead">
            Tenemos el mejor costo-beneficio de operación en seguridad, y una
            coordinación de 24 horas y reacción inmediata a cualquier
            contingencia. Su tranquilidad es nuestro compromiso.
          </p>
        </div>
      </section>

      {/* 2. REGISTROS CON SEPARADORES FINOS */}
      <div className="cespy-cert-bar">
        <div className="wrap">
          <div className="cespy-cert-grid">
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Trayectoria Comprobada</span>
              <span className="cespy-cert-val">Más de 6 Años Protegiendo Empresas y Familias</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Acreditación Oficial</span>
              <span className="cespy-cert-val">Registro Vigente ante la SSP del Estado de Yucatán</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Certeza Jurídica</span>
              <span className="cespy-cert-val">Registro REPSE STPS para Deducibilidad Fiscal</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. PERFIL DE LA EMPRESA */}
      <section className="cespy-section">
        <div className="wrap">
          <div className="cespy-profile-box">
            <span className="cespy-sub-caption">Identidad Institucional</span>
            <h3>Perfil de la Empresa</h3>
            <p>
              Tenemos el mejor costo-beneficio de operación en seguridad, y una
              coordinación de 24 horas y reacción inmediata a cualquier
              contingencia ya que somos una empresa responsable porque su
              tranquilidad es nuestro compromiso.
            </p>
          </div>

          {/* 4. MISIÓN, VISIÓN Y VALORES */}
          <div className="cespy-section-header-sober">
            <span className="cespy-sub-caption">Filosofía Corporativa</span>
            <h2>Misión, Visión y Valores</h2>
            <p>
              Directrices estratégicas que norman la selección de nuestro
              personal, el diseño de consignas y la relación con las autoridades.
            </p>
          </div>

          <div className="cespy-triad-grid">
            {/* MISIÓN */}
            <div className="cespy-triad-card">
              <span className="cespy-sub-caption">Principio Operativo</span>
              <h3>Misión</h3>
              <p>
                Garantizar el resguardo y protección de los bienes, valores e
                integridad física de los ocupantes del inmueble, en sector
                educativo, industrial, residencial y comercial, a través de la
                prestación de un servicio de seguridad privada intramuros,
                diseñando estrategias de acuerdo con las necesidades específicas
                de nuestra clientela, que proporcione por medio del factor humano
                y tecnológico un clima de respeto, confiabilidad, tranquilidad y
                responsabilidad social.
              </p>
            </div>

            {/* VISIÓN */}
            <div className="cespy-triad-card vision">
              <span className="cespy-sub-caption" style={{ color: "var(--cespy-text-light)" }}>
                Horizonte Estratégico
              </span>
              <h3>Visión</h3>
              <p>
                Convertir a nuestra empresa en un verdadero valor agregado para
                la productividad y mejor éxito de nuestra clientela,
                proporcionando servicios de Protección y Seguridad Privada de
                alta calidad, respetuosos del estado de Derecho y de la mano de
                las autoridades con responsabilidad social.
              </p>
            </div>

            {/* VALORES */}
            <div className="cespy-triad-card valores">
              <span className="cespy-sub-caption">Código de Actuación</span>
              <h3>Valores: Responsabilidad</h3>
              <p>
                Ofrecemos respuestas precisas ante las circunstancias que nos
                rodean aplicando nuestra experiencia al servicio. Actuamos de
                manera consciente, lo que nos permite reflexionar, administrar,
                orientar y valorar las consecuencias de nuestros actos, siempre
                en un plano moral y profesional.
              </p>
            </div>
          </div>

          {/* 5. SECTORES QUE ABARCAMOS */}
          <div className="cespy-section-header-sober" style={{ marginTop: "30px" }}>
            <span className="cespy-sub-caption">Alcance Sectorial</span>
            <h2>Sectores que Abarcamos</h2>
            <p>
              Protocolos de vigilancia y control adaptados al giro específico de
              cada inmueble según nuestra misión corporativa.
            </p>
          </div>

          <div className="cespy-sectors-grid">
            <div className="cespy-sector-box">
              <span className="cespy-sub-caption">Sector 01</span>
              <h4>Sector Educativo</h4>
              <span>Escuelas, Colegios, Institutos y Universidades</span>
            </div>
            <div className="cespy-sector-box">
              <span className="cespy-sub-caption">Sector 02</span>
              <h4>Sector Industrial</h4>
              <span>Fábricas, Parques Industriales, Bodegas y CEDIS</span>
            </div>
            <div className="cespy-sector-box">
              <span className="cespy-sub-caption">Sector 03</span>
              <h4>Sector Residencial</h4>
              <span>Condominios, Fraccionamientos, Cotos y Privadas</span>
            </div>
            <div className="cespy-sector-box">
              <span className="cespy-sub-caption">Sector 04</span>
              <h4>Sector Comercial</h4>
              <span>Plazas Comerciales, Tiendas y Oficinas Corporativas</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FUERZA OPERATIVA EN CAMPO (ESTILO ARES: FOTOGRAFÍA RECTANGULAR) */}
      <section className="cespy-section cespy-section-dark">
        <div className="wrap">
          <div className="cespy-section-header-sober">
            <span className="cespy-sub-caption">Personal Operativo</span>
            <h2>Fuerza Operativa y Especialistas CESPY</h2>
            <p>
              Elementos con uniforme oficial reglamentario, filtros
              toxicológicos continuos y equipo táctico de radiocomunicación.
            </p>
          </div>

          <div className="cespy-services-grid">
            {guardGallery.map((guard, idx) => (
              <div key={idx} className="cespy-service-card-rect">
                <div className="cespy-service-card-image">
                  <Image
                    src={guard.image}
                    alt={guard.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="cespy-service-card-body">
                  <span className="cespy-service-card-tag">{guard.sector}</span>
                  <h3>{guard.title}</h3>
                  <p>{guard.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BASE OPERATIVA Y CONTACTO OFICIAL */}
      <section className="cespy-section">
        <div className="wrap">
          <div className="cespy-section-header-sober">
            <span className="cespy-sub-caption">Coordinación Operativa</span>
            <h2>Nuestra Base de Operaciones en Mérida</h2>
            <p>
              Ubicados estratégicamente en Caucel para supervisión ágil y
              respuesta inmediata en la zona metropolitana de Mérida y la
              península de Yucatán.
            </p>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="cespy-contact-card">
                <div className="label">Celular y Coordinación</div>
                <div className="val">
                  <a href="tel:+529994983427">999 498 3427</a>
                </div>
                <div className="desc">
                  Atención directa para incidencias y coordinación 24 horas.
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="cespy-contact-card">
                <div className="label">Correo Electrónico</div>
                <div className="val" style={{ fontSize: "16px" }}>
                  <a href="mailto:cespycorporativo@gmail.com">
                    cespycorporativo@gmail.com
                  </a>
                </div>
                <div className="desc">
                  Recepción de solicitudes de cotización y propuestas formales.
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="cespy-contact-card">
                <div className="label">Dirección Corporativa</div>
                <div className="val" style={{ fontSize: "15px" }}>
                  Calle 65 No. 873 por 108 y 110
                </div>
                <div className="desc">
                  Los Almendros III Caucel, Mérida Yuc.
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              border: "1px solid var(--cespy-border)",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <iframe
              title="Ubicación Corporativo CESPY Mérida"
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3724.854127778277!2d-89.72426982474423!3d20.99848368064323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDU5JzU0LjUiTiA4OcKwNDMnMTguMSJX!5e0!3m2!1sen!2smx!4v1767162048106!5m2!1sen!2smx"
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="cespy-cta-sober">
        <div className="wrap">
          <span className="cespy-sub-caption">Diagnóstico Sin Compromiso</span>
          <h2>Inicie la Protección de sus Instalaciones con CESPY</h2>
          <p>
            Tenemos el mejor costo-beneficio de operación en seguridad.
            Contáctenos para una visita de evaluación técnica sin costo.
          </p>
          <div className="cespy-cta-buttons-sober">
            <Link href="/contacto" className="cespy-btn-primary">
              Contactar Asesor
            </Link>
            <Link href="/servicios" className="cespy-btn-ghost">
              Explorar Servicios
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
