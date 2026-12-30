<h1 align="center">own-ui-skill</h1>
<p align="center"><b>Convierte tus decisiones reales de UI/UX en tu propia skill de diseño para IA, y pruébala a ciegas.</b></p>
<p align="center"><a href="README.md">English</a> · Español</p>

![Sin skill vs Con skill propia — Horno de Cal](docs/ab-business.webp)

<sub>Uno de los tres encargos inventados de la prueba a ciegas A/B: mismo texto, mismo modelo, mismas fotos, conversaciones separadas.</sub>

A una IA, «limpio», «moderno» o «minimalista» no le dicen nada. Le pides una web bonita con esas palabras y te devuelve
la misma plantilla que a todo el mundo.

**own-ui-skill** es una skill y una plantilla base para diseñadores UI/UX (webs, dashboards y herramientas). La
instalas en Claude Code, Antigravity o Cursor, le pides que te ayude a montar tu skill de UI, y te guía en cinco pasos:
saca decisiones reales de tu trabajo, escribe un contrato técnico corto y prueba el resultado a ciegas contra el modelo
sin skill.

## La prueba a ciegas (3 encargos inventados, 3–0)

Antes de compartir este método, monté mi propia skill de UI a partir de decisiones reales y la probé a ciegas en tres
encargos inventados — sin proyectos míos, sin datos de clientes y sin pistas hasta elegir los tres.

![Sin skill vs Con skill propia — Tono](docs/ab-tool.webp)

![Sin skill vs Con skill propia — Alba Asesoría](docs/ab-redesign.webp)

Incluso ganando 3–0, mirar despacio las ganadoras destapó cuatro fallos de verdad: clonar los botones de una de mis
apps, repetir un teléfono y cifras en la misma pantalla, caer dos veces en la misma portada oscura y recortar el pan en
el móvil. El paso 5 corrige solo lo que falló.

## Pruébalo

1. **[Descarga el ZIP](../../archive/refs/heads/main.zip)** o clona el repositorio:
   ```bash
   git clone https://github.com/cuellardesign/own-ui-skill
   ```
2. Copia la carpeta `own-ui-skill` en la carpeta de skills de tu agente:
   - **Claude Code:** `~/.claude/skills/own-ui-skill/`
   - **Antigravity:** `~/.gemini/config/skills/own-ui-skill/`
   - **Cursor / Codex / otros:** coloca `SKILL.md` y sus carpetas en tu ruta de skills.
3. Abre un chat nuevo y escribe:
   > Usa `own-ui-skill` para ayudarme a crear mi propia skill de diseño UI/UX. Haz solo el paso 1 y espera mi sí.

¿Prefieres rellenarla a mano? Copia [`template/`](template/), renómbrala (por ejemplo `mi-estudio-ui/`) y empieza por
`decisions.md`.

## Cómo funciona

Cinco pasos, parando a esperar tu sí al acabar cada uno:

1. **Sacar decisiones reales y tu stack.** Rondas cortas con elecciones concretas entre direcciones opuestas (sin dejar
   pasar adjetivos vagos), referentes que sí y que no, y el stack CSS que usas de verdad. Funciona con notas, capturas
   o empezando de cero.
2. **Agrupar y resolver contradicciones.** Juntar las reglas que dicen lo mismo y aclarar cada contradicción de una en
   una (por ejemplo: botones rellenos rechazados en una web editorial y aprobados en una herramienta de escritorio).
3. **Escribir una skill corta.** `SKILL.md` queda por debajo de 60 líneas y obliga a la IA a leer `decisions.md` (tus
   tokens, letra, radios, sombras, retícula y prohibiciones) antes de programar y a pasar `references/review.md` antes de
   entregar. Cada regla vive en un único archivo, unas 300–450 líneas en total.
4. **Probarla a ciegas A/B.** Hacer tres encargos inventados dos veces (con y sin tu skill) en chats nuevos y
   separados, y lanzar el script de capturas:
   ```bash
   npm install -D playwright
   node scripts/blind-test.mjs ./tests
   ```
   Mezcla A y B al azar, guarda la clave en `tests/solution.txt`, comprueba imágenes rotas y errores de consola o HTTP,
   saca capturas en ordenador (1440 px) y móvil (390 px) y genera `tests/compare.html`. Eliges sin saber cuál es cuál.
5. **Corregir solo lo que falló.** Tocar únicamente los fallos que sacó la prueba — o ver por qué empató o perdió — y
   volver a probar solo el encargo afectado.

## Qué lleva dentro

| Dónde | Qué |
| --- | --- |
| [`SKILL.md`](SKILL.md) | La guía en cinco pasos, límites, arranque en frío y qué hacer si pierde |
| [`references/interview.md`](references/interview.md) | Preguntas de elección forzada que cortan palabras vacías como «limpio» o «moderno» |
| [`references/common-mistakes.md`](references/common-mistakes.md) | Fallos estructurales que estropean una skill personal de UI |
| [`references/blind-test.md`](references/blind-test.md) | Reglas de aislamiento, comprobación previa y qué hacer con el marcador |
| [`template/`](template/) | Plantilla neutra: `SKILL.md`, contrato `decisions.md` y 6 archivos binarios en `references/` |
| [`scripts/blind-test.mjs`](scripts/blind-test.mjs) | Mezcla A/B, detector de errores/imágenes rotas, capturas en PC + móvil y `compare.html` |
| [`docs/`](docs/) | Las tres láminas comparativas de la prueba a ciegas |

## Conviene saber

- **No impone ningún estilo.** La plantilla fija la estructura y deja cada decisión estética — claro u oscuro, denso o
  con aire, plano o con sombras — en tus manos.
- **No inventa datos de usuarios.** Las reglas de uso sin pruebas con usuarios van marcadas como criterio de diseño, y
  lo que aún no tiene caso propio (formularios largos, tablas densas, registro, pagos) se queda en *«No real case yet»*.
- **Todo corre en tu ordenador.** `scripts/blind-test.mjs` usa Node 20+ y Playwright (o `playwright-core` con tu Chrome
  o Edge local). Sin cuenta, sin servidor y sin subir nada.
- **Funciona en tu idioma.** Los archivos están en inglés; la IA los sigue y te entrevista en el idioma en el que le
  escribas.

## Licencia

[MIT](LICENSE). Úsalo, cámbialo y compártelo.

Hecho por [Cuéllar Design](https://cuellardesign.es), con IA.
