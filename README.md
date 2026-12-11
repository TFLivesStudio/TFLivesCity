# TFLCity

Mundo virtual híbrido de TFLives: videojuego social público y entorno profesional para TFL Studio.

**Estado:** 18/18 capítulos de producto aprobados. Preparación técnica y documental en curso (NO READY). No se autoriza todavía implementación funcional ni despliegues.

## Documentación de producto

La documentación versionada de este repositorio es el registro de decisiones del proyecto. Cada capítulo distingue decisiones confirmadas, propuestas y preguntas abiertas. Los prototipos son referencias, no especificaciones vinculantes.

| Capítulo | Tema | Estado |
|---|---|---|
| 01 | [Identidad y visión](docs/product/01-identidad-y-vision.md) | Visión acordada; mundo inicial confirmado en capítulo 03 |
| 02 | [Usuarios y cuentas](docs/product/02-usuarios-y-cuentas.md) | Decisiones acordadas; detalles técnicos pendientes |
| 03 | [Mundo virtual y gobernanza](docs/product/03-mundo-virtual-y-gobernanza.md) | Decisiones acordadas; detalles operativos pendientes |
| 04 | [Gameplay e interacciones](docs/product/04-gameplay-e-interacciones.md) | Decisiones acordadas; balance y reglas pendientes |
| 05 | [Avatares y Teffis](docs/product/05-avatares-y-teffis.md) | Decisiones acordadas; detalles de implementación pendientes |
| 06 | [Organización empresarial](docs/product/06-organizacion-empresarial.md) | Decisiones acordadas; detalles operativos pendientes |
| 07 | [Productividad](docs/product/07-productividad.md) | Decisiones acordadas; integraciones y arquitectura pendientes |
| 08 | [Sistemas sociales](docs/product/08-sistemas-sociales.md) | Decisiones acordadas; convivencia e implementación pendientes |
| 09 | [Viviendas, propiedades y construcción](docs/product/09-viviendas-propiedades-y-construccion.md) | Decisiones acordadas; balance y arquitectura pendientes |
| 10 | [Economía](docs/product/10-economia.md) · [Anexo de canje TFC](docs/product/10a-canje-tfc-y-sostenibilidad.md) | 26/26 decisiones acordadas; modelo de canje aprobado, activación condicionada |
| 11 | [Progresión](docs/product/11-progresion.md) | Decisiones acordadas; balance e implementación pendientes |
| 12 | [Exploración, territorios y estrategia](docs/product/12-exploracion-territorios-y-estrategia.md) | Decisiones acordadas; balance y arquitectura pendientes |
| 13 | [Inteligencia artificial](docs/product/13-inteligencia-artificial.md) | Decisiones acordadas; modelos, arquitectura y costes pendientes |
| 14 | [Dirección artística](docs/product/14-direccion-artistica.md) | Decisiones acordadas; Art Bible y recursos pendientes |
| 15 | [Administración y seguridad](docs/product/15-administracion-y-seguridad.md) | Decisiones acordadas; implementación y revisión jurídica pendientes |
| 16 | [Arquitectura técnica](docs/product/16-arquitectura-tecnica.md) | 27/27 decisiones confirmadas; arquitectura candidata pendiente de validación |
| 17 | [Modelo de negocio](docs/product/17-modelo-de-negocio.md) | 25/25 decisiones confirmadas; precios, condiciones y viabilidad pendientes |
| 18 | [Desarrollo y lanzamiento](docs/product/18-desarrollo-y-lanzamiento.md) | Decisiones acordadas; preparación técnica y coordinación multiagente pendientes de completar |

## Preproducción técnica

[Paquete documental de preproducción](docs/preproduction/README.md): auditoría, trazabilidad, arquitectura, contratos, Art Bible, seguridad, aceptación y backlog. Propuesta pendiente de revisión; no autoriza implementación.

## Desarrollo colaborativo

- [AGENTS.md](AGENTS.md): instrucciones comunes obligatorias para humanos y agentes.
- [CLAUDE.md](CLAUDE.md) y [GEMINI.md](GEMINI.md): entradas de contexto que referencian las mismas instrucciones.
- [Protocolo multiagente](docs/development/collaboration.md): tareas, ramas, alcance de escritura, contratos, revisión y handoff.
- [Control de cambios y solicitudes peligrosas](docs/development/change-control.md): política obligatoria de bloqueo, alternativas seguras y aprobación verificable.
- [Puerta de preparación](docs/development/readiness.md): lista de entregables y condiciones antes de autorizar código.
- [Plantilla de tarea](.github/ISSUE_TEMPLATE/development-task.md) y [plantilla de PR](.github/pull_request_template.md).

Versionado público por año: YY.N; correcciones y canales según capítulo 18. El código principal es propietario; no publicar componentes sin autorización y revisión de licencias.

**Antes de editar:** leer AGENTS.md y coordinar una tarea asignada. Las reglas documentales no sustituyen protección de ramas ni CI; estos controles siguen pendientes de configuración y verificación.

## Convenciones

- **Confirmado:** decisión explícita del responsable del producto.
- **Propuesta:** alternativa o recomendación pendiente de validación.
- **Pendiente:** asunto por resolver; no implica compromiso de implementación.
- Las decisiones nuevas o revisadas deben quedar documentadas en el capítulo correspondiente mediante commits descriptivos.
- Las decisiones de tecnología, licencia, monetización y alcance se rigen por los capítulos aprobados; sus detalles y validaciones pendientes se gestionan mediante especificaciones y ADRs.

Nombre del producto: **TFLCity**. Nombre del repositorio: **TFLivesCity**. Organización y sede interna: **TFL Studio**.
