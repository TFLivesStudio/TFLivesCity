# 18 — Desarrollo y lanzamiento

Fecha: 2026-12-10. Estado: 22/22 apartados confirmados y requisitos adicionales 23–24 de preparación y coordinación multiagente aprobados. No se autoriza todavía implementación de producto ni despliegue.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| DEV-001 | D: fundamentos sólidos, prototipos de validación y versiones incrementales funcionales, integradas y pulidas. |
| DEV-002 | D: primera ciudad pequeña funcional con sede de TFL Studio, ciudadanos, viviendas y herramientas profesionales básicas. |
| DEV-003 | Las 21 funcionalidades iniciales de videojuego enumeradas son objetivo de la primera Alpha jugable, mediante hitos internos. |
| DEV-004 | Las 17 funcionalidades iniciales de TFL Studio enumeradas son objetivo de la primera Alpha, con uso interno previo a apertura pública. |
| DEV-005 | D: dirección artística y escena representativa de alta calidad primero; ampliar contenido según estándares. |
| DEV-006 | Fases 0–7 aprobadas; retiros con proceso de activación independiente. |
| DEV-007 | D modificado explícitamente: versionado por año (ej. 26.1, 26.5), canales de desarrollo y nombres temáticos para grandes actualizaciones, en lugar de SemVer como esquema comercial. |
| DEV-008 | 11 entornos aprobados; introducción progresiva según necesidad y aislamiento efectivo. |
| DEV-009 | D: ramas cortas por tarea, Pull Requests, controles automatizados y protección de main. |
| DEV-010 | 18 reglas de trabajo con agentes aprobadas. |
| DEV-011 | 16 criterios de finalización aprobados. |
| DEV-012 | D: transparencia mediante devlogs, novedades, pruebas privadas, encuestas y participación progresiva; repositorio principal público por decisión expresa (#6), código de carácter propietario sin licencia nueva, información sensible privada. |
| DEV-013 | 13 categorías de testers aprobadas. |
| DEV-014 | D: separar entornos experimentales y persistentes; migraciones cuando viables, reinicios excepcionales previamente anunciados. Ningún saldo de prueba adquiere derechos de canje. |
| DEV-015 | 10 reconocimientos fundacionales aprobados, exclusivamente simbólicos y cosméticos, sin ventaja económica ni acceso privilegiado a retiros. |
| DEV-016 | 17 secciones del sitio oficial aprobadas. |
| DEV-017 | D: apertura progresiva por capacidad, estabilidad, regiones y servicios, lista de espera temporal si procede. |
| DEV-018 | D: canje real independiente, sujeto a todas las condiciones económicas, técnicas, jurídicas y operativas; no depende de una versión. |
| DEV-019 | D: priorizar dependencias, seguridad, impacto, costes, complejidad y valor estratégico. |
| DEV-020 | 21 entregables documentales previos a implementación aprobados. |
| DEV-021 | D: autonomía técnica amplia de agentes para investigar, implementar, probar y corregir dentro de límites de producto, seguridad, financiación y producción. |
| DEV-022 | 16 actividades de mantenimiento aprobadas. |
| DEV-023 | Requisito adicional: preparar el repositorio y definir al máximo los sistemas antes de comenzar implementación; equipo de tres o más personas usando distintas IAs y herramientas de vibe coding. |
| DEV-024 | Requisito adicional: definir procedimiento común para agentes y humanos que permita trabajo paralelo eficiente sin colisiones, duplicaciones ni decisiones incompatibles. |

## Alcance inicial del videojuego (21)
Registro e inicio de sesión; creación y personalización básica de Teffis; ciudad inicial; plaza central; sede de TFL Studio; movimiento multijugador; cámara isométrica y zoom; chat de texto; sistema de amigos; interacciones con mobiliario; parcelas residenciales; construcción modular básica; decoración de viviendas; inventario persistente; TFL Coins exclusivamente virtuales; comercio básico entre ciudadanos; NPCs con rutinas sencillas; Nori como asistente inicial; ciclo continuo de día y noche; configuración gráfica y accesibilidad; compatibilidad con escritorio y teléfonos.

## Alcance inicial de TFL Studio (17)
Edificio central de TFL Studio; acceso mediante invitación; departamentos y oficinas; cargos y permisos; directorio de colaboradores; gestión de proyectos; gestión de tareas y subtareas; tableros Kanban; documentación interna; comentarios y archivos adjuntos; evidencias y revisión de tareas; chat profesional; integración inicial con GitHub; Nori como asistente profesional; notificaciones; panel de dirección; interfaz profesional independiente del videojuego.

## Fases aprobadas
0 Fundamentos: arquitectura, repositorio, Art Bible, validaciones gráficas, identidad, datos, CI y pruebas. 1 Pre-Alpha: escena de calidad, Teffis, movimiento, cámara, networking, persistencia y herramientas internas. 2 Alpha privada: ciudad, TFL Studio, viviendas, chat, construcción, economía virtual básica. 3 Alpha ampliada: profesiones, empresas, comercio, comunidades, progresión, exploración inicial. 4 Beta cerrada: sistemas sociales, productividad avanzada, NPCs, optimización y pruebas económicas. 5 Beta pública: acceso gradual, concurrencia, moderación, estabilidad y validación comercial. 6 Lanzamiento oficial: versión estable según criterios, no por fecha arbitraria. 7 Expansión continua. La fase 0 comienza por preparación documental; los prototipos y código requieren autorización posterior.

## Versionado
Esquema de producto por año aprobado. Convención operativa propuesta: YY.N como versión pública (año de publicación y secuencia anual, no mes), YY.N.P para correcciones y sufijos -dev.N, -prealpha.N, -alpha.N, -beta.N, -rc.N. Ejemplos 26.1, 26.5, 27.1; son ilustrativos, no versiones publicadas. Para paquetes npm y herramientas que exijan SemVer usar YY.N.0 como forma canónica de YY.N, conservar identificadores de protocolo y migraciones independientes. No cambiar fechas de lanzamiento ni prometer lanzamientos en 2026. El nombre 1.0 del plan anterior se sustituye por primera versión estable en el nuevo esquema.

## Entornos (11)
Local; pruebas automatizadas; integración; servidor interno de desarrollo; staging; Alpha privada; Beta cuando corresponda; producción; simulación económica aislada; evaluación IA aislada; pruebas de pagos aisladas. Todos con secretos y datos separados según riesgo; no necesitan máquinas físicas individuales.

## Reglas para agentes (18)
Consultar documentación oficial del proyecto; respetar decisiones de los 18 capítulos; consultar AGENTS.md; analizar código existente antes de modificarlo; crear ramas independientes; planificar cambios complejos; implementar funcionalidades reales; evitar simulaciones de producción; escribir pruebas automatizadas; ejecutar compilaciones y verificaciones; revisar seguridad y rendimiento; actualizar documentación técnica; registrar ADR; documentar limitaciones y pendientes; preparar commits descriptivos; crear PR; no desplegar automáticamente en producción; no realizar operaciones financieras reales.

## Criterios de finalización (16)
Implementación extremo a extremo; interfaz terminada; responsive; persistencia real cuando corresponda; validación autoritativa de servidor; permisos correctos; manejo de errores; estados de carga y vacíos; pruebas automatizadas; pruebas manuales cuando corresponda; accesibilidad; rendimiento evaluado; documentación actualizada; sin errores críticos conocidos; sin exposición de credenciales o datos sensibles; sin placeholders presentados como terminados.

## Testers (13)
Colaboradores TFL Studio; miembros seleccionados TFLives; técnicos; rendimiento; móviles; accesibilidad; construcción; exploración; economía virtual; productividad profesional; seguridad autorizada; creadores seleccionados; ciudadanos invitados mediante solicitudes.

## Reconocimientos (10)
Insignia de ciudadano fundador; título especial de fundador; cosméticos conmemorativos; reconocimiento a testers; reconocimiento a colaboradores; registro histórico de participantes; monumentos conmemorativos; participación voluntaria en archivos históricos; eventos de fundación; agradecimientos oficiales.

## Web oficial (17)
Inicio; universo TFLCity; características de videojuego; herramientas profesionales; novedades; devlogs; hoja de ruta pública; registro y acceso; centro de ayuda; comunidad; documentación de desarrolladores; estado de servicios; planes profesionales; normas comunitarias; políticas económicas; información de retiros cuando autorizados; términos y privacidad.

## Documentación previa (21)
Especificación maestra; AGENTS.md maestro; mapa de dependencias; arquitectura técnica; ADRs iniciales; modelo de datos preliminar; contratos multijugador; Art Bible; guía Teffis; guía Nori; sistema de diseño; mundo inicial; plan de seguridad; modelo de amenazas; libro mayor económico; plan de pruebas; plan de infraestructura; roadmap; backlog priorizado; criterios de aceptación primera versión; instrucciones maestras para Codex (adaptadas también a Claude, OpenCode, Gemini y otros).

## Mantenimiento (16)
Actualizaciones de contenido; correcciones; seguridad; optimización continua; balance económico periódico; evaluación de infraestructura; revisión de dependencias; regiones y ciudades; profesiones; productividad; IA; eventos y temporadas; accesibilidad; satisfacción de usuarios; migraciones compatibles; revisión periódica del roadmap.

## Reglas transversales
P0 integridad, identidad, permisos y persistencia; P1 experiencia principal; P2 ampliación importante; P3 expansión; P4 experimentación. No asociar niveles de prioridad automáticamente a versiones sin revisar dependencias. Canje sujeto a anexo 10A y capítulo 15, sin dinero real en pruebas. Las metas de Alpha no son una única tarea ni implican toda la visión de producto. No introducir código antes de auditoría integral de documentación, coordinación multiagente y aprobación de inicio por responsable de producto. La gobernanza documental puede prepararse desde ahora.

## Pendientes
Auditoría de coherencia de 18 capítulos, entregables técnicos detallados, contratos y ownership de módulos, backlog con dependencias, responsables humanos y verificación de protecciones reales de GitHub, presupuestos, capacidad y criterios medibles. No se han ejecutado prototipos, pruebas o despliegues.
