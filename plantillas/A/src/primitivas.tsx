import React from "react";
import { C } from "./marca";

// Piezas de dibujo reutilizables de la plantilla A. Todo es línea blanca fina sobre fondo oscuro;
// el naranja queda reservado para la idea (el punto).

export const Idea: React.FC<{ x: number; y: number; r?: number; opacidad?: number; brillo?: number }> = ({
  x, y, r = 14, opacidad = 1, brillo = 1,
}) => (
  <g opacity={opacidad}>
    <circle cx={x} cy={y} r={r * 4.5} fill="url(#halo)" opacity={0.55 * brillo} />
    <circle cx={x} cy={y} r={r} fill={C.naranja} />
  </g>
);

// Definiciones compartidas (halo del punto). Incluir una vez dentro de cada <svg>.
export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="halo">
      <stop offset="0%" stopColor={C.naranja} stopOpacity={0.6} />
      <stop offset="100%" stopColor={C.naranja} stopOpacity={0} />
    </radialGradient>
  </defs>
);

// Trazo que se dibuja de 0 a 1 (usa pathLength para no depender del largo real).
export const Trazo: React.FC<{ d: string; avance: number; ancho?: number; opacidad?: number; color?: string; relleno?: string }> = ({
  d, avance, ancho = 3, opacidad = 1, color = C.blanco, relleno = "none",
}) => (
  <path d={d} pathLength={1} fill={relleno} stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round"
    strokeDasharray="1 1" strokeDashoffset={1 - avance} opacity={opacidad} />
);

// Mano abierta en contorno, centrada en (x, y). escala 1 ≈ 90 px de alto.
export const Mano: React.FC<{ x: number; y: number; escala?: number; avance?: number; opacidad?: number }> = ({
  x, y, escala = 1, avance = 1, opacidad = 1,
}) => {
  const d = [
    "M -28 40 Q -34 10 -30 -6 L -30 -38 Q -30 -46 -23 -46 Q -16 -46 -16 -38 L -16 -12",
    "M -16 -12 L -16 -50 Q -16 -58 -9 -58 Q -2 -58 -2 -50 L -2 -14",
    "M -2 -14 L -2 -52 Q -2 -60 5 -60 Q 12 -60 12 -52 L 12 -12",
    "M 12 -12 L 12 -42 Q 12 -50 19 -50 Q 26 -50 26 -42 L 26 8",
    "M 26 8 Q 30 -8 40 -12 Q 48 -14 46 -4 Q 40 18 30 32 Q 20 46 -4 48 Q -22 48 -28 40",
  ].join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`} opacity={opacidad}>
      <Trazo d={d} avance={avance} ancho={3 / escala} />
    </g>
  );
};

// Onda horizontal entre x0 y x1 sobre la altura y; amplitud 0 = línea recta.
export const ondaPath = (x0: number, x1: number, y: number, amp: number, ciclos = 6, n = 140) => {
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const env = Math.sin(Math.PI * u); // los extremos quedan sobre la línea
    pts.push(`${i ? "L" : "M"} ${(x0 + (x1 - x0) * u).toFixed(1)} ${(y + amp * env * Math.sin(2 * Math.PI * ciclos * u)).toFixed(1)}`);
  }
  return pts.join(" ");
};

// Punto sobre la onda en la fracción u (para que la idea recorra el camino).
export const puntoEnOnda = (x0: number, x1: number, y: number, amp: number, u: number, ciclos = 6) => ({
  x: x0 + (x1 - x0) * u,
  y: y + amp * Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * ciclos * u),
});
