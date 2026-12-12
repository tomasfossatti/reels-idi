import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/500.css";
import React from "react";
import { AbsoluteFill, Audio, Composition, staticFile } from "remotion";
import { Fondo } from "./Fondo";
import { FPS, H, W } from "./marca";
import { Subtitulos } from "./Subtitulos";
import { PropsReel } from "./tiempos";
import { P002 } from "./piezas/P002";

// Cada pieza de la plantilla A registra acá su coreografía del objeto.
const PIEZAS: Record<string, React.FC<{ p: PropsReel }>> = { P002 };

const Reel: React.FC<PropsReel> = (p) => {
  const Pieza = PIEZAS[p.pieza];
  if (!Pieza) throw new Error(`La pieza ${p.pieza} no está registrada en Root.tsx`);
  return (
    <AbsoluteFill style={{ backgroundColor: "#001414" }}>
      <Fondo />
      <Pieza p={p} />
      <Subtitulos p={p} />
      {p.audio ? <Audio src={staticFile(p.audio)} /> : null}
    </AbsoluteFill>
  );
};

const vacio: PropsReel = { pieza: "P002", audio: "", words: [], segmentos: [], ficha: { pantallaCompleta: [], hook: "hook", destacadas: {} } };

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={60 * FPS}
    defaultProps={vacio}
    calculateMetadata={({ props }) => {
      const fin = props.segmentos.length ? props.segmentos[props.segmentos.length - 1].fin : 59;
      return { durationInFrames: Math.ceil((fin + 1.0) * FPS) };
    }}
  />
);
