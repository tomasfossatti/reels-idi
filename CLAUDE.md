# Producción de reels · Espacio IDI

Esta carpeta produce los reels de Instagram de Espacio IDI a partir de dos archivos:

- `estrategia_base_instagram_espacio_idi.md`: por qué se publica cada cosa y bajo qué reglas. Manda sobre todo lo demás. Cuando una pieza incumpla algo, citá el ID de la regla (por ejemplo `R-CTA-04`).
- El calendario: qué se publica y cuándo. La fuente de verdad es la Google Sheet `15oTsGMebYjXdUFs0kUpbY-wpjnTJMpgPZqsb-Y5rylQ` (pestañas `IA · Publicaciones`, `Tomás · Tareas` y `Fuentes`). `calendario_con_plantilla.csv` es una copia del 11/12/2026 con la columna `Plantilla` agregada: usala solo si la planilla no se puede leer, y en ese caso avisá. Fechas en formato día/mes/año.

Leé la estrategia completa la primera vez en cada sesión. No la resumas de memoria.

## Estructura del repositorio

- `plantillas/<letra>/`: componentes reutilizables de cada plantilla, con su README (cómo se renderiza y qué datos recibe).
- `herramientas/`: scripts compartidos (`voz.py`).
- `reserva/`: reels evergreen que ya pasaron el control de calidad, listos para reemplazar una pieza que falla.
- `assets/sonidos/`: biblioteca de efectos de Pixabay; `assets/musica/`: música ambiental; `assets/voz/`: grabación de referencia para el clon de voz; `assets/objetos/`: modelos 3D exportados desde Blender.
- `modo.txt` y `calibracion.md`: ver «Modos de trabajo».
- `videos/` no se sube al repositorio: los renders terminados van a Cloudinary.

## Qué produce esta carpeta

- Filas con `Formato = Motion graphics`: reel completo (guion, voz, animación, sonido).
- Filas con `Formato = Talking head`: edición con la skill `editar-reels-espacio-idi`, cuando Tomás pase la grabación.
- Filas con `Formato = Carrusel`: fuera de esta carpeta por ahora. Solo se usa su investigación cuando forman `Pareja` con un reel.

## Flujo semanal (`R-OPS-03`)

Cuando Tomás pida «armá la semana» (o «hacé el video del día X»):

1. **Seleccionar** las filas de reels de la semana pedida. Saltear las que tienen `Producción = Espera insumo de Tomás` si el insumo no está en `Notas`; en ese caso aplicar `R-OPS-02` y avisar.
2. **Revisar** cada fila con la tabla de la sección 14.1 de la estrategia. Si algo falla, proponer la corrección antes de producir.
3. **Investigar** una sola vez por `Pareja`. Toda cifra con fuente verificable (`R-FOR-06`); registrar cada dato nuevo en `fuentes.md` de la pieza con URL y fecha de verificación. Lo que la estrategia marca «a confirmar» (sección 15) se escribe «a confirmar».
4. **Escribir el guion** (ver «Reglas de guion»).
5. **Armar el plan de animación** con la plantilla de la columna `Plantilla`: qué se ve en cada frase, con tiempos aproximados.
6. **Aprobación:** depende del modo (ver «Modos de trabajo»). En modo calibración, mostrar juntos todos los guiones y planes y no producir nada hasta que Tomás apruebe. En modo producción, pasar directo al paso 7.
7. **Producir** cada pieza: voz → tiempos por palabra con Whisper → render con la plantilla → audio.
8. **Control de calidad automático:** correr el control completo de la sección «Control de calidad». Si la pieza no lo pasa, corregir y volver a controlar; después del segundo rechazo, aplicar la regla de reserva.
9. **Actualizar** el estado en el CSV o en la planilla (`En producción` → `Aprobado` cuando pasa el control). Nunca marcar `Publicado` sin que se haya publicado.

## Modos de trabajo

El modo vigente está en `modo.txt` (`calibracion` o `produccion`). Si el archivo no existe, el modo es `calibracion`.

**Modo calibración (ahora).** Cada pieza pasa por la aprobación de Tomás y por el control de calidad automático. Cada vez que Tomás pide un cambio, registrarlo en `calibracion.md` con fecha, ID, plantilla, qué pidió y qué regla nueva se desprende. Esa regla se agrega a este archivo en la sección que corresponda, para que el error no vuelva.

**Criterio para pasar a producción.** Se cumple cuando, para cada plantilla (A, B, C, D, E y carrusel), las **tres últimas piezas seguidas** fueron aprobadas por Tomás sin ningún cambio y el control automático no dejó pasar nada que Tomás después marcara. Cuando se cumple para todas, avisar a Tomás con el resumen de `calibracion.md`. El cambio a producción lo hace Tomás escribiendo `produccion` en `modo.txt`; no lo cambies vos.

**Modo producción.** Sin aprobación humana. La columna `Revisión obligatoria = Sí` pasa a significar **control reforzado**: la revisión independiente y la verificación de fuentes se hacen dos veces, con dos revisores distintos. Una pieza que no pasa el control no se publica nunca.

## Control de calidad

Lo hace siempre un **revisor independiente**: un subagente que no escribió la pieza, que recibe el guion final, el caption, `fuentes.md`, las fotos fijas del video y la estrategia, y no ve el razonamiento de quien la produjo. Devuelve `aprobado` o una lista de fallas con el ID de la regla.

1. **Técnico (por código):** duración de 45 a 75 s, 1080×1920 a 30 fps, audio sin saturar, el texto del hook aparece en pantalla antes del segundo 2, subtítulos sincronizados con `words.json`, ningún elemento fuera de la safe zone. La banda de subtítulos se mide cuadro por cuadro con `python3 herramientas/control_subtitulos.py videos/<ID>-<fecha> <video.mp4>`: no puede quedar vacía en ninguna frase con subtítulos (ni en las pausas de coma ni entre frases).
2. **Visual (con fotos fijas del hook, de cada cambio de escena y del cierre):** colores y tipografías de `R-FOR-05`, ninguna palabra en pantalla que no diga la voz, subtítulos ocultos durante las animaciones a pantalla completa, animación legible y relacionada con lo que se dice.
3. **Contenido:** revisión de la tabla de la sección 14.1 de la estrategia, `R-EST-01` a `R-EST-11`, CTA permitido para la fecha y nada que deba figurar como «a confirmar» escrito como dato.
4. **Fuentes:** cada cifra, fecha o hecho de una empresa se vuelve a verificar abriendo la fuente, no desde memoria. Si la fuente no lo sostiene, la pieza falla.

**Regla de reserva.** Si una pieza falla dos veces o le falta un insumo (`R-OPS-02`), se publica en su lugar una pieza de `reserva/` (reels evergreen que ya pasaron el control) para no romper `R-FRE-01`. La pieza original vuelve a la cola con una nota en `Notas` y se avisa a Tomás.

## Reglas de guion

- Duración: 45 a 75 segundos (`R-FOR-01`), unas 120 a 190 palabras.
- Estructura: situación, tensión, dato y cierre. Una sola idea.
- El hook de la columna `Hook` se dice y se ve en pantalla en los primeros 2 segundos. Si hace falta reescribirlo, mantener la promesa y avisar.
- Voz de pares en voseo rioplatense, primera persona del plural para el equipo (`R-TON-01`).
- Etapa del mes (sección 5.2): en diciembre la sigla técnica va al final y nunca en el hook (`R-TON-03`); desde enero, cada sigla se explica la primera vez.
- CTA: el de la columna `CTA`, uno solo, en imperativo con voseo (`R-CTA-01` a `R-CTA-03`). Revisar la fase: nada del curso antes del 1/3 (`R-EMB-02`) y la lista prohibida desde el 8/3 (`R-CTA-04`).
- Nunca dirigirse a aspirantes (`R-AUD-01`). Nunca prometer empleo ni salarios (`R-TON-02`).
- Patrones prohibidos `R-EST-01` a `R-EST-11`: revisarlos frase por frase antes de mostrar el guion. Usar la skill `human-writing` si está disponible.
- Personas o resultados reales: solo si ya pasaron y hay autorización (`R-REAL-01` a `R-REAL-03`).
- Fuentes: la cifra va en la voz cuando suma credibilidad («según…») y la fuente completa va en el caption y en `fuentes.md`, porque en pantalla solo pueden aparecer las palabras de los subtítulos.
- Un hecho de una empresa nunca dice más que su fuente: conservar los cuantificadores y restricciones del original («una sola maqueta», «casi entero», «uno de los primeros») y no agregar acciones que la fuente no menciona. Ejemplo (P002): «construyó en físico solo la nariz» dice más que «hizo una sola maqueta, la de la nariz».
- Cada pronombre con su antecedente claro («el día en que comprás el producto», no «el día en que lo comprás» después de «una idea»).
- Fechas sensibles: revisar la sección 13 (por ejemplo, el 24/3 sin humor ni hot take).

## Reglas visuales (todas las plantillas)

- Formato 1080×1920, 30 fps. Todo lo importante dentro de la safe zone de Instagram Reels.
- Fondo oscuro; blanco para casi todo; naranja `#FE9900` solo en detalles que llamen la atención; degradés sutiles con `#003638`, `#085C5E`, `#013D3D` y `#F1FAF9` (`R-FOR-05`).
- IBM Plex Sans para el texto e IBM Plex Mono solo si la palabra rotulada también se dice.
- Subtítulos siempre: IBM Plex blanco, palabra destacada en naranja, borde negro muy sutil y sombra suave. Se ocultan durante las animaciones a pantalla completa.
- En pantalla aparecen únicamente palabras que dice la voz. Sin rótulos extra, sin temporizadores, sin logos de terceros.
- Animaciones minimalistas y conceptuales, con la influencia explícita de la «Guía maestra de motion minimalista»: cada animación tiene que explicar lo que se dice, no decorarlo.
- Nada de video generado por IA. Todo se dibuja con código.

## Plantillas

Cada plantilla es un componente reutilizable en `plantillas/<letra>/` (Remotion, con `@remotion/three` si lleva 3D). **Si la carpeta de la plantilla no existe, construila la primera vez que una pieza la necesite**, documentala en `plantillas/<letra>/README.md` (qué datos recibe, qué escenas tiene) y reutilizala desde ahí. Las piezas siguientes solo cambian el guion y la ficha de datos, no el código.

| Plantilla | Gramática | Ejemplos del calendario |
|---|---|---|
| **A · Objeto** | Un objeto cotidiano protagonista en un mundo oscuro que se transforma a medida que avanza la explicación; el concepto aparece como cambio del objeto y la sigla al final. Plano continuo, casi sin cortes | TRL con una tostadora, TRIZ, filas del supermercado, grafos del colectivo |
| **B · Cuentas** | Cuenta ingenua → giro → desarme del número en partes → resultado real → pregunta. Números en caja, desglose tipo ticket, unidades en grilla | Costo de cada cliente, margen de un emprendimiento, tablero de tres números |
| **C · Historia** | Línea de tiempo con un objeto icónico del caso, el momento del giro y la lectura con un marco. Solo hechos públicos con fuente | Kodak, Slack, Dyson, Post-it, Instagram, Juicero |
| **D · Método** | Pasos, comparaciones, estructuras y listas: un diagrama que se construye pieza por pieza al ritmo de la voz. Variantes: pasos, comparación A/B, lista curada, reseña | Design Thinking, sprint, smoke test, IID frente a Industrial, reseñas de libros, curadurías |
| **E · Conversación** | Tipográfica: la pregunta, la postura o el hot take como protagonista, con formas mínimas que acompañan el argumento y un cierre que abre la conversación | Debates, preguntas a la comunidad, Respondemos, hot takes de marzo |

Orden de construcción: **D** primero (la mitad de los reels del período), después **A** y **C** (concentradas en diciembre), **E** antes de marzo (16 piezas ese mes) y **B** al final (5 piezas en total).

## Voz

- Español rioplatense con voseo en todos los reels (`R-FOR-01`).
- Motor: **voz de marca sintética** clonada con Qwen3-TTS a partir de `assets/voz/voz_marca.wav` (detalles en `assets/voz/README.md`). Nunca usar la voz de Tomás ni de otra persona real. No usar Kokoro: no tiene acento rioplatense.
- Generar frase por frase y unir con pausas naturales, para poder regenerar solo la frase que falle.
- Números, siglas y cifras escritos como se dicen en el texto que va al motor de voz («siete siete siete», «te te eme», «tres de»).
- Control de la voz: transcribir cada frase con Whisper y compararla con el texto. Si falta o cambia una palabra (por ejemplo «chicar» en lugar de «achicar»), regenerar esa frase. Revisar que los verbos en voseo lleven el acento en la última sílaba («comentá», «guardalo»).
- Todo lo anterior lo hace `python3 herramientas/voz.py videos/<ID>-<fecha>` a partir de `voz/frases.json` (`tts` es lo que lee el motor, `texto` lo que va en subtítulos). Deja `voz.wav`, `segmentos.json`, `words.json` (tiempos por palabra con faster-whisper) y `control.json`. Si la corrida se corta, al relanzarla retoma desde la última frase hecha.
- Requisitos: `pip install qwen-tts faster-whisper soundfile num2words`. La primera corrida descarga los modelos (unos 5 GB).

## Música y sonido

- Música ambiental tipo binaural, limpia y constante, a volumen bajo y de fondo, sin sonidos de viento, agua u olas.
- Efectos de sonido «tech» reales de la biblioteca gratuita de Pixabay: pocos, cortos, suaves, con pocos agudos y sin campanas. Ubicarlos sobre los golpes con librosa (onsets de la voz).
- Música e imágenes siempre con licencia libre (`R-FOR-06`).

## Entregables por pieza

Carpeta `videos/<ID>-<aaaa-mm-dd>/`:

- `guion.md`: guion final con el hook marcado y el CTA.
- `plan.md`: plantilla, escenas y tiempos.
- `fuentes.md`: cada dato con URL y fecha de verificación.
- `caption.txt`: si la columna `Caption` está vacía, escribirlo con `R-FOR-04`.
- `<ID>_video_voz.mp4`: video editado solo con la voz.
- `<ID>_musica_sfx.wav`: música y efectos unificados, en un archivo aparte.

- `qa.md`: resultado del control de calidad, con quién lo revisó y qué se corrigió.
