# Criterios de aceptación y Definition of Done — Alpha privada

Estado: objetivos candidatos verificables, no resultados. Alcance exacto DEV-003 y DEV-004. Un hito solo se considera terminado cuando existe implementación real, persistencia, permisos, pruebas, revisión independiente y evidencia de limitaciones. La Alpha no incluye retiros, cobros ni todos los catálogos de visión.

| ID | Capacidad | Criterio observable |
|---|---|---|
| A-G01 | Registro y acceso | cuenta registrada/validada, sesión revocable, métodos aprobados probados en su hito, acceso 16+ y recuperación segura |
| A-G02 | Teffi | personalización básica de catálogo persiste y no altera identidad/permisos |
| A-G03 | Ciudad | región inicial navegable con rutas, límites y colisiones válidas |
| A-G04 | Plaza | punto de aparición seguro y accesos públicos |
| A-G05 | Sede | edificio reconocible de lujo, entrada y oficinas autorizadas |
| A-G06 | Multijugador | dos clientes ven movimientos autorizados, reconexión sin entidades duplicadas |
| A-G07 | Cámara | isométrica, zoom, controles escritorio/táctil y comportamiento coherente |
| A-G08 | Chat | entrega a audiencia autorizada, límites, bloqueo, reporte y edad aplicados |
| A-G09 | Amigos | solicitud/aceptación/revocación, no evasión de bloqueo |
| A-G10 | Mobiliario | interacción validada por proximidad/permiso; estado coherente entre clientes |
| A-G11 | Parcelas | reclamar una sola parcela pequeña gratuita; elegir construcción libre o diseño básico; no solapamiento, no editar ajena |
| A-G12 | Construcción | colocar/editar piezas autorizadas, transacción con inventario, rechazo sin consumo |
| A-G13 | Decoración | cambios persisten, no duplicación ni pérdida por reconectar |
| A-G14 | Inventario | contenedores y cantidades reales, no negativas, concurrente seguro |
| A-G15 | TFC | ledger balanceado, emisión controlada, cero elegible/retirable en Alpha |
| A-G16 | Comercio | aceptar/cancelar/expirar oferta, ambas partes y transferencias atómicas |
| A-G17 | NPC | rutinas sencillas con identidad NPC, continuidad sin API LLM |
| A-G18 | Nori | orientación inicial, fallback seguro y límites de acceso |
| A-G19 | Día/noche | transición continua sincronizada, sin saltos perceptibles por reconexión |
| A-G20 | Gráficos/accesibilidad | presets funcionales, teclado/focus, contraste, movimiento reducido, no ventajas indebidas |
| A-G21 | Escritorio/móvil | recorrido esencial completo con controles adecuados; métricas de referencia registradas |
| A-P01 | Edificio | sede con representación física y acceso según permiso |
| A-P02 | Invitación | TFL Studio solo invita, token caduca/uso único, revocación |
| A-P03 | Departamentos/oficinas | asignación y consulta autorizada, espacios diferenciados |
| A-P04 | Cargos/permisos | matriz por tenant y recurso, denegación por defecto, pruebas negativas |
| A-P05 | Directorio | perfil profesional visible solo según política |
| A-P06 | Proyectos | crear/consultar/editar según rol, aislamiento |
| A-P07 | Tareas/subtareas | creación, vínculo sin ciclos, asignación, estados y persistencia |
| A-P08 | Kanban | mover tarjeta mediante transición autorizada, recarga consistente |
| A-P09 | Documentos | crear/editar/leer y versionar según alcance inicial; no pérdida silenciosa |
| A-P10 | Comentarios/adjuntos | permisos, cuarentena y descarga privada |
| A-P11 | Evidencia/revisión | evidencia y aprobación por rol, historial, no autoaprobación indebida |
| A-P12 | Chat profesional | canales aislados del juego y otras organizaciones |
| A-P13 | GitHub | integración real autorizada y revocable; lectura/scope inicial definido, sin secretos |
| A-P14 | Nori profesional | contexto tenant y tareas autorizadas; fallback y sin acciones sensibles autónomas |
| A-P15 | Notificaciones | destinatario autorizado, dedup y preferencia |
| A-P16 | Panel dirección | indicadores derivados de datos reales; no vigilancia lúdica |
| A-P17 | Modo profesional | tareas disponibles sin caminar ni necesidades del Teffi; mismos datos que sede |

## Puertas por hito
F0 documental: revisión humana, backlog, ownership, reglas GitHub y pruebas de agentes. F0 código: bootstrap, compilación y CI, contratos y prototipos comparativos con resultados reales. Pre-Alpha: escena representativa aprobada, identidad, movimiento, reconexión, persistencia mínima y controles de acceso. Alpha privada: 38 criterios anteriores, alcance acotado, seguridad/menores, respaldo restaurado, soporte operativo y capacidad medida; no dinero real. No declarar Alpha lista si falta capacidad comprometida; abrir cambio formal si se replanifica. Beta/estable: criterios adicionales definidos por fase antes de apertura.

## Definition of Done común
Issue con alcance, revisión de diff, pruebas unitarias/integración/E2E según riesgo, migraciones verificadas, seguridad y accesibilidad, estados loading/error/empty, rendimiento evaluado, documentación/ADR actualizados, cero secreto, cero error crítico conocido, ningún mock presentado como función terminada. Registrar comandos y resultados o razón por la que no se ejecutaron. Revisión humana ajena al autor. La evidencia debe referir SHA exacto.
