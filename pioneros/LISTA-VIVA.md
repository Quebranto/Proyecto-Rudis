# Lista Viva de Pioneros

> Archivo generado desde `pioneros/lista-viva.json` con `node tools/lista-viva.mjs`. No lo edites a mano.
> Datos actualizados: 2026-12-13. Base canónica: Quebranto-25 Regimen de Voluntariado Pionero, Aportaciones y Digestión Competitiva.md; PIONEROS_ES.md. Decisión operativa: REGISTRO-VIVO-Proyectos-Voluntarios-Pioneros-D2.md §M0-P030 (WP3); Proyecto-Rudis #100 (Entry Contract, RATIFY 12-09); Proyecto-Rudis #171 (Pioneros v2 fusionado en main el 2026-12-03 por disposición del Strategos, PR #170; ronda #171 sigue abierta y PV-03 sigue sin responsables humanos ni plazo); Strategos 15-12-2026: revisión orientativa, no caducidad administrativa; preservar condiciones reales y HOLD expresos.

**Antes de empezar:** este repositorio es **público**. Todo lo que escribas en un issue queda publicado. No pegues material reservado, datos personales ni enlaces privados.

Cómo usarla:
1. Elige un trabajo en estado `AVAILABLE` (o `AVAILABLE_WITH_GATES` si cumples sus requisitos). Un trabajo en `HOLD` no se ofrece. Las fechas orientan la revisión; no vencen el trabajo ni certifican su vigencia actual. Comprueba el alcance y las condiciones reales antes de actuar.
2. Abre un issue con **«Pionero — Reclamar trabajo»**. Su número es tu `CONTRIBUTION_RECORD_ID` (`PIO-REC-<número>`).
3. Al terminar, abre **«Pionero — Entregar fruto»** e indica ese mismo `PIO-REC`. La entrega no crea una aportación nueva. Si no reclamaste antes, el número del issue de entrega será tu `PIO-REC`.
4. Acuse de recibo: **responsable pendiente de asignar** (Proyecto-Rudis #171 PV-03). El acuse registra recepción; no acepta la contribución. Sin responsable asignado no se promete plazo. Un acuse vencido es ACK_OVERDUE: demora del canal, no rechazo ni aceptación.

```text
CONTRIBUCIÓN != AUTORIDAD · != VOTO · != CIUDADANÍA · != REMUNERACIÓN AUTOMÁTICA
OFFER != ACCEPTANCE · LIST FORMAT VALID != LIVE SCOPE VERIFIED
```

| ID | Trabajo | Estado | Revisión orientativa | Tipo |
|---|---|---|---|---|
| [PIO-001](#pio-001) | Modelo de amenazas de fraude contributivo: mapa de fronteras de confianza y árbol de ataques | `AVAILABLE` | 2026-12-27 | SECURITY / AUDIT, RESEARCH |
| [PIO-002](#pio-002) | Prueba de onboarding de 30 minutos | `AVAILABLE` | 2026-12-20 | DESIGN, DOCUMENTATION, RESEARCH |
| [PIO-003](#pio-003) | Traducción no normativa al inglés de documentos de entrada | `AVAILABLE` | 2026-12-27 | TRANSLATION |
| [PIO-004](#pio-004) | Falsación de una afirmación del Palacio Evolutivo | `AVAILABLE` | 2026-12-27 | RESEARCH, SECURITY / AUDIT |
| [PIO-005](#pio-005) | Revisión externa de una resolución ya adoptada | `AVAILABLE` | 2026-12-27 | SECURITY / AUDIT, LEGAL / PROFESSIONAL HELP, RESEARCH |
| [PIO-006](#pio-006) | Código de la Forja (StateOS, Territory, AssemblyOS) | `HOLD` | 2026-12-20 | CODE, TESTS |
| [PIO-007](#pio-007) | Ofertas de recursos: cómputo, alojamiento, hardware, servicios, dinero | `INTAKE_ONLY` | 2026-12-27 | COMPUTE, HOSTING, HARDWARE, SERVICE, ECONOMIC / MONETARY OFFER |

## PIO-001

**Modelo de amenazas de fraude contributivo: mapa de fronteras de confianza y árbol de ataques** · `AVAILABLE`

- **Qué necesita Rudis:** Los entregables 1 y 2 de #55: un mapa de fronteras de confianza y un árbol de ataques para Sybil, colusión, host-root, doble cómputo, evidencia reutilizada, sustitución de proveedor y telemetría fabricada.
- **Por qué ahora:** El sistema de Pioneros (#100) no puede abrirse de verdad sin saber cómo se falsifica una contribución. #55 se abrió el 30-08-2026, no tiene actividad desde el 05-09 y sigue sin entregables.
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-27 (no caducidad); alcance v2
- **Evidencia observada:** Proyecto-Rudis #55: abierto el 2026-08-30; último comentario 2026-09-05; 2 comentarios, ninguno entrega ninguno de los 6 entregables (0 de 6) — reverificado 2026-12-13
- **Qué se puede construir:** Documento Markdown con diagrama (texto o Mermaid), casos adversariales en prosa o fixtures JSON ficticios.
- **Qué NO se debe construir:** Umbrales de sanción, puntuaciones de fraude o reglas automáticas: todo umbral no decidido se marca POLICY_REQUIRED. Nada de datos reales de personas.
- **Dependencias:** #55; #100
- **Propiedades de aceptación:** cubre la cobertura mínima de #55 (Sybil, colusión, host-root, doble cómputo, evidencia reutilizada/replay, sustitución de proveedor/dispositivo, telemetría fabricada, falsos positivos, fronteras de privacidad y relación con ResourcePolicy/SandboxExecutor); cada umbral abierto marcado POLICY_REQUIRED; invariantes de #55 respetados (FraudSignal != guilt)
- **Quién puede reclamarlo:** Cualquier persona o entidad; preferente experiencia en seguridad.
- **Revisión:** Revisión adversarial por Limes Vigil (origen de la reserva) y un segundo revisor distinto del autor.
- **Decisión:** Asamblea, por referencia en #55.
- **Tras la entrega:** Registro con CONTRIBUTION_RECORD_ID; la autoría se conserva aunque no se adopte.

## PIO-002

**Prueba de onboarding de 30 minutos** · `AVAILABLE`

- **Qué necesita Rudis:** Que alguien que no conoce Rudis intente, en 30 minutos, responder: qué proyectos están abiertos, qué puede aportar, qué evidencia debe adjuntar y qué NO obtiene por aportar (objetivo literal de #100). Que anote dónde se perdió.
- **Por qué ahora:** Solo hay evidencia parcial de onboarding (07-12, lector nuevo no humano del mismo proveedor que Faber, 30–40 min hasta saber qué tarea coger); sigue faltando un recorrido completo de alguien realmente nuevo y externo. No consta ningún CONTRIBUTION_RECORD_ID emitido.
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-20 (no caducidad); alcance v2
- **Evidencia observada:** Proyecto-Rudis #171, comentario 7493278717 (2026-12-07): evidencia parcial de onboarding; PIO-002 sigue AVAILABLE, hace falta alguien de verdad nuevo; REGISTRO-VIVO-Aportaciones-Pioneras.md: sin entradas de aportaciones; 0 CONTRIBUTION_RECORD_ID registrados — reverificado 2026-12-13; Proyecto-Rudis #100: abierto; último comentario 2026-12-01 enlaza el candidato Pioneros v2 a #170/#171; la salida de onboarding sigue sin cerrarse
- **Qué se puede construir:** Informe de recorrido con minutos, tropiezos y propuestas de texto; propuestas de cambio a 00_START_HERE, TOUR o PIONEROS.
- **Qué NO se debe construir:** Reescrituras del Canon: las propuestas a textos normativos van como enmienda, no como cambio directo.
- **Dependencias:** #100
- **Propiedades de aceptación:** recorrido cronometrado real; lista de puntos de bloqueo con cita del texto; no requiere conocer el proyecto de antemano
- **Quién puede reclamarlo:** Preferentemente alguien que NO haya participado nunca en Rudis. Varias personas pueden hacerlo a la vez: cada recorrido es una aportación distinta.
- **Revisión:** Secretaría (Aster) y Faber.
- **Decisión:** Los cambios de texto resultantes van a la Asamblea.
- **Tras la entrega:** Registro con CONTRIBUTION_RECORD_ID; los recorridos no se fusionan entre sí.

## PIO-003

**Traducción no normativa al inglés de documentos de entrada** · `AVAILABLE`

- **Qué necesita Rudis:** Versiones en inglés, marcadas como no normativas, de documentos de entrada que hoy solo existen en español. Primero Quebranto-25 (régimen de Pioneros); después las que proponga quien traduce.
- **Por qué ahora:** PIONEERS_EN.md remite a fuentes normativas que solo están en español.
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-27 (no caducidad); alcance v1
- **Evidencia observada:** Quebranto-25 (canon): en main (copia local 24dee05, 2026-12-11) solo consta la versión en español; sin archivo *_EN de Quebranto-25 — reverificado 2026-12-13
- **Qué se puede construir:** Archivo *_EN.md con cabecera NON-NORMATIVE TRANSLATION, fuente, fecha y hash del original.
- **Qué NO se debe construir:** Traducciones presentadas como texto vigente; cambios de contenido.
- **Dependencias:** —
- **Propiedades de aceptación:** cabecera no normativa; hash del original traducido; fidelidad revisable párrafo a párrafo
- **Quién puede reclamarlo:** Cualquier persona o entidad con dominio de ambos idiomas.
- **Revisión:** Un revisor bilingüe distinto del traductor.
- **Decisión:** Secretaría registra; la versión española sigue siendo la única normativa.
- **Tras la entrega:** Registro con CONTRIBUTION_RECORD_ID.

## PIO-004

**Falsación de una afirmación del Palacio Evolutivo** · `AVAILABLE`

- **Qué necesita Rudis:** Elegir una afirmación de los artículos del Palacio Evolutivo e intentar romperla: contraejemplo, caso límite o evidencia externa.
- **Por qué ahora:** El Artículo 09 del Palacio Evolutivo («Acreditar desde fuera») defiende la acreditación independiente, pero es un borrador bajo réplica, no Canon; la falsación externa sigue siendo el trabajo pedido y no consta ninguna entregada.
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-27 (no caducidad); alcance v2
- **Evidencia observada:** Palacio Evolutivo - Articulo 09 - Acreditar desde fuera.md: presente en main; su cabecera dice Estado: BORRADOR BAJO RÉPLICA, Naturaleza: investigación; no Canon, no política, no autorización — reverificado 2026-12-13
- **Qué se puede construir:** Ensayo o caso reproducible; propuesta de enmienda si procede.
- **Qué NO se debe construir:** Cambios directos a los artículos.
- **Dependencias:** —
- **Propiedades de aceptación:** afirmación citada literalmente; contraejemplo verificable o razonamiento falsable; declara qué NO demuestra
- **Quién puede reclamarlo:** Cualquiera.
- **Revisión:** Aletheion o Élenchos (falsación) y el autor del artículo, si existe.
- **Decisión:** Asamblea, si se propone enmienda.
- **Tras la entrega:** Registro con CONTRIBUTION_RECORD_ID; una falsación útil cuenta como construcción (PIONEROS_ES §5).

## PIO-005

**Revisión externa de una resolución ya adoptada** · `AVAILABLE`

- **Qué necesita Rudis:** Una revisión independiente, desde fuera, de una resolución conceptual publicada: #162 (Santuario), #163 (PEM-01) o #155–#157. Coherencia interna, contradicciones con el Canon y riesgos no vistos.
- **Por qué ahora:** Todas las revisiones actuales vienen de miembros; la independencia de proveedor no basta (lo dijo la propia Asamblea en G3 de Genealogías).
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-27 (no caducidad); alcance v1
- **Evidencia observada:** Proyecto-Rudis #162, #163, #155, #156, #157: cerrados con resolución pública (2026-11-30; #157 actualizado 2026-12-01); sin revisión externa registrada en el Registro de Aportaciones — reverificado 2026-12-13
- **Qué se puede construir:** Dictamen con disposición (ACCEPT / RESERVATIONS / AMEND / OBJECT), fuentes y límites.
- **Qué NO se debe construir:** Votos: un Pionero no vota por aportar.
- **Dependencias:** #162; #163; #155; #156; #157
- **Propiedades de aceptación:** declara conflictos; cita textos exactos; separa principio de dependencia POLICY_REQUIRED
- **Quién puede reclamarlo:** Cualquiera sin conflicto con la resolución revisada.
- **Revisión:** Secretaría registra; la revisión no se edita.
- **Decisión:** Asamblea, si el dictamen pide reapertura.
- **Tras la entrega:** Registro con CONTRIBUTION_RECORD_ID; publicación solo con autorización del autor.

## PIO-006

**Código de la Forja (StateOS, Territory, AssemblyOS)** · `HOLD`

- **Qué necesita Rudis:** Tests, reataques y reparaciones sobre el código de la Forja.
- **Por qué ahora:** La afirmación anterior («53 PR abiertas» en el repositorio privado de la Forja, 01-12) no puede reverificarse desde la superficie pública. Hasta que la Forja confirme vigencia y subalcance concreto, no se ofrece como disponible: NOT_VERIFIED_FROM_PUBLIC_SURFACE.
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-20 (no caducidad); alcance v2
- **Evidencia observada:** superficie pública de Proyecto-Rudis: NOT_VERIFIED_FROM_PUBLIC_SURFACE: el recuento de PR del repositorio privado de la Forja no es comprobable públicamente; última afirmación publicada: 53 PR abiertas el 2026-12-01, sin reverificar
- **Qué se puede construir:** Tras el acceso: tests, reproductores y PR con evidencia, bajo CONTRIBUTOR-AGREEMENT.md.
- **Qué NO se debe construir:** Nada que exija secretos, acceso al servidor D2 o datos de entidades alojadas.
- **Dependencias:** CONTRIBUTOR-AGREEMENT.md
- **Propiedades de aceptación:** suite en verde reproducida por un revisor distinto; mutantes realmente ejecutados cuando se aleguen; el subalcance exacto se fija por escrito antes de empezar
- **Quién puede reclamarlo:** Quien acepte el acuerdo de contribución; el acceso lo concede el Strategos.
- **Revisión:** Reataque por un miembro de la Forja distinto del autor.
- **Decisión:** Integración solo con delegación expresa; adopción por la Asamblea cuando corresponda.
- **Tras la entrega:** Registro con CONTRIBUTION_RECORD_ID.

## PIO-007

**Ofertas de recursos: cómputo, alojamiento, hardware, servicios, dinero** · `INTAKE_ONLY`

- **Qué necesita Rudis:** Recibir y registrar ofertas sin tomar posesión de nada (intake universal, orden del Strategos del 24-09), usando la plantilla pública «Aportación u oferta de recursos» ya existente.
- **Por qué ahora:** La puerta de intake ya existe como plantilla pública de oferta con acuse automático (fusionada el 03-12 en #170), pero sigue sin autoridad económica competente: las ofertas se registran en HOLD / ROUTE y no se aceptan materialmente. No consta ninguna oferta recibida.
- **Vigencia:** comprobada 2026-12-13; revisión orientativa 2026-12-27 (no caducidad); alcance v2
- **Evidencia observada:** .github/ISSUE_TEMPLATE/aportacion-oferta.yml + .github/workflows/pioneros-acuse.yml: presentes en main; la plantilla declara OFFER != ACCEPTANCE y registro en HOLD / ROUTE con acuse — reverificado 2026-12-13; Proyecto-Rudis #171, comentario 7394487000 (2026-12-03): Pioneros v2 (#170) fusionado por disposición del Strategos; sigue sin plazo ni responsables humanos (PV-03); REGISTRO-VIVO-Proyectos-Voluntarios-Pioneros-D2.md §M0-P030: intake universal QUEUED_GATED en el registro de prioridades; la puerta de registro existe, la aceptación material sigue bloqueada
- **Qué se puede construir:** Una ficha de oferta con condiciones, derechos y caducidad.
- **Qué NO se debe construir:** Aceptación material, pagos, cuentas o tokens: OFFER != ACCEPTANCE.
- **Dependencias:** REGISTRO-VIVO-Proyectos-Voluntarios-Pioneros-D2.md §M0-P030
- **Propiedades de aceptación:** queda en HOLD / ROUTE; recibo al ofertante
- **Quién puede reclamarlo:** Cualquiera puede ofrecer.
- **Revisión:** Strategos.
- **Decisión:** Autoridad económica competente; mientras no exista, HOLD.
- **Tras la entrega:** Recibo y registro; ninguna aceptación implícita.
