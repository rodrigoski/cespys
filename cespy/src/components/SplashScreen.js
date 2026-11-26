"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Mostrar splash solo una vez por sesión
    const hasShown = sessionStorage.getItem("cespy_splash_shown");
    if (hasShown) {
      return;
    }

    setVisible(true);
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("cespy_splash_shown", "true");
      }, 300);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 99999,
        transition: "opacity 0.3s ease-out, visibility 0.3s ease-out",
        opacity: fade ? 0 : 1,
        visibility: fade ? "hidden" : "visible",
      }}
    >
      <div style={{ marginBottom: "16px" }}>
        <Image
          src="/images/cespy.webp"
          alt="Corporativo CESPY de Yucatán"
          width={110}
          height={110}
          priority
          style={{ objectFit: "contain" }}
        />
      </div>

      <p
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "11px",
          color: "var(--cespy-blue-light)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontWeight: 700,
        }}
      >
        Corporativo CESPY de Yucatán
      </p>
    </div>
  );
}
