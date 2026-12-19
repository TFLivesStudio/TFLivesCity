# Revisión independiente y condiciones para autorizar el primer hito

Estado: plantilla de revisión; no aprobación ni cierre de readiness. PR #2, issue #1. La revisión del paquete no equivale a autorización de código.

## Revisor humano del PR
Leer AGENTS.md y change-control de main, 18 capítulos/anexo 10A, documentos del PR y diff. Revisar cada bloque:
- Trazabilidad: los 337 IDs conservan decisiones; comparar fuentes, verificar no se rebaja alcance. Los catálogos y subcapacidades siguen en capítulos; detectar errores de clasificación de fase.
- Contratos: fronteras de identidad/tenant, autoridad región, dependencias, compatibilidad; ADRs candidatos no presentados como finales.
- Economía: moneda TFC única, saldo elegible no sumado al saldo total, no dinero real en Alpha, ledger/inventario atómicos, recursos privados según capítulo 17.
- Producto: Alpha contiene las 21 capacidades recreativas y 17 profesionales; comprobar matriz alpha-delivery.md. Nori cubito slime y sede lujosa, acceso profesional sin caminar.
- Arte: parámetros, paletas y dimensiones experimentales claramente etiquetados, sin recursos visuales finales supuestos.
- Calidad: criterios y pruebas verificables, sin declarar benchmarks, CI o protecciones ejecutados.
- Gobernanza: un issue/alcance, responsables reales, bloqueo de órdenes peligrosas y revisión independiente; no autoaprobación, no bypass.
- Seguridad: menores 16+, 18+ canje, privacidad, protección tenant, pagos deshabilitados, no credenciales.
Registrar hallazgos por archivo/ID, gravedad bloqueante o no, propuesta de resolución y responsable. Autor no es revisor único. Aprobar solo la versión concreta del diff revisado. Si hay cambios sustanciales, volver a revisar.

## Secuencia de puertas
G0: producto y documentos existentes (18/18 aprobados, candidato PR #2).
G1: documentación revisada e integrada con SHA; pendientes no bloqueantes documentados, especificaciones suficientes para P004 y tareas acotadas. No requiere benchmarks imposibles sin código. Antes de G1: responsables humanos de integración/revisión identificados (Jonathan/Cebas), asignación por tarea y registro de pendientes con responsable y condición de aceptación; preservar todo alcance aprobado, incluida HOU-002. Los contratos ejecutables y parámetros finales de rendimiento se validan en P005 y prototipos posteriores; Art Bible final y recursos se validan en tareas de arte antes de producción visual. No pueden darse por completados en G1. Si algún pendiente impide especificar P004 con seguridad, sigue siendo bloqueante.
G2: roles/owners reales, main protegido y revisores independientes, prueba de agentes y coordinación en entorno desechable; evidencia registrada. Si falta plan, acceso o cumplimiento, NO READY.
G3: autorización explícita del responsable de producto en issue con enlace a G1/G2 y SHA; readiness se actualiza por cambio revisado, sin modificar sus criterios. Solo permite P004 en rama propia. No autoriza otros módulos por inferencia, ni producción.
G4: bootstrap validado por CI y review; reglas de checks activas; contratos P005 y prototipos posteriores por tareas autorizadas. No introducir funciones simuladas.
G5: Pre-Alpha y Alpha con pruebas correspondientes y aceptación de 38 criterios; no dinero real. Canje independiente según anexo 10A.

## Formato de acta (rellenar, no autoaprobar)
Fecha / SHA exacto / PR / revisor humano / estado por G0–G5 / evidencia y enlaces / hallazgos / decisiones abiertas / owners por módulo / reglas verificadas / prueba de agentes / autorización explícita o bloqueo. Una casilla marcada sin evidencia no basta. Ver github-setup.md y verification.md.
