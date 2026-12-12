// Renderiza una pieza de la plantilla A.
// Uso: node render.mjs <carpeta de la pieza> <ficha.json> [--fotos 1,10,20]
// Escribe <carpeta>/<ID>_video_voz.mp4 (video solo con la voz).
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const [carpetaArg, fichaArg, ...resto] = process.argv.slice(2);
const carpeta = resolve(carpetaArg);
const id = basename(carpeta).split("-")[0];
const voz = join(carpeta, "voz");
const ficha = JSON.parse(readFileSync(resolve(fichaArg), "utf8"));

mkdirSync("public/pieza", { recursive: true });
copyFileSync(join(voz, "voz.wav"), "public/pieza/voz.wav");
const props = {
  pieza: id,
  audio: "pieza/voz.wav",
  words: JSON.parse(readFileSync(join(voz, "words.json"), "utf8")),
  segmentos: JSON.parse(readFileSync(join(voz, "segmentos.json"), "utf8")),
  ficha,
};
writeFileSync("public/pieza/props.json", JSON.stringify(props));

const navegadores = [
  process.env.CHROME_PATH,
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
].filter(Boolean);
const chrome = navegadores.find((x) => existsSync(x));
const comun = ["--props=public/pieza/props.json", ...(chrome ? [`--browser-executable=${chrome}`] : [])];

const fotos = resto.indexOf("--fotos");
if (fotos >= 0) {
  for (const s of resto[fotos + 1].split(",")) {
    const frame = Math.round(Number(s) * 30);
    execFileSync("npx", ["remotion", "still", "src/index.ts", "Reel", join(carpeta, `foto_${s}s.png`), `--frame=${frame}`, ...comun], { stdio: "inherit" });
  }
} else {
  const t0 = Date.now();
  execFileSync("npx", ["remotion", "render", "src/index.ts", "Reel", join(carpeta, `${id}_video_voz.mp4`),
    "--codec=h264", "--crf=18", "--concurrency=2", "--x264-preset=veryfast", ...comun], { stdio: "inherit" });
  console.log(`render en ${Math.round((Date.now() - t0) / 1000)} s`);
}
