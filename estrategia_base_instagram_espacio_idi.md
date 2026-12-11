---
documento: Estrategia base de contenido de Instagram · Espacio IDI
version: 2.1
fecha_version: 2026-12-11
periodo: 2026-12-01 a 2027-03-31
reemplaza_a: Documento maestro de Instagram del 2026-11-28
calendario_asociado: "Calendario Espacio IDI dic 2026 – mar 2027" (planilla / CSV)
idioma_del_contenido: español rioplatense, voseo
---

# Estrategia base de contenido de Instagram · Espacio IDI

## 0. Instrucciones para la IA que usa este archivo

- Este archivo define **por qué** se publica cada cosa y **bajo qué reglas**. El calendario (CSV) define **qué** se publica y **cuándo**.
- Este archivo no nombra piezas concretas ni cuenta piezas. Si el calendario cambia, las reglas siguen valiendo.
- Las únicas fechas que hay acá son los límites de fase (sección 6) y los feriados y días sensibles (sección 13).
- Si una pieza del calendario contradice una regla, **se corrige la pieza**, no este archivo. Este archivo cambia solo si cambia una decisión de fondo (ICP, producto, fecha de inicio del curso).
- Cada regla tiene un ID (por ejemplo `R-CTA-03`). Citá el ID cuando señales un incumplimiento.
- Usos típicos: generar una pieza nueva, reescribir un hook, un CTA o un caption, revisar el calendario o proponer un reemplazo. Para revisar, seguí la sección 14.
- No inventes datos que este archivo marca como «a confirmar» (sección 15). Si una pieza los necesita, escribí «a confirmar».

### 0.1 Estructura del calendario (Google Sheet)

El calendario tiene tres pestañas.

**`IA · Publicaciones`**: todas las publicaciones de feed. La IA diseña, redacta y publica cada fila.

| Columna | Contenido |
|---|---|
| `ID` | Identificador fijo de la pieza (`P001`…). No cambia aunque la pieza cambie de fecha |
| `Fecha` | Texto `d/m/aaaa`. Leer siempre como día/mes/año |
| `Hora` | Hora de publicación (Argentina) |
| `Formato` | `Motion graphics` (reel), `Carrusel` o `Talking head` (reel grabado por Tomás que la IA edita) |
| `Serie` | Serie de la sección 9, vacía si no pertenece a ninguna |
| `Pilar` | Pilar de la sección 8 |
| `Enfoque` | `Educativo`, `Autoridad`, `Comunidad`, `Reseñas` o `Noticias` |
| `Hook`, `Ángulo`, `CTA` | Gancho, desarrollo y llamado a la acción |
| `Caption` | Copy de la publicación. Si está vacío, la IA lo escribe en el lote semanal |
| `Producción` | `Evergreen`, `Investigación la semana de publicación`, `Espera insumo de Tomás` o `Edición de grabación + B-roll de bancos gratuitos` |
| `Insumo humano` y `Insumo antes del` | Qué necesita la pieza de Tomás y hasta cuándo |
| `Pareja` | IDs relacionados: el carrusel de un reel o la historia que alimenta un reel |
| `Revisión obligatoria` | `Sí` o `No`. Con `Sí`, la pieza no se publica hasta que Tomás la aprueba |
| `Estado` | `Pendiente`, `En producción`, `Aprobado`, `Publicado` o `Salteado` |
| `Fuentes`, `Link del archivo`, `Notas` | URLs de las fuentes usadas, archivo final e información extra (Tomás pega acá los insumos) |

**`Tomás · Tareas`**: lo que hace Tomás. Incluye historias (la API de Instagram no publica stickers), grabaciones de talking head, insumos para la IA, experimentos reales y la aprobación semanal. Las historias de Radar las publica el agente de Radar.

**`Fuentes`**: datos verificados (dato, URL, fecha de verificación, IDs que lo usan). Antes de buscar una cifra, revisá si ya está acá; después de verificar una nueva, agregala.

**Reglas de operación para la IA:**

- `R-OPS-01`: publicá solo filas con `Estado = Aprobado`, o con `Revisión obligatoria = No` y `Estado = Pendiente` o `En producción`. Al publicar, cambiá el `Estado` a `Publicado`.
- `R-OPS-02`: si una pieza espera un insumo que no llegó en la fecha de `Insumo antes del`, usá la versión de respaldo (preguntas de mensajes directos o una pieza de la reserva) y avisá en `Notas`.
- `R-OPS-03`: producí por lotes semanales. Cada jueves armá las piezas de la semana siguiente; el reel y el carrusel de una misma `Pareja` salen de la misma investigación.
- `R-OPS-04`: si movés una pieza, mové también sus pares y corregí las referencias a fechas en otros textos.

---

## 1. Fuentes

- La información sobre el producto y la carrera sale de los documentos de Espacio IDI (Curso, App, Comunidad y Ecosistema), del folleto del plan de estudios de IID y del documento maestro de IID.
- Cualquier dato que no figure en esas fuentes (fechas de inscripción, cupos, costos) es un supuesto a confirmar (sección 15).

---

## 2. El producto

### 2.1 Espacio IDI como ecosistema

Espacio IDI es un ecosistema creado por estudiantes de Ingeniería en Innovación y Desarrollo (IID) de la Universidad Siglo 21. Lo coordinan Tomás Fossatti e Isvara Rojas, con aval de la Dirección de la carrera. En este período aparecen tres componentes:

| Componente | Qué es | Papel en el contenido |
|---|---|---|
| Comunidad | Redes, Radar IDI, innovatones, visitas a empresas y podcast | Es la cara visible de la cuenta durante todo el período |
| Curso (Espacio IDI - Curso) | El producto hacia el que apunta la estrategia | Se presenta recién en marzo |
| App (Espacio IDI - App) | Copiloto digital que acompaña al curso entre clases | Aparece en marzo como respuesta a cómo sostener el ritmo entre clases |

### 2.2 Espacio IDI - Curso

| Aspecto | Qué dicen los documentos |
|---|---|
| Para quién | Exclusivo para estudiantes regulares de IID. Cohorte de 15 a 20 personas, calibrada de 2º/3º a 5º año según la edición. Incluye a quienes tienen un proyecto en marcha y a quienes tienen actitud pero no saben qué rol o especialización elegir |
| Duración y ritmo | De 8 a 10 semanas, en paralelo a la cursada, en contraturno y sin superponerse con mesas. Dos clases presenciales obligatorias por semana, una clínica virtual opcional y misiones de campo entre clases |
| Dónde | Aula Zona E «Activá tu Gen emprendedor» del Campus Siglo 21, con mini tarima, televisor táctil y mesas modulares |
| Premisa 1: Regla Anti-YouTube | Lo que se puede consultar en internet, en apuntes o en una IA queda fuera del aula. Las clases se usan para modelar criterio con referentes activos, practicar en tarima, negociar y auditar evidencia |
| Premisa 2: sin ideas ficticias | Desde la primera semana se trabaja sobre desafíos reales de organizaciones patrocinadoras (Plan A) o sobre proyectos activos con usuarios o contexto real (Plan B) |
| Admisión | Por coachability, sin promedio mínimo ni idea previa. Grabación basal breve sin edición, entrevista breve y pre-work obligatorio |
| Evaluación | Sin exámenes escritos. Se evalúan la evidencia de campo, el rigor técnico y económico (TRL, TTM, unit economics), el desempeño bajo presión y la honestidad en el diario de decisiones |
| Certificación | Exige una validación externa verificable: venta trazable a compradores que no sean familiares, orden de compra o piloto con compromiso escrito, con reglas antifraude. Sin esa validación se entrega una constancia de participación y el portafolio documentado |
| Presupuesto del estudiante | Cero dólares en licencias, APIs, pauta paga o insumos costosos |

### 2.3 Qué resuelve el curso

El curso no repite la teoría que ya dan materias como Metodología de Diseño y Planificación de Proyectos, Innovación de Procesos y Diseño de Proyectos, Costos de Proyectos, Marketing Digital o Metodología de Gestión y Dirección de Proyectos. Se concentra en cinco vacíos operativos del plan:

1. **Prototipado funcional rápido** con herramientas gratuitas.
2. **Métricas puente entre ingeniería y negocio:** TRIZ, TRL, TTM y contabilidad de la innovación (unit economics y CAC experimental), antes de proyectar un VAN.
3. **Fricción real de mercado:** entrevistas conductuales al estilo The Mom Test y pruebas de demanda, en lugar de encuestas entre conocidos.
4. **La tensión de identidad del IID:** traducir un mismo proyecto a cinco registros (técnico, operativo, financiero, usuario y público) y diferenciarse de Ingeniería Industrial y de Administración.
5. **Defensa bajo presión:** exposiciones sin notas ni diapositivas, objeciones cruzadas, Failure Friday y simulaciones de crisis o de directorio.

### 2.4 Espacio IDI - App

- Es una PWA exclusiva para estudiantes de IID que funciona como copiloto y project manager con IA.
- Divide cada entregable en tareas de 30 a 90 minutos, dentro de un horizonte de dos semanas.
- Pide evidencia y cumple un rol socrático: cuestiona supuestos y no redacta el entregable.
- Lo que el estudiante conversa con la IA no entra en la evaluación.
- Sirve para proyectos con o sin código.
- Ofrece la rutina «Me trabé», con apoyo conceptual, de decisión o externo.
- `R-APP-01`: está en etapa de MVP. No le prometas funciones que no estén en esta lista.

---

## 3. ICP: el estudiante actual de IID

- El ICP es el estudiante regular de IID de la Universidad Siglo 21, modalidad presencial, sedes Campus y Nueva Córdoba.
- El curso está calibrado de 2º a 5º año. El contenido también le habla a 1º año, porque es quien más tiempo va a pasar en la comunidad.
- En todos los años conviven dos actitudes: quien ya tiene un proyecto en marcha y quien tiene ganas pero no sabe qué rol o especialización elegir.

| Año | Materias de referencia | Qué necesita | Qué le pide el curso | Temas que le hablan |
|---|---|---|---|---|
| 1º | Introducción a la Innovación, Innovación Tecnológica, Ciudades Inteligentes, Herramientas Matemáticas I y II | Entender qué hace un IID y para qué sirven materias que parecen sueltas | Queda fuera de la calibración del curso (a confirmar si puede postularse) | Qué es IID, materias aplicadas a escenas cotidianas, métricas explicadas con objetos, comunidad |
| 2º | Metodología de Diseño y Planificación de Proyectos, Estadística I, Investigación Operativa, Cálculo Avanzado | Primer contacto con proyectos y una forma de ubicarse en la carrera | Descubrimiento conductual, prototipo mínimo (TRL 1 a 3), costos directos y honestidad técnica | Entrevistas, MVP, escala TRL, hot takes sobre formatos de clase |
| 3º | Innovación de Procesos y Diseño de Proyectos (Agile y Scrum), Costos de Proyectos, Análisis y Diseño de Software, Seminario de Práctica | Proyectos más grandes y algo para mostrar en una práctica | Lo mismo que en 2º, con más exigencia de evidencia | Sprint, costos, caso de portafolio, presupuesto cero |
| 4º | Marketing Digital, Gestión de la Calidad, Riesgos y Evaluación de Proyectos, Desarrollo Emprendedor, Práctica Profesional, Metodología de Gestión y Dirección de Proyectos, Factibilidad y Viabilidad | Validar comercialmente y presentar ante un directorio | Smoke test o cartas de intención, unit economics, estimación de TTM, TRL 4 y defensa ante directorio | Smoke test, CAC experimental, preguntas de quien decide, titular de LinkedIn |
| 5º | Ingeniería Artificial, Emprendimientos Universitarios, Seminario Final de Innovación y Desarrollo | Cerrar la carrera con un piloto y evidencia verificable | Piloto en entorno real (TRL 4 a 5), métricas de impacto y defensa ante un panel externo, articulable con el Seminario Final | Evidencia para portafolio, validación externa, pivotes documentados |

- `R-ICP-01`: si una pieza apunta a un año en particular, decilo en el ángulo o en el caption.
- `R-ICP-02`: ningún año puede quedar un mes entero sin piezas que le hablen.

---

## 4. Dolores y respuestas

La forma de nombrar los dolores cambia según el mes:

- **Diciembre y enero:** aparecen como tema.
- **Febrero:** se nombran desde la práctica de quien construye algo real.
- **Marzo:** los hot takes los convierten en un enemigo común, y el curso aparece como el lugar donde se resuelven.

| ID | Dolor | Respuesta del curso | Dónde se trabaja en el contenido |
|---|---|---|---|
| D01 | Proyectos de materias sobre ideas inventadas que terminan con la nota | Prohibición de ideas ficticias, Plan A y Plan B | Evidencia y defensa (febrero); hot takes y presentación del curso (marzo) |
| D02 | Clases expositivas con contenido que ya está en internet | Regla Anti-YouTube y referentes activos en tarima | Cómo se aprende; serie Hot take (marzo) |
| D03 | Teoría aprobada que no se sabe aplicar a un proyecto real | Misiones de campo y trabajo sobre problemas reales en cada clase | La materia en la calle (enero); hot takes sobre evaluación (marzo) |
| D04 | Distancia con la tecnología y mala experiencia del estudiante | App con seguimiento, tareas claras y rol socrático; Test de Honestidad Técnica | Cómo se aprende; hot takes sobre IA y experiencia del estudiante (marzo) |
| D05 | No saber qué rol o especialización elegir | Admisión sin idea previa e inclusión de perfiles sin rumbo. En la App, el Explorador de familias de problemas funciona como hipótesis, nunca como veredicto | IID por dentro (enero); Comunidad (febrero) |
| D06 | La duda de si un IID es ingeniero o administrador | Cinco registros y diferenciación frente a Industrial y Administración | IID por dentro (enero); duelo de registros (marzo) |
| D07 | No tener lenguaje para mostrar avance ante el negocio | Métricas puente: TRL, TTM, unit economics y CAC experimental | Métricas y métodos (todo el período) |
| D08 | Validar con encuestas entre amigos | Entrevistas conductuales (The Mom Test) y pruebas de demanda | Métricas y métodos; Evidencia y defensa (diciembre a marzo) |
| D09 | Miedo a presentar y a las preguntas difíciles | Defensa a ciegas, objeciones cruzadas y simulación de directorio | Evidencia y defensa (diciembre, febrero y marzo) |
| D10 | Falta de presupuesto para prototipar | Regla de presupuesto cero y prototipado con herramientas gratuitas | Serie Prototipo con presupuesto cero |
| D11 | Llegar a la búsqueda laboral sin evidencia | Acreditación por validación externa, portafolio documentado y diario de decisiones | IID por dentro (enero); Evidencia y defensa (marzo) |
| D12 | Perder el ritmo entre clases | App con horizonte de dos semanas, tareas cortas y rutinas | Presentación de la App y piezas de destrabe (marzo) |
| D13 | Miedo a equivocarse en público | Failure Friday y pivotes documentados | Series Failure Friday y Proyecto en vivo (febrero y marzo) |
| D14 | Usar la IA para tapar lo que no se sabe | Test de Honestidad Técnica y rol socrático de la App | Reseñas de uso de IA (enero); serie Anti-Humo y hot takes (marzo) |

- `R-DOL-01`: entre febrero y marzo, cada dolor (D01 a D14) tiene que tener al menos una pieza.
- Si al editar el calendario algún dolor queda sin cubrir, reemplazá una pieza de un dolor que ya tenga varias.

---

## 5. Audiencia y embudo

### 5.1 Audiencia directa e indirecta

- **Audiencia directa:** estudiantes actuales de IID. Todas las piezas les hablan solo a ellos. El vos, los ejemplos y las preguntas dan por hecho que la persona cursa la carrera.
- **Audiencia indirecta:** aspirantes y público curioso por la innovación. Llegan porque ven el contenido y se reconocen en él.
- `R-AUD-01`: ninguna pieza se dirige a aspirantes, los menciona ni los invita a nada.
- `R-AUD-02`: si un aspirante escribe por mensaje directo, se le responde con amabilidad y se lo deriva a la landing. Esa conversación no se convierte en contenido.
- `R-AUD-03`: Espacio IDI se presenta como una comunidad de innovación, desarrollo e ingeniería. La carrera de IID es tema central solo en enero, y ninguna pieza debe leerse como promoción de la carrera universitaria.

### 5.2 Embudo de cuatro meses

| Mes | Etapa | Tema central | Lenguaje | Relación con el curso |
|---|---|---|---|---|
| Diciembre | TOFU | Innovación para curiosos: inventos, casos de empresas, cómo se prueba una idea | Accesible. La sigla técnica aparece al final, nunca en el hook | No se nombra. Se instalan ideas que el curso usa después: escala de madurez, prueba rápida, entrevistas |
| Enero | MOFU | La carrera de IID: materias, roles, identidad y evidencia | Técnico. Cada sigla se explica la primera vez que aparece | No se nombra. Se muestran vacíos que conviene completar con práctica |
| Febrero | BOFU | Innovación, desarrollo e ingeniería aplicada: I+D, validación, defensa, construir en público | Técnico y de nicho, sin foco en la carrera ni en las mesas | No se nombra. Los problemas que resuelve se nombran de forma directa. Al cierre del mes puede haber un adelanto que genere expectativa sin explicar de qué se trata |
| Marzo | Conversión | Temas del curso y hot takes sobre cómo se enseña y se aprende | Picante y creativo, siempre con argumento | Primera semana: presentación clara. Desde el 8/3: hot takes y piezas que muestran otra forma de aprender, con CTA implícito |

**Por qué este orden:**

- **Diciembre:** la audiencia está de vacaciones y consume contenido liviano, así que conviene ganar alcance.
- **Enero:** ese público se filtra hacia los temas de la carrera.
- **Febrero:** la cuenta se instala como comunidad que construye.
- **Marzo:** empieza el cursado, y el curso pasa al centro justo cuando el estudiante decide en qué invertir su cuatrimestre.

- `R-EMB-01`: las semanas que cierran un mes pueden adelantar el tono del mes siguiente.
- `R-EMB-02`: el curso no se presenta como producto antes del 1/3.

---

## 6. Reglas de llamado a la acción (CTA)

| Fase | Qué se puede pedir | Qué está prohibido |
|---|---|---|
| 1/12 al 28/2 | Interacción: guardar, compartir, comentar, responder una encuesta o un quiz, mandar una pregunta por la caja o por mensaje directo, anotar fechas de una convocatoria del Radar | Mencionar el curso como producto o derivar a una inscripción |
| 1/3 al 7/3 | Presentar el curso con claridad: qué es, para quién, cómo funciona, cómo se entra y cómo se certifica. Enlace a la información en el perfil, sticker de enlace en historias, respuestas por mensaje directo | Inventar fechas, cupos o costos. Todo dato faltante se publica como «a confirmar» |
| 8/3 al 31/3 | Contenido que demuestra que entendemos los problemas del estudiante, con el curso como contexto donde eso se practica. El enlace sigue fijo en el perfil y los mensajes directos se responden con información | Las palabras de la lista `R-CTA-04` o cualquier equivalente |
| Todo el período | Hablarle al estudiante actual de IID | Dirigirse a aspirantes, prometer empleos o certezas vocacionales |

- `R-CTA-01`: un solo pedido por pieza, en voseo e imperativo. Ejemplos: «Guardalo para tu próximo proyecto», «Comentá dónde lo aplicarías», «Mandá tu respuesta en la caja de preguntas».
- `R-CTA-02`: el pedido corresponde a la pieza:
  - un carrusel de referencia pide guardar;
  - un caso pide compartir;
  - un debate pide la postura en comentarios;
  - una historia pide votar o responder.
- `R-CTA-03`: no uses infinitivos como CTA («Guardar», «Compartir», «Votar»). Siempre en imperativo con voseo.
- `R-CTA-04`: lista prohibida desde el 8/3, en piezas, captions e historias: «inscribite», «anotate», «sumate», «es gratis», «cupos limitados», «últimos lugares», «no te lo pierdas», «link en bio para inscribirte», y cualquier equivalente.
- `R-CTA-05`: **CTA implícito de marzo.** La persona ve un problema propio bien explicado, ve que existe un lugar donde se trabaja y llega sola a la conclusión. Cada pieza de marzo tiene que poder sostenerse como contenido educativo aunque el curso no existiera.

---

## 7. Frecuencia, formatos y enfoques

### 7.1 Frecuencia

| Formato (valor en el CSV) | Ritmo | Para qué se usa |
|---|---|---|
| `Motion graphics` (reel) | Mínimo un reel por día, sin excepciones (cuenta también el talking head). Algunos días suman un segundo reel | Pieza principal del día y la que gana alcance. Se produce en motion graphics con voz en off, sin depender de grabaciones |
| `Talking head` (reel) | Ocasional, solo para historias reales del equipo | Failure Friday, quiénes somos y experiencias propias. Lo graba Tomás y la IA lo edita |
| `Carrusel` | Alrededor de cuatro por semana como segunda publicación del día, con menos en marzo | Versión guardable de un tema: pasos, listas, comparaciones, plantillas, definiciones. Puede acompañar al reel del día o abrir un tema propio |
| `Historia` | Entre tres y cuatro dinámicas planificadas por semana, con Radar IDI al menos una vez por semana | Encuestas, quizzes, cajas de preguntas, sliders y debates. Las respuestas alimentan reels posteriores. El Radar convive con el agente que publica oportunidades, sin duplicar convocatorias |

- `R-FRE-01`: todos los días del período tienen al menos un `Motion graphics`.
- `R-FRE-02`: sin carrusel el 24/12, el 31/12 y el 25/3.
- `R-FRE-03`: si se atrasan piezas, se recuperan en los días siguientes con un máximo de tres piezas de feed y dos reels por día, sin sumar piezas el 24/12, el 25/12 ni el 31/12. Las piezas recuperadas conservan su orden y sus pares.

### 7.2 Enfoques (columna `Enfoque`)

| Enfoque | Definición |
|---|---|
| Educativo | Explica un concepto, un método o una herramienta con un ejemplo aplicable. Es la base de todos los meses porque es lo que se guarda y se comparte |
| Autoridad | Casos con lectura propia, opiniones con argumento y hot takes. Crece a medida que la cuenta gana derecho a opinar |
| Comunidad | Preguntas, debates, respuestas a la audiencia y series donde se muestra el propio proceso |
| Reseñas | Libros, herramientas y recursos, siempre diciendo para quién sirven y para quién no |
| Noticias | Curaduría verificable: balances, convocatorias, ferias y novedades. Queda acotada porque la actualidad no se puede anticipar con meses de anticipación |

### 7.3 Proporción de enfoques por mes

Es un porcentaje orientativo sobre el total de piezas de feed del mes (sin contar historias).

| Enfoque | Diciembre | Enero | Febrero | Marzo |
|---|---|---|---|---|
| Educativo | 45 a 55 % | 40 a 50 % | 35 a 45 % | 35 a 45 % |
| Autoridad | 20 a 25 % | 18 a 25 % | 18 a 25 % | 35 a 45 % |
| Comunidad | 12 a 18 % | 18 a 25 % | 20 a 28 % | 12 a 18 % |
| Reseñas | 5 a 10 % | 5 a 10 % | 8 a 12 % | hasta 5 % |
| Noticias | 5 a 10 % | hasta 8 % | hasta 5 % | hasta 5 % |

- `R-ENF-01`: después de agregar o sacar piezas, cada enfoque tiene que seguir dentro de su rango. Si se sale, compensalo dentro del mismo mes.
- **Lógica de los rangos:**
  - el educativo sostiene los cuatro meses;
  - comunidad sube en enero y febrero, cuando la audiencia ya se reconoce;
  - autoridad llega a su pico en marzo con los hot takes;
  - noticias baja a medida que el contenido se vuelve de nicho.

---

## 8. Pilares de contenido

Inferí el pilar de cada pieza desde `Hook` y `Ángulo`. «No» significa que ese pilar no debe aparecer en ese mes.

| Pilar | Qué cubre | Enfoques habituales | Dic | Ene | Feb | Mar |
|---|---|---|---|---|---|---|
| Métricas y métodos | Escala de madurez, tiempo de llegada al mercado, CAC, unit economics, TRIZ, Lean Startup, Design Thinking, marcos de validación y de decisión (en diciembre, sin siglas en el hook) | Educativo, Reseñas | Alto | Medio | Alto | Medio |
| Casos y lecturas | Casos de empresas con hechos públicos y curaduría de novedades | Autoridad, Noticias | Alto | Medio | Medio | Bajo |
| IID por dentro | Plan de estudios, materias, roles, incumbencias, identidad | Educativo, Autoridad | No | Alto | Bajo | Bajo |
| Evidencia y defensa | Validación, prototipo con presupuesto cero, entrevistas, defensa, portafolio, el curso | Educativo, Autoridad | Bajo | Medio | Alto | Alto |
| Comunidad | Preguntas, debates, devoluciones, procesos propios mostrados en serie | Comunidad | Medio | Medio | Medio | Medio |
| Cómo se aprende | Hot takes sobre formatos de clase, evaluación, actualización, tecnología y experiencia del estudiante | Autoridad, Comunidad | No | No | Bajo | Alto |

- `R-PIL-01`: **un caso de empresa, una sola pieza** en todo el período. Si aparece dos veces, la segunda tiene que traer un ángulo distinto y no repetir la historia.
- `R-PIL-02`: un concepto puede volver solo si sube de nivel. Ejemplo: la escala de madurez explicada con un objeto en diciembre puede volver en febrero aplicada a proyectos sin código.
- `R-PIL-03`: los marcos pensados para fundadores o empresas (negociación, embudos de usuarios, financiamiento de la innovación) entran solo con el ejemplo de un proyecto que un estudiante puede llevar adelante.
- `R-PIL-04`: las materias del plan se nombran en enero. En febrero y marzo los conceptos se presentan desde la práctica, sin girar alrededor de la carrera.

---

## 9. Series y ángulos recurrentes

El calendario decide en qué días aparecen las series. Esta tabla define cómo funcionan.

| Serie o ángulo | Mecánica | Cuándo | Regla |
|---|---|---|---|
| Explicado con un objeto | Un concepto de innovación explicado con un objeto cotidiano, con la sigla al final | Diciembre y enero | El objeto tiene que entenderse sin saber nada del tema |
| Caso con lupa | Un caso de empresa conocido, leído con un marco (prototipado, pivote, tiempo de llegada al mercado) | Diciembre, alguno en enero | Solo hechos públicos y cifras con fuente |
| La materia en la calle | Una materia del plan aplicada a una escena cotidiana (colas, grafos, costos) | Enero | Mostrar el uso antes que la teoría |
| Par reel y carrusel | El reel explica un tema y el carrusel del mismo día lo deja en formato guardable | Todo el período | Si se mueve uno, se mueve el otro |
| Historia que vuelve como reel | Una caja de preguntas, una encuesta o un pedido de material en historias, que se responde después en un reel | Todo el período | La historia va antes que el reel. Tiene que haber una versión de respaldo por si responde poca gente |
| Respondemos | Preguntas de la caja de historias respondidas en un reel, en general los domingos | Todo el período | Si no llegan preguntas, se responden las más frecuentes en mensajes directos |
| Debate | Una pregunta que divide opiniones, con postura propia argumentada y pedido de opiniones | Todo el período | Puede ir precedido por una encuesta en historias sobre la misma pregunta |
| Radar IDI | Convocatorias, eventos y programas en historias cada semana, más un resumen en feed una vez por mes | Todo el período | Cada oportunidad lleva una explicación muy breve de en qué consiste. Fechas y requisitos se verifican antes de publicar |
| Prototipo con presupuesto cero | Herramientas y desafíos sin gastar en licencias ni pauta | Diciembre, febrero y marzo | Condiciones del plan gratuito verificadas el día de publicación |
| Proyecto en vivo | Un proyecto real seguido por capítulos: problema, hipótesis, validación con cero pesos, lo que salió mal y el dato que hizo cambiar de rumbo | Febrero | Los capítulos van en orden. Cada hook se escribe después de que pasó lo que cuenta |
| Failure Friday | Un fracaso o pivote documentado del equipo, contado por Tomás en talking head (o de la comunidad, con permiso) | Estreno en febrero, después todos los viernes de marzo | Siempre en viernes. La numeración se corrige si una entrega cambia de lugar |
| Hot take | Una crítica a un formato o práctica de enseñanza, con argumento y salida práctica | Marzo, desde el 8/3 | Ver `R-TON-05` |
| Anti-Humo | Auditoría de datos, fuentes y uso de IA sobre un pitch o una afirmación | Marzo | El material auditado es ficticio y lo escribe el equipo |

---

## 10. Objetivos e indicadores

| Mes | Objetivo | Indicador principal | Indicadores de apoyo | Cómo leerlo |
|---|---|---|---|---|
| Diciembre | Crecer la audiencia con innovación accesible para cualquier curioso | Alcance a no seguidores y compartidos por pieza | Seguidores nuevos, reproducción completa de reels | Si sube el alcance y no los seguidores, el hook funciona pero el perfil todavía no retiene |
| Enero | Llevar la audiencia hacia los temas de IID | Guardados y visitas al perfil | Respuestas a historias, proporción que se declara estudiante de IID en la encuesta de año de cursado | Muchos guardados en piezas de carrera confirman que el público de diciembre se interesa por IID |
| Febrero | Instalar la comunidad de innovación y desarrollo y nombrar los problemas de quien construye | Mensajes directos y respuestas a historias | Guardados en piezas de nicho, comentarios en los debates | Los mensajes muestran qué dolores pesan más y orientan el tono de marzo |
| Marzo | Que el curso aparezca como la solución lógica | Mensajes que preguntan por el curso, clics en el enlace del perfil, postulaciones a la entrevista | Compartidos de los hot takes, preguntas en la caja de la semana de presentación, retención de seguidores | Las consultas espontáneas, sin pedido explícito, validan que el CTA implícito funciona |

**Medición y ajuste:**

- Las metas numéricas se fijan con la línea base de la cuenta al 30/11 (a confirmar).
- Revisión semanal: qué pieza rindió más, por qué (hook, formato o tema) y qué se repite la semana siguiente.
- **Reels:** mirar la retención a los 3 y a los 15 segundos. Si cae antes del segundo 3, se reescribe el hook y se mantiene el tema.
- **Carruseles:** mirar cuántos llegan a la última lámina y los guardados.
- Si un formato o tema rinde muy por encima del resto, se le da más lugar en el calendario, siempre dentro de los rangos de `R-ENF-01`.

---

## 11. Reglas de formato

| ID | Formato | Reglas |
|---|---|---|
| R-FOR-01 | Reel (`Motion graphics`) | De 45 a 75 segundos. Hook dicho y escrito en pantalla en los primeros 2 segundos. Estructura: situación, tensión, dato y cierre. Una idea por reel. Voz en off en español rioplatense y subtítulos siempre. Animaciones minimalistas y conceptuales que acompañan lo que se dice. En pantalla solo aparecen las palabras de los subtítulos. Todo lo importante va dentro de la zona segura de Instagram Reels |
| R-FOR-02 | Carrusel | De 6 a 10 láminas. La portada es el hook, con 12 palabras como máximo. Una idea por lámina, de 25 a 40 palabras, sin párrafos corridos. La penúltima lámina suma una implicancia y la última resume lo guardable. Fuente visible cuando hay un dato. Los ejemplos ilustrativos se marcan como tales |
| R-FOR-03 | Historia | Una dinámica por historia (encuesta, quiz, caja de preguntas, slider o debate), con la pregunta legible en el primer segundo. Lo que se pregunta en historias vuelve como reel |
| R-FOR-04 | Caption | La primera línea amplía el hook. Entre 3 y 6 líneas, con una idea extra que no está en la pieza. Desde el 8/3, sin pedidos de inscripción ni equivalentes |
| R-FOR-05 | Identidad visual | Fondos oscuros, blanco para casi todo el texto y naranja `#FE9900` solo para detalles que llamen la atención. Degradés sutiles con la paleta oficial (`#003638`, `#085C5E`, `#013D3D`, `#F1FAF9`). IBM Plex Sans para textos, IBM Plex Mono para rótulos. Contraste mínimo WCAG AA en textos sobre imagen |
| R-FOR-07 | Reel `Talking head` | De 30 a 60 segundos. Tomás graba en horizontal y el video va sobre un fondo vertical 9:16. La IA hace cortes, subtítulos en IBM Plex blanco con palabras destacadas en naranja, animaciones de apoyo, B-roll de bancos 100 % gratuitos (sin Wikimedia Commons), música ambiental baja y efectos suaves. Solo para historias reales del equipo |
| R-FOR-06 | Datos y permisos | Toda cifra lleva fuente verificable, revisada antes de publicar. Casos de empresas solo con hechos públicos. Las condiciones de herramientas gratuitas se verifican el día de publicación. Música e imágenes con licencia libre |

### 11.1 Piezas que cuentan personas o resultados reales

Casi todos los reels son motion graphics, así que algunas piezas narran cosas que pasaron fuera de la pantalla: un proyecto seguido por capítulos, un Failure Friday, un experimento con números, la voz de un estudiante, un detrás de escena.

- `R-REAL-01`: lo que se cuenta tiene que haber pasado. Si el experimento no se hizo todavía, la pieza espera o se reescribe como plan, avisando que es un plan. No inventes resultados, testimonios ni cifras de la comunidad.
- `R-REAL-02`: las palabras atribuidas a un estudiante, un referente o una organización salen de una conversación real y se publican con autorización por escrito.
- `R-REAL-03`: si una pieza muestra imágenes reales (campus, aula, prototipos o caras), se suman como B-roll con los mismos permisos.

---

## 12. Reglas de tono

- `R-TON-01` **Voz de pares.** Español rioplatense con voseo y sin tono institucional. Habla un estudiante de IID que vive la carrera. El equipo habla en primera persona del plural.
- `R-TON-02` **Honestidad.**
  - No se prometen empleos ni certezas vocacionales.
  - No se dice que la carrera es «única en el país» ni se mencionan salarios.
  - Se dice lo que cuesta.
  - Se aclara el vínculo con la carrera (aval de la Dirección).
  - Los vacíos del plan se presentan como espacios para completar con práctica.
- `R-TON-03` **Lenguaje según el mes.**
  - En diciembre, el concepto se explica con un objeto o una historia y la sigla aparece al final, nunca en el hook.
  - Desde enero, cada sigla se explica la primera vez que aparece en una pieza.
- `R-TON-04` **Comunidad antes que carrera.** Fuera de enero, la carrera universitaria es contexto y nunca el tema de una pieza.
- `R-TON-05` **Hot takes con argumento.**
  - Critican un formato o una práctica de enseñanza, traen su razonamiento y terminan en una salida práctica.
  - Nunca nombran docentes, materias ni a la universidad.
  - No usan cifras que no se puedan respaldar.
- `R-TON-06` **Hooks sostenidos.** El hook puede ser directo o provocador, siempre que la pieza entregue lo que promete en los primeros segundos.
- `R-TON-07` **Temas sensibles.** Si un caso toca debates públicos (financiamiento estatal, regulación, política educativa), se cuenta con hechos y fuentes, sin tomar partido.

### 12.1 Patrones prohibidos en guiones, captions y láminas (`R-EST`)

| ID | Patrón | Qué hacer en su lugar |
|---|---|---|
| R-EST-01 | Antítesis por negación como muletilla («no es A, es B») | Decir directamente qué es. Como máximo una vez por pieza |
| R-EST-02 | Personificar conceptos abstractos («el sistema te pide», «la época propone») | Nombrar quién hace qué |
| R-EST-03 | Puntos donde corresponde una coma o un conector | Unir las oraciones relacionadas |
| R-EST-04 | Sentencia universal sin premisa seguida de una consecuencia para el lector | Justificar la premisa o bajarla a un caso |
| R-EST-05 | Jerga técnica aplicada a decisiones personales o emociones («error de diseño», «modo borrador») | Usar el registro técnico solo para temas técnicos |
| R-EST-06 | Fragmentos de una sola palabra o un solo nexo como párrafo | Integrarlos a la oración |
| R-EST-07 | Guion largo (—) como recurso de tensión | Coma, dos puntos o paréntesis |
| R-EST-08 | Usar el mismo recurso retórico (antítesis, tricolon, fragmento) más de dos veces en una pieza | Variar o sacar |
| R-EST-09 | Enumeraciones separadas por punto | Usar comas |
| R-EST-10 | Conclusiones que repiten lo dicho | Cerrar con una implicancia, un dato o una pregunta |
| R-EST-11 | Argumentos que solo se pueden saber después de tomar la decisión | Justificar con lo que se sabe antes |

---

## 13. Calendario argentino y fechas sensibles

| Fecha | Tipo | Regla para el contenido |
|---|---|---|
| Lunes 7/12/2026 | Día no laborable con fines turísticos | Contenido práctico para aprovechar el fin de semana largo |
| Martes 8/12/2026 | Feriado (Inmaculada Concepción) | Más tiempo de pantalla: buen día para un caso con potencial de compartidos. Dejar programado |
| Jueves 24/12/2026 | Nochebuena | Sin carrusel. Una pieza corta y participativa |
| Viernes 25/12/2026 | Navidad (feriado) | Contenido liviano y guardable, como recomendaciones para las vacaciones |
| Jueves 31/12/2026 y viernes 1/1/2027 | Fin de año y Año Nuevo (feriado) | Sin carrusel el 31. Balance del año y proyección |
| Diciembre a febrero | Vacaciones de verano | Contenido guardable y de lectura más tranquila |
| Febrero 2027 | Mesas de examen | Pueden aparecer como contexto en enero. En febrero no son tema |
| Lunes 8 y martes 9/2/2027 | Carnaval (feriado) | Planes cortos de avance y participación liviana, sin juzgar a quien descansa |
| Marzo 2027 | Inicio del cursado (fecha exacta a confirmar) | Arranque del cuatrimestre y presentación del curso |
| Miércoles 24/3/2027 | Día Nacional de la Memoria por la Verdad y la Justicia (feriado) | Pieza útil y sobria. Sin hot take, sin humor y sin referencias livianas a la fecha |
| Jueves 25/3/2027 | No laborable (Jueves Santo) | Sin carrusel. Recomendación liviana |
| Viernes 26/3/2027 | Viernes Santo (feriado) | Se mantiene el Failure Friday, con tono tranquilo |
| Domingo 28/3/2027 | Pascua | Día de baja atención: la pieza principal es corta y mantiene la conversación sin exigir |

Los días no laborables con fines turísticos de 2027 todavía no estaban definidos al cerrar este documento. Si se agrega alguno dentro del período, revisá la pieza de ese día.

---

## 14. Cómo revisar o editar el calendario

### 14.1 Al agregar o mover una pieza

Revisá cada condición en orden. Si alguna falla, aplicá la acción.

| # | Condición | Regla | Acción si falla |
|---|---|---|---|
| 1 | El tema corresponde a la etapa del mes donde cae | Sección 5.2 | Cambiar el ángulo o mover la pieza a su mes |
| 2 | El CTA está permitido en esa fase. Revisar sobre todo si la pieza cruza el 1/3 o el 8/3 | `R-CTA-01` a `R-CTA-05` | Reescribir el CTA |
| 3 | El pilar puede aparecer ese mes | Sección 8 | Elegir otro tema o llevar la pieza a un mes donde el pilar tenga peso |
| 4 | Cada enfoque del mes sigue dentro de su rango | `R-ENF-01` | Compensar cambiando otra pieza del mismo mes |
| 5 | En diciembre, la sigla técnica queda fuera del hook | `R-TON-03` | Reescribir el hook con el objeto o la historia |
| 6 | El caso, libro o concepto no está ya en otra pieza del período | `R-PIL-01`, `R-PIL-02` | Sacar la pieza o darle un ángulo que suba de nivel |
| 7 | Si cae en una fecha sensible, respeta la regla del día | Sección 13 | Ajustar el tono o el formato |
| 8 | Cada cifra tiene fuente verificable | `R-FOR-06` | Conseguir la fuente o sacar la cifra |
| 9 | Si cuenta personas o resultados reales, ya pasó y hay autorización | `R-REAL-01` a `R-REAL-03` | Esperar, reescribir como plan o conseguir el permiso |
| 10 | Si es parte de una serie numerada o de un par reel y carrusel, su pareja se movió también | Sección 9 | Mover la pareja y corregir la numeración |
| 11 | Si responde a una historia anterior, la historia sigue antes | Sección 9 | Ajustar el orden |
| 12 | El texto no tiene patrones prohibidos | `R-EST-01` a `R-EST-11` | Reescribir |

### 14.2 Al eliminar una pieza

- Si era el único reel del día, se reemplaza (`R-FRE-01`).
- Si tenía pareja (el carrusel de un reel, la historia que alimentaba un reel o un capítulo de una serie), revisá la pieza que quedó sola.
- Si era la única pieza de un dolor o de un año del ICP en ese mes, buscá otra que lo cubra (`R-ICP-02`, `R-DOL-01`).
- La pieza eliminada pasa a la hoja de reserva (`Eliminadas`), desde donde puede volver como reemplazo.

### 14.3 Formato sugerido para reportar una revisión

```
Fecha | Formato | Hook | Regla incumplida | Problema | Corrección propuesta
```

---

## 15. Supuestos a confirmar

No inventes estos datos. Si una pieza los necesita, escribí «a confirmar» o dejá la pieza en espera.

- Fechas de apertura y cierre de la postulación al curso, fecha de inicio y horarios de contraturno.
- Cupo de la edición de 2027 (dentro del rango de 15 a 20) y si 1º año puede postularse.
- Costo del curso para el estudiante, si lo hubiera. No figura en los documentos y no se menciona en ninguna pieza.
- Organizaciones patrocinadoras del Plan A y referentes invitados confirmados.
- Fecha de inicio del cursado de marzo en Siglo 21.
- Disponibilidad de la App para la cohorte de marzo y su estado de desarrollo al momento de mostrarla.
- Proyecto real que se sigue en la serie Proyecto en vivo, contenido de los Failure Friday y autorizaciones de quienes aparezcan o sean citados.
- Fechas de ferias, lanzamientos e informes que se curen en las piezas de noticias.
- Condiciones vigentes de los planes gratuitos de las herramientas recomendadas.
- Línea base de la cuenta (seguidores, alcance y guardados) para fijar metas numéricas.
- Días no laborables con fines turísticos de 2027.

**Cuándo se actualiza este documento:**

- Cuando se confirme un supuesto que cambie una regla. Por ejemplo, si el cursado o el curso empiezan en otra fecha y hay que correr las fases de la sección 6.
- Cuando los indicadores de dos meses seguidos muestren que una decisión de fondo no funciona.

Los cambios de piezas, días o títulos se resuelven en el calendario, no acá.
