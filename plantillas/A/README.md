# Plantilla A · Objeto

Un objeto protagonista en un mundo oscuro que se transforma a medida que avanza la explicación. Plano continuo, casi sin cortes; la sigla aparece al final.

## Qué es común a todas las piezas

- `src/Fondo.tsx`: degradé de la paleta y grano animado de puntitos.
- `src/Subtitulos.tsx`: subtítulos sincronizados con `words.json`, en bloques de hasta 5 palabras, palabra por palabra, con las destacadas en naranja. Se ocultan en el hook y en las frases a pantalla completa.
- `src/primitivas.tsx`: la idea (punto naranja con halo), trazos que se dibujan, la mano abierta, el camino ondulado.
- `src/tiempos.ts`: helpers para leer los tiempos (`seg`, `palabra`, `prog`, `ventana`).
- `src/marca.ts`: colores, tipografías y safe zone.

## Qué cambia en cada pieza

- `src/piezas/<ID>.tsx`: la coreografía del objeto, frase por frase. Se registra en `PIEZAS` dentro de `src/Root.tsx`. Las escenas se sincronizan por frase (`seg`) y por palabra (`palabra`), nunca con segundos fijos, para que funcionen con cualquier duración de la voz.
- `videos/<ID>-<fecha>/ficha.json` con:
  - `hook`: id de la frase del hook (se muestra grande en el centro).
  - `pantallaCompleta`: ids de frases sin subtítulos.
  - `destacadas`: por frase, la palabra que va en naranja en los subtítulos (`{"id de frase": "palabra"}`).

## Datos que recibe

De `videos/<ID>-<fecha>/voz/`, generados por `herramientas/voz.py`: `voz.wav`, `words.json` y `segmentos.json`.

## Cómo se renderiza

```
cd plantillas/A
npm install
node render.mjs ../../videos/<ID>-<fecha> ../../videos/<ID>-<fecha>/ficha.json             # video
node render.mjs ../../videos/<ID>-<fecha> ../../videos/<ID>-<fecha>/ficha.json --fotos 1,12   # fotos fijas
```

## Piezas hechas

| ID | Objeto | Escenas |
|---|---|---|
| P002 | La idea y un camino ondulado hacia una mano | Hook grande · bucle de versiones · tres marcas · avión en líneas con la nariz sólida · pieza impresa capa por capa · tres carriles · TTM a pantalla completa · avión → planilla → cartón · la idea en la mano |
