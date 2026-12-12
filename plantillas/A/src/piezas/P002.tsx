import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FUENTE, H, SAFE, W } from "../marca";
import { Defs, Idea, Mano, Trazo, ondaPath, puntoEnOnda } from "../primitivas";
import { PropsReel, easeOut, palabra, prog, seg, useT, ventana } from "../tiempos";

// P002 · TTM con tres atajos. La idea (punto naranja) espera al comienzo de un camino ondulado
// hacia una mano; cada atajo endereza el camino, y en la sigla la idea lo recorre entero.

const LX0 = 150, LX1 = 880, LY = 1060, AMP0 = 70;   // camino del tiempo
const CX = 540, CY = 720;                           // centro del escenario

export const P002: React.FC<{ p: PropsReel }> = ({ p }) => {
  const t = useT();
  const S = (id: string) => seg(p.segmentos, id);
  const w = (frase: string, texto: string) => palabra(p.words, frase, texto);

  const hook = S("hook"), sit = S("situacion"), ten = S("tension"), d1a = S("dato1a"), d1b = S("dato1b");
  const d2 = S("dato2"), d3 = S("dato3"), sig = S("sigla"), cie = S("cierre"), cta = S("cta");
  const fin = cta.fin + 1;

  // El camino se endereza un tercio con cada atajo
  const amp = AMP0 * (1
    - 0.34 * prog(t, d1b.fin - 0.3, d1b.fin + 0.6)
    - 0.33 * prog(t, d2.fin - 0.3, d2.fin + 0.6)
    - 0.33 * prog(t, d3.fin - 0.3, d3.fin + 0.6));
  const dibujoCamino = prog(t, 0.15, hook.fin + 0.2);
  const opCamino = 0.55 * (1 - 0.6 * prog(t, cta.inicio - 0.2, cta.inicio + 0.4)) + 0.35 * ventana(t, sig.inicio, cie.inicio);

  // Posición de la idea
  const centroBucle = { x: CX, y: CY }, R = 150;
  const vueltas = [w("situacion", "fabricar").inicio, w("situacion", "probarlas").inicio, w("situacion", "empezar").inicio, sit.fin];
  let idea = { x: LX0, y: LY, op: prog(t, 0, 0.35), r: 14 };
  const enBucle = (ang: number) => ({ x: centroBucle.x + R * Math.cos(ang), y: centroBucle.y + R * Math.sin(ang) });
  if (t >= sit.inicio && t < d1a.inicio + 0.6) {
    const arriba = enBucle(-Math.PI / 2);
    if (t < vueltas[0]) {
      const u = prog(t, sit.inicio, vueltas[0], easeOut);
      idea = { x: LX0 + (arriba.x - LX0) * u, y: LY + (arriba.y - LY) * u, op: 1, r: 14 };
    } else if (t < vueltas[3]) {
      const k = vueltas.findIndex((v, i) => i < 3 && t >= v && t < vueltas[i + 1]);
      const u = prog(t, vueltas[k], vueltas[k + 1]);
      idea = { ...enBucle(-Math.PI / 2 + (k + u) * 2 * Math.PI), op: 1, r: 14 };
    } else if (t < d1a.inicio) {
      idea = { ...arriba, op: 1, r: 14 };
    } else {
      const u = prog(t, d1a.inicio, d1a.inicio + 0.6);
      idea = { x: arriba.x + (LX0 - arriba.x) * u, y: arriba.y + (LY - arriba.y) * u, op: 1, r: 14 - 4 * u };
    }
  } else if (t >= d1a.inicio + 0.6 && t < sig.inicio) {
    idea = { x: LX0, y: LY, op: 1, r: 10 };
  } else if (t >= sig.inicio) {
    const u = prog(t, sig.inicio, w("sigla", "TTM").inicio);
    const q = puntoEnOnda(LX0, LX1, LY, amp, u);
    idea = { ...q, op: 1 - prog(t, cta.inicio - 0.2, cta.inicio + 0.3), r: 10 + 4 * u };
  }

  // Hook grande en el centro, palabra por palabra
  const palabrasHook = p.words.filter((x) => x.frase === "hook");
  const opHook = ventana(t, 0, hook.fin + 0.45, 0.3);

  // Cajas fantasma: una versión por vuelta
  const cajas = vueltas.slice(0, 3).map((v, i) => ({ v, x: CX + [-210, 0, 210][i], y: CY + [-10, 200, -10][i] }));

  // Escenas del escenario
  const opBucle = ventana(t, sit.inicio - 0.1, d1a.inicio + 0.4);
  const marcas = prog(t, w("tension", "tres").inicio - 0.1, ten.fin);
  const opAvion = ventana(t, d1a.inicio - 0.1, d2.inicio + 0.25, 0.25);
  const dibAvion = prog(t, d1a.inicio, d1a.fin + 0.5);
  const nariz = prog(t, w("dato1b", "nariz").inicio - 0.05, w("dato1b", "nariz").fin + 0.3);
  const opImp = ventana(t, d2.inicio, d3.inicio + 0.2);
  const capas = prog(t, w("dato2", "imprimir").inicio, d2.fin - 0.1, (x) => x) * 34;
  const opCarriles = ventana(t, d3.inicio - 0.05, sig.inicio + 0.1);
  const carrera = prog(t, w("dato3", "varias").inicio, d3.fin, (x) => x);
  const descarte = prog(t, w("dato3", "una").inicio, w("dato3", "una").inicio + 0.6);
  const opSigla = ventana(t, sig.inicio, cie.inicio + 0.1);
  const opCierre = ventana(t, cie.inicio - 0.05, cta.inicio + 0.25);
  const aPlanilla = prog(t, w("cierre", "planilla").inicio - 0.15, w("cierre", "planilla").inicio + 0.35);
  const aCarton = prog(t, w("cierre", "cartón").inicio - 0.15, w("cierre", "cartón").inicio + 0.35);
  const opCta = ventana(t, cta.inicio - 0.1, fin + 1);

  const avion = {
    fuselaje: "M 540 430 Q 570 450 572 520 L 572 930 Q 572 975 540 985 Q 508 975 508 930 L 508 520 Q 510 450 540 430 Z",
    alas: "M 572 640 L 860 790 L 860 815 L 572 735 M 508 640 L 220 790 L 220 815 L 508 735",
    cola: "M 572 905 L 660 955 L 660 970 L 572 950 M 508 905 L 420 955 L 420 970 L 508 950",
    paneles: "M 508 560 L 572 560 M 508 680 L 572 680 M 508 800 L 572 800 M 385 735 h 30 v 50 h -30 Z M 665 735 h 30 v 50 h -30 Z",
    nariz: "M 540 430 Q 570 450 572 520 L 508 520 Q 510 450 540 430 Z",
  };

  // Pieza impresa: base ancha, columna con un agujero
  const capaAncho = (i: number): [number, number][] => {
    if (i < 13) return [[380, 700]];
    if (i >= 19 && i < 27) return [[470, 515], [565, 610]];
    return [[470, 610]];
  };

  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Defs />

        {/* Camino del tiempo y la mano */}
        <Trazo d={ondaPath(LX0, LX1, LY, amp)} avance={dibujoCamino} ancho={3} opacidad={opCamino} />
        <Mano x={LX1 + 6} y={LY - 8} escala={0.62} avance={prog(t, hook.fin - 0.6, hook.fin + 0.3)}
          opacidad={0.85 * (1 - prog(t, cta.inicio - 0.2, cta.inicio + 0.4))} />

        {/* Situación: bucle de fabricar, probar y volver a empezar */}
        <g opacity={opBucle}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.blanco} strokeWidth={2.5} opacity={0.55} />
          {cajas.map((c, i) => {
            const op = prog(t, c.v, c.v + 0.3) * (1 - prog(t, c.v + 1.2, c.v + 2.4)) * 0.7;
            const s = 1 + 0.15 * prog(t, c.v, c.v + 2.4);
            return <rect key={i} x={c.x - 45 * s} y={c.y - 45 * s} width={90 * s} height={90 * s} rx={10}
              fill="none" stroke={C.blanco} strokeWidth={2} opacity={op} />;
          })}
          {[-90, 30, 150].map((a, i) => {
            const k = prog(marcas, i / 3, i / 3 + 0.35);
            const r1 = R - 22, r2 = R + 22, ang = (a * Math.PI) / 180;
            return <line key={i} x1={CX + r1 * Math.cos(ang)} y1={CY + r1 * Math.sin(ang)}
              x2={CX + (r1 + (r2 - r1) * k) * Math.cos(ang)} y2={CY + (r1 + (r2 - r1) * k) * Math.sin(ang)}
              stroke={C.blanco} strokeWidth={5} strokeLinecap="round" />;
          })}
        </g>

        {/* Atajo 1: simular. Avión en líneas; solo la nariz es física */}
        <g opacity={opAvion}>
          <Trazo d={avion.fuselaje} avance={dibAvion} ancho={2.5} />
          <Trazo d={avion.alas} avance={prog(dibAvion, 0.25, 1)} ancho={2.5} />
          <Trazo d={avion.cola} avance={prog(dibAvion, 0.5, 1)} ancho={2.5} />
          <Trazo d={avion.paneles} avance={prog(dibAvion, 0.6, 1)} ancho={1.5} opacidad={0.5} />
          <path d={avion.nariz} fill={C.blanco} opacity={nariz} />
        </g>

        {/* Atajo 2: imprimir en 3D, capa por capa */}
        <g opacity={opImp}>
          {Array.from({ length: 34 }, (_, i) => {
            const k = Math.min(1, Math.max(0, capas - i));
            if (k <= 0) return null;
            const y = 900 - i * 10;
            return capaAncho(i).map(([a, b], j) => (
              <line key={`${i}-${j}`} x1={a} y1={y} x2={a + (b - a) * k} y2={y} stroke={C.blanco} strokeWidth={6} strokeLinecap="round"
                opacity={0.9} />
            ));
          })}
          {capas < 34 && (() => {
            const i = Math.floor(capas), k = capas - i, tramos = capaAncho(Math.min(i, 33));
            const x = tramos[0][0] + (tramos[tramos.length - 1][1] - tramos[0][0]) * k;
            const y = 900 - i * 10 - 16;
            return <path d={`M ${x} ${y} l -14 -26 h 28 Z`} fill="none" stroke={C.blanco} strokeWidth={2.5} />;
          })()}
        </g>

        {/* Atajo 3: varias versiones a la vez */}
        <g opacity={opCarriles}>
          {[600, 720, 840].map((y, i) => {
            const fuera = i === 1 ? 0 : descarte;
            const x = 220 + 640 * carrera;
            return (
              <g key={i}>
                <line x1={220} y1={y} x2={860} y2={y} stroke={C.blanco} strokeWidth={2} opacity={0.3 * (1 - fuera * 0.7)} />
                <circle cx={x} cy={y} r={i === 1 ? 13 : 11} fill={C.blanco} opacity={1 - fuera} />
              </g>
            );
          })}
        </g>

        {/* Cierre: el avión se vuelve planilla y la planilla, cartón */}
        <g opacity={opCierre}>
          <g opacity={0.6 * (1 - aPlanilla)}>
            <path d={`${avion.fuselaje} ${avion.alas} ${avion.cola}`} fill="none" stroke={C.blanco} strokeWidth={2} />
          </g>
          <g opacity={aPlanilla * (1 - aCarton)}>
            <rect x={280} y={540} width={520} height={360} rx={6} fill="none" stroke={C.blanco} strokeWidth={2.5} />
            {[1, 2, 3, 4].map((i) => <line key={`v${i}`} x1={280 + i * 104} y1={540} x2={280 + i * 104} y2={540 + 360 * aPlanilla} stroke={C.blanco} strokeWidth={1.5} opacity={0.6} />)}
            {[1, 2, 3, 4, 5].map((i) => <line key={`h${i}`} x1={280} y1={540 + i * 60} x2={280 + 520 * aPlanilla} y2={540 + i * 60} stroke={C.blanco} strokeWidth={1.5} opacity={0.6} />)}
          </g>
          <g opacity={aCarton}>
            <Trazo d="M 540 520 L 760 630 L 540 740 L 320 630 Z M 320 630 L 320 890 L 540 1000 L 760 890 L 760 630 M 540 740 L 540 1000 M 320 630 L 250 560 M 760 630 L 830 560 M 540 520 L 470 470 M 540 520 L 610 470"
              avance={aCarton} ancho={2.5} />
          </g>
        </g>

        {/* CTA: la idea descansa en la mano */}
        <g opacity={opCta}>
          <Mano x={CX} y={CY + 40} escala={3.4} avance={prog(t, cta.inicio, cta.inicio + 0.8)} />
          <Idea x={CX + 8} y={CY + 70} r={16} brillo={0.8 + 0.2 * Math.sin(t * 4)} opacidad={prog(t, cta.inicio + 0.3, cta.inicio + 0.7)} />
        </g>

        {/* La idea */}
        <Idea x={idea.x} y={idea.y} r={idea.r} opacidad={idea.op} />
      </svg>

      {/* Hook grande */}
      <div style={{
        position: "absolute", left: SAFE.left + 20, right: W - SAFE.right + 20, top: 470, opacity: opHook,
        fontFamily: FUENTE, fontWeight: 600, fontSize: 82, lineHeight: 1.12, textAlign: "center", color: C.blanco,
        textShadow: "0 4px 18px rgba(0,0,0,0.5)",
      }}>
        {palabrasHook.map((x, i) => (
          <span key={i} style={{
            opacity: t >= x.inicio - 0.05 ? 1 : 0.22,
            color: /idea/i.test(x.palabra) ? C.naranja : C.blanco,
          }}>{x.palabra}{" "}</span>
        ))}
      </div>

      {/* Sigla a pantalla completa */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, opacity: opSigla, textAlign: "center", fontFamily: FUENTE, color: C.blanco }}>
        {(() => {
          const ttm = w("sigla", "TTM");
          const k = prog(t, ttm.inicio - 0.05, ttm.inicio + 0.35, easeOut);
          const resto = p.words.filter((x) => x.frase === "sigla" && x.inicio > ttm.inicio);
          return (
            <>
              <div style={{ fontSize: 230, fontWeight: 700, letterSpacing: 14, opacity: k, transform: `scale(${0.92 + 0.08 * k})` }}>TTM</div>
              <div style={{ fontSize: 50, fontWeight: 500, marginTop: 10, padding: "0 100px", textWrap: "balance" } as React.CSSProperties}>
                {resto.map((x, i) => (
                  <span key={i} style={{ opacity: t >= x.inicio - 0.05 ? 0.92 : 0 }}>{x.palabra.replace(/[.]$/, "")}{" "}</span>
                ))}
              </div>
            </>
          );
        })()}
      </div>
    </AbsoluteFill>
  );
};
