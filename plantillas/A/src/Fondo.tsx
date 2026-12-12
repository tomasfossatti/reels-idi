import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, H, W } from "./marca";

// Fondo oscuro con degradé sutil de la paleta y grano animado de puntitos diminutos.
export const Fondo: React.FC = () => {
  const f = useCurrentFrame();
  const puntos = useMemo(() => {
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    return Array.from({ length: 520 }, () => ({
      x: r() * W, y: r() * H, rad: 0.8 + r() * 1.3, fase: r() * Math.PI * 2, vel: 0.02 + r() * 0.05, base: 0.03 + r() * 0.07,
    }));
  }, []);
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% 40%, rgba(1,61,61,0.55) 0%, rgba(0,54,56,0.25) 40%, ${C.fondo0} 100%), #000a0a`,
        }}
      />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {puntos.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.rad} fill={C.blanco}
            opacity={p.base * (0.55 + 0.45 * Math.sin(f * p.vel + p.fase))} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)" }} />
    </AbsoluteFill>
  );
};
