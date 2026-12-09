# 04 — Gameplay e interacciones

Fecha: 2026-12-09. Estado: decisiones de producto acordadas; balance, implementación y alcance de lanzamiento pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| GAME-001 | Experiencia híbrida (F): cozy game, sandbox, simulador de vida, estrategia y RPG. |
| GAME-002 | Movimiento híbrido (C): movimiento libre y desplazamiento automático al seleccionar destinos; cuadrícula para construcción. |
| GAME-003 | Cámara con las siete funciones seleccionadas. Rotación libre de 360° no aprobada inicialmente. |
| GAME-004 | Las 18 interacciones ambientales propuestas están aprobadas. |
| GAME-005 | Necesidades completas físicas, emocionales y sociales (D), sin consecuencias excesivamente negativas. No deben entorpecer el trabajo profesional. |
| GAME-006 | Salud variable por actividad y ubicación (E), con zonas seguras y actividades de riesgo. Las consecuencias concretas de muerte, reaparición y pérdidas quedan pendientes; no afectan la cuenta profesional. |
| GAME-007 | Combate (E): convivencia pacífica, PvE, duelos voluntarios, conflictos estratégicos entre clanes y territorios, diferenciados mediante zonas y reglas. |
| GAME-008 | Las 28 profesiones propuestas están aprobadas, junto con actividades ilícitas ficticias como el rol de ladrón y otras por definir. |
| GAME-009 | Progresión de habilidades (E): nivel general, niveles individuales y especializaciones. |
| GAME-010 | Los 12 tipos de transporte seleccionados están aprobados. |
| GAME-011 | NPCs avanzados (D), con rutinas, autonomía, personalidades y funciones; algunos asistidos por IA cuando sea útil. |
| GAME-012 | Las 16 actividades recreativas propuestas están aprobadas. |
| GAME-013 | Primera etapa exclusivamente web, compatible con navegador de escritorio y teléfono. Largo plazo: aplicaciones nativas de escritorio y móviles y eventual soporte de mandos (aspiración E). No se fija orden ni fechas de aplicaciones nativas. |
| GAME-014 | Tutorial inicial y sandbox con progresión orgánica (C+D), con libertad condicionada por herramientas, conocimientos, recursos y reglas del mundo. |
| GAME-015 | Las actividades ilícitas del juego deben tener consecuencias, con policía y cárcel virtuales. Deben existir policías NPC capaces de intervenir cuando no haya policías jugadores disponibles. El diseño detallado de estas mecánicas se delega al asistente. |

## Cámara (7)

Zoom progresivo; seguimiento automático del personaje; desplazamiento manual de cámara; rotación isométrica en cuatro ángulos; vista superior para construcción; modo fotografía; restablecer cámara al personaje.

## Interacciones (18)

Sentarse y tumbarse; dormir; comer y beber; cocinar; abrir y cerrar puertas; encender y apagar luces; utilizar dispositivos electrónicos; cultivar plantas y alimentos; recolectar materiales naturales; fabricar objetos; reparar objetos; transportar objetos físicamente; leer libros; pescar; utilizar máquinas industriales; interactuar con animales y mascotas; utilizar instrumentos musicales; activar mecanismos e interruptores.

## Profesiones virtuales (28 + roles ilícitos ficticios)

| Área | Profesiones |
|---|---|
| Producción | Agricultor, ganadero, pescador, minero, leñador, fabricante. |
| Construcción | Arquitecto, constructor, ingeniero, decorador. |
| Comercio | Comerciante, restaurador, cocinero, transportista, empresario. |
| Servicios públicos | Médico virtual, policía virtual, bombero virtual, funcionario, profesor. |
| Entretenimiento | Artista, músico, diseñador, organizador de eventos. |
| Exploración | Explorador, cartógrafo, investigador, cazador de criaturas. |
| Actividades ilícitas ficticias | Ladrón y otras actividades que se definirán según el equilibrio del juego. |

Todas son actividades del videojuego, independientes de cargos profesionales reales en TFL Studio.

## Transporte (12)

Caminar y correr; bicicletas; patinetas y patinetes; motocicletas; automóviles; autobuses; trenes y metro; barcos; aviones; monturas y animales; viaje rápido entre ubicaciones; vehículos de carga y trabajo.

## Actividades recreativas (16)

Juegos de mesa; carreras de vehículos; competiciones deportivas; pesca recreativa; concursos de decoración; concursos de construcción; eventos musicales; salas arcade; puzles y acertijos; búsquedas del tesoro; competiciones entre clanes; eventos cooperativos; festividades y celebraciones; coleccionismo; atracciones y parques de diversiones; minijuegos creados por la comunidad.

## Diseño preliminar delegado: convivencia, delitos y justicia virtual

Estas son decisiones preliminares de diseño del asistente, no parámetros finales aprobados.

- Separar delitos ficticios permitidos por el diseño del juego de infracciones reales de las normas de comunidad (acoso, fraude real, amenazas, trampas). Los primeros se resuelven mediante mecánicas del juego; las segundas por moderación y seguridad de plataforma.
- No permitir que mecánicas criminales anulen controles de acceso ni protección territorial. Los robos se representan mediante objetivos, recursos y contextos expresamente habilitados, nunca mediante acceso a datos profesionales, cuentas, propiedades protegidas o destrucción arbitraria de bienes ajenos.
- Usar zonas seguras por defecto, NPCs y escenarios delimitados, con participación voluntaria cuando exista riesgo relevante de pérdidas para otros jugadores.
- Policía NPC disponible aunque no haya policías humanos conectados; reglas autoritativas del servidor y registros de incidentes. Los policías jugadores pueden complementar, no reemplazar, esa cobertura.
- Flujo conceptual: incidente ficticio validado → alerta o investigación → intervención policial → resolución (restitución, multa virtual, detención o cárcel virtual temporal, según gravedad) → reintegración. Sin sanciones arbitrarias, castigos indefinidos ni bloqueo de herramientas profesionales.
- Evitar incentivos de hostigamiento repetido y pérdida irreversible de progresión; fijar límites, mecanismos de reparación y revisión ante abusos. La policía del juego no tiene permisos administrativos reales.
- No introducir simulaciones gráficas extremas ni instrucciones de delitos reales; diseñar contenido adecuado para público de 16+.
- NPCs ordinarios con comportamiento determinista o agentes acotados; IA generativa solo cuando aporte valor. Los NPCs policiales no dependen de la disponibilidad de un modelo generativo para aplicar reglas esenciales.

## Pendientes

- Ritmo de necesidades, salud, reaparición y consecuencias de riesgo.
- Controles táctiles, teclado, accesibilidad, cámara, navegación y rendimiento en móvil.
- Catálogo completo de profesiones, recetas, herramientas, habilidades, actividades y vehículos; balance económico.
- Delitos ficticios habilitados, límites de pérdidas, reglas de detención, duración de penas, restitución, jurisdicciones y controles antiabuso.
- Comportamiento offline de necesidades y actividades, integración con economía y progresión.
- Tutorial de primera sesión, posibilidad de omitirlo o repetirlo; diseño de NPCs y minijuegos creados por la comunidad.
- Disponibilidad por versión: aprobar una visión no implica entregar todas sus funciones en el lanzamiento.

## Criterios de aceptación orientativos

- Se puede jugar desde navegador de escritorio y móvil con controles apropiados.
- Un jugador pacífico puede progresar sin combatir ni participar en delitos.
- Las necesidades del juego no bloquean el trabajo profesional.
- La policía NPC aplica las reglas del juego incluso sin policías humanos disponibles.
- Ninguna mecánica delictiva, rol policial o habilidad de personaje concede acceso no autorizado a propiedades protegidas, cuentas o datos profesionales.
- La progresión admite diferentes estilos de juego y el tutorial no impone una única trayectoria.

Siguiente capítulo: 05 — Avatares y Teffis.
