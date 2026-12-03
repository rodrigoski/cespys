// components/AboutUs.jsx
"use client";

import React from "react";

export default function AboutUs() {
  return (
    <section
      id="nosotros"
      style={{
        backgroundColor: "#000000",
        padding: "80px 0",
        borderTop: "1px solid var(--cespy-border)",
        borderBottom: "1px solid var(--cespy-border)",
      }}
    >
      <div className="container">
        {/* 1. ENCABEZADO */}
        <div className="mb-5 text-center mx-auto" style={{ maxWidth: "860px" }}>
          <span className="cespy-sub-caption">
            Corporativo CESPY de Yucatán
          </span>
          <h2 style={{ fontSize: "36px", fontWeight: 800, color: "var(--cespy-white)", marginBottom: "16px" }}>
            Perfil de la Empresa
          </h2>
          <p style={{ fontSize: "18px", color: "var(--cespy-text-light)", lineHeight: "1.8" }}>
            Tenemos el mejor costo-beneficio de operación en seguridad, y una
            coordinación de 24 horas y reacción inmediata a cualquier
            contingencia ya que somos una empresa responsable porque{" "}
            <strong style={{ color: "var(--cespy-white)" }}>su tranquilidad es nuestro compromiso</strong>.
          </p>
        </div>

        {/* 2. REGISTROS Y CERTIFICACIONES */}
        <div className="row text-center mb-5 border-top border-bottom py-4" style={{ borderColor: "var(--cespy-border)" }}>
          <div className="col-6 col-md-3 mb-3 mb-md-0">
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--cespy-blue-light)", display: "block" }}>6+</span>
            <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cespy-text-muted)" }}>
              Años de Trayectoria
            </span>
          </div>
          <div className="col-6 col-md-3 mb-3 mb-md-0">
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--cespy-blue-light)", display: "block" }}>24/7</span>
            <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cespy-text-muted)" }}>
              Coordinación Activa
            </span>
          </div>
          <div className="col-6 col-md-3">
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--cespy-blue-light)", display: "block" }}>100%</span>
            <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cespy-text-muted)" }}>
              Personal Homologado SSP
            </span>
          </div>
          <div className="col-6 col-md-3">
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--cespy-blue-light)", display: "block" }}>REPSE</span>
            <span style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cespy-text-muted)" }}>
              Deducibilidad Fiscal STPS
            </span>
          </div>
        </div>

        {/* 3. MISIÓN, VISIÓN Y VALORES */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", borderTop: "3px solid var(--cespy-blue)", padding: "30px", height: "100%" }}>
              <span className="cespy-sub-caption">Misión</span>
              <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", lineHeight: "1.7" }}>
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
          </div>

          <div className="col-md-4">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", borderTop: "3px solid #64748b", padding: "30px", height: "100%" }}>
              <span className="cespy-sub-caption" style={{ color: "var(--cespy-text-light)" }}>Visión</span>
              <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", lineHeight: "1.7" }}>
                Convertir a nuestra empresa en un verdadero valor agregado para la
                productividad y mejor éxito de nuestra clientela, proporcionando
                servicios de Protección y Seguridad Privada de alta calidad,
                respetuosos del estado de Derecho y de la mano de las autoridades
                con responsabilidad social.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", borderTop: "3px solid var(--cespy-blue)", padding: "30px", height: "100%" }}>
              <span className="cespy-sub-caption">Valores: Responsabilidad</span>
              <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", lineHeight: "1.7" }}>
                Ofrecemos respuestas precisas ante las circunstancias que nos
                rodean aplicando nuestra experiencia al servicio. Actuamos de
                manera consciente, lo que nos permite reflexionar, administrar,
                orientar y valorar las consecuencias de nuestros actos, siempre
                en un plano moral y profesional.
              </p>
            </div>
          </div>
        </div>

        {/* 4. SECTORES */}
        <div className="row g-4 mb-5">
          <div className="col-md-3 col-sm-6">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", padding: "20px" }}>
              <span className="cespy-sub-caption">Sector 01</span>
              <h4 style={{ fontSize: "15px", color: "var(--cespy-white)" }}>Sector Educativo</h4>
              <span style={{ fontSize: "13px", color: "var(--cespy-text-dim)" }}>Escuelas y Universidades</span>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", padding: "20px" }}>
              <span className="cespy-sub-caption">Sector 02</span>
              <h4 style={{ fontSize: "15px", color: "var(--cespy-white)" }}>Sector Industrial</h4>
              <span style={{ fontSize: "13px", color: "var(--cespy-text-dim)" }}>Fábricas y Bodegas</span>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", padding: "20px" }}>
              <span className="cespy-sub-caption">Sector 03</span>
              <h4 style={{ fontSize: "15px", color: "var(--cespy-white)" }}>Sector Residencial</h4>
              <span style={{ fontSize: "13px", color: "var(--cespy-text-dim)" }}>Condominios y Privadas</span>
            </div>
          </div>
          <div className="col-md-3 col-sm-6">
            <div style={{ backgroundColor: "var(--cespy-surface)", border: "1px solid var(--cespy-border)", padding: "20px" }}>
              <span className="cespy-sub-caption">Sector 04</span>
              <h4 style={{ fontSize: "15px", color: "var(--cespy-white)" }}>Sector Comercial</h4>
              <span style={{ fontSize: "13px", color: "var(--cespy-text-dim)" }}>Plazas y Negocios</span>
            </div>
          </div>
        </div>

        {/* 5. CONTACTO Y UBICACIÓN */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="cespy-contact-card" style={{ marginBottom: 0 }}>
              <div className="label">Celular y Coordinación</div>
              <div className="val">
                <a href="tel:+529994983427">999 498 3427</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="cespy-contact-card" style={{ marginBottom: 0 }}>
              <div className="label">Correo Electrónico</div>
              <div className="val" style={{ fontSize: "15px" }}>
                <a href="mailto:cespycorporativo@gmail.com">cespycorporativo@gmail.com</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="cespy-contact-card" style={{ marginBottom: 0 }}>
              <div className="label">Dirección Corporativa</div>
              <div className="val" style={{ fontSize: "14px" }}>
                Calle 65 No. 873 por 108 y 110, Caucel
              </div>
            </div>
          </div>
        </div>

        {/* 6. MAPA */}
        <div style={{ border: "1px solid var(--cespy-border)", overflow: "hidden" }}>
          <iframe
            title="Ubicación CESPY"
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3724.854127778277!2d-89.72426982474423!3d20.99848368064323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDU5JzU0LjUiTiA4OcKwNDMnMTguMSJX!5e0!3m2!1sen!2smx!4v1767162048106!5m2!1sen!2smx"
            width="100%"
            height="400"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
