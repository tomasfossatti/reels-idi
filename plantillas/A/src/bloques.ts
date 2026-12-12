// División de una frase en bloques de subtítulos.
// Se prueban todas las formas de cortar la frase y se elige la de menor penalización,
// en lugar de cortar de izquierda a derecha y emparchar después.

export type ConTexto = { palabra: string; inicio?: number; fin?: number };

export const MAX_CARACTERES = 32;   // por encima de esto el bloque pasa a dos renglones (equilibrados con text-wrap: balance)
export const MAX_PALABRAS = 6;

const limpia = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");

// Palabras que no pueden cerrar un bloque: artículos, demostrativos, posesivos, preposiciones, nexos, clíticos.
const DEBILES = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas", "lo",
  "este", "esta", "estos", "estas", "ese", "esa", "esos", "esas", "aquel", "aquella", "aquellos", "aquellas",
  "mi", "mis", "tu", "tus", "su", "sus", "nuestro", "nuestra", "nuestros", "nuestras",
  "de", "del", "en", "a", "al", "con", "por", "para", "sin", "entre", "sobre", "hasta", "desde", "hacia", "según",
  "y", "o", "u", "e", "ni", "que", "pero", "si", "como", "cuando", "donde",
  "se", "le", "les", "te", "me", "nos", "es", "son",
]);
// Verbos que piden un infinitivo o participio a continuación («puede salir», «hay que probar»).
const AUXILIARES = new Set(["puede", "pueden", "podes", "debe", "deben", "tiene", "tienen", "va", "van", "vas", "hay", "suele", "suelen", "quiere", "quieren"]);
// Pares que no se separan: la primera palabra del par no puede cerrar un bloque si la sigue la segunda.
const LOCUCIONES: [string, string][] = [["antes", "de"], ["despues", "de"], ["lugar", "de"], ["en", "lugar"], ["a", "pesar"], ["pesar", "de"], ["cerca", "de"], ["lejos", "de"], ["dentro", "de"], ["ademas", "de"], ["a", "la"]];

// Para el renglón: después de una palabra débil va un espacio que no permite cortar.
export const esDebil = (palabra: string) => DEBILES.has(limpia(palabra));

const cierraPuntuacion = (s: string) => /[,.:;?!]$/.test(s);

const costoBloque = <T extends ConTexto>(ws: T[], i: number, j: number, total: number): number => {
  const b = ws.slice(i, j);
  const chars = b.reduce((n, w) => n + w.palabra.length, 0) + b.length - 1;
  if (chars > MAX_CARACTERES + 4 && b.length > 1) return Infinity;
  if (b.length > MAX_PALABRAS + 1) return Infinity;
  let c = 1;                                                    // cada bloque cuesta: preferir pocos y llenos
  if (chars > MAX_CARACTERES) c += 3 * (chars - MAX_CARACTERES); // demasiado largo
  if (b.length > MAX_PALABRAS) c += 4;
  if (b.length === 1 && total > 1) c += 9;                       // palabra suelta
  // bloque muy corto: con tiempos, lo que importa es cuánto queda en pantalla (menos de 0,7 s se ve como un destello)
  const conTiempos = b[0].inicio !== undefined && b[b.length - 1].fin !== undefined;
  if (conTiempos) {
    // el bloque queda en pantalla hasta que entra el siguiente (o hasta un poco después del final de la frase)
    const hasta = j < ws.length ? (ws[j].inicio as number) : (b[b.length - 1].fin as number) + 0.3;
    if (hasta - (b[0].inicio as number) < 0.7 && total > 2) c += 4;
  }
  else if (b.length === 2 && total > 3) c += 2;
  // «A y B,» en un mismo bloque que corta en coma se lee como una sola unidad: mejor que la «y» abra el bloque siguiente
  if (j < ws.length && /[,:]$/.test(b[b.length - 1].palabra) && b.slice(1).some((w) => limpia(w.palabra) === "y")) c += 4;
  // puntuación en medio del bloque: el corte natural quedó adentro
  c += 2 * b.slice(0, -1).filter((w) => cierraPuntuacion(w.palabra)).length;
  const ultima = b[b.length - 1].palabra;
  const sig = j < ws.length ? limpia(ws[j].palabra) : "";
  if (j < ws.length) {                                           // reglas sobre el corte (no aplican al final de la frase)
    if (cierraPuntuacion(ultima)) c -= 3;                        // cortar en la puntuación es lo mejor
    else {
      const u = limpia(ultima);
      if (DEBILES.has(u)) c += 8;
      if (AUXILIARES.has(u)) c += 5;
      if (LOCUCIONES.some(([a, b2]) => a === u && b2 === sig)) c += 8;
      if (sig === "y" || sig === "o") c -= 1.5;                  // la coordinación abre el bloque siguiente
    }
  }
  return c;
};

export const bloques = <T extends ConTexto>(ws: T[]): T[][] => {
  const n = ws.length;
  if (n === 0) return [];
  const mejor: number[] = new Array(n + 1).fill(Infinity);
  const desde: number[] = new Array(n + 1).fill(0);
  mejor[0] = 0;
  for (let j = 1; j <= n; j++) {
    for (let i = Math.max(0, j - (MAX_PALABRAS + 1)); i < j; i++) {
      const c = mejor[i] + costoBloque(ws, i, j, n);
      if (c < mejor[j]) { mejor[j] = c; desde[j] = i; }
    }
  }
  const out: T[][] = [];
  for (let j = n; j > 0; j = desde[j]) out.unshift(ws.slice(desde[j], j));
  return out;
};
