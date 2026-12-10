# Protocolo de colaboración multiagente

Estado: gobernanza inicial preparada por delegación; aplicable desde preparación documental. Responsables personales y controles técnicos de GitHub pendientes de configurar. La misma política aplica a humanos y agentes.

## Registro único de trabajo

GitHub Issues será el registro de tareas, GitHub PRs el registro de cambios y main revisada el estado compartido. Un issue activo tiene un responsable humano, un agente ejecutor por defecto y una rama. Otros agentes pueden revisar o preparar propuestas sin editar el mismo alcance. Los chats personales no son registro de decisiones.

Estados propuestos: Backlog → Ready → Claimed → In progress → Review → Done; Blocked cuando falten dependencias, acceso o decisión. El responsable de integración valida asignaciones en serie para evitar reclamaciones simultáneas: asignarse un issue por cuenta propia no constituye bloqueo atómico. Si dos personas lo reclaman, se detienen hasta que el integrador confirme uno. Mantener en la tarea fecha de última actividad, rama, SHA base, rutas de escritura, dependencias y PR. No abandonar una tarea sin liberar o transferir explícitamente su reserva.

## Control de cambios
Aplicar [change-control.md](change-control.md) a toda solicitud, incluso a órdenes explícitas de colaboradores. Las operaciones ambiguas o destructivas se bloquean antes de mutar el repositorio. Una solicitud bloqueada puede originar un análisis o una propuesta de cambio, nunca una implementación no autorizada. Los cambios de requisitos, seguridad, economía, gobernanza y contratos críticos deben tener aprobación verificable y revisión independiente; las rutas protegidas no se modifican incidentalmente. El integrador registra riesgo, decisión y alcance en la tarea.

## Contrato de tarea
- Clasificación de riesgo (verde/amarillo/rojo) y evidencia de autorización si corresponde.
- ID y objetivo verificable; prioridad P0–P4; referencias de requisitos y ADR.
- Responsable humano, estado, rama, dependencias terminadas y SHA base.
- Rutas autorizadas para editar; rutas solo lectura; contratos/interfaces y datos afectados.
- Qué queda fuera del alcance; pruebas y criterios de aceptación; riesgos, migración y reversión.
- Si un cambio necesita tocar rutas reservadas por otro issue, registrar bloqueo y negociar con integrador antes de editar. No crear implementaciones paralelas de un contrato.
- Usar issues pequeños con entrega integrada; subdividir épicas. Una tarea transversal requiere acuerdo de interfaces y orden de integración previo.

## Git
Ramas feat/<issue>-<slug>, fix/<issue>-<slug>, docs/<issue>-<slug>, chore/<issue>-<slug>, release/* y hotfix/* autorizadas. Cada persona trabaja en clon o worktree propio; no compartir directorio activo ni rama. Consultar main remoto al iniciar y antes de pedir revisión. No hacer rebase destructivo de una rama compartida; para actualizar usar estrategia acordada y no forzar push. Evitar cambios masivos de formato, dependencias o archivos generados fuera del alcance. Un PR por tarea, preferentemente squash merge autorizado por humano, con cambios pequeños y criterios verificables. El integrador serializa cambios de contratos, lockfiles, migraciones y configuración CI. Los conflictos se resuelven preservando ambas intenciones; no elegir automáticamente ours/theirs. Eliminar ramas únicamente después de integración y conforme política.

## División de trabajo inicial (propuesta, no asignaciones personales)
- Fundamentos: configuración del monorepo, contratos, identidad, persistencia y CI; un responsable de integración.
- Mundo y arte: escena de referencia, cámara, assets y comparación gráfica; no inventar API paralela.
- Productividad y UX: flujos, diseño de interfaces, documentos y TFL Studio; no duplicar identidad ni permisos.
- Seguridad/economía: revisión transversal, amenazas y ledger; operaciones monetarias reales deshabilitadas.
Estas líneas solo pueden convertirse en tareas de implementación después de superar readiness. Con tres colaboradores se pueden combinar roles, pero el autor no debe ser su único revisor. El responsable de producto conserva decisiones de alcance. Si no hay dos operadores independientes para finanzas, no habilitar canje.

## Contratos y revisión
Los contratos compartidos tienen un propietario humano y consumidores identificados. Cambios incompatibles requieren ADR o actualización explícita del contrato, estrategia de compatibilidad, migración y acuerdo previo. Fijar una fuente de tipos, modelos, permisos y tokens; interfaces públicas versionadas. Revisión por alguien distinto del autor humano; IA revisora puede ayudar, no sustituye aprobación humana. PRs críticos de autenticación, economía, permisos, migraciones y secretos requieren revisión especializada y verificación de invariantes. No integrar PR con pruebas críticas fallidas, conflictos, secretos, cambios no autorizados o limitaciones ocultas.

## Handoff mínimo
Issue, estado, rama, SHA base y actual, archivos modificados, decisiones/ADR, comandos y resultados, limitaciones, bloqueos, siguiente acción y responsable. Mantenerlo en issue/PR, sin volcar datos sensibles o conversaciones privadas. Al reanudar con otro modelo, leer estos registros y el diff; no reconstruir el proyecto desde memoria.

## Controles técnicos a configurar antes de código
Protección/ruleset de main: PR obligatorio, revisión independiente, invalidar aprobación ante cambios relevantes, checks requeridos una vez existentes, resolución de conversaciones, sin force-push ni borrado. Configurar CODEOWNERS con usuarios/equipos reales (no inventarlos); acceso mínimo, cuentas individuales, MFA y secretos separados. Verificar restricciones realmente disponibles para el plan GitHub privado. Si no hay soporte técnico, definir alternativa verificable y no presentar reglas documentales como bloqueos automáticos. No se han activado estas configuraciones en este documento.

## Compatibilidad de agentes
AGENTS.md es la fuente común. CLAUDE.md y GEMINI.md deben referenciarla, no mantener copias divergentes. OpenCode/Codex pueden usar AGENTS.md. Otros clientes: exigir lectura explícita al inicio y comprobar contexto cargado. Skills y memoria local pueden aportar técnicas, no anular decisiones. Referencias: https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex ; https://code.claude.com/docs/en/overview ; https://opencode.ai/docs/instructions/ ; https://geminicli.com/docs/cli/gemini-md/ .
