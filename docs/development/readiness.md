# Puerta de preparación previa a implementación

Estado: NO READY. 18 capítulos de producto aprobados; no equivale a autorización para programar. El responsable de producto revisará evidencia y autorizará el primer hito de código. No exigir definir cada detalle de todas las expansiones: especificar con profundidad los fundamentos y Alpha, registrar explícitamente decisiones futuras y límites.

## Checklist de preparación
- [ ] Auditar los 18 capítulos y anexo 10A: contradicciones, dependencias, requisitos, decisiones delegadas, alcance y trazabilidad; resolver o registrar responsable y bloqueo. En especial ECO-003/BIZ-005, edad 16+/18+, propiedad, monetización y canje; fechas y versiones.
- [ ] Especificación maestra y matriz requisito → fase → módulo → aceptación; priorizar Alpha.
- [x] AGENTS.md maestro inicial, protocolo multiagente y política documental de control de cambios (change-control.md).
- [ ] Mapa de dependencias, arquitectura detallada y ADRs iniciales; límites de módulos y propietarios humanos.
- [ ] Modelo de datos preliminar y contratos de API/multijugador: identidad, permisos, movimiento, regiones, transferencias, economía y persistencia. Diseñar errores, idempotencia, versionado, migraciones.
- [ ] Art Bible, guías Teffi y Nori (cubito slime), sistema de diseño y especificación del mundo inicial; escenas de referencia y plan de comparación gráfica.
- [ ] Modelo de amenazas, plan de seguridad, libro mayor de partida doble, invariantes de inventario y economía, aislamiento de organizaciones y datos de pruebas. Retiros deshabilitados.
- [ ] Plan de pruebas, objetivos medibles de rendimiento y dispositivos, recuperación, RPO/RTO, límites de concurrencia y pruebas de seguridad.
- [ ] Plan de infraestructura reproducible y costes estimados con supuestos, separación de producción Minecraft, entornos y secretos.
- [ ] Roadmap por año y canales, backlog priorizado con dependencias, criterios de aceptación Alpha y primera tarea de fundamentos.
- [ ] Plantillas de issues y PR, reglas de asignación, CODEOWNERS reales, protección de main y verificación de acceso de los colaboradores.
- [ ] Validar escenarios de solicitudes destructivas y ambiguas por agente conforme a change-control.md, comprobar rechazo sin mutaciones y alternativas seguras; configurar protección efectiva de archivos de gobierno y controles de CI. No considerar las instrucciones como garantía técnica.
- [ ] Instrucciones maestras de arranque para todos los agentes, prueba de carga de contexto y ejercicio de coordinación sin código funcional.
- [ ] Revisar documentación y aprobar preparación por responsable humano.

La validación empírica de motor, networking y rendimiento corresponde a tareas acotadas de fase 0 después de la puerta documental; no fingir benchmarks ni certificar arquitectura antes de ejecutarlos. Definir hipótesis y criterios antes de iniciar. No son requisitos de readiness la implementación de toda la visión ni la activación del canje.

## Evidencia para abrir puerta
Inventario de entregables con ruta y commit, decisiones aceptadas, abiertos no bloqueantes con responsable, bloqueantes resueltos, backlog Ready asignable, configuración GitHub comprobada, revisión humana y autorización explícita. Si un documento dice pendiente, no marcarlo completado porque existe un archivo. El acceso a GitHub no demuestra que los checks, protecciones o flujos existan. No iniciar código por iniciativa de agente.
