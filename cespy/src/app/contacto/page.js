"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";
import { servicesData } from "@/lib/servicesData";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const formRef = useRef(null);
  const [selectedService, setSelectedService] = useState("");
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    const serviceParam = searchParams.get("servicio");
    if (serviceParam) {
      const match = servicesData.find((s) => s.slug === serviceParam);
      if (match) {
        setSelectedService(match.title);
      }
    }
  }, [searchParams]);

  /* ============================
     ENVÍO POR WHATSAPP (TEXTO LIMPIO SIN EMOJIS)
  ============================ */
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const nombre = form.nombre.value;
    const telefono = form.telefono.value;
    const email = form.email.value;
    const servicio = form.servicio.value || "General";
    const mensaje = form.mensaje.value;

    const texto =
      `Solicitud de Cotización - Corporativo CESPY\n\n` +
      `Nombre: ${nombre}\n` +
      `Teléfono: ${telefono}\n` +
      `Correo: ${email}\n` +
      `Línea de Servicio: ${servicio}\n\n` +
      `Detalles del Requerimiento:\n${mensaje}`;

    const url = `https://wa.me/529994983427?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  };

  /* ============================
     ENVÍO POR EMAIL (EMAILJS)
  ============================ */
  const handleEmailSubmit = async () => {
    const form = formRef.current;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setLoadingEmail(true);
    setStatusMessage(null);

    try {
      await emailjs.sendForm(
        "service_oq6j5le",
        "template_cuu639e",
        form,
        "Csj_Egdi2lmLdWHym"
      );
      setStatusMessage({
        type: "success",
        text: "Solicitud enviada correctamente. Un asesor operativo se comunicará a la brevedad.",
      });
      form.reset();
    } catch (error) {
      console.error(error);
      setStatusMessage({
        type: "error",
        text: "Ocurrió un error al enviar el correo. Por favor contáctenos directamente al 999 498 3427.",
      });
    } finally {
      setLoadingEmail(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleWhatsAppSubmit}>
      {statusMessage && (
        <div
          style={{
            padding: "16px 20px",
            marginBottom: "24px",
            border: `1px solid ${
              statusMessage.type === "success" ? "var(--cespy-blue)" : "#ef4444"
            }`,
            backgroundColor: "var(--cespy-surface)",
            color:
              statusMessage.type === "success"
                ? "var(--cespy-blue-light)"
                : "#ef4444",
            fontSize: "14px",
            fontWeight: 500,
          }}
        >
          {statusMessage.text}
        </div>
      )}

      <div className="row g-4">
        {/* NOMBRE */}
        <div className="col-md-6">
          <label className="cespy-field-label">Nombre Completo *</label>
          <input
            type="text"
            name="nombre"
            className="cespy-field-input"
            placeholder="Ej. Ing. Carlos Mendoza"
            required
          />
        </div>

        {/* TELÉFONO */}
        <div className="col-md-6">
          <label className="cespy-field-label">Teléfono de Contacto *</label>
          <input
            type="tel"
            name="telefono"
            className="cespy-field-input"
            placeholder="999 000 0000"
            required
          />
        </div>

        {/* CORREO */}
        <div className="col-md-6">
          <label className="cespy-field-label">Correo Electrónico *</label>
          <input
            type="email"
            name="email"
            className="cespy-field-input"
            placeholder="ejemplo@empresa.com"
            required
          />
        </div>

        {/* SERVICIO DE INTERÉS */}
        <div className="col-md-6">
          <label className="cespy-field-label">Línea de Servicio *</label>
          <select
            name="servicio"
            className="cespy-field-input"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            required
            style={{
              backgroundColor: "#06070a",
              color: "var(--cespy-white)",
            }}
          >
            <option value="">Seleccione una opción...</option>
            {servicesData.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="Otro Requerimiento">Otro requerimiento específico</option>
          </select>
        </div>

        {/* MENSAJE */}
        <div className="col-12">
          <label className="cespy-field-label">Detalles del Inmueble y Consignas *</label>
          <textarea
            name="mensaje"
            rows={4}
            className="cespy-field-input"
            placeholder="Indique ubicación aproximada, horarios, número estimado de elementos o dudas operativas..."
            required
          />
        </div>
      </div>

      {/* ACCIONES */}
      <div
        style={{
          display: "flex",
          gap: "14px",
          marginTop: "28px",
          flexWrap: "wrap",
        }}
      >
        <button
          type="submit"
          className="cespy-btn-primary"
          style={{ flex: "1 1 200px" }}
        >
          Enviar por WhatsApp →
        </button>

        <button
          type="button"
          onClick={handleEmailSubmit}
          disabled={loadingEmail}
          className="cespy-btn-ghost"
          style={{ flex: "1 1 200px" }}
        >
          {loadingEmail ? "Enviando Solicitud..." : "Enviar por Correo Electrónico"}
        </button>
      </div>
    </form>
  );
}

export default function ContactoPage() {
  return (
    <>
      {/* 1. ENCABEZADO SOBRIO */}
      <section className="cespy-internal-hero">
        <div className="wrap">
          <nav className="cespy-breadcrumb-sober">
            <Link href="/">Inicio</Link>
            <span className="sep">/</span>
            <span className="current">Contacto</span>
          </nav>

          <span className="cespy-sub-caption">
            Atención al Cliente y Cotizaciones
          </span>

          <h1 className="cespy-internal-title">
            Contacto y Solicitud de Cotización
          </h1>

          <p className="cespy-internal-lead">
            Tenemos el mejor costo-beneficio de operación en seguridad.
            Analizamos sus necesidades específicas para presentar una propuesta
            formal ajustada a su presupuesto.
          </p>
        </div>
      </section>

      {/* 2. REGISTROS CON SEPARADORES FINOS */}
      <div className="cespy-cert-bar">
        <div className="wrap">
          <div className="cespy-cert-grid">
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Atención Rápida</span>
              <span className="cespy-cert-val">Canal Directo de WhatsApp y Línea de Ventas</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Diagnóstico Inicial</span>
              <span className="cespy-cert-val">Evaluación Técnica de Vulnerabilidades Sin Costo</span>
            </div>
            <div className="cespy-cert-item">
              <span className="cespy-cert-label">Respaldo Oficial</span>
              <span className="cespy-cert-val">Empresa con Registro SSP Yucatán y Cumplimiento REPSE</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. FORMULARIO Y CANALES DIRECTOS */}
      <section className="cespy-section">
        <div className="wrap">
          <div className="row g-5">
            {/* FORMULARIO */}
            <div className="col-lg-7">
              <div className="cespy-form-panel">
                <span className="cespy-sub-caption">Formulario Oficial</span>
                <h3 style={{ fontSize: "24px", color: "var(--cespy-white)", marginBottom: "8px" }}>
                  Solicitud de Propuesta Técnica
                </h3>
                <p style={{ color: "var(--cespy-text-muted)", fontSize: "14.5px", marginBottom: "28px" }}>
                  Complete los datos a continuación para que nuestra directiva
                  operativa elabore una propuesta específica.
                </p>

                <Suspense fallback={<div style={{ color: "var(--cespy-blue-light)" }}>Cargando formulario...</div>}>
                  <ContactFormContent />
                </Suspense>
              </div>
            </div>

            {/* CANALES DIRECTOS DE ATENCIÓN */}
            <div className="col-lg-5">
              <div className="cespy-contact-card">
                <div className="label">Línea Directa y Coordinación</div>
                <div className="val">
                  <a href="tel:+529994983427">999 498 3427</a>
                </div>
                <div className="desc">
                  Atención operativa continua, cotizaciones y reportes de guardia 24 horas.
                </div>
              </div>

              <div className="cespy-contact-card">
                <div className="label">Correo Corporativo</div>
                <div className="val" style={{ fontSize: "16px" }}>
                  <a href="mailto:cespycorporativo@gmail.com">
                    cespycorporativo@gmail.com
                  </a>
                </div>
                <div className="desc">
                  Recepción de licitaciones, contratos y documentación fiscal.
                </div>
              </div>

              <div className="cespy-contact-card">
                <div className="label">Ubicación Corporativa</div>
                <div className="val" style={{ fontSize: "15px" }}>
                  Calle 65 No. 873 por 108 y 110
                </div>
                <div className="desc">
                  Los Almendros III Caucel, Mérida, Yucatán, C.P. 97314
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MAPA CON BORDE FINO */}
      <section style={{ padding: "0 0 90px" }}>
        <div className="wrap">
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
    </>
  );
}
