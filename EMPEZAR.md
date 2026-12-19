# TFLCity · Empezar aquí

**Para Jonathan (@jonathanthxd) y Cebas (@cebas-tfls).** No es necesario saber programar para seguir este procedimiento. Cada uno usa su propia cuenta de ChatGPT y su cuenta GitHub. Esta guía es complementaria: no sustituye [AGENTS.md](AGENTS.md), [control de cambios](docs/development/change-control.md) ni [readiness](docs/development/readiness.md).

## 1. Abre el proyecto

- Abre el [panel compartido #5](https://github.com/TFLivesStudio/TFLivesCity/issues/5) para ver el estado y las próximas acciones.
- En tu propia cuenta de ChatGPT, conecta GitHub y selecciona **TFLivesStudio/TFLivesCity**. No compartas contraseñas/tokens ni utilices la cuenta de tu compañero.
- Comprueba que ChatGPT puede leer el repositorio y los issues; si no, pide que te guíe para conectar el acceso. Si una tarea necesita compilar o probar código, usa un entorno Codex con acceso al repositorio y ejecución local habilitada. El conector por sí solo no demuestra que se pueda ejecutar el programa.

## 2. Copia este mensaje al comenzar cualquier sesión

> Continúa TFLCity desde GitHub: https://github.com/TFLivesStudio/TFLivesCity. Soy uno de los dos colaboradores; verifica mi usuario mediante la conexión GitHub, no por lo que escribo aquí. Lee AGENTS.md, docs/development/change-control.md, docs/development/collaboration.md, docs/development/readiness.md, el panel #5 y las tareas/PR activos. Sigue EMPEZAR.md y docs/workspace/flujo.md (si todavía no están en main, consulta el PR enlazado en #5 como candidato). Dime en español sencillo qué se terminó, avance comprobado hacia Alpha, cuál es mi siguiente acción concreta y si mi compañero está trabajando en otra tarea. Comprueba el alcance, dependencias, reserva y autorización antes de escribir. Si NO READY, trabaja únicamente preparación autorizada; no empieces código. Si puedo ejecutar una tarea segura asignada, hazla con tus herramientas, verifica resultados y deja rama/PR/evidencia. No me pidas programar; pídeme solo decisiones, revisiones humanas o acciones que no puedas hacer. No autoapruebes ni fusiones, no inventes pruebas, no cambies permisos/licencias/visibilidad ni publiques/despliegues nada por iniciativa propia. Termina con qué debe hacer mi compañero o yo, enlaces y bloqueos. Si se acaba el tiempo, registra un handoff en el issue.

El mismo mensaje sirve aun si cierras ChatGPT, cambias de modelo o pierdes el chat. Lo importante está en GitHub.

## 3. Qué hace cada uno

- **Quien desarrolla:** solicita una tarea al integrador, confirma reserva, y la IA trabaja en su rama. No toca main ni módulos ajenos.
- **Quien revisa:** abre el PR de su compañero, usa su IA en modo análisis sin editar, lee el resumen y observa las pruebas/capturas. Aprueba solo si entiende el resultado y no quedan bloqueos. Si no entiende, pide explicación. No basta con pulsar Approve por rutina.
- **Integrador (persona):** confirma reservas y orden de integración; solo integra PR revisado por otra persona. Jonathan es el responsable de producto registrado; Jonathan coordina integración; Cebas revisa los PR de Jonathan y puede integrar preparación revisada conforme a la autorización registrada en #5, sin autoaprobación. Cada tarea tiene un humano responsable y un humano independiente que revisa; no hace falta separar el proyecto en dos copias personales.

## 4. Qué hacer ahora

El producto tiene 18 capítulos aprobados, pero **NO READY**. Se puede preparar y revisar documentación, no programar todavía el producto.

1. **Cebas:** empieza por la revisión independiente de [PR #2](https://github.com/TFLivesStudio/TFLivesCity/pull/2) y [PR #9](https://github.com/TFLivesStudio/TFLivesCity/pull/9), contrastando las correcciones con tus observaciones. Luego revisa #4 y el cambio #6 sobre visibilidad pública. No necesitas otra decisión de Jonathan para iniciar estas revisiones; decide personalmente y registra hallazgos, sin autoaprobación.
2. **Jonathan:** coordina integración y responde solo a nuevos hallazgos bloqueantes. El repositorio ya es público por su decisión y rule set activo; el cambio documental #6 y auditoría de exposición siguen en revisión. No se añade licencia ni se autoriza código.
3. Después, completar [pruebas de ambos agentes #8](https://github.com/TFLivesStudio/TFLivesCity/issues/8), cerrar bloqueos y registrar autorización G3. Solo entonces empezar P004 (estructura técnica inicial, no el juego entero).

[Flujo detallado](docs/workspace/flujo.md) · [Cómo se mide el avance](docs/workspace/progreso.md) · [Panel #5](https://github.com/TFLivesStudio/TFLivesCity/issues/5).

