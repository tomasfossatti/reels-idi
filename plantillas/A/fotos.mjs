// Fotos fijas para el control visual, con un solo empaquetado.
// Uso: node fotos.mjs <carpeta de la pieza> <ficha.json> 1.5,9,17
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const [carpetaArg, fichaArg, segundos] = process.argv.slice(2);
const carpeta = resolve(carpetaArg);
const voz = join(carpeta, "voz");
mkdirSync("public/pieza", { recursive: true });
copyFileSync(join(voz, "voz.wav"), "public/pieza/voz.wav");
const inputProps = {
  pieza: basename(carpeta).split("-")[0],
  audio: "pieza/voz.wav",
  words: JSON.parse(readFileSync(join(voz, "words.json"), "utf8")),
  segmentos: JSON.parse(readFileSync(join(voz, "segmentos.json"), "utf8")),
  ficha: JSON.parse(readFileSync(resolve(fichaArg), "utf8")),
};
const chrome = ["/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"].find((x) => existsSync(x));
const serveUrl = await bundle({ entryPoint: resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "Reel", inputProps, browserExecutable: chrome });
mkdirSync(join(carpeta, "fotos"), { recursive: true });
for (const s of segundos.split(",")) {
  await renderStill({ composition, serveUrl, inputProps, browserExecutable: chrome,
    frame: Math.min(composition.durationInFrames - 1, Math.round(Number(s) * 30)), output: join(carpeta, "fotos", `${s}s.png`) });
  console.log("foto", s);
}
