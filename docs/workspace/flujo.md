# Flujo guiado de dos personas

Guía operativa candidata de issue #7; se subordina a AGENTS.md, change-control, readiness y collaboration. No cambia las reglas de producto. Registro compartido: [panel #5](https://github.com/TFLivesStudio/TFLivesCity/issues/5), issues, PRs, main revisada. No usar una segunda cuenta de ChatGPT como permiso de bypass ni confiar en mensajes de una sesión privada.

## Ciclo de una sesión

1. **Leer:** identificar cuenta GitHub autenticada, main remoto y SHA, estado de repo y cambios locales, docs oficiales, panel #5, issues abiertos/PRs, alcance y dependencias. Buscar el ID Pxxx antes de crear issue, incluidas tareas cerradas. Si falta acceso a una pieza necesaria, reportarlo y trabajar solo en lectura.
2. **Elegir:** ordenar P0 antes de P1 cuando las dependencias lo permitan. Proponer una tarea pequeña con salida verificable (dividir Pxxx grande en subissues), reservar rutas/contratos, definir aceptación, riesgos, responsable y base. Si no está habilitada, explicar bloqueo y siguiente acción humana, no empezar por otra rama al azar.
3. **Reservar:** comentar en el issue `SOLICITUD DE RESERVA` con cuenta, ID, rama, SHA base, rutas y fecha. Esperar confirmación inequívoca del integrador humano registrada ahí: `RESERVA CONFIRMADA`, responsable, alcance, base y revisor. Un issue asignado no garantiza exclusión; el integrador lee reservas activas y confirma en serie. No reclamar dos veces ni tocar misma ruta/contrato. Si el integrador aún no está definido, solo analizar, no asumir reserva.
4. **Ejecutar:** una rama corta por issue, clon/worktree propio. Si ambas trabajan paralelas, cada una solo modifica sus rutas autorizadas. No tocar lockfile/contrato/migración/CI concurrentemente; coordinar con integrador. Leer documentos relevantes y dependencias; clasificar riesgo. No programar si NO READY. No instalar/deployar automáticamente, no pagos ni secretos.
5. **Verificar:** correr pruebas pertinentes si capacidad lo permite, registrar comandos/reporte, resultados PASS/FAIL/NOT RUN, evidencia con SHA. Si no hay entorno de ejecución, declarar bloqueo y solicitar Codex/entorno; no afirmar que se probó mediante inspección de archivos. Revisar diff y preservación de requisitos.
6. **Entregar:** abrir PR pequeño desde rama autorizada, referenciar issue/Pxxx y pedir revisión de la otra persona. La IA del autor no aprueba ni mergea. Autor actualiza issue con handoff; revisor lee diff y evidencia con su propia IA en modo análisis. El revisor decide personalmente y solo humano autorizado integra, conforme a las reglas existentes. Si cambia materialmente el diff, revisar de nuevo.
7. **Cerrar:** tras merge y aceptación verificable, integrador cierra el issue como completado, registra SHA de main y pruebas; liberar reserva. Actualizar el panel #5 de manera serializada, después de releerlo (no sobrescribir información ajena). Recalcular avance según progreso.md. Si no se completó, dejar estado real sin aumentar porcentaje.

## Estado de cada tarea
- BACKLOG: idea o hito todavía no listo, no reservar.
- READY: dependencias satisfechas y alcance/aceptación validados.
- CLAIMED/IN PROGRESS: reserva confirmada (humano, rama, rutas, base, fecha).
- REVIEW: PR abierto y evidencia pendiente de revisión humana.
- BLOCKED: razón y condición para descongelar; preservar rama y trabajo.
- DONE: entregado, verificado, revisado, integrado/aceptado y con evidencia. Cerrado no planificado, duplicado o abandono no cuenta como Done.

## Si dos personas abren ChatGPT al mismo tiempo
- Las IAs leen el tablero antes de proponer y otra vez justo antes de editar; los comentarios de solicitud no son bloqueos atómicos.
- Jonathan coordina las reservas en orden; Cebas tiene autorización de revisión de preparación registrada en #5. Para su propia tarea, Cebas sigue siendo revisor independiente. Para una suplencia registrar quién integra y durante qué ventana, sin dos integradores simultáneos.
- Trabajo en áreas distintas solo cuando no compartan archivos, contratos ni dependencia sin integrar. Si hay conflicto, detener y acordar alcance; no forzar push, reset, borrar ramas o resolver seleccionando unilateralmente una versión.
- Si se termina el uso de ChatGPT: registrar handoff y conservar archivos/commits. Decidir si la reserva se conserva o libera; no reasignar por tiempo sin confirmación.
- Ninguna IA usa credenciales admin de manera ordinaria. Tener admin humano no significa bypass de las reglas. Si GitHub no puede imponer revisión, reportar bloqueo G2 y respetar el flujo; no simular protección.

## Handoff para dejar el trabajo en GitHub

```text
ID/issue:
Humano responsable / revisor:
Estado:
Rama / SHA base / SHA actual:
Rutas reservadas y cambios:
Resultado probado / comandos / evidencia:
Pruebas NOT RUN y por qué:
Riesgos, bloqueos, rollback:
PR:
Próxima acción exacta y quién debe hacerla:
Reserva (conservar, liberar o transferir explícitamente):
```

## Revisión para no programadores
Abre el PR enlazado, lee su resumen, Files changed y Checks; si no entiendes algo, copia al chat de tu cuenta: «Revisa este PR en modo lectura, compara contra los requisitos y los tests exigidos, enumera errores graves, explica qué cambia en lenguaje simple y dime si hay evidencia suficiente. No escribas, apruebes ni fusiones». Si no tienes evidencia de una prueba imprescindible, pide al autor que la ejecute. Tu valoración debe ser independiente; la IA es ayuda, no sustituto del criterio ni aprobación humana. Seguridad/economía/privacidad requieren revisión especializada si el equipo no puede verificarla.

No introduzcas datos profesionales, contraseñas, credenciales o notas de conversaciones privadas en GitHub. El repositorio ya es público por decisión de Jonathan (#6); incluso issues y comentarios son visibles externamente. La conciliación documental y auditoría aún requieren revisión. Las decisiones sensibles deben manejarse por un canal privado autorizado y registrar solamente evidencia publicable.
