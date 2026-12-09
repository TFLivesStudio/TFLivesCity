# 03 — Mundo virtual y gobernanza

Fecha: 2026-12-09. Estado: decisiones de producto acordadas; especificaciones visuales, económicas y operativas pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| WLD-001 | Núcleo gubernamental inicial (D): instalaciones esenciales de TFLives, sede de TFL Studio y plaza central, rodeadas de territorio desarrollable por los ciudadanos. No se presupone una ciudad terminada. |
| WLD-002 | Perspectiva isométrica híbrida entre 2D y 3D (A+C). No se ha elegido motor, representación gráfica ni distribución exacta entre técnicas. |
| WLD-003 | Estructura híbrida (C): mundo exterior conectado e interiores independientes, con sus propios accesos y permisos. |
| WLD-004 | Generación mixta (A+B+C+D): diseño manual, generación procedural, zonas especiales diseñadas a mano y herramientas de edición del terreno por jugadores autorizados. |
| WLD-005 | Expansión regional (C): nuevas regiones conforme crece la comunidad, evitando un mundo disperso desde el principio. |
| WLD-006 | Sandbox completo (D): decoración, construcción modular, urbanización y modificación del terreno. Las propiedades ajenas y gubernamentales son inmodificables para jugadores sin autorización. |
| WLD-007 | Adquisición territorial mixta (E), conforme a la propuesta: parcela inicial pequeña gratuita, compra de terrenos adicionales y reclamación en nuevas regiones. La opción contempla diferentes modalidades, incluido alquiler; sus reglas concretas quedan pendientes. |
| WLD-008 | Gobierno híbrido (D): TFLives conserva autoridad definitiva sobre la plataforma; determinadas funciones del gobierno virtual pueden delegarse en los ciudadanos. El poder político virtual no equivale a permisos administrativos reales. |
| WLD-009 | Las 17 instituciones propuestas se aprueban como visión del producto, sin compromiso de disponibilidad simultánea en el lanzamiento. |
| WLD-010 | Persistencia híbrida (D): algunas actividades progresan sin conexión; otras requieren presencia del usuario. Evitar que jugar constantemente sea imprescindible para preservar el progreso. |
| WLD-011 | Los diez sistemas ambientales propuestos están aprobados. |
| WLD-012 | Un único mundo global compartido (A) en la etapa actual, sin economías ni comunidades separadas por servidor. La distribución física futura de infraestructura no está decidida. |

## Instituciones aprobadas

1. Ayuntamiento.
2. Banco central.
3. Registro de propiedades.
4. Oficina de empleo.
5. Centro de comercio.
6. Administración de transporte.
7. Departamento de urbanización.
8. Sistema de justicia virtual.
9. Policía virtual.
10. Hospital y servicios de salud virtuales.
11. Biblioteca pública.
12. Centro educativo.
13. Oficina de turismo.
14. Centro de eventos.
15. Centro de exploración.
16. Servicios postales y logística.
17. Sede oficial de TFL Studio (organización profesional, diferenciada del gobierno del juego).

## Sistemas ambientales aprobados

1. Ciclo de día y noche.
2. Amaneceres y atardeceres graduales.
3. Lluvia y tormentas.
4. Nieve.
5. Estaciones del año.
6. Temperatura y condiciones ambientales.
7. Eventos naturales especiales.
8. Iluminación dinámica.
9. Vegetación animada.
10. Cambios ambientales según la región.

## Propuestas de diseño (no confirmadas)

- Una representación coherente tipo 2.5D: cámara isométrica, geometría 3D para terreno/edificios y sprites o materiales pixel art para ciertos elementos. Comparar con un render isométrico 2D apoyado por datos espaciales 3D antes de elegir.
- Tratar cada terreno como una propiedad registrada, con permisos de construcción independientes del acceso para visitar. Los cambios de propiedad y terreno requieren autorización del servidor.
- Los espacios públicos, vías y zonas protegidas no pueden alterarse por ciudadanos ordinarios. Los poderes delegados serán específicos y auditables, sin acceso a administración real.
- Mantener identidad, propiedad y economía compartidas al expandir regiones. Un único mundo lógico no obliga a usar un único proceso o servidor físico.
- Permitir distintos niveles de detalle visual y acceso directo a herramientas profesionales sin obligar a recorrer el mundo.
- Las instituciones virtuales y sus profesiones son mecánicas ficticias; no prestan servicios jurídicos, bancarios, sanitarios ni laborales reales por defecto.

## Cuestiones pendientes

- Dimensiones, biomas, topografía, coordenadas, verticalidad, escala, rejilla y reglas de generación/expansión.
- Combinación exacta de 2D/3D, cámara, rotación, iluminación y dirección artística (capítulos 4, 14 y 16).
- Límites de modificación de terrenos libres, altura/profundidad de construcciones, recursos, permisos compartidos y protección contra abuso.
- Propiedad, alquiler, compraventa, inactividad, abandono, límites de acumulación, zonificación y resolución de conflictos (capítulos 9, 10 y 15).
- Competencias, selección y supervisión de cargos públicos; elecciones, leyes, presupuestos, impuestos y límites de la justicia virtual.
- Funciones específicas de las instituciones, NPCs y automatizaciones; prioridades del lanzamiento.
- Duración del día y estaciones, efectos del clima, ritmo de producción offline, límites y recuperación ante fallos.
- Capacidad, sincronización, persistencia, concurrencia y despliegue del único mundo global (capítulo 16).

## Criterios orientativos de aceptación (propuestos)

- El mundo comienza en un núcleo gubernamental y permite a ciudadanos construir en terrenos autorizados y desarrollar nuevas regiones.
- Se puede transitar entre exterior e interiores con reglas de acceso diferenciadas.
- Un jugador sin autorización no puede modificar propiedades ajenas ni gubernamentales, aunque manipule su cliente.
- El poder delegado dentro del juego no concede acceso a datos profesionales privados ni a funciones de administración real.
- Las propiedades y progresión permanecen vinculadas a la misma identidad global, incluso al ampliar regiones.
- El comportamiento offline no depende de que el navegador del jugador siga abierto.

Siguiente capítulo: 04 — Gameplay e interacciones.
