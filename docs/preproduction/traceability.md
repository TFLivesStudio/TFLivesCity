# Matriz de trazabilidad — decisiones del producto

Estado: extracción documental y clasificación de alcance candidata; revisión humana pendiente. Fuentes: los 18 capítulos en main y el anexo 10A. Cada decisión conserva su ID original; los catálogos enumerados se conservan completos en el capítulo enlazado. A = aplica a Alpha o sus fundamentos, total o parcialmente según DEV-003/004; V = visión posterior o transversal pendiente de priorizar; R = condicionado por activación regulada. A no autoriza entregar todos los subelementos del capítulo. Criterios concretos de Alpha en [aceptación](acceptance.md); criterios de futuras fases deben especificarse antes de implementar. No sustituye capítulos ni convierte propuestas en requisitos.

## 01 — Identidad y visión de TFLCity

Fuente: [01-identidad-y-vision.md](../product/01-identidad-y-vision.md), blob `b017ce85400f5bd78d4700ba318493ffdcf33565`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| VIS-001 | TFLCity será un mundo virtual híbrido: videojuego y entorno profesional tienen importancia propia. | Producto | A | acceptance.md + especificación de módulo |
| VIS-002 | Cualquier persona podrá jugar, sin pertenecer a TFL Studio. | Producto | A | acceptance.md + especificación de módulo |
| VIS-003 | La arquitectura deberá contemplar la incorporación futura de organizaciones externas con sus propios espacios profesionales; no es un requisito funcional del lanzamiento inicial. | Producto | V | Criterio del capítulo + futuro issue |
| VIS-004 | El mundo debe poder expandirse progresivamente. El punto de partida, confirmado en el capítulo 03, es un núcleo gubernamental con territorio natural desarrollable por la comunidad. | Producto | A | acceptance.md + especificación de módulo |
| VIS-005 | El trabajo y el juego serán mayoritariamente independientes, con conexiones opcionales. La prioridad profesional es la productividad y el público general debe tener acceso a la experiencia completa del juego sin afiliación laboral. | Producto | A | acceptance.md + especificación de módulo |
| VIS-006 | Los colaboradores podrán participar también como jugadores, por ejemplo tras finalizar sus tareas. El acceso exacto y las posibles recompensas no están definidos. | Producto | V | Criterio del capítulo + futuro issue |
| VIS-007 | Referencias aceptadas: Habbo Hotel (vida social y habitaciones), Gather (trabajo y reuniones), Animal Crossing (vida y personalización), The Sims (viviendas), Clash of Clans (progresión y estrategia), Notion (organización y productividad). Son inspiración, no instrucciones de copia. | Producto | V | Criterio del capítulo + futuro issue |
| VIS-008 | Nombre oficial del producto: TFLCity. TFL Studio conserva su identidad como organización y sede interna; el repositorio se llama TFLivesCity. | Producto | A | acceptance.md + especificación de módulo |
| VIS-009 | Ambición a 3–5 años: universo virtual completo, con comunidad, economía, videojuegos, herramientas profesionales y potencial de crecer como producto independiente. | Producto | V | Criterio del capítulo + futuro issue |

## 02 — Usuarios y cuentas

Fuente: [02-usuarios-y-cuentas.md](../product/02-usuarios-y-cuentas.md), blob `40e2dc0c6c625942c7bc8399e82e334070a1487a`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| USR-001 | Los Teffis serán humanoides estilizados con identidad visual propia y personalización amplia (opción D). | Identidad | A | acceptance.md + especificación de módulo |
| USR-002 | Se aprueban las ocho categorías de usuario descritas abajo. Pueden coexistir en una misma persona; no constituyen necesariamente una jerarquía. | Identidad | A | acceptance.md + especificación de módulo |
| USR-003 | Una cuenta TFLCity con perfil ciudadano y perfil profesional separado cuando corresponda (opción B). | Identidad | A | acceptance.md + especificación de módulo |
| USR-004 | Métodos de acceso: correo electrónico y contraseña, Google, Discord, GitHub y passkeys. Microsoft y Apple no están aprobados en esta etapa. | Identidad | A | acceptance.md + especificación de módulo |
| USR-005 | Cada organización puede establecer sus propias políticas de incorporación. El sistema deberá contemplar invitaciones directas, solicitudes públicas y convocatorias/procesos de selección. | Identidad | V | Criterio del capítulo + futuro issue |
| USR-006 | TFL Studio únicamente incorpora colaboradores mediante invitación directa. Las futuras organizaciones externas podrán habilitar los demás métodos según sus propias políticas. | Identidad | A | acceptance.md + especificación de módulo |
| USR-007 | El colaborador aparece en la ciudad al iniciar sesión (opción C), no obligatoriamente en la oficina ni en casa. La ubicación exacta y reglas de reaparición quedan abiertas. | Identidad | A | acceptance.md + especificación de módulo |
| USR-008 | Edad mínima para utilizar TFLCity: 16 años cumplidos. Las salvaguardas de privacidad y convivencia para usuarios de 16–17 años se definirán antes del lanzamiento. | Identidad | A | acceptance.md + especificación de módulo |
| USR-009 | Elementos modificables: nombre visible, nombre de usuario único, apariencia del personaje, correo electrónico, identidades externas vinculadas y nombre profesional independiente. | Identidad | A | acceptance.md + especificación de módulo |

## 03 — Mundo virtual y gobernanza

Fuente: [03-mundo-virtual-y-gobernanza.md](../product/03-mundo-virtual-y-gobernanza.md), blob `5aa8c4fde7af55de67c687d9c9db8d05189840ce`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| WLD-001 | Núcleo gubernamental inicial (D): instalaciones esenciales de TFLives, sede de TFL Studio y plaza central, rodeadas de territorio desarrollable por los ciudadanos. No se presupone una ciudad terminada. | Mundo | A | acceptance.md + especificación de módulo |
| WLD-002 | Perspectiva isométrica híbrida entre 2D y 3D (A+C). No se ha elegido motor, representación gráfica ni distribución exacta entre técnicas. | Mundo | A | acceptance.md + especificación de módulo |
| WLD-003 | Estructura híbrida (C): mundo exterior conectado e interiores independientes, con sus propios accesos y permisos. | Mundo | A | acceptance.md + especificación de módulo |
| WLD-004 | Generación mixta (A+B+C+D): diseño manual, generación procedural, zonas especiales diseñadas a mano y herramientas de edición del terreno por jugadores autorizados. | Mundo | V | Criterio del capítulo + futuro issue |
| WLD-005 | Expansión regional (C): nuevas regiones conforme crece la comunidad, evitando un mundo disperso desde el principio. | Mundo | V | Criterio del capítulo + futuro issue |
| WLD-006 | Sandbox completo (D): decoración, construcción modular, urbanización y modificación del terreno. Las propiedades ajenas y gubernamentales son inmodificables para jugadores sin autorización. | Mundo | A | acceptance.md + especificación de módulo |
| WLD-007 | Adquisición territorial mixta (E), conforme a la propuesta: parcela inicial pequeña gratuita, compra de terrenos adicionales y reclamación en nuevas regiones. La opción contempla diferentes modalidades, incluido alquiler; sus reglas concretas quedan pendientes. | Mundo | A | acceptance.md + especificación de módulo |
| WLD-008 | Gobierno híbrido (D): TFLives conserva autoridad definitiva sobre la plataforma; determinadas funciones del gobierno virtual pueden delegarse en los ciudadanos. El poder político virtual no equivale a permisos administrativos reales. | Mundo | A | acceptance.md + especificación de módulo |
| WLD-009 | Las 17 instituciones propuestas se aprueban como visión del producto, sin compromiso de disponibilidad simultánea en el lanzamiento. | Mundo | V | Criterio del capítulo + futuro issue |
| WLD-010 | Persistencia híbrida (D): algunas actividades progresan sin conexión; otras requieren presencia del usuario. Evitar que jugar constantemente sea imprescindible para preservar el progreso. | Mundo | V | Criterio del capítulo + futuro issue |
| WLD-011 | Los diez sistemas ambientales propuestos están aprobados. | Mundo | V | Criterio del capítulo + futuro issue |
| WLD-012 | Un único mundo global compartido (A) en la etapa actual, sin economías ni comunidades separadas por servidor. La distribución física futura de infraestructura no está decidida. | Mundo | A | acceptance.md + especificación de módulo |

## 04 — Gameplay e interacciones

Fuente: [04-gameplay-e-interacciones.md](../product/04-gameplay-e-interacciones.md), blob `26d24001fdf54b1a557a1fbd52124054aa33d86a`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| GAME-001 | Experiencia híbrida (F): cozy game, sandbox, simulador de vida, estrategia y RPG. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-002 | Movimiento híbrido (C): movimiento libre y desplazamiento automático al seleccionar destinos; cuadrícula para construcción. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-003 | Cámara con las siete funciones seleccionadas. Rotación libre de 360° no aprobada inicialmente. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-004 | Las 18 interacciones ambientales propuestas están aprobadas. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-005 | Necesidades completas físicas, emocionales y sociales (D), sin consecuencias excesivamente negativas. No deben entorpecer el trabajo profesional. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-006 | Salud variable por actividad y ubicación (E), con zonas seguras y actividades de riesgo. Las consecuencias concretas de muerte, reaparición y pérdidas quedan pendientes; no afectan la cuenta profesional. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-007 | Combate (E): convivencia pacífica, PvE, duelos voluntarios, conflictos estratégicos entre clanes y territorios, diferenciados mediante zonas y reglas. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-008 | Las 28 profesiones propuestas están aprobadas, junto con actividades ilícitas ficticias como el rol de ladrón y otras por definir. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-009 | Progresión de habilidades (E): nivel general, niveles individuales y especializaciones. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-010 | Los 12 tipos de transporte seleccionados están aprobados. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-011 | NPCs avanzados (D), con rutinas, autonomía, personalidades y funciones; algunos asistidos por IA cuando sea útil. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-012 | Las 16 actividades recreativas propuestas están aprobadas. | Gameplay | V | Criterio del capítulo + futuro issue |
| GAME-013 | Primera etapa exclusivamente web, compatible con navegador de escritorio y teléfono. Largo plazo: aplicaciones nativas de escritorio y móviles y eventual soporte de mandos (aspiración E). No se fija orden ni fechas de aplicaciones nativas. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-014 | Tutorial inicial y sandbox con progresión orgánica (C+D), con libertad condicionada por herramientas, conocimientos, recursos y reglas del mundo. | Gameplay | A | acceptance.md + especificación de módulo |
| GAME-015 | Las actividades ilícitas del juego deben tener consecuencias, con policía y cárcel virtuales. Deben existir policías NPC capaces de intervenir cuando no haya policías jugadores disponibles. El diseño detallado de estas mecánicas se delega al asistente. | Gameplay | V | Criterio del capítulo + futuro issue |

## 05 — Avatares y Teffis

Fuente: [05-avatares-y-teffis.md](../product/05-avatares-y-teffis.md), blob `8fa6c183e549522e35b11ebde3c5318f293bce1c`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| AVT-001 | Estilo propio que combina pixel art clásico (A) con modelos 3D de estética pixel art (D), coherente con la perspectiva isométrica híbrida del capítulo 03. No se ha decidido qué componentes se renderizan en 2D o 3D. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-002 | Proporciones estilizadas de aproximadamente 3–4 cabezas de altura (B), con personalización física. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-003 | Las 18 opciones de personalización física están aprobadas. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-004 | Las 19 categorías de vestimenta modular están aprobadas. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-005 | Obtención de cosméticos (F): tiendas oficiales, fabricación mediante profesiones y materiales, compraventa entre ciudadanos, recompensas por misiones/eventos/logros y diseños de la comunidad. | Avatares | V | Criterio del capítulo + futuro issue |
| AVT-006 | Editor de cosméticos (E): elección de diseños, recoloración, personalización con plantillas y creación de diseños originales para mercado comunitario, con validación técnica y moderación previa a publicación. | Avatares | V | Criterio del capítulo + futuro issue |
| AVT-007 | Las 20 categorías de animaciones y expresiones están aprobadas. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-008 | Inventario híbrido (D): espacios, categorías y almacenamiento adicional en viviendas, negocios y vehículos. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-009 | Conjuntos de vestimenta (D): guardado manual y reglas automáticas configurables por el usuario. | Avatares | V | Criterio del capítulo + futuro issue |
| AVT-010 | Vestimenta y equipamiento (E): cosméticos y efectos ambientales, profesionales, de protección, combate y exploración; apariencia separada del equipamiento funcional. | Avatares | V | Criterio del capítulo + futuro issue |
| AVT-011 | Las 15 categorías de información del perfil ciudadano están aprobadas. Los controles específicos de visibilidad y privacidad quedan por definir. La afiliación profesional es opcional. | Avatares | V | Criterio del capítulo + futuro issue |
| AVT-012 | Las 12 categorías de mascotas y compañeros propuestas están aprobadas, según confirmación posterior del usuario. | Avatares | V | Criterio del capítulo + futuro issue |
| AVT-013 | Un Teffi principal por cuenta con múltiples apariencias guardadas (C); identidad y progresión persistentes. | Avatares | A | acceptance.md + especificación de módulo |
| AVT-014 | Cosméticos comunes, diferentes rarezas, exclusivos de eventos/temporadas/logros y coleccionables de edición limitada intercambiables (E). | Avatares | V | Criterio del capítulo + futuro issue |

## 06 — Organización empresarial

Fuente: [06-organizacion-empresarial.md](../product/06-organizacion-empresarial.md), blob `d04962b6d6de83b9eca6b574d3e4ba2f1db1b43e`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| ORG-001 | Organizaciones reales y virtuales (D); una organización real puede tener negocios virtuales, manteniendo separados recursos, responsabilidades y permisos. Las organizaciones profesionales externas son una capacidad futura (VIS-003). | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-002 | Sede expandible (D): edificio central de TFL Studio con múltiples plantas, departamentos y posibilidad de edificios adicionales. Debe destacar por su lujo y calidad arquitectónica frente al resto de la ciudad. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-003 | Se aprueban los 16 departamentos propuestos de TFL Studio. No se exige un colaborador distinto por departamento ni que todos estén activos desde el lanzamiento. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-004 | Jerarquía dinámica con plantillas (D): cargos, niveles, permisos y relaciones configurables por organización. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-005 | Pertenencia departamental (D): departamento principal, departamentos secundarios y equipos temporales de proyecto. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-006 | Estructura de proyectos mixta (D): proyectos departamentales, independientes o multidisciplinarios, según necesidades. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-007 | Se aprueban las 18 categorías de espacios de trabajo. | Organizaciones | V | Criterio del capítulo + futuro issue |
| ORG-008 | Acceso dinámico a edificios y salas (D) por departamentos, cargos, proyectos, invitaciones temporales y permisos específicos, con zonas públicas y privadas. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-009 | Escritorios personales personalizables, estaciones compartidas y espacios reservables (D). | Organizaciones | V | Criterio del capítulo + futuro issue |
| ORG-010 | Modo profesional inmersivo y modo productividad convencional completamente integrados (D), con cambio inmediato y mismos datos y permisos. No se exige desplazamiento del avatar para realizar una tarea profesional. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-011 | Se aprueban las 18 funciones de gestión de colaboradores. Las políticas propias de TFL Studio siguen siendo exclusivamente por invitación directa (USR-006). | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-012 | Horarios y presencia configurables por organización (E): sin horario, horarios configurables, registro voluntario de jornada y gestión por objetivos/tareas. | Organizaciones | V | Criterio del capítulo + futuro issue |
| ORG-013 | Compensaciones configurables (E): sin compensaciones gestionadas, reconocimientos simbólicos, recompensas virtuales y registro privado de compensaciones reales acordadas. El dinero real y los recursos virtuales se mantienen separados. No se aprueba procesamiento de nóminas en esta etapa. | Organizaciones | V | Criterio del capítulo + futuro issue |
| ORG-014 | Se aprueban los 17 elementos de personalización de organizaciones. | Organizaciones | V | Criterio del capítulo + futuro issue |
| ORG-015 | Visibilidad configurable por organización y por elemento (D), con privacidad por defecto de operaciones internas. | Organizaciones | A | acceptance.md + especificación de módulo |
| ORG-016 | Pertenencia a múltiples organizaciones (D), con perfiles y permisos independientes y políticas de afiliación configurables. | Organizaciones | V | Criterio del capítulo + futuro issue |

## 07 — Productividad

Fuente: [07-productividad.md](../product/07-productividad.md), blob `6b06ee546f34c18d95a56c74854a7e590e2f264d`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| PRD-001 | Referencias funcionales aprobadas: Notion, Linear, Trello, Jira, GitHub, Slack, ClickUp, Figma y Microsoft Teams. Inspiración funcional, no copia literal de interfaces ni obligación de replicar todos sus productos. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-002 | Ecosistema profesional extensible (D): módulos propios, integraciones, API y automatizaciones configurables. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-003 | Jerarquía de trabajo configurable con plantillas y niveles opcionales (D); estructura orientativa organización → portafolio → proyecto → objetivo/epic → tarea → subtarea. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-004 | Los 17 tipos de tareas enumerados están aprobados. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-005 | Los 22 campos y capacidades de tareas enumerados están aprobados. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-006 | Ciclo de vida configurable (D), con flujos, condiciones, aprobaciones, plantillas reutilizables y automatizaciones entre estados. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-007 | Las 13 visualizaciones propuestas están aprobadas. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-008 | Metodologías configurables por proyecto (E): gestión libre, Kanban, Scrum con sprints y backlog, y gestión tradicional por fases y fechas. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-009 | Las 19 capacidades de documentación y conocimiento están aprobadas. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-010 | Almacenamiento propio (D), con carpetas, archivos compartidos, adjuntos, integración externa y políticas por organización. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-011 | Las 17 integraciones y mecanismos de interoperabilidad enumerados están aprobados como objetivos de producto; disponibilidad y viabilidad deben validarse por proveedor. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-012 | Automatizaciones (E): plantillas, reglas configurables, editor visual de disparadores/condiciones/acciones, integraciones, agentes IA y extensiones personalizadas. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-013 | Herramientas generales, especializadas por departamento y extensiones futuras (D), mediante módulos configurables. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-014 | Las 16 capacidades de reuniones y colaboración están aprobadas. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-015 | Los 14 tipos de indicadores y dashboards están aprobados. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-016 | Revisión y aprobación (D): flujos configurables, evidencias, revisores humanos y comprobaciones automáticas. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-017 | Las 17 capacidades de IA profesional están aprobadas. | Productividad | A | acceptance.md + especificación de módulo |
| PRD-018 | Relación trabajo/juego configurable por organización (E): independencia total, reconocimientos, moneda/cosméticos y beneficios recreativos opcionales; trabajar no es requisito para progresar en el videojuego. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-019 | Extensibilidad (E): API de lectura/escritura con autorización, webhooks, SDK y sistema futuro de módulos/extensiones de terceros. | Productividad | V | Criterio del capítulo + futuro issue |
| PRD-020 | Experiencia profesional completa adaptada al navegador móvil (D), con alternativas para operaciones complejas de escritorio. Mantiene GAME-013: primeras versiones web, aplicaciones nativas futuras. | Productividad | A | acceptance.md + especificación de módulo |

## 08 — Sistemas sociales

Fuente: [08-sistemas-sociales.md](../product/08-sistemas-sociales.md), blob `66d6cae9ecee28a7d6e73630fda933d4748e1574`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| SOC-001 | Mundo profundamente social con libertad de jugar individualmente (D). | Social | A | acceptance.md + especificación de módulo |
| SOC-002 | Se aprueban los 17 sistemas de comunicación enumerados. Las videollamadas privadas recreativas no fueron seleccionadas; esto no revoca las videollamadas profesionales de PRD-014. | Social | A | acceptance.md + especificación de módulo |
| SOC-003 | Voz espacial (D): distancia, paredes, salas privadas y canales configurables; activación voluntaria y opciones de silencio y pulsar para hablar. | Social | V | Criterio del capítulo + futuro issue |
| SOC-004 | Las 15 funciones de amistades están aprobadas. | Social | A | acceptance.md + especificación de módulo |
| SOC-005 | Privacidad granular (D) por usuario, categoría de información, amistad, grupo y organización; protección reforzada para usuarios de 16–17 años. | Social | A | acceptance.md + especificación de módulo |
| SOC-006 | Las 10 categorías de relaciones virtuales están aprobadas, sujetas a consentimiento y salvaguardas de edad. Las relaciones románticas son simbólicas y no sexuales. | Social | V | Criterio del capítulo + futuro issue |
| SOC-007 | Asociaciones personalizables (D) con distintos propósitos, estructuras, sedes y recursos; participación en múltiples comunidades. | Social | V | Criterio del capítulo + futuro issue |
| SOC-008 | Las 18 capacidades comunitarias están aprobadas. | Social | V | Criterio del capítulo + futuro issue |
| SOC-009 | Las 16 categorías de eventos y reservas están aprobadas. | Social | V | Criterio del capítulo + futuro issue |
| SOC-010 | Red social integrada (D) con ciudadanos, comunidades, negocios, organizaciones y acontecimientos del mundo. | Social | V | Criterio del capítulo + futuro issue |
| SOC-011 | Las 19 funciones de la red social están aprobadas. | Social | V | Criterio del capítulo + futuro issue |
| SOC-012 | Reputación multidimensional (D), con valoraciones verificadas, historial y revisión; separada de los derechos básicos y los permisos profesionales reales. | Social | V | Criterio del capítulo + futuro issue |
| SOC-013 | Las 15 interacciones sociales enumeradas están aprobadas. | Social | V | Criterio del capítulo + futuro issue |
| SOC-014 | Teléfono virtual integrado y accesos directos tradicionales (D) a todas las herramientas; la interfaz inmersiva no es obligatoria. | Social | V | Criterio del capítulo + futuro issue |
| SOC-015 | Las 12 funciones postales y logísticas están aprobadas. | Social | V | Criterio del capítulo + futuro issue |
| SOC-016 | Ecosistema de medios virtuales (D): medios oficiales e independientes moderados, periodistas, periódicos, publicidad y emisoras. | Social | V | Criterio del capítulo + futuro issue |
| SOC-017 | Las 12 funciones de idiomas y accesibilidad social están aprobadas. | Social | V | Criterio del capítulo + futuro issue |
| SOC-018 | Las 18 funciones de seguridad social están aprobadas. La moderación de plataforma es independiente de la policía y justicia ficticias. | Social | A | acceptance.md + especificación de módulo |

## 09 — Viviendas, propiedades y construcción

Fuente: [09-viviendas-propiedades-y-construccion.md](../product/09-viviendas-propiedades-y-construccion.md), blob `24a3622a6342d326064ac214cc6d17608a4fa19f`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| HOU-001 | Se aprueban las 19 categorías de propiedades enumeradas. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-002 | Primera vivienda (D): pequeña parcela gratuita con elección entre construir libremente y utilizar un diseño básico. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-003 | Parcelación híbrida (D): parcelas iniciales predeterminadas; adquisición, división, fusión y ampliación de terrenos sin invadir propiedades ajenas o infraestructura pública. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-004 | Construcción híbrida (D): herramientas modulares, piezas individuales, objetos y edificios prediseñados. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-005 | Las 12 capacidades de verticalidad están aprobadas. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-006 | Las 23 herramientas de construcción y edición están aprobadas. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-007 | Materiales y proceso constructivo híbridos (D): comprar piezas, fabricar materiales, contratar constructores o construir personalmente. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-008 | Ecosistema de arquitectura (D): planos reutilizables, diseños comunitarios, compraventa y regalos, licencias virtuales y encargos personalizados. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-009 | Las 22 categorías de mobiliario y decoración están aprobadas. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-010 | Servicios básicos simulados (D): consumo, producción, mantenimiento e infraestructura funcional, con diferentes niveles de automatización. Incluye electricidad, agua, internet virtual, climatización, residuos y seguridad. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-011 | Las 17 operaciones inmobiliarias virtuales están aprobadas. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-012 | Permisos granulares (D) por persona, grupo, acción, habitación, planta y horario. | Construcción | A | acceptance.md + especificación de módulo |
| HOU-013 | Construcción colaborativa en tiempo real (D), con permisos granulares, historial, planos y restauración de modificaciones. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-014 | Las 20 capacidades de urbanización y planificación territorial están aprobadas. La infraestructura pública requiere autorización gubernamental. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-015 | Gestión hotelera, inmobiliaria y turística completa (D), con reservas, servicios, trabajadores y clientes jugadores y NPCs. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-016 | Mantenimiento, deterioro, averías, reparación, seguridad y riesgos configurables (D), con protección contra pérdidas excesivas. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-017 | Inactividad y abandono (D): periodos de gracia amplios, avisos, preservación del progreso y recuperación regulada de terrenos abandonados; protección especial de la primera vivienda. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-018 | Las 14 funciones de descubrimiento, visitas y reconocimiento de propiedades están aprobadas. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-019 | Regulación urbanística (D): zonificación, normativas regionales y libertad amplia dentro de límites autorizados; evitar trámites innecesarios para construcciones ordinarias. | Construcción | V | Criterio del capítulo + futuro issue |
| HOU-020 | Las 15 funciones de automatización de propiedades están aprobadas. | Construcción | V | Criterio del capítulo + futuro issue |

## 10 — Economía

Fuente: [10-economia.md](../product/10-economia.md), blob `557b6bf8289d640034770c61937bb2a33e7a2adb`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| ECO-001 | Economía híbrida (D), regulada por el gobierno de TFLives y desarrollada principalmente por los ciudadanos. | Economía | A | acceptance.md + especificación de módulo |
| ECO-002 | Moneda oficial: TFL Coins (TFC). | Economía | A | acceptance.md + especificación de módulo |
| ECO-003 | Moneda económica principal, monedas secundarias de actividades específicas y puntos no monetarios de progresión (D). TFC será la moneda universal de comercio entre ciudadanos. | Economía | A | acceptance.md + especificación de módulo |
| ECO-004 | Se aprueban las 11 fuentes de generación de dinero enumeradas. Las transferencias entre ciudadanos redistribuyen moneda existente, no la crean. | Economía | A | acceptance.md + especificación de módulo |
| ECO-005 | Se aprueban las 12 funciones del banco central, administrado por TFLives. | Economía | A | acceptance.md + especificación de módulo |
| ECO-006 | Se aprueban las 14 funciones de banca personal y empresarial virtual. | Economía | A | acceptance.md + especificación de módulo |
| ECO-007 | Sistema bancario mixto (D): banco central, entidades NPC y entidades reguladas fundadas por jugadores. Se propone comenzar con el banco oficial; alcance por versión pendiente. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-008 | Financiación virtual configurable (D): préstamos personales, comerciales e inmobiliarios, intereses limitados, plazos y garantías reguladas, con protección contra endeudamiento excesivo. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-009 | Se aprueban las 18 categorías de empresas virtuales. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-010 | Se aprueban las 20 funciones de administración empresarial virtual. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-011 | Mercado laboral virtual híbrido (D) con gobierno, NPCs, empresas y trabajadores independientes; se aprueban las 13 funciones enumeradas. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-012 | Se aprueban las 18 modalidades y funciones comerciales. | Economía | A | acceptance.md + especificación de módulo |
| ECO-013 | Mercado libre (D) con precios dinámicos e intervención gubernamental cuando sea necesario; mecanismos de protección de bienes esenciales. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-014 | Cadenas productivas completas (D) con jugadores, NPCs, industrias, automatización, transporte y comercio. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-015 | Se aprueban las 12 categorías de impuestos, tasas y exenciones configurables. Fiscalidad inicial sencilla como propuesta, sin tasas numéricas fijadas. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-016 | Presupuesto gubernamental transparente (D), proyectos públicos y participación ciudadana en determinadas decisiones. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-017 | Se aprueban las 13 capacidades de estabilidad económica. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-018 | Se aprueban las 14 capacidades de contratos y servicios virtuales. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-019 | Seguros virtuales (D): gobierno y empresas aseguradoras virtuales reguladas; objetivo a largo plazo, sin alcance de lanzamiento decidido. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-020 | Participaciones empresariales (C): copropiedad, participaciones y distribución de beneficios virtuales. Mercado bursátil completo no aprobado. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-021 | Economía ilícita ficticia (D): policía, investigación, justicia y límites antiabuso; respetar GAME-015. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-022 | Las 11 categorías de recursos iniciales están aprobadas. | Economía | A | acceptance.md + especificación de módulo |
| ECO-023 | Economía offline híbrida (D): trabajadores, NPCs, automatizaciones, inventarios y procesos productivos persistentes. | Economía | V | Criterio del capítulo + futuro issue |
| ECO-024 | E con modificación explícita: no vender TFC ni ventajas económicas con dinero real; monetización cosmética y servicios opcionales; habilitar en el futuro la conversión de TFC elegibles a USD reales, con diseño delegado. Los ejemplos 1.000.000 TFC = 1 USD, 1 TFC = 0,02 USD y retiro mínimo de 10 USD son ilustrativos, no parámetros aprobados. | Economía | R | Anexo 10A / puerta independiente |
| ECO-025 | Las 12 protecciones contra Pay to Win están aprobadas. | Economía | A | acceptance.md + especificación de módulo |
| ECO-026 | Las 16 medidas de seguridad económica están aprobadas. | Economía | A | acceptance.md + especificación de módulo |

## 11 — Progresión

Fuente: [11-progresion.md](../product/11-progresion.md), blob `57fb58c613648970ce9c2aa94c496d16d6e343b5`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| PRO-001 | D: progresión multidimensional por niveles, habilidades, conocimientos, logros y especializaciones. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-002 | D: nivel general y prestigio opcional sin perder bienes ni conocimientos. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-003 | 27 categorías de habilidades aprobadas. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-004 | D: árboles ramificados, especializaciones múltiples y redistribución regulada. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-005 | 14 fuentes de experiencia aprobadas. XP no convertible directamente en dinero real. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-006 | D: escuelas, academias, profesores jugadores y NPCs, formación especializada y certificaciones del juego, no titulaciones reales. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-007 | 15 categorías de misiones aprobadas. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-008 | 16 categorías de logros aprobadas. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-009 | 16 categorías de colecciones aprobadas. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-010 | D: temporadas temáticas, historia y evolución permanente, sin reiniciar progreso. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-011 | 12 opciones de clasificación aprobadas, participación voluntaria y ocultación del perfil. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-012 | D: progreso offline híbrido y limitado, con costes, recursos y condiciones; sin XP infinita ni canje automático. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-013 | D: diario, cronología, hitos, recuerdos, fotos, anotaciones y publicación voluntaria. | Progresión | V | Criterio del capítulo + futuro issue |
| PRO-014 | 15 objetivos de largo plazo aprobados. | Progresión | V | Criterio del capítulo + futuro issue |

## 12 — Exploración, territorios y estrategia

Fuente: [12-exploracion-territorios-y-estrategia.md](../product/12-exploracion-territorios-y-estrategia.md), blob `8e17e9d75cfcb813fb85f17bf33bb62254c595fa`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| EXP-001 | D: exploración híbrida, descubrimientos, supervivencia, aventura, recursos y expansión territorial. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-002 | Los 19 biomas y regiones naturales enumerados. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-003 | D: universo híbrido de civilizaciones modernas, tecnología, naturaleza y fantasía, con coherencia regional. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-004 | D: mapa con descubrimiento individual, cartografía comunitaria y publicación voluntaria. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-005 | Las 16 herramientas de navegación enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-006 | Las 22 categorías de recursos naturales enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-007 | D: recursos renovables y no renovables, regeneración natural y conservación; garantizar disponibilidad global de recursos esenciales. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-008 | Las 15 categorías de fauna y comportamiento enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-009 | D: supervivencia avanzada según región, clima, recursos y dificultad, con zonas seguras. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-010 | Las 18 categorías de descubrimientos enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-011 | D: expediciones individuales, cooperativas y organizadas por clanes, empresas o instituciones, con planificación, suministros, campamentos, objetivos y recompensas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-012 | D: territorios gubernamentales, privados, comunitarios, naturales, reservas protegidas y estratégicos con reglas especiales. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-013 | D: adquisición, reclamación, permisos gubernamentales y desarrollo comunitario, sin apropiación de propiedades protegidas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-014 | Las 20 capacidades de clanes enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-015 | D: combate individual de acción en tiempo real y estrategia colectiva en zonas autorizadas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-016 | Las 15 categorías de equipamiento enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-017 | D: zonas seguras, PvE, arenas voluntarias y regiones estratégicas PvP delimitadas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-018 | Las 15 construcciones estratégicas enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-019 | D: conflictos estratégicos de clanes, declaraciones, alianzas, defensa, diplomacia y tratados de paz, solo en contextos autorizados y con límites contra abuso. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-020 | Las 14 categorías de unidades y compañeros enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-021 | D: diplomacia entre clanes, comunidades, asentamientos y gobierno virtual; TFLives conserva autoridad final. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-022 | D: asentamientos que evolucionan a pueblos, ciudades y distritos con administración local e infraestructura, en un único mundo global. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-023 | Las 15 capacidades de historia y evolución enumeradas. | Exploración | V | Criterio del capítulo + futuro issue |
| EXP-024 | D: exploración libre con recompensas virtuales y programas prefinanciados de descubrimiento, cartografía y producción verificable elegibles para canje según anexo 10A. No hay derecho automático de retiro por tesoros, combate o automatización. | Exploración | V | Criterio del capítulo + futuro issue |

## 13 — Inteligencia artificial

Fuente: [13-inteligencia-artificial.md](../product/13-inteligencia-artificial.md), blob `37b324aee65ac9652ee1a8aadb87553cdf20cd8c`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| AI-001 | D: ecosistema inteligente para gameplay, productividad, administración y generación de contenido; IA generativa solo cuando aporte valor. | IA | A | acceptance.md + especificación de módulo |
| AI-002 | D: Nori como asistente principal del ecosistema, con capacidades según contexto y agentes especializados complementarios. | IA | A | acceptance.md + especificación de módulo |
| AI-003 | Las 18 capacidades de Nori enumeradas están aprobadas. | IA | A | acceptance.md + especificación de módulo |
| AI-004 | D: presencia física como NPC, interfaz de chat, teléfono virtual y acompañamiento opcional. | IA | A | acceptance.md + especificación de módulo |
| AI-005 | D: personalidad propia adaptable al contexto, idioma y preferencias; identificación clara como IA. | IA | A | acceptance.md + especificación de módulo |
| AI-006 | Las 14 funciones de memoria y personalización enumeradas están aprobadas. | IA | V | Criterio del capítulo + futuro issue |
| AI-007 | D: arquitectura híbrida de NPCs, con comportamiento programado, autonomía mediante reglas y planificación, e inteligencia generativa según contexto y recursos. | IA | A | acceptance.md + especificación de módulo |
| AI-008 | Las 16 características de habitantes autónomos enumeradas están aprobadas. Los NPCs estarán identificados como tales. | IA | A | acceptance.md + especificación de módulo |
| AI-009 | Las 18 categorías de NPCs contratables enumeradas están aprobadas, sujetas a costes, límites de producción y reglas económicas. | IA | V | Criterio del capítulo + futuro issue |
| AI-010 | D: mascotas y compañeros autónomos con personalidad, entrenamiento, habilidades, órdenes y comportamientos especializados. No requieren todos modelos generativos. | IA | V | Criterio del capítulo + futuro issue |
| AI-011 | Las 16 categorías de agentes profesionales enumeradas están aprobadas. | IA | V | Criterio del capítulo + futuro issue |
| AI-012 | D: agentes capaces de tareas de múltiples pasos, herramientas y coordinación, con permisos, supervisión y niveles configurables de autonomía. | IA | V | Criterio del capítulo + futuro issue |
| AI-013 | Las 15 capacidades de herramientas externas enumeradas están aprobadas como objetivos, sujetas a viabilidad y autorización. | IA | V | Criterio del capítulo + futuro issue |
| AI-014 | Las 15 funciones de IA gubernamental enumeradas están aprobadas; la IA recomienda y asiste, sin autoridad económica o sancionadora unilateral. | IA | V | Criterio del capítulo + futuro issue |
| AI-015 | Las 16 categorías de generación de contenido enumeradas están aprobadas. | IA | V | Criterio del capítulo + futuro issue |
| AI-016 | D: arquitectura multimodelo, local y externa, con selección dinámica según capacidad, coste, privacidad y complejidad. | IA | A | acceptance.md + especificación de módulo |
| AI-017 | Las 15 opciones de configuración de IA por organización enumeradas están aprobadas. | IA | V | Criterio del capítulo + futuro issue |
| AI-018 | Las 16 medidas de optimización enumeradas están aprobadas. | IA | A | acceptance.md + especificación de módulo |
| AI-019 | D: asistencia multimodal con texto, voz, imágenes, documentos y contexto autorizado del mundo virtual; micrófono voluntario. | IA | V | Criterio del capítulo + futuro issue |
| AI-020 | Las 18 medidas de seguridad y supervisión enumeradas están aprobadas. | IA | A | acceptance.md + especificación de módulo |

## 14 — Dirección artística

Fuente: [14-direccion-artistica.md](../product/14-direccion-artistica.md), blob `59f103f1b502b3231b3ea2b9ee83441e2b2d78d9`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| ART-001 | Referencias aprobadas: Habbo, Octopath Traveler II, Townscaper, Tiny Glade, Stardew Valley y Animal Crossing. Inspiración, no reproducción literal de sus recursos o diseños. | Arte | A | acceptance.md + especificación de módulo |
| ART-002 | D: identidad híbrida propia de pixel art clásico, geometría tridimensional e iluminación moderna, coherente con capítulos 03 y 05. | Arte | A | acceptance.md + especificación de módulo |
| ART-003 | D: densidad visual alta y coherente, con niveles de detalle para optimización. | Arte | A | acceptance.md + especificación de módulo |
| ART-004 | D: paletas adaptadas a cada región; identidad común, naturaleza acogedora, distritos empresariales elegantes y regiones fantásticas diferenciadas. | Arte | A | acceptance.md + especificación de módulo |
| ART-005 | Los 15 estilos arquitectónicos enumerados están aprobados. | Arte | A | acceptance.md + especificación de módulo |
| ART-006 | Las 15 capacidades de iluminación enumeradas están aprobadas. | Arte | A | acceptance.md + especificación de módulo |
| ART-007 | D: ciclo ambiental continuo de día y noche, trayectorias de sol y luna, iluminación y sombras graduales, actividad NPC y cambios ambientales. | Arte | A | acceptance.md + especificación de módulo |
| ART-008 | Los 18 efectos ambientales enumerados están aprobados. | Arte | V | Criterio del capítulo + futuro issue |
| ART-009 | Las 18 animaciones ambientales enumeradas están aprobadas. | Arte | A | acceptance.md + especificación de módulo |
| ART-010 | D: Teffis de identidad híbrida, con silueta propia y proporciones estilizadas de 3–4 cabezas de altura conforme al capítulo 05. | Arte | A | acceptance.md + especificación de módulo |
| ART-011 | E: Nori conserva su identidad original de cubito tipo slime, con ojos y boca muy tiernos. Generalmente azul; puede adoptar naranja, verde y otros colores según su rol. Identidad principal reconocible y manifestaciones contextuales sin sustituirla por un robot humanoide. | Arte | A | acceptance.md + especificación de módulo |
| ART-012 | D: interfaz recreativa híbrida premium, moderna, limpia y legible, con acentos artísticos pixelados. | Arte | A | acceptance.md + especificación de módulo |
| ART-013 | D: sistema de diseño compartido con variante recreativa y variante profesional especializada. | Arte | A | acceptance.md + especificación de módulo |
| ART-014 | Las 15 opciones de temas e interfaz enumeradas están aprobadas. | Arte | A | acceptance.md + especificación de módulo |
| ART-015 | D: sistema tipográfico híbrido, moderno y legible para interfaces, pixelado para elementos artísticos y tipografías especiales según contexto. Fuentes exactas pendientes. | Arte | A | acceptance.md + especificación de módulo |
| ART-016 | Las 18 categorías de sonido ambiental enumeradas están aprobadas. | Arte | V | Criterio del capítulo + futuro issue |
| ART-017 | D: banda sonora dinámica por región, actividad y contexto, con estilos diferentes y recursos originales o adecuadamente licenciados. | Arte | V | Criterio del capítulo + futuro issue |
| ART-018 | Las 16 opciones de calidad gráfica enumeradas están aprobadas. | Arte | A | acceptance.md + especificación de módulo |
| ART-019 | D: creación artística comunitaria mediante editores e importación compatible, validación y moderación. | Arte | V | Criterio del capítulo + futuro issue |
| ART-020 | Los 18 estándares artísticos enumerados están aprobados, con Art Bible como referencia maestra. | Arte | A | acceptance.md + especificación de módulo |

## 15 — Administración y seguridad

Fuente: [15-administracion-y-seguridad.md](../product/15-administracion-y-seguridad.md), blob `2fe198ac67a4153c050f058827cd9f039ab72baa`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| SEC-001 | D: administración centralizada, modular, auditable y delegable; TFLives conserva autoridad final. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-002 | D: separación estricta de administración de plataforma, gobierno virtual y administración organizacional. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-003 | 18 roles administrativos aprobados. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-004 | D: permisos granulares mediante roles, atributos, relaciones, recursos, condiciones, delegaciones temporales y auditoría. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-005 | 20 funciones del panel administrativo aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-006 | 16 medidas de seguridad de cuentas aprobadas; autenticación reforzada obligatoria para administradores y retiros. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-007 | 15 medidas de protección de menores aprobadas; acceso 16+, retiros únicamente adultos verificados de 18+. Las salvaguardas obligatorias no son desactivables por preferencias ordinarias. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-008 | D: moderación híbrida preventiva, reactiva y contextual con revisión humana y apelaciones. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-009 | 18 herramientas de moderación aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-010 | D: sanciones configurables, proporcionales, contextuales, auditables y apelables. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-011 | 15 funciones de policía y justicia ficticia aprobadas. | Seguridad | V | Criterio del capítulo + futuro issue |
| SEC-012 | 18 medidas anticheat aprobadas. Servidor autoritativo; cliente no confiable. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-013 | D: política configurable contra abuso de multicuentas, bots y fraude, con controles adicionales para recompensas y canje. No sancionar únicamente por compartir IP. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-014 | 20 medidas financieras aprobadas. Aplicar anexo 10A, separación de funciones y doble aprobación para operaciones críticas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-015 | 17 medidas de privacidad aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-016 | D: aislamiento integral por organización de datos, archivos, búsquedas, agentes, integraciones, credenciales y auditoría. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-017 | 18 capacidades de auditoría aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-018 | 18 controles de contenido comunitario aprobados. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-019 | 20 controles de infraestructura aprobados. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-020 | D: recuperación integral, copias versionadas, restauración granular, replicación cuando corresponda y pruebas periódicas; 15 capacidades de respaldo aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-021 | 16 funciones de soporte aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-022 | 16 herramientas de emergencia aprobadas. | Seguridad | A | acceptance.md + especificación de módulo |
| SEC-023 | 12 mecanismos de transparencia aprobados. | Seguridad | V | Criterio del capítulo + futuro issue |
| SEC-024 | 16 requisitos de políticas y cumplimiento aprobados; revisión jurídica previa a servicios regulados. | Seguridad | A | acceptance.md + especificación de módulo |

## 16 — Arquitectura técnica

Fuente: [16-arquitectura-tecnica.md](../product/16-arquitectura-tecnica.md), blob `a4776de19d07af36cf45939813cb633fe3038acc`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| TEC-001 | E: Babylon.js candidato principal, sujeto a prototipo comparativo antes de consolidar motor. Comparar Three.js y otras alternativas relevantes con escenas representativas. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-002 | D: WebGPU preferente con alternativa WebGL 2 y perfiles de calidad. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-003 | D: TypeScript principal; Rust y Python especializados cuando exista necesidad medida; SQL y GLSL/WGSL donde corresponda. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-004 | D: React + TypeScript y renderizado del mundo independiente del árbol React. Stack candidato: Vite, Tailwind CSS, Radix UI, Motion, Zustand, TanStack Query, TanStack Router, Babylon.js. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-005 | D: monolito modular y procesos independientes para simulación, workers, comunicaciones e IA. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-006 | D: NestJS con Fastify, Node.js; servicios especializados en otros lenguajes solo si las mediciones lo justifican. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-007 | Arquitectura lógica general aprobada, refinable durante implementación. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-008 | D: Colyseus candidato inicial de networking autoritativo, con protocolo y gestión territorial propios; validar concurrencia y transferencias. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-009 | D: mundo lógico único, regiones, chunks e interiores independientes; simulación y carga según relevancia. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-010 | D: simulación híbrida, frecuencias diferenciadas, eventos, interpolación y niveles de relevancia. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-011 | D: PostgreSQL como fuente de verdad principal; Drizzle ORM y SQL explícito para operaciones críticas. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-012 | D: almacenamiento especializado progresivo, Redis/Valkey para estado temporal y coordinación, almacenamiento de objetos S3, búsqueda de texto PostgreSQL, pgvector y PostGIS cuando se justifiquen, IndexedDB como caché local no autoritativa. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-013 | D: libro mayor de partida doble, transacciones atómicas, procedencia, conciliación, reservas, auditoría y servicio especializado de canje. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-014 | D: Better Auth candidato inicial sujeto a revisión de seguridad; identidad permanente y autorización de dominio propias. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-015 | D: LiveKit/WebRTC, despliegue propio o gestionado según pruebas y costes; voz espacial y autorización propias; vídeo profesional, no vídeo privado recreativo. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-016 | Tiptap, Yjs, Hocuspocus, Markdown y PostgreSQL para documentos colaborativos; CRDT no utilizado para saldos, inventarios ni permisos autoritativos. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-017 | D: gateway IA propio multimodelo, permisos, presupuestos, herramientas y ejecución aislada. AI SDK, MCP, Ollama/llama.cpp para experimentación e inferencia local; vLLM candidato para GPU dedicada, pgvector y BullMQ cuando proceda. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-018 | D: colas y workers, BullMQ con Redis compatible, eventos persistentes, reintentos e idempotencia; transactional outbox en PostgreSQL para eventos críticos. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-019 | D: Ubuntu Server LTS, Docker Compose, Nginx, Cloudflare donde compatible, GitHub Actions y Ansible cuando proceda. VPS inicial aislada de producción Minecraft; respaldos externos. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-020 | Escalabilidad progresiva aprobada: local, VPS dedicada, separación por demanda, distribución territorial, alta disponibilidad y multirregión cuando se justifiquen. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-021 | D: monorepo modular, pnpm workspaces y Turborepo; contratos compartidos, límites de paquetes y capacidad de extracción posterior. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-022 | 20 medidas de pruebas aprobadas. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-023 | Observabilidad progresiva: OpenTelemetry, Prometheus, Grafana, Loki, Pino y Sentry o alternativa equivalente. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-024 | 20 optimizaciones aprobadas; objetivos de rendimiento como hipótesis sujetas a pruebas. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-025 | D: web principal, PWA cuando viable, aplicaciones futuras reutilizando cliente y SDK; evaluar Tauri y Capacitor u otras alternativas. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-026 | D: REST/OpenAPI, WebSockets, webhooks, MCP, SDK TypeScript y extensiones autorizadas, versionadas y con contratos compartidos. Ratificado mediante aprobación general de recomendaciones pendientes. | Arquitectura | A | acceptance.md + especificación de módulo |
| TEC-027 | 20 principios de desarrollo aprobados. La respuesta numerada 26 contiene explícitamente la selección completa de 16.27; no se interpreta como respuesta a TEC-026. | Arquitectura | A | acceptance.md + especificación de módulo |

## 17 — Modelo de negocio

Fuente: [17-modelo-de-negocio.md](../product/17-modelo-de-negocio.md), blob `3995210e788f2415b8bf74656fbff83e8c9f074c`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| BIZ-001 | D: ecosistema gratuito con monetización diversificada, servicios profesionales, cosméticos y programas de ganancias para ciudadanos. | Comercial | A | acceptance.md + especificación de módulo |
| BIZ-002 | D: Free to Play con acceso a mecánicas fundamentales y compras opcionales no competitivas. La elegibilidad de canje depende del anexo 10A, no de comprar una suscripción. | Comercial | A | acceptance.md + especificación de módulo |
| BIZ-003 | Las 17 fuentes de ingresos enumeradas están aprobadas como visión; servicios regulados y mercado monetario de creadores sujetos a validación. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-004 | Las 14 categorías de tienda oficial enumeradas están aprobadas. Los productos comprados con dinero real no aportan ventajas competitivas ni se revenden por TFC canjeables. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-005 | Decisión personalizada: TFL Coins (TFC) será la única moneda oficial del juego. No habrá moneda premium oficial adicional. Los jugadores pueden utilizar recursos como medios de pago y crear sus propios sistemas monetarios basados en recursos según sus necesidades; por ejemplo, exigir TFC o aceptar oro y lapislázuli. Los detalles de emisión, denominación, liquidación y regulación de estas unidades privadas quedan pendientes. | Comercial | A | acceptance.md + especificación de módulo |
| BIZ-006 | D: suscripción recreativa opcional con beneficios estéticos y personalización, configurable según sostenibilidad. Sin multiplicadores de XP, ingresos, producción ni mejoras en el tipo de cambio de retiro. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-007 | D: organizaciones profesionales con modelo freemium, planes escalables, servicios empresariales personalizados y posibilidad de infraestructura propia para determinadas funciones. TFL Studio fundador sin suscripción interna, pero contabilizando consumos reales. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-008 | D: facturación profesional híbrida por organización, colaboradores activos y recursos adicionales. Precios y métricas de consumo pendientes. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-009 | Las 12 capacidades de IA como servicio enumeradas están aprobadas. La IA de pago no da ventajas competitivas ni acceso privilegiado al canje. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-010 | D: economía de creadores con mercado virtual, encargos, programas de ganancias elegibles y futuro mercado cosmético en dinero real separado y sujeto a validación. | Comercial | R | Anexo 10A / puerta independiente |
| BIZ-011 | D: distribución de ingresos transparente y configurable, costes identificables, condiciones publicadas de antemano y reparto favorable a creadores. El ejemplo 70/30 no fija porcentaje. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-012 | D: financiación híbrida de canje con ingresos propios, presupuestos autorizados y programas patrocinados prefinanciados; aplicar anexo 10A. | Comercial | R | Anexo 10A / puerta independiente |
| BIZ-013 | D: presupuestos configurables, reservas obligatorias, análisis de sostenibilidad, auditoría y ajustes según resultados. No se aprueban porcentajes fijos. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-014 | D: publicidad integrada en espacios autorizados, patrocinios y eventos, sin interrupciones invasivas ni seguimiento publicitario de menores. Evitar publicidad manipulativa y de apuestas. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-015 | Las 12 modalidades de colaboración enumeradas están aprobadas. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-016 | D: temporadas con actividades gratuitas y colecciones cosméticas opcionales de pago, sin presión temporal para completar niveles. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-017 | D: plataforma propietaria con SDK, documentación, herramientas y componentes seleccionados Open Source; licencias individuales pendientes. El repositorio principal sigue privado. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-018 | Las 12 medidas de propiedad intelectual enumeradas están aprobadas; términos contractuales pendientes de revisión. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-019 | D: capa de pagos modular con proveedores autorizados, conciliación, adaptación regional y separación de compras y retiros. | Comercial | R | Anexo 10A / puerta independiente |
| BIZ-020 | D: videojuego internacional, expansión comercial y financiera progresiva según jurisdicción. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-021 | Las 17 categorías de costes operativos enumeradas están aprobadas. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-022 | Los 20 indicadores comerciales enumerados están aprobados. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-023 | D: financiación propia, reinversión, patrocinios, colaboraciones y financiación externa previamente evaluada; priorizar independencia de TFLives. | Comercial | V | Criterio del capítulo + futuro issue |
| BIZ-024 | Las 18 medidas de monetización ética enumeradas están aprobadas mediante aprobación general de recomendaciones restantes. | Comercial | A | acceptance.md + especificación de módulo |
| BIZ-025 | D: continuidad y cierre responsable, preservación de datos cuando sea posible, comunicación anticipada, atención de obligaciones legítimas y protección de reservas comprometidas; aprobado mediante ratificación general. | Comercial | V | Criterio del capítulo + futuro issue |

## 18 — Desarrollo y lanzamiento

Fuente: [18-desarrollo-y-lanzamiento.md](../product/18-desarrollo-y-lanzamiento.md), blob `d79c19e32411e04484fb95eeeadf5a88a93931b5`.

| ID | Decisión registrada | Módulo | Alcance candidato | Validación |
|---|---|---|---|---|
| DEV-001 | D: fundamentos sólidos, prototipos de validación y versiones incrementales funcionales, integradas y pulidas. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-002 | D: primera ciudad pequeña funcional con sede de TFL Studio, ciudadanos, viviendas y herramientas profesionales básicas. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-003 | Las 21 funcionalidades iniciales de videojuego enumeradas son objetivo de la primera Alpha jugable, mediante hitos internos. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-004 | Las 17 funcionalidades iniciales de TFL Studio enumeradas son objetivo de la primera Alpha, con uso interno previo a apertura pública. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-005 | D: dirección artística y escena representativa de alta calidad primero; ampliar contenido según estándares. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-006 | Fases 0–7 aprobadas; retiros con proceso de activación independiente. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-007 | D modificado explícitamente: versionado por año (ej. 26.1, 26.5), canales de desarrollo y nombres temáticos para grandes actualizaciones, en lugar de SemVer como esquema comercial. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-008 | 11 entornos aprobados; introducción progresiva según necesidad y aislamiento efectivo. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-009 | D: ramas cortas por tarea, Pull Requests, controles automatizados y protección de main. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-010 | 18 reglas de trabajo con agentes aprobadas. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-011 | 16 criterios de finalización aprobados. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-012 | D: transparencia mediante devlogs, novedades, pruebas privadas, encuestas y participación progresiva; código propietario e información sensible privados. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-013 | 13 categorías de testers aprobadas. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-014 | D: separar entornos experimentales y persistentes; migraciones cuando viables, reinicios excepcionales previamente anunciados. Ningún saldo de prueba adquiere derechos de canje. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-015 | 10 reconocimientos fundacionales aprobados, exclusivamente simbólicos y cosméticos, sin ventaja económica ni acceso privilegiado a retiros. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-016 | 17 secciones del sitio oficial aprobadas. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-017 | D: apertura progresiva por capacidad, estabilidad, regiones y servicios, lista de espera temporal si procede. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-018 | D: canje real independiente, sujeto a todas las condiciones económicas, técnicas, jurídicas y operativas; no depende de una versión. | Desarrollo | R | Anexo 10A / puerta independiente |
| DEV-019 | D: priorizar dependencias, seguridad, impacto, costes, complejidad y valor estratégico. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-020 | 21 entregables documentales previos a implementación aprobados. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-021 | D: autonomía técnica amplia de agentes para investigar, implementar, probar y corregir dentro de límites de producto, seguridad, financiación y producción. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-022 | 16 actividades de mantenimiento aprobadas. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-023 | Requisito adicional: preparar el repositorio y definir al máximo los sistemas antes de comenzar implementación; equipo de tres o más personas usando distintas IAs y herramientas de vibe coding. | Desarrollo | A | acceptance.md + especificación de módulo |
| DEV-024 | Requisito adicional: definir procedimiento común para agentes y humanos que permita trabajo paralelo eficiente sin colisiones, duplicaciones ni decisiones incompatibles. | Desarrollo | A | acceptance.md + especificación de módulo |

## Anexo 10A
[Canje TFC y sostenibilidad](../product/10a-canje-tfc-y-sostenibilidad.md), blob `b9bfb0782cef47278e9192b2164b1900c34cf0de`. Clasificación R: reserva íntegra, elegibilidad, segregación, conciliación, adulto verificado, aprobación independiente y revisión legal. No activo en Alpha.

Total de IDs extraídos: 337. Duplicados: ninguno detectado. La extracción no demuestra cobertura de implementación ni exhaustividad de criterios por subcapacidad. Si el capítulo cambia, actualizar esta matriz mediante revisión.
