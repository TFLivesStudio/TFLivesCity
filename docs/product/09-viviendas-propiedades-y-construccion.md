# 09 — Viviendas, propiedades y construcción

Fecha: 2026-12-10. Estado: decisiones de producto acordadas; reglas operativas, balance y arquitectura pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| HOU-001 | Se aprueban las 19 categorías de propiedades enumeradas. |
| HOU-002 | Primera vivienda (D): pequeña parcela gratuita con elección entre construir libremente y utilizar un diseño básico. |
| HOU-003 | Parcelación híbrida (D): parcelas iniciales predeterminadas; adquisición, división, fusión y ampliación de terrenos sin invadir propiedades ajenas o infraestructura pública. |
| HOU-004 | Construcción híbrida (D): herramientas modulares, piezas individuales, objetos y edificios prediseñados. |
| HOU-005 | Las 12 capacidades de verticalidad están aprobadas. |
| HOU-006 | Las 23 herramientas de construcción y edición están aprobadas. |
| HOU-007 | Materiales y proceso constructivo híbridos (D): comprar piezas, fabricar materiales, contratar constructores o construir personalmente. |
| HOU-008 | Ecosistema de arquitectura (D): planos reutilizables, diseños comunitarios, compraventa y regalos, licencias virtuales y encargos personalizados. |
| HOU-009 | Las 22 categorías de mobiliario y decoración están aprobadas. |
| HOU-010 | Servicios básicos simulados (D): consumo, producción, mantenimiento e infraestructura funcional, con diferentes niveles de automatización. Incluye electricidad, agua, internet virtual, climatización, residuos y seguridad. |
| HOU-011 | Las 17 operaciones inmobiliarias virtuales están aprobadas. |
| HOU-012 | Permisos granulares (D) por persona, grupo, acción, habitación, planta y horario. |
| HOU-013 | Construcción colaborativa en tiempo real (D), con permisos granulares, historial, planos y restauración de modificaciones. |
| HOU-014 | Las 20 capacidades de urbanización y planificación territorial están aprobadas. La infraestructura pública requiere autorización gubernamental. |
| HOU-015 | Gestión hotelera, inmobiliaria y turística completa (D), con reservas, servicios, trabajadores y clientes jugadores y NPCs. |
| HOU-016 | Mantenimiento, deterioro, averías, reparación, seguridad y riesgos configurables (D), con protección contra pérdidas excesivas. |
| HOU-017 | Inactividad y abandono (D): periodos de gracia amplios, avisos, preservación del progreso y recuperación regulada de terrenos abandonados; protección especial de la primera vivienda. |
| HOU-018 | Las 14 funciones de descubrimiento, visitas y reconocimiento de propiedades están aprobadas. |
| HOU-019 | Regulación urbanística (D): zonificación, normativas regionales y libertad amplia dentro de límites autorizados; evitar trámites innecesarios para construcciones ordinarias. |
| HOU-020 | Las 15 funciones de automatización de propiedades están aprobadas. |

## Propiedades (19)

Terrenos sin construir; casas individuales; apartamentos; mansiones; edificios residenciales; locales comerciales; restaurantes y cafeterías; oficinas; hoteles; almacenes; fábricas; talleres; granjas; terrenos forestales; instalaciones deportivas; espacios recreativos; sedes comunitarias; edificios gubernamentales; propiedades de uso mixto.

## Verticalidad (12)

Edificios de múltiples plantas; sótanos; azoteas utilizables; escaleras interiores; escaleras exteriores; ascensores; escaleras mecánicas; balcones; terrazas; entreplantas; puentes entre edificios; habitaciones con diferentes alturas.

## Herramientas de construcción (23)

Colocar y eliminar piezas; construir paredes; editar suelos; construir tejados; colocar puertas y ventanas; crear habitaciones; pintar superficies; aplicar materiales y texturas; rotar objetos; mover objetos; duplicar elementos; selección múltiple; deshacer y rehacer; cuadrícula ajustable; colocación libre de objetos compatibles; alineación automática; construcción por plantas; editar elevación del terreno; copiar y pegar estructuras; guardar planos; importar diseños compatibles; vista previa antes de construir; estimación de materiales y costes.

## Mobiliario y decoración (22)

Mobiliario residencial; mobiliario de oficina; electrodomésticos; iluminación interior; iluminación exterior; decoración de paredes; cuadros y fotografías; plantas y vegetación; alfombras y cortinas; dispositivos electrónicos; equipamiento industrial; equipamiento comercial; mobiliario sanitario; equipamiento deportivo; instrumentos musicales; elementos recreativos; fuentes y esculturas; mobiliario urbano; objetos de temporada; objetos coleccionables; mobiliario creado por jugadores; objetos interactivos y funcionales.

## Operaciones inmobiliarias (17)

Comprar propiedades; vender propiedades; alquilar propiedades; arrendar propiedades a otros ciudadanos; compartir titularidad; transferir propiedades; dividir terrenos; fusionar terrenos; ampliar propiedades; construir edificios para venderlos; gestionar edificios de apartamentos; reservar habitaciones de hotel; administrar múltiples propiedades; contratar agentes inmobiliarios virtuales; consultar historial de propiedad; publicar anuncios inmobiliarios; visitar propiedades antes de adquirirlas.

## Urbanización (20)

Construcción de carreteras; aceras y caminos peatonales; carriles para bicicletas; puentes; túneles; parques públicos; plazas; alumbrado público; redes de servicios; estaciones de transporte; señalización urbana; semáforos; zonas residenciales; zonas comerciales; zonas industriales; zonas agrícolas; áreas naturales protegidas; monumentos; distritos y barrios; proyectos comunitarios de urbanización.

## Descubrimiento de propiedades (14)

Directorio público de propiedades visitables; invitaciones privadas; tours virtuales; favoritos; fotografías de propiedades; valoraciones verificadas; exposiciones de arquitectura; concursos de decoración; concursos de construcción; edificios históricos; reconocimientos arquitectónicos; rutas turísticas; marcadores en el mapa; propiedades destacadas por la comunidad.

## Automatización de propiedades (15)

Iluminación automática; puertas automáticas; alarmas virtuales; control de accesos; climatización automática; riego automático; horarios de funcionamiento; máquinas automatizadas; sistemas de producción; gestión automatizada de almacenes; sensores e interruptores virtuales; reglas personalizadas entre dispositivos; panel central de administración; control remoto desde el teléfono virtual; NPCs contratados para mantenimiento y operaciones.

## Propuestas de diseño pendientes de especificación

- Mantener un registro territorial autoritativo con identificadores permanentes, geometrías, titularidad, derechos de uso, zonificación y permisos. Una visita no concede derechos de edición; una autorización de construcción no concede derechos de transferencia.
- Proteger infraestructura pública, propiedades ajenas y zonas naturales mediante validación del servidor (WLD-006). Las operaciones de división/fusión deben preservar accesos, derechos existentes y conectividad; resolver conflictos antes de confirmar.
- Validar planos y diseños comunitarios por compatibilidad, geometría, límites, derechos de contenido y rendimiento. Comprar un plano no incluye necesariamente los materiales para ejecutarlo. La licencia es un derecho de uso virtual, no presupone cesión de propiedad intelectual real.
- Editar primero en vista previa y confirmar costes/materiales antes de aplicar modificaciones. Versionar cambios colaborativos, gestionar concurrencia y evitar que deshacer, copiar, restaurar o importar duplique recursos o revoque cambios legítimos de terceros.
- Simular servicios de forma proporcionada, con automatización accesible, periodos de gracia y límites a deterioro offline. Ningún servicio virtual condiciona el acceso a herramientas profesionales reales.
- Para propiedades abandonadas, contemplar notificaciones previas, criterios transparentes, recuperación o apelación, preservación de muebles y planos y protección especial de la primera vivienda. No fijar todavía periodos, costes ni umbrales.
- Operaciones inmobiliarias y turísticas exclusivamente virtuales: contratos de juego, inventario, reservas, historial y liquidación trazable. No implican derechos inmobiliarios reales ni convertibilidad a dinero real. Prevenir fraude, duplicación y transferencias no autorizadas.
- Separar permisos de gobierno virtual, policía del juego, propietarios, inquilinos, visitantes y administración real. Las actividades ilícitas ficticias no permiten vulnerar controles de acceso o destruir arbitrariamente bienes protegidos.
- Automatizaciones mediante reglas acotadas, cuotas, prevención de ciclos, autorización por dispositivo, registros y suspensión segura. NPCs de mantenimiento con costes y límites pendientes de balance.
- Diseñar edificios con varios niveles, interiores independientes y exterior conectado según WLD-003, conservando coherencia de accesos, dimensiones, visibilidad y navegación.

## Pendientes

- Tamaño de parcela inicial, criterios de asignación, ampliación, alquiler, precios, límites de acumulación y recuperación.
- Unidades espaciales, alturas, sótanos, colisiones, soporte estructural, edición de terreno, navegación y sincronización de interiores/exteriores.
- Formatos de planos, catálogo de piezas, recetas, materiales, licencias virtuales, editor y moderación de contenido comunitario.
- Tarifas y funcionamiento de servicios, reparación, seguros si se aprueban posteriormente, costes de NPCs y automatización.
- Reglas de inactividad, plazos, avisos, conservación, revisión y excepciones.
- Sistema económico, impuestos, transacciones, comercio y contratación virtual (capítulo 10).
- Competencias gubernamentales, seguridad, controles de privacidad, protección de adolescentes y auditoría (capítulo 15).
- Arquitectura técnica, rendimiento web/móvil y fases de implementación (capítulos 16 y 18). La aprobación de la visión no compromete la entrega simultánea de todas las funciones.

## Criterios orientativos de aceptación

- Un ciudadano nuevo puede obtener una pequeña parcela gratuita y optar por un diseño básico o construir su propia vivienda.
- Construcción, decoración y edición de terreno respetan derechos y zonificación incluso ante manipulación del cliente.
- Dos ciudadanos autorizados pueden colaborar sin pérdidas silenciosas de cambios ni duplicación de materiales.
- Se pueden administrar accesos y derechos de edición independientemente de la titularidad, con revocación efectiva.
- Las propiedades conservan su identidad e historial tras cambios de diseño, titularidad o región.
- El deterioro y la recuperación de terrenos son previsibles y no castigan desproporcionadamente la ausencia temporal.
- Los servicios virtuales nunca bloquean la productividad profesional real.

Siguiente capítulo: 10 — Economía.
