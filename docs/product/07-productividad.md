# 07 — Productividad

Fecha: 2026-12-10. Estado: decisiones de producto acordadas; arquitectura, validación de integraciones y alcance de lanzamiento pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| PRD-001 | Referencias funcionales aprobadas: Notion, Linear, Trello, Jira, GitHub, Slack, ClickUp, Figma y Microsoft Teams. Inspiración funcional, no copia literal de interfaces ni obligación de replicar todos sus productos. |
| PRD-002 | Ecosistema profesional extensible (D): módulos propios, integraciones, API y automatizaciones configurables. |
| PRD-003 | Jerarquía de trabajo configurable con plantillas y niveles opcionales (D); estructura orientativa organización → portafolio → proyecto → objetivo/epic → tarea → subtarea. |
| PRD-004 | Los 17 tipos de tareas enumerados están aprobados. |
| PRD-005 | Los 22 campos y capacidades de tareas enumerados están aprobados. |
| PRD-006 | Ciclo de vida configurable (D), con flujos, condiciones, aprobaciones, plantillas reutilizables y automatizaciones entre estados. |
| PRD-007 | Las 13 visualizaciones propuestas están aprobadas. |
| PRD-008 | Metodologías configurables por proyecto (E): gestión libre, Kanban, Scrum con sprints y backlog, y gestión tradicional por fases y fechas. |
| PRD-009 | Las 19 capacidades de documentación y conocimiento están aprobadas. |
| PRD-010 | Almacenamiento propio (D), con carpetas, archivos compartidos, adjuntos, integración externa y políticas por organización. |
| PRD-011 | Las 17 integraciones y mecanismos de interoperabilidad enumerados están aprobados como objetivos de producto; disponibilidad y viabilidad deben validarse por proveedor. |
| PRD-012 | Automatizaciones (E): plantillas, reglas configurables, editor visual de disparadores/condiciones/acciones, integraciones, agentes IA y extensiones personalizadas. |
| PRD-013 | Herramientas generales, especializadas por departamento y extensiones futuras (D), mediante módulos configurables. |
| PRD-014 | Las 16 capacidades de reuniones y colaboración están aprobadas. |
| PRD-015 | Los 14 tipos de indicadores y dashboards están aprobados. |
| PRD-016 | Revisión y aprobación (D): flujos configurables, evidencias, revisores humanos y comprobaciones automáticas. |
| PRD-017 | Las 17 capacidades de IA profesional están aprobadas. |
| PRD-018 | Relación trabajo/juego configurable por organización (E): independencia total, reconocimientos, moneda/cosméticos y beneficios recreativos opcionales; trabajar no es requisito para progresar en el videojuego. |
| PRD-019 | Extensibilidad (E): API de lectura/escritura con autorización, webhooks, SDK y sistema futuro de módulos/extensiones de terceros. |
| PRD-020 | Experiencia profesional completa adaptada al navegador móvil (D), con alternativas para operaciones complejas de escritorio. Mantiene GAME-013: primeras versiones web, aplicaciones nativas futuras. |

## Tipos de tareas (17)

Tarea general; desarrollo de funcionalidad; error o bug; mejora; investigación; documentación; diseño; prueba o testing; revisión de código; incidente técnico; solicitud de soporte; campaña publicitaria; mantenimiento; entrega creativa; aprobación; actividad recurrente; tipos personalizados por organización.

## Campos y capacidades de tareas (22)

Identificador único; título y descripción enriquecida; responsable principal; múltiples colaboradores; departamento y proyecto; estado; prioridad; fecha de inicio y vencimiento; estimación de esfuerzo; registro de tiempo opcional; subtareas; listas de verificación; criterios de aceptación; dependencias entre tareas; etiquetas; archivos adjuntos; comentarios y menciones; historial de modificaciones; evidencias de trabajo; revisores y aprobaciones; integraciones con repositorios; campos personalizados.

## Visualizaciones (13)

Lista; tabla; tablero Kanban; calendario; cronograma Gantt; roadmap; dependencias entre tareas; carga de trabajo por colaborador; vista de objetivos; dashboard de proyecto; vista de tareas personales; vista de actividad reciente; vistas personalizadas y guardadas.

## Documentación y conocimiento (19)

Documentos de texto enriquecido; Markdown; wiki interna; documentación por proyecto; documentación por departamento; manuales y tutoriales; bases de conocimiento; plantillas de documentos; diagramas y bloques de código; tablas y bases de datos simples; edición colaborativa en tiempo real; comentarios y sugerencias; historial de versiones; restauración de versiones; búsqueda global de contenido; enlaces entre documentos y tareas; importación y exportación; publicación de documentación pública; permisos por documento.

## Integraciones (17)

GitHub; GitLab; Discord; Slack; Google Drive; Google Calendar; Microsoft 365; Figma; Trello; Notion; Jira; Linear; Vercel; FeatherPanel; webhooks; API pública; MCP.

No se presume acceso, permisos de escritura, compatibilidad de APIs, licencias, sincronización bidireccional ni disponibilidad de funcionalidades de terceros. Cada integración debe validarse y especificarse por separado.

## Colaboración y reuniones (16)

Chat profesional por equipos; mensajes directos profesionales; llamadas de voz; videollamadas; compartir pantalla; pizarras colaborativas; presentaciones; reserva de salas; reuniones programadas; agendas de reunión; actas y notas colaborativas; transcripción con consentimiento; resúmenes mediante IA; creación de tareas desde reuniones; historial de acuerdos; integración con calendarios externos.

## Indicadores (14)

Dashboard personal; dashboard por departamento; dashboard por proyecto; dashboard de dirección; objetivos e indicadores (OKR/KPI); avance de proyectos; distribución de carga de trabajo; tareas atrasadas y bloqueadas; cumplimiento de entregas; estadísticas de incidencias; indicadores de calidad; reportes periódicos; exportación de informes; dashboards personalizados.

## IA profesional (17)

Asistente personal de productividad; resumir documentos; redactar documentos; crear tareas a partir de conversaciones; descomponer objetivos en subtareas; sugerir prioridades; detectar dependencias y bloqueos; generar informes de avance; consultar la base de conocimiento; asistir a desarrolladores; asistir a diseñadores; asistir a publicistas; analizar incidencias técnicas; preparar reuniones; revisar entregas; ejecutar automatizaciones autorizadas; agentes especializados por departamento.

## Propuestas de diseño (no constituyen requisitos adicionales confirmados)

- Flujos iniciales reutilizables: Backlog → Por hacer → En progreso → En revisión → En pruebas → Completada, con estados adicionales bloqueada, cancelada, pausada y reabierta. Las transiciones y revisiones dependerán de cada proyecto.
- Módulos orientativos: desarrollo (repositorios, releases, CI/CD), infraestructura (servicios e incidentes), diseño (recursos y revisión visual), marketing (campañas y calendario editorial), comunidad (eventos y comunicaciones), merch (catálogos), QA (casos de prueba), recursos humanos (expedientes), finanzas (presupuestos y gastos), dirección (portafolios e indicadores). Completar catálogo de los 16 departamentos del capítulo 06.
- El modo inmersivo y el modo productividad comparten datos y autorización (ORG-010). No se exige caminar, tener energía del personaje ni jugar para completar trabajo.
- Integraciones con permisos mínimos, autenticación por proveedor, revocación, gestión segura de credenciales y auditoría; definir fuente de verdad, sincronización, conflictos, idempotencia y recuperación. Las acciones sensibles, en especial despliegues o cambios de infraestructura, deben exigir autorización adecuada.
- Automatizaciones con límites, registros, reintentos seguros, prevención de ciclos, aprobaciones para acciones sensibles y posibilidad de desactivación. IA no obtiene acceso por su mera pertenencia a un departamento; no debe tomar decisiones profesionales de alto impacto sin supervisión humana.
- Documentos, archivos, búsquedas, reuniones y agentes aislados por organización, con permisos comprobados por servidor; control de publicación, revisión de adjuntos, cuotas, exportación y retención configurables.
- Transcripciones con consentimiento informado de participantes, indicador visible, retención limitada y opción de no transcribir. No inferir productividad a partir del tiempo conectado, movimientos o clics.
- Recompensas lúdicas por aportes profesionales opcionales, equilibradas frente a jugadores sin afiliación; no sustituyen remuneración real ni condicionan acceso al trabajo.
- API/SDK y extensiones con capacidades explícitas, control de versiones, cuotas, aislamiento, revisión y revocación. No se ha elegido formato de API ni tecnología de plugins.

## Pendientes

- Prioridades de lanzamiento y selección de un núcleo profesional usable antes de ampliar módulos e integraciones.
- Modelo de datos, roles, permisos, búsqueda, documentos colaborativos, almacenamiento, gestión de conflictos y auditoría.
- Contratos y API de proveedores, alcance de cada integración, límites, costes y políticas de datos.
- Diseño de herramientas por departamento, plantillas, flujos, indicadores y reglas de aprobación.
- Comunicaciones y medios en tiempo real, consentimiento, privacidad y protección de usuarios de 16–17 años (capítulos 08 y 15).
- Modelo y límites de Nori y agentes (capítulo 13), seguridad de extensiones, arquitectura (16) y sostenibilidad (17).
- Reglas de recompensas, disponibilidad por organización y economía (10 y 11).
- Alcance y cronograma de implementación (18). La aprobación de la visión no implica disponibilidad simultánea de todas las funciones.

## Criterios orientativos de aceptación

- El colaborador puede crear, gestionar, entregar y revisar tareas desde escritorio o móvil y desde ambas interfaces profesionales.
- Los proyectos pueden configurar estructuras, campos, flujos, metodologías y visualizaciones sin alterar otras organizaciones.
- Un documento o tarea privada no aparece en búsquedas, agentes, integraciones ni dashboards de usuarios no autorizados.
- Las acciones externas autorizadas son trazables y los fallos de sincronización no producen duplicados ni pérdida silenciosa de datos.
- Las reuniones y transcripciones respetan los permisos y el consentimiento de participantes.
- El ciudadano no afiliado puede progresar sin depender de recompensas profesionales.

Siguiente capítulo: 08 — Sistemas sociales.
