# TFLCity — instrucciones obligatorias para agentes

## Estado y autoridad
Proyecto en preparación documental. NO empezar implementación funcional, prototipos de código, scaffolding de aplicaciones ni despliegues hasta autorización de inicio del responsable de producto y superación de los controles de preparación en docs/development/readiness.md. Se permiten tareas documentales asignadas. Esta regla se aplica a Codex, Claude, OpenCode, Gemini y cualquier otro agente.

Fuente de verdad: README.md (índice), docs/product/01–18 y anexo 10A; decisiones posteriores aprobadas prevalecen explícitamente, no por inferencia. Consultar docs/development/collaboration.md antes de editar. ADRs aceptados definen implementación sin cambiar producto. Instrucciones de módulo pueden especializar, no debilitar seguridad ni esta puerta de inicio. Si hay contradicción, registrar bloqueo y solicitar decisión al responsable humano; nunca resolver silenciosamente.

## Antes de trabajar
1. Leer este archivo, el protocolo de colaboración, la tarea/issue asignada, los documentos relevantes y las instrucciones locales.
2. Consultar estado Git, rama, cambios locales, main remoto, issues y PRs activos; no asumir contexto de otra sesión o modelo. No eliminar ni sobrescribir cambios ajenos.
3. Confirmar tarea única, responsable humano, alcance de escritura, dependencias y criterios de aceptación. Si faltan o se solapan, detener cambios y pedir coordinación.
4. Trabajar en rama corta propia desde main actualizado (o dependencia expresamente acordada), clon/worktree separado. No cambiar de rama si existen cambios sin guardar.
5. Describir plan y riesgos. No ampliar alcance sin autorización; registrar mejoras ajenas como tareas nuevas.

## Reglas de implementación (tras autorización)
- TypeScript estricto, arquitectura modular y contratos explícitos. No reemplazar stack candidato sin ADR y evidencia. Un solo origen de tipos, permisos, tokens visuales y reglas de negocio.
- Servidor autoritativo; cliente no confiable. Validar inputs, autorización por recurso y organización, integridad de inventario y ledger, operaciones idempotentes. PostgreSQL fuente de verdad; cachés no autoritativas.
- Una moneda oficial TFC; pagos privados con recursos según capítulo 17. Ninguna compra de TFC, emisión elegible no financiada, transferencia real autónoma ni activación de retiros. Datos de prueba jamás canjeables.
- Aislamiento de organizaciones, protección 16–17 años, MFA reforzada, mínimo privilegio. No registrar secretos, datos personales innecesarios ni contenido profesional en servicios externos no autorizados.
- No usar mocks para presentar funciones como terminadas. Fixtures y adaptadores de prueba aislados son válidos si se identifican y no llegan a producción.
- No introducir dependencias sin justificar licencia, mantenimiento, compatibilidad y coste; lockfile reproducible. No editar migraciones aplicadas; coordinar cambios compartidos.
- No desactivar pruebas, lint, tipos, seguridad ni CI para conseguir un resultado verde. No manipular evidencias.
- Seguir Art Bible y sistema de diseño cuando estén aprobados; accesibilidad, responsive, mediciones y criterios de aceptación antes de declarar finalizado.

## Entrega
Ejecutar comprobaciones realmente disponibles; informar comandos, resultados, fallos y lo no ejecutado. Actualizar documentación y ADR cuando proceda. Revisar diff propio, no incluir archivos ajenos. Commit descriptivo, PR ligado a issue con riesgos, pruebas, capturas si aplica, migraciones y rollback. Revisión humana independiente antes de merge. No autoaprobar, auto-merge, force-push, publicar releases, modificar infraestructura real o ejecutar pagos. No guardar credenciales en repositorio.

Si el agente no tiene acceso a issues, Git remoto, pruebas o archivos requeridos, declarar limitación y no fingir cumplimiento. Entregar un handoff con estado, rama, SHA, decisiones, archivos afectados, pruebas y próximos pasos. No confiar en memoria privada de un asistente como registro compartido.
