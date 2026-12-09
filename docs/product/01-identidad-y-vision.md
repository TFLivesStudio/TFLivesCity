# 01 — Identidad y visión de TFLCity

Fecha: 2026-12-09. Estado: visión acordada; decisiones complementarias abiertas.

## Contexto

TFL Studio es la sede organizativa de los colaboradores directos de TFLives (desarrollo, publicidad y otras áreas), concebida como un edificio con secciones o departamentos. TFLCity es el producto web que combina esa sede con un videojuego social abierto al público.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| VIS-001 | TFLCity será un mundo virtual híbrido: videojuego y entorno profesional tienen importancia propia. |
| VIS-002 | Cualquier persona podrá jugar, sin pertenecer a TFL Studio. |
| VIS-003 | La arquitectura deberá contemplar la incorporación futura de organizaciones externas con sus propios espacios profesionales; no es un requisito funcional del lanzamiento inicial. |
| VIS-004 | El mundo debe poder expandirse progresivamente. El punto de partida, confirmado en el capítulo 03, es un núcleo gubernamental con territorio natural desarrollable por la comunidad. |
| VIS-005 | El trabajo y el juego serán mayoritariamente independientes, con conexiones opcionales. La prioridad profesional es la productividad y el público general debe tener acceso a la experiencia completa del juego sin afiliación laboral. |
| VIS-006 | Los colaboradores podrán participar también como jugadores, por ejemplo tras finalizar sus tareas. El acceso exacto y las posibles recompensas no están definidos. |
| VIS-007 | Referencias aceptadas: Habbo Hotel (vida social y habitaciones), Gather (trabajo y reuniones), Animal Crossing (vida y personalización), The Sims (viviendas), Clash of Clans (progresión y estrategia), Notion (organización y productividad). Son inspiración, no instrucciones de copia. |
| VIS-008 | Nombre oficial del producto: TFLCity. TFL Studio conserva su identidad como organización y sede interna; el repositorio se llama TFLivesCity. |
| VIS-009 | Ambición a 3–5 años: universo virtual completo, con comunidad, economía, videojuegos, herramientas profesionales y potencial de crecer como producto independiente. |

## Antecedentes de decisión y propuestas

- Alternativa histórica A: pueblo fundacional que se expande por regiones.
- Alternativa histórica B: mundo natural estilo sandbox, inspirado en la libertad de Minecraft, cuyo desarrollo depende de los habitantes; TFLives ejercería un papel comparable al gobierno.
- Decisión posterior (capítulo 03): núcleo gubernamental fundacional con territorio natural desarrollable por la comunidad; gobierno híbrido y separación de poderes virtuales y permisos administrativos reales.
- Propuesta: modos de acceso profesional y juego con una cuenta común, sin obligar a navegar por el mapa para realizar trabajo. Los permisos profesionales y los recursos del juego no deben confundirse.

## Referencia de prototipo

Archivo compartido: TFL_Studio_V191_Alineacion_Mobiliario(1).html. El boceto representa oficina isométrica, recepción con Nori, departamentos de Publicidad y Merch, roles de prueba, tareas y revisión, avatar/Teffi, mobiliario interactivo, viviendas y permisos de invitados, créditos, exploraciones y progresión. Parte del comportamiento es local o simulado. No se presume que sea un sistema de producción o multijugador real. El archivo no se incluye en este commit; no se ha decidido reutilizar su código ni sus recursos.

## Preguntas abiertas

- Detalles de construcción y atribuciones del gobierno: consultar [capítulo 03](03-mundo-virtual-y-gobernanza.md). El modelo inicial está confirmado.
- Identidad, perfiles, registro e incorporación: decisiones registradas en [capítulo 02](02-usuarios-y-cuentas.md); detalles técnicos y permisos pendientes.
- Relación concreta entre tareas reales y recompensas virtuales; garantizar productividad y evitar que jugar sea obligatorio.
- Organización y permisos de futuras empresas externas.
- Tecnologías, seguridad, privacidad, implementación de la edad mínima de 16 años, monetización, licencias y alcance inicial: se definirán en capítulos posteriores.

## Criterios orientativos de éxito (propuestos)

- Un jugador sin afiliación puede disfrutar y progresar sin herramientas profesionales.
- Un colaborador puede consultar y completar trabajo sin realizar actividades lúdicas obligatorias.
- El mundo admite expansión y la incorporación posterior de organizaciones sin rediseñar la identidad desde cero.
- Las decisiones de producto se registran en Git antes de convertirlas en requisitos técnicos.
