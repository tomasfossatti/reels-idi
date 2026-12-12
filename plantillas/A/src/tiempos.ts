import { useCurrentFrame } from "remotion";
import { FPS } from "./marca";

export type Palabra = { palabra: string; frase: string; inicio: number; fin: number };
export type Segmento = { id: string; inicio: number; fin: number };

export type Ficha = {
  // ids de frases que se muestran a pantalla completa (sin subtítulos)
  pantallaCompleta: string[];
  // id de la frase del hook: se muestra grande en el centro en lugar de los subtítulos
  hook: string;
  // por frase, la palabra (sin puntuación) que se destaca en naranja en los subtítulos
  destacadas: Record<string, string>;
};

export type PropsReel = {
  pieza: string;
  audio: string;
  words: Palabra[];
  segmentos: Segmento[];
  ficha: Ficha;
};

export const useT = () => useCurrentFrame() / FPS;

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

// progreso suavizado entre dos instantes (segundos)
export const prog = (t: number, a: number, b: number, ease = easeInOut) =>
  ease(clamp((t - a) / Math.max(0.001, b - a)));

export const seg = (segs: Segmento[], id: string): Segmento => {
  const s = segs.find((x) => x.id === id);
  if (!s) throw new Error(`Falta la frase ${id} en segmentos.json`);
  return s;
};

const limpia = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");

// instante en que empieza una palabra dentro de una frase (primera coincidencia a partir de `desde`)
export const palabra = (words: Palabra[], frase: string, texto: string, desde = 0): Palabra => {
  const ws = words.filter((w) => w.frase === frase);
  const objetivo = limpia(texto);
  const p = ws.slice(desde).find((w) => limpia(w.palabra) === objetivo);
  if (!p) throw new Error(`No encuentro «${texto}» en la frase ${frase}`);
  return p;
};

// opacidad de una ventana [a, b] con fundidos de entrada y salida
export const ventana = (t: number, a: number, b: number, fade = 0.35) =>
  Math.min(prog(t, a, a + fade, easeOut), 1 - prog(t, b - fade, b, easeOut));
