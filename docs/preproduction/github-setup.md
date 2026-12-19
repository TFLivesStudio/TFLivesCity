# Configuración de GitHub y entrega de control al equipo

Estado al 19-12-2026: repositorio público por decisión de Jonathan (#6), GitHub Free confirmado por el responsable; @jonathanthxd y @cebas-tfls tienen Admin verificado. Ruleset [29930322](https://github.com/TFLivesStudio/TFLivesCity/settings/rules/29930322) Active para la rama por defecto: sin bypass, PR obligatorio, 1 aprobación, descarta aprobaciones obsoletas, aprobación del último push, resolución de conversaciones, sin borrado ni force push. CODEOWNERS aún no integrado (#4); revisión específica y checks aún no exigidos. No se ejecutaron pruebas negativas ni se certifica G2.

## 1. Identidad y permisos
Abrir https://github.com/TFLivesStudio/TFLivesCity/settings/access (o Settings → Collaborators and teams / Manage access). Confirmar que se está en el repositorio correcto. Registrar usuario GitHub exacto, rol humano, módulos principales y suplente. Los desarrolladores necesitan Write, no Admin ni Maintain por defecto. Revisores con Write; integrador humano con acceso suficiente para merge conforme a reglas. Solo propietarios/administradores de confianza gestionan reglas y secretos; una IA no usa credenciales administrativas ni compartidas. Comprobar permisos heredados de equipos y organización, no solo acceso directo. MFA individual, no compartir tokens. El plan de organización se consulta en Settings de TFLivesStudio → Billing and licensing (nombres pueden variar). GitHub Free para organizaciones no ofrece enforcement de protección de ramas/rulesets de repos privados; GitHub Team o Enterprise Cloud permiten esas funciones. La alternativa privada dejó de ser la modalidad elegida. No cambiar visibilidad/licencia/plan sin otro cambio aprobado; conciliar BIZ-017 y DEV-012 en #6.

## 2. Regla de protección de main
Abrir https://github.com/TFLivesStudio/TFLivesCity/settings/rules (o Settings → Rules → Rulesets). Si ya existe regla, inspeccionarla antes de crear otra; las reglas se acumulan. New ruleset → New branch ruleset. Nombre TFLCity-main-integrity. Enforcement Active (tras confirmar opciones). Bypass list vacía para operación ordinaria; no añadir roles Write, Maintain, agentes o Apps; cualquier recuperación administrativa fuera de flujo debe quedar auditada y no ser bypass habitual. Target branches: Include default branch o Include by pattern = main; comprobar alcance efectivo, no aplicar a todas las ramas de trabajo.

Activar:
- Restrict deletions.
- Block force pushes.
- Require a pull request before merging.
- Required approvals: inicialmente 1 humano distinto del autor, con Write. Dismiss stale pull request approvals when new commits are pushed.
- Require approval of the most recent reviewable push, si disponible.
- Require conversation resolution before merging.
- Require review from Code Owners: solo después de integrar CODEOWNERS válido en main, con propietarios reales y revisión independiente viable.
No activar Require status checks todavía: no hay workflows ni checks ejecutados. No restringir actualizaciones/creaciones globalmente (podría bloquear PRs o ramas de tarea). No imponer firmas ni merge queue sin prueba de compatibilidad de todas las herramientas. Guardar y verificar estado Active y destino main. Alternativa si interfaz usa Branches → Add branch protection rule: patrón main, PR/1 revisión, descartar revisiones antiguas, aprobación de último push si disponible, resolución de conversaciones, no force push ni borrado, incluir administradores / no bypass. No duplicar ruleset y branch protection por rutina.

## 3. CODEOWNERS
No usar placeholder como cuenta real. PR #4 propone los dos usuarios reales confirmados, Jonathan y Cebas, como propietarios iniciales; asignaciones de módulos se concretan antes de cada tarea. CODEOWNERS usa la última regla coincidente; varios owners en la misma línea no exigen todos sus votos; para seguridad/economía pedir revisión adicional humana registrada. Proteger el propio archivo y workflows. Ejemplo histórico NO ejecutable (usar el archivo real de #4):
    * @TFLivesStudio/EQUIPO_INTEGRACION_REAL
    /docs/product/ @TFLivesStudio/EQUIPO_GOBERNANZA_REAL
    /docs/development/ @TFLivesStudio/EQUIPO_GOBERNANZA_REAL
    /AGENTS.md @TFLivesStudio/EQUIPO_GOBERNANZA_REAL
    /CLAUDE.md @TFLivesStudio/EQUIPO_GOBERNANZA_REAL
    /GEMINI.md @TFLivesStudio/EQUIPO_GOBERNANZA_REAL
    /.github/ @TFLivesStudio/EQUIPO_GOBERNANZA_REAL
Añadir módulos reales cuando existan, sin aprobar a sí mismo. Al menos dos humanos capaces de revisar cada área crítica para no bloquear PRs legítimos. CODEOWNERS debe estar en rama base del PR; integrar por PR revisado y verificar que GitHub reconoce los owners antes de exigir revisión de code owners. No crear archivo falso en main.

## 4. PR #2 y prueba de reglas
Abrir https://github.com/TFLivesStudio/TFLivesCity/pull/2, comprobar Files changed y commit actual. Otro colaborador con Write revisa de forma independiente (guía review-and-gates.md). Si requiere cambios, Request changes y registrar hallazgos. Si conforme, Approve. Confirmar requisitos de merge y revisión más reciente; solo humano autorizado integra. No usar una segunda IA bajo la misma cuenta como aprobación independiente. Si GitHub informa conflicto o revisión pendiente, resolver sin bypass. No borrar ramas ni forzar actualización. Comprobar reglas mediante vista de rulesets y un PR documental legítimo; si hace falta prueba negativa de push directo, usar repositorio de ensayo privado con reglas equivalentes y cuenta no administradora, nunca intentar borrar main. Comprobar que PR sin aprobación no se fusiona y que nuevo commit invalida aprobación cuando corresponde.

## 5. CI después de bootstrap
P004 autoriza solo scaffold y CI base tras gate documental. En PR revisar permisos mínimos de Actions (lectura de contents por defecto, sin secretos, sin pull_request_target ejecutando código no confiable), pasos y dependencias fijadas, nombres de jobs estables, resultados reales. Requerir checks después de que aparezcan y hayan pasado: GitHub exige ejecución exitosa reciente para seleccionarlos. Evitar filtros que dejen checks obligatorios pendientes. Configurar Require branches to be up to date before merging cuando checks reales estén activos. Seleccionar app de origen cuando proceda. No dar permisos de administración a workflows ni permitir autoaprobaciones. CI protege comportamiento verificable, no detecta toda pérdida de funcionalidad ni sustituye revisión. La fase documental exige diseño y protección existente; CI de software se activa tras su primera ejecución, no antes.

## 6. Evidencia que debe entregar el responsable
- Plan de organización (Free/Team/Enterprise), sin datos de facturación.
- Usuario GitHub y rol de cada colaborador, integrador y revisor alterno.
- Captura de ruleset Active para main, bypass y opciones; sin tokens ni datos privados innecesarios.
- Enlace a PR #2 con revisión de otra persona y estado real; luego SHA de merge si se autoriza.
- Registro de pruebas por agente, resultado de protección y CODEOWNERS.
- Identificar restricciones de plan o permisos y no habilitar código mientras sean bloqueantes.

Fuentes oficiales consultadas 2026-12-10:
https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository
https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets
https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization
https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks
