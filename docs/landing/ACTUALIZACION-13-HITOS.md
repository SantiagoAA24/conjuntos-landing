# Inventario: actualización a 13 hitos

Contexto: la app pasó de 7 a 13 hitos y tiene más funcionalidad. Este documento solo inventaría qué dice hoy la landing y sus docs; **no modifica código**.

Este repositorio no incluye el listado de los 13 hitos. Los desajustes se marcan aquí; alinear copy, docs y capturas requiere confirmar qué módulos salieron de “en construcción”.

---

## 1. Textos de hitos, cifras y fechas

No aparece la frase literal «7 hitos» ni «siete hitos» en `src/content/` ni en `docs/landing/`.

| Archivo | Línea(s) | Qué dice |
| --- | --- | --- |
| `docs/landing/PLAN.md` | 144 | Endpoint de leads con límite propio “hasta que **H7** los unifique” |
| `docs/landing/PLAN.md` | 479 | Función reutilizable de límite Redis; “**H7** lo unificará” |
| `docs/landing/PLAN.md` | 656 | Seguridad (2FA y registro de acciones) “lo entrega el hito de producción (**H7**)” |
| `docs/landing/SYSTEM_DESIGN.md` | 121 | Límite de leads “hasta que el **hito de producción** de la app los unifique” (sin número) |
| `docs/landing/PLAN.md` | 542, 552 | “**siete** secciones” de la página de privacidad (no son hitos de producto) |
| `src/content/home.ts` | 97 | Piloto de **cuatro semanas** (footnote del hero) |
| `src/content/home.ts` | 314 | “Pruébalo… durante **cuatro semanas**” (título del piloto) |
| `src/content/home.ts` | 317–337 | Semanas **1–4** del piloto (`pilot.weeks`) |
| `src/content/home.ts` | 347 | “Todos los **módulos** disponibles hoy” (`pricing.perks`) |
| `src/content/home.ts` | 387 | “El piloto dura **cuatro semanas**…” (respuesta FAQ) |
| `src/content/site.ts` | 40 | Copyright `© **2026**` |
| `docs/landing/COPY.md` | 23, 230 | Piloto de cuatro semanas (escritorio y móvil) |
| `docs/landing/COPY.md` | 154, 336 | “Pruébalo… durante cuatro semanas” |
| `docs/landing/COPY.md` | 185 | “Todos los módulos disponibles hoy” |
| `docs/landing/COPY.md` | 395 | “armamos el piloto de cuatro semanas” (página demo) |
| `docs/landing/PLAN.md` | 367 | Footnote hero: piloto de cuatro semanas |
| `docs/landing/PLAN.md` | 412–413 | Piloto cuatro semanas; perk “Todos los módulos disponibles hoy” |
| `docs/landing/PLAN.md` | 416 | Prueba: “**seis** tarjetas” y “**cuatro** ítems en construcción” |
| `docs/landing/PLAN.md` | 444 | FAQ: piloto dura cuatro semanas |
| `docs/landing/PLAN.md` | 507 | Demo: “piloto de cuatro semanas” |
| `src/routes/routes.test.tsx` | 105 | Test: “seis tarjetas de solución y los cuatro ítems en construcción” |

Otras cifras de producto en content (contexto, no hitos): 6 features en `solution.features`, 4 ítems en `comingSoon`, 5 pasos en `howItWorks.steps`, 5 preguntas en `faq.items`, demo de 30 minutos en copy/PLAN (aún no en `Demo.tsx`, que sigue provisional).

---

## 2. Secciones de Home: módulos, roles, seguridad, piloto y FAQ

Orden en `src/routes/Home.tsx`: Hero → TrustBar → Problem → Solution → HowItWorks → Roles → Security → Pilot → Pricing → Faq → FinalCta.

| Qué muestra | Componente | `id` de sección | Origen en `src/content/home.ts` |
| --- | --- | --- | --- |
| Módulos (disponibles + en construcción) | `Solution` | `#producto` | `solution.features` (6) y `solution.comingSoon` |
| Roles | `Roles` | `#roles` | `roles.cards` (3: Residente, Administración, Consejo) |
| Seguridad | `Security` | `#seguridad` | `security.items` (4) + textos de privacidad en `security` |
| Piloto | `Pilot` | `#piloto` | `pilot.weeks` (4 semanas) |
| FAQ | `Faq` | `#faq` | `faq.items` (5); JSON-LD desde el mismo arreglo |

Anclas en `src/content/site.ts`: nav `#producto`, `#como`, `#seguridad`, `#piloto`, `#faq`; footer Producto `#producto`, `#como`, `#piloto`. No hay enlace de menú a `#roles`.

Precio (`Pricing`, `#precio`) no es una de las cinco secciones pedidas, pero menciona módulos vía `pricing.perks` (“Todos los módulos disponibles hoy”).

---

## 3. Reservas, visitantes, paquetes y asambleas “en construcción” / “llegarán”

| Archivo | Línea(s) | Texto |
| --- | --- | --- |
| `src/content/home.ts` | 183 | Label: “En construcción” |
| `src/content/home.ts` | 185–188 | Ítems: Reservas de zonas comunes; Visitantes y portería; Paquetes; Asambleas |
| `src/content/home.ts` | 190 | “Los verás en la app cuando estén listos.” |
| `src/content/home.ts` | 380 | Pregunta FAQ: “¿Y las reservas, los visitantes, los paquetes y las asambleas?” |
| `src/content/home.ts` | 382 | “Están en construcción y llegarán a la app por etapas…” |
| `docs/landing/COPY.md` | 78–83 | Bloque “En construcción” + ítems + footnote (escritorio) |
| `docs/landing/COPY.md` | 195, 366 | Pregunta FAQ de reservas/visitantes/paquetes/asambleas |
| `docs/landing/COPY.md` | 279–283 | Bloque “En construcción” (móvil; sin footnote en COPY) |
| `docs/landing/PLAN.md` | 404 | Prompt Paso 4: tarjeta “En construcción” + píldoras + footnote |
| `docs/landing/PLAN.md` | 443 | Prompt Paso 5: FAQ “Están en construcción y llegarán…” |
| `src/components/sections/Solution.tsx` | 35–48 | Solo renderiza `solution.comingSoon` (sin texto propio) |
| `src/routes/routes.test.tsx` | 105–117 | Afirma las seis features y los cuatro ítems de `comingSoon` |

---

## 4. Imágenes en `src/assets/app/`

Todas se importan solo desde `src/content/home.ts` (líneas 18–21) y se consumen así:

| Archivo WebP | Uso | Campo / sección |
| --- | --- | --- |
| `A2-1-Cartera.webp` | Escritorio en Cómo funciona | `howItWorks.desktop` |
| `R2-1-Resumen.webp` | Hero (primer teléfono) | `hero.phones[0]` |
| `R2-3-Comprobante.webp` | Móvil en Cómo funciona | `howItWorks.mobile` |
| `R3-2-Detalle-de-comunicado.webp` | Hero (segundo teléfono) | `hero.phones[1]` |

PNG espejo en `docs/landing/app-screens/`: las mismas cuatro (`A2-1-Cartera`, `R2-1-Resumen`, `R2-3-Comprobante`, `R3-2-Detalle-de-comunicado`).

### Pantallas que faltan

No hay capturas para:

- Módulos ya presentados como disponibles en `solution.features` y no cubiertos por las cuatro imágenes: solicitudes con seguimiento, mantenimiento preventivo, cobro/pago más allá de cartera y comprobante.
- Los cuatro “en construcción” (reservas, visitantes/portería, paquetes, asambleas), si con los 13 hitos pasan a disponibles o se muestran en la landing.

---

## Cambios propuestos por archivo

Pendientes de confirmación con el plan de 13 hitos de la app. No ejecutados en este paso.

| Archivo | Cambio propuesto |
| --- | --- |
| `src/content/home.ts` | Revisar `solution.comingSoon` (mover a `features` o quitar lo que ya exista); actualizar `faq` `faq-modulos`; revisar perk “Todos los módulos disponibles hoy” y copy de piloto de cuatro semanas si cambia. |
| `docs/landing/COPY.md` | Espejar el copy de Inicio (y demo si aplica) tras los cambios de `home.ts`. |
| `docs/landing/PLAN.md` | Sustituir referencias a **H7** (líneas 144, 479, 656) por el hito de producción actual del plan de la app; alinear prompts de solución/FAQ/pruebas con el nuevo conteo de módulos. |
| `docs/landing/SYSTEM_DESIGN.md` | Alinear la mención del “hito de producción” (línea 121) con el nombre/número vigente. |
| `src/routes/routes.test.tsx` | Ajustar el test de línea 105 y aserciones si cambian el número de features o desaparece `comingSoon`. |
| `src/assets/app/` | Añadir WebP de pantallas nuevas que se vayan a mostrar en hero / cómo funciona / solución. |
| `docs/landing/app-screens/` | Añadir PNG fuente de esas pantallas (y convertir a WebP como en el Paso 0 del plan). |
| `src/components/sections/Solution.tsx` | Solo si cambia la forma del bloque (p. ej. se elimina `comingSoon`): adaptar el render; no meter texto en el componente. |
| `src/components/sections/Faq.tsx` / `Faq.test.tsx` | Solo si cambian cantidad o ids de `faq.items`. |

Sin cambios de texto en componentes mientras el content siga siendo la fuente única.
