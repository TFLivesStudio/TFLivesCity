# Matriz de entrega Alpha: requisitos → tarea → prueba

Estado: propuesta complementaria a acceptance.md; no resultados de pruebas. Cada criterio exige evidencia del SHA y aprobación humana. Las referencias abreviadas con / comparten prefijo; los capítulos conservan el alcance completo. Pxxx son IDs internos del backlog, no issues asignados. Todos pasan por P029 antes de Alpha; los hitos de seguridad y operación P030 siguen bloqueantes. No sustituye matriz de 337 decisiones.

| Criterio | Requisitos relacionados | Tareas candidatas | Caso de aceptación mínimo |
|---|---|---|---|
| A-G01 | USR-004/008; SEC-006/007 | P009/P010 | Registro 16+, rechazo menor de 16, vinculación y revocación; recuperación sin secuestro |
| A-G02 | AVT-001/003/004/013 | P011 | Guardar apariencia, reconectar, verificar identidad y atributos funcionales inalterados |
| A-G03 | WLD-001/003/012 | P013/P014 | Recorrer región y portal; rechazar salida de límites o zona prohibida |
| A-G04 | WLD-001; USR-007 | P013 | Nueva sesión aparece en plaza segura; validar accesibilidad |
| A-G05 | ORG-002/008; ART-005 | P013/P022 | Revisión visual de sede; visitante no entra oficina privada |
| A-G06 | GAME-002; TEC-008/009/010 | P012/P014 | Dos sesiones, desconexión, replay, transferencia sin doble entidad |
| A-G07 | GAME-003/013 | P014 | Zoom y rotación objetivo; teclado y táctil, sin cambiar estado de servidor |
| A-G08 | SOC-002/005/018; SEC-007 | P020 | Chat autorizado; mensaje adulto desconocido a menor rechazado; bloqueo y reporte |
| A-G09 | SOC-004/005 | P020 | Solicitar, aceptar y revocar; repetir invitación tras bloqueo no entrega |
| A-G10 | GAME-004; SEC-012 | P014 | Dos clientes disputan silla; una ocupación; interacción distante rechazada |
| A-G11 | HOU-002/003/012 | P017 | Primera parcela pequeña gratuita: elección entre construir libremente y usar diseño básico; reclamo concurrente idempotente, sin superposición ni edición ajena |
| A-G12 | HOU-004/006/007 | P018 | Colocar pieza consume material una vez; fallo y versión obsoleta no consumen |
| A-G13 | HOU-009/013 | P018 | Mover/rotar/retirar, reconectar y comprobar inventario/revisión |
| A-G14 | AVT-008; ECO-026 | P016 | Mover stacks concurrentes, rechazo cantidad negativa, conciliación |
| A-G15 | ECO-002/004/024/026; TEC-013 | P015 | Emisión autorizada, suma cero, doble gasto rechazado, elegibilidad cero |
| A-G16 | ECO-012/018/026 | P019 | Aceptar/cancelar/expirar concurrentemente; ningún pago parcial ni duplicado |
| A-G17 | GAME-011; AI-007/008 | P021 | NPC sigue rutina y estado sin proveedor LLM disponible |
| A-G18 | AI-002/003/004/020; ART-011 | P021 | Nori identificado; FAQ útil sin IA externa; solicitud no autorizada rechazada |
| A-G19 | WLD-011; ART-007 | P021 | Transición gradual día/noche y estado sincronizado tras reconectar |
| A-G20 | ART-014/018; TEC-024 | P007/P008/P014/P029 | Presets, focus, contraste, reducción movimiento; mismas colisiones y visibilidad autorizada |
| A-G21 | GAME-013; TEC-024 | P029 | Recorrido recreativo completo PC/móvil y métricas con hardware identificado |
| A-P01 | ORG-002/008/010 | P013/P022 | Acceso físico según derecho; ningún permiso por posición o cosmético |
| A-P02 | USR-006; ORG-011 | P022 | Token uso único, expiración y destinatario; no formulario público TFL Studio |
| A-P03 | ORG-003/005/007/008 | P022 | Asignación departamental y oficinas solo para miembros autorizados |
| A-P04 | ORG-004/015/016; SEC-004/016 | P010/P022 | Pruebas positivas y negativas por tenant y recurso; revocación efectiva |
| A-P05 | ORG-011/015 | P022 | Directorio privado, campos visibles por política y pertenencia |
| A-P06 | ORG-006; PRD-003 | P023 | CRUD proyecto autorizado; otra organización no lo descubre |
| A-P07 | PRD-003/004/005/006 | P023 | Subtareas, asignación, estados, impedir ciclos y referencias cruzadas |
| A-P08 | PRD-007/008 | P023 | Mover tarjeta actualiza transición válida; recarga conserva estado |
| A-P09 | PRD-009/010; TEC-016 | P024 | Crear/editar/versionar; conflicto visible y acceso revocado rechazado |
| A-P10 | PRD-005/010; SEC-018 | P023/P024 | Adjunto en cuarentena no accesible; descargar solo con autorización |
| A-P11 | PRD-016; SEC-017 | P023 | Evidencia, transición de revisión y revisor válido; historial |
| A-P12 | PRD-014; SOC-002; SEC-016 | P025 | Chat profesional aislado de juego/otros tenants, bloqueo según política |
| A-P13 | PRD-011; TEC-026 | P026 | Integración GitHub real y mínima; desconectar revoca acceso; sin secretos |
| A-P14 | PRD-017; AI-012/020 | P027 | Nori consulta solo tenant permitido; inyección documental no cambia permisos |
| A-P15 | PRD-005/012; SEC-016 | P025 | Evento repetido produce una notificación; revocación impide lectura |
| A-P16 | PRD-015; ORG-012 | P026 | Dashboard refleja datos de prueba persistidos, sin usar tiempo de juego como desempeño |
| A-P17 | ORG-010; PRD-020; VIS-005 | P028 | Completar tarea desde móvil y sede sin caminar ni energía; mismos datos |

## Evidencia por criterio
ID; SHA; entorno y fixture; comando/pasos; resultado esperado y observado; enlace al artefacto o log depurado; PASS/FAIL/NOT RUN; revisor; hallazgos y tarea de corrección. No aprobar por ausencia de error visible. En P029 comprobar los 38 casos completos y los negativos transversales de seguridad. Los casos de esta tabla no reemplazan pruebas de carga, accesibilidad ni todas las invariantes.
