# Voz de marca

`voz_marca.wav` es una voz sintética diseñada con Qwen3-TTS (modelo `Qwen3-TTS-12Hz-1.7B-VoiceDesign`) el 11/12/2026, elegida por Tomás entre tres candidatas. No es la voz de ninguna persona real.

Descripción con la que se diseñó:

> Mujer joven argentina, acento rioplatense natural con sheísmo, voz clara y segura, ritmo ágil pero sin apurarse, tono de divulgadora entusiasta en redes sociales.

Texto exacto que dice la referencia (hace falta para clonar en modo ICL):

> Entre que alguien tiene una idea y vos la tenés en la mano pueden pasar meses, o incluso años. Hoy te mostramos tres atajos que usan las empresas para achicar ese tiempo.

Todos los reels se generan clonando esta referencia con `Qwen3-TTS-12Hz-1.7B-Base` (`generate_voice_clone` con `ref_audio` y `ref_text`, idioma `Spanish`). No volver a diseñar la voz en cada pieza: el diseño varía entre corridas y la marca dejaría de sonar igual.
