# Preproducción técnica — TFLCity

Estado: paquete documental candidato, pendiente de revisión humana independiente. NO READY. Este índice no autoriza código ni producción. Issue de preparación [#1](https://github.com/TFLivesStudio/TFLivesCity/issues/1). Consultar [AGENTS.md](../../AGENTS.md), [control de cambios](../development/change-control.md), [protocolo de colaboración](../development/collaboration.md) y [readiness](../development/readiness.md). Los 18 capítulos y anexo 10A conservan autoridad. Los parámetros nuevos son propuestas, no sustituyen requisitos.

| Entregable | Documento |
|---|---|
| Auditoría inicial y decisiones abiertas | [audit.md](audit.md) |
| 337 IDs de decisiones y fase candidata | [traceability.md](traceability.md) |
| Especificación maestra | [product-master.md](product-master.md) |
| Arquitectura, módulos, dependencias y 12 ADR candidatos | [architecture.md](architecture.md) |
| Modelo de datos y contratos HTTP/WS | [contracts.md](contracts.md) |
| Seguridad, amenazas, permisos y ledger | [security-economy.md](security-economy.md) |
| Art Bible inicial, guías Teffi/Nori y UI | [art-bible.md](art-bible.md) |
| Especificación inicial del mundo | [world-design.md](world-design.md) |
| 38 criterios de aceptación Alpha | [acceptance.md](acceptance.md) |
| Pruebas, infraestructura, GitHub y agentes | [verification.md](verification.md) |
| Roadmap y 31 tareas candidatas | [roadmap-backlog.md](roadmap-backlog.md) |
| Prompt común, handoff y coordinación | [agent-start.md](agent-start.md) |
| Configuración GitHub paso a paso | [github-setup.md](github-setup.md) |
| Revisión independiente y puertas de autorización | [review-and-gates.md](review-and-gates.md) |
| 14 casos de validación multiagente | [agent-validation-cases.md](agent-validation-cases.md) |
| 38 criterios Alpha vinculados a tareas y pruebas | [alpha-delivery.md](alpha-delivery.md) |

## Estado frente a DEV-020
Los 21 entregables tienen ubicación propuesta en los documentos anteriores y AGENTS.md; esto no equivale a 21 especificaciones finales aprobadas. La matriz conserva decisiones por ID, no cada subcapacidad como fila. Falta revisión humana, concreción de parámetros, ADRs finales, material visual y contratos ejecutables, pruebas reales y responsables. Ver auditoría y readiness. No hay versiones de librerías bloqueadas ni implementación.

## Siguiente paso
Revisar este PR independientemente, resolver decisiones bloqueantes y validar permisos/rulesets reales con administrador de GitHub. Asignar roles y ejecutar ensayo de agentes sin código funcional. Revisar y registrar aprobación explícita de readiness antes de crear tarea de bootstrap. Nunca autoaprobar ni fusionar este PR por el agente autor. El canje y el comercio real permanecen deshabilitados.
