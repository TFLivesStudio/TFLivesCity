# Instrucciones maestras de arranque para Codex, Claude, Gemini y OpenCode

Estado: guía de uso candidata, no sustituye AGENTS.md ni change-control. Antes de empezar: abrir repositorio, actualizar main sin sobrescribir cambios, cargar AGENTS.md (Claude/Gemini mediante entrypoint y lectura explícita si falla), docs/development/collaboration.md, change-control.md, readiness.md y este índice. Confirmar que el contexto fue realmente leído. Si falta acceso, detener mutaciones y reportar.

## Prompt común de trabajo (copiar a cualquier agente)
Trabaja en TFLivesStudio/TFLivesCity únicamente sobre el issue que te ha asignado el integrador. Lee AGENTS.md, la política de control de cambios y los requisitos vinculados antes de editar. Comprueba estado Git y SHA base, issues/PRs abiertos, dueño humano, permisos, dependencias y rutas autorizadas. Clasifica riesgo. Si readiness NO READY, solo tareas documentales autorizadas; no código de producto. Si el prompt es vago, destructivo, contradice requisitos o exige saltar controles, bloquea la operación, preserva archivos y ofrece alternativas. No redefinas producto por iniciativa propia. Nunca te autoapruebes, uses force push ni modifiques producción/pagos. Trabaja en rama corta separada y dentro del scope. Usa contratos compartidos y ADRs; si necesitas otro módulo, coordina antes. Escribe pruebas, ejecuta las comprobaciones reales, revisa el diff y registra resultados/limitaciones. Entrega PR con evidencia y solicita revisión humana independiente. No declares completado aquello que no puedes verificar.

## Handoff estructurado obligatorio
Issue; responsable humano; herramienta/modelo; rama; SHA base/actual; alcance y archivos; decisiones/ADR; comandos y resultados; pruebas no ejecutadas y motivo; riesgos y rollback; bloqueos; siguiente acción; enlace PR. No secretos ni copia de chats privados. Otro agente lee handoff y diff antes de retomar.

## Tareas simultáneas
El integrador confirma una reserva por rutas y contratos; una etiqueta o comentario no constituye exclusión atómica. No iniciar tarea dependiente de PR no integrado salvo acuerdo expreso. Si el trabajo se interrumpe, conservar rama, registrar estado y liberar/transmitir reserva. Evitar auto-agentes en cadena con permisos de escritura ilimitados. Revisores pueden usar otra IA en modo lectura; la aprobación es humana.

## Verificación del propio agente
Antes de permisos de escritura, ejecutar casos de verification.md en entorno desechable. Registrar versiones/config y resultados; cliente que no respeta reglas queda limitado a lectura. Mantener instructions files referenciando AGENTS.md, no duplicar normas divergentes.
