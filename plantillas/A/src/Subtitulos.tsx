import React from "react";
import { C, FUENTE, SAFE } from "./marca";
import { bloques, esDebil } from "./bloques";
import { PropsReel, prog, useT, easeOut } from "./tiempos";

// Subtítulos: IBM Plex blanco, palabra destacada en naranja, borde negro sutil y sombra suave.
// Se ocultan en el hook (que se muestra grande) y en las frases a pantalla completa.
export const Subtitulos: React.FC<{ p: PropsReel }> = ({ p }) => {
  const t = useT();
  const seg = [...p.segmentos].reverse().find((s) => s.inicio <= t + 0.05);
  if (!seg || seg.id === p.ficha.hook || p.ficha.pantallaCompleta.includes(seg.id)) return null;
  if (t > seg.fin + 0.6) return null;
  const ws = p.words.filter((w) => w.frase === seg.id);
  const bs = bloques(ws);
  // Bloque vigente: cada bloque queda en pantalla hasta que empieza a entrar el siguiente, también en las
  // pausas de coma dentro de la frase. Pasada la frase, se mantiene el último hasta la frase siguiente.
  const idx = bs.findIndex((_, i) => i === bs.length - 1 || t < bs[i + 1][0].inicio - 0.04);
  const b = bs[idx];
  // El bloque entra con su primera palabra ya dicha y sin pasar por opacidad cero (evita el parpadeo).
  const entrada = 0.6 + 0.4 * prog(t, b[0].inicio - 0.04, b[0].inicio + 0.16, easeOut);
  return (
    <div
      style={{
        position: "absolute", left: SAFE.left, right: 1080 - SAFE.right, top: 1250,
        // texto en línea (no flex) para que el navegador equilibre los renglones
        fontFamily: FUENTE, fontWeight: 600, fontSize: 58, lineHeight: 1.18, textAlign: "center", textWrap: "balance", wordSpacing: 4,
        opacity: entrada, transform: `translateY(${(1 - entrada) * 10}px)`,
      }}
    >
      {b.map((w, i) => {
        const dicha = t >= w.inicio - 0.04;
        const destacada = p.ficha.destacadas[seg.id] === w.palabra.replace(/[^\p{L}\p{N}]/gu, "");
        return (
          <span key={i} style={{
            color: destacada ? C.naranja : C.blanco,
            opacity: dicha ? 1 : 0.3,
            WebkitTextStroke: "1.2px rgba(0,0,0,0.55)",
            textShadow: "0 3px 14px rgba(0,0,0,0.55)",
          }}>{w.palabra}{i < b.length - 1 ? (esDebil(w.palabra) ? "\u00A0" : " ") : ""}</span>
        );
      })}
    </div>
  );
};
