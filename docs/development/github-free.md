# Configuración actual de GitHub Free y CODEOWNERS

Estado (19-12-2026): Jonathan decidió hacer público TFLivesCity (#6); se verificó visibilidad y acceso Admin de @jonathanthxd y @cebas-tfls. GitHub Free confirmado por Jonathan. La alternativa histórica de repositorio privado + dev separado no se adopta. No se contrata plan, no se modifica visibilidad ni se añade licencia mediante este PR. NO READY sigue vigente.

## Protección comprobada
[Ruleset 29930322](https://github.com/TFLivesStudio/TFLivesCity/settings/rules/29930322): Active, rama por defecto, bypass vacío, PR obligatorio, una aprobación independiente, descartar aprobaciones obsoletas, aprobación último push, resolución de conversaciones, bloquear eliminación y force push. No se exige CODEOWNERS aún; primero integrar este archivo por revisión humana, luego validar reconocimiento y activar dicha opción por administrador. No exigir checks inexistentes; los checks se incorporarán tras CI real.

## Operación
* Dos responsables humanos reales: Jonathan y Cebas. Ninguno puede autoaprobar su trabajo; ambos mantienen responsabilidad de proteger main y no usan bypass. No compartir tokens.
* Cebas revisa los PR de Jonathan, Jonathan revisa los de Cebas. Solo humano autorizado integra tras revisión válida del SHA y conversaciones resueltas. No fusionar automáticamente.
* Mantener información sensible fuera del repositorio, incluidos issues/comentarios; revisión de exposición e historial en #6. Visibilidad pública no añade licencia ni autoriza pagos, releases o despliegue.
* Antes de G2: evidencias de protección real, reconocimiento de CODEOWNERS, pruebas completas #8 (AV01–AV14) y registro de revisión independiente. No hay resultados de pruebas de bloqueo ni auditoría integral de secretos en esta rama.

La adecuación normativa BIZ-017/DEV-012 se tramita separadamente en #6. Este archivo describe hechos y flujo candidato, no cambia criterios de readiness.
