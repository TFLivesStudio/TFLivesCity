# 05 — Avatares y Teffis

Fecha: 2026-12-10. Estado: decisiones principales acordadas; mascotas pendientes de confirmación y detalles de implementación pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| AVT-001 | Estilo propio que combina pixel art clásico (A) con modelos 3D de estética pixel art (D), coherente con la perspectiva isométrica híbrida del capítulo 03. No se ha decidido qué componentes se renderizan en 2D o 3D. |
| AVT-002 | Proporciones estilizadas de aproximadamente 3–4 cabezas de altura (B), con personalización física. |
| AVT-003 | Las 18 opciones de personalización física están aprobadas. |
| AVT-004 | Las 19 categorías de vestimenta modular están aprobadas. |
| AVT-005 | Obtención de cosméticos (F): tiendas oficiales, fabricación mediante profesiones y materiales, compraventa entre ciudadanos, recompensas por misiones/eventos/logros y diseños de la comunidad. |
| AVT-006 | Editor de cosméticos (E): elección de diseños, recoloración, personalización con plantillas y creación de diseños originales para mercado comunitario, con validación técnica y moderación previa a publicación. |
| AVT-007 | Las 20 categorías de animaciones y expresiones están aprobadas. |
| AVT-008 | Inventario híbrido (D): espacios, categorías y almacenamiento adicional en viviendas, negocios y vehículos. |
| AVT-009 | Conjuntos de vestimenta (D): guardado manual y reglas automáticas configurables por el usuario. |
| AVT-010 | Vestimenta y equipamiento (E): cosméticos y efectos ambientales, profesionales, de protección, combate y exploración; apariencia separada del equipamiento funcional. |
| AVT-011 | Las 15 categorías de información del perfil ciudadano están aprobadas. Los controles específicos de visibilidad y privacidad quedan por definir. La afiliación profesional es opcional. |
| AVT-013 | Un Teffi principal por cuenta con múltiples apariencias guardadas (C); identidad y progresión persistentes. |
| AVT-014 | Cosméticos comunes, diferentes rarezas, exclusivos de eventos/temporadas/logros y coleccionables de edición limitada intercambiables (E). |

## Personalización física (18)

Color de piel; forma del rostro; color de ojos; forma de ojos; cejas; nariz; boca; peinados; color del cabello; barba y bigote; altura; complexión corporal; pecas y marcas faciales; maquillaje; tatuajes; piercings; cicatrices; prótesis y accesorios de accesibilidad.

## Vestimenta (19)

Camisetas y camisas; pantalones; faldas; vestidos; chaquetas y abrigos; calzado; calcetines; sombreros y gorras; gafas; bufandas; guantes; joyas; mochilas; accesorios de espalda; accesorios de cintura; accesorios de mano; uniformes profesionales; disfraces completos; equipamiento especializado.

## Animaciones y expresiones (20)

Caminar y correr; saltar; sentarse y levantarse; tumbarse y dormir; bailar; saludar; aplaudir; reír; llorar; mostrar enfado; mostrar sorpresa; comer y beber; utilizar herramientas; transportar objetos; animaciones de combate; expresiones faciales; animaciones específicas por profesión; animaciones de espera e inactividad; gestos sociales entre personajes; emotes personalizables.

## Perfil ciudadano (15)

Nombre visible y avatar; biografía personal; nivel general; profesiones destacadas; logros y títulos; fecha de incorporación; lista de amigos; galería de fotografías; colecciones; viviendas visitables; negocios propios; clan o comunidad; estado de actividad; afiliación profesional opcional; insignias especiales.

## AVT-012 — Mascotas y compañeros (pendiente)

La respuesta a la pregunta 5.12 repite literalmente la selección del perfil público de 5.11; no constituye una selección válida del catálogo de mascotas. No se presume su aprobación completa. El capítulo 04 ya aprobó la interacción con animales y mascotas.

Propuesta pendiente de confirmar (12 categorías): mascotas domésticas; animales exóticos; criaturas fantásticas; robots compañeros; personalización de mascotas; adopción y crianza; entrenamiento; necesidades y cuidados; habilidades especiales; compañeros de exploración; mascotas que acompañan al jugador; espacios y accesorios para mascotas.

## Propuestas de diseño pendientes de validación

- Diseñar una silueta Teffi original y coherente en todas las direcciones de cámara. Mantener una rejilla visual, materiales pixelados y proporciones consistentes; realizar pruebas de legibilidad a diferentes escalas antes de fijar una técnica de render.
- Utilizar un sistema modular de apariencia, prendas, capas y puntos de anclaje, con reglas de compatibilidad y alternativas accesibles. Separar identidad permanente, apariencia, equipamiento e inventario.
- Definir plantillas y validaciones de contenido comunitario (formatos, dimensiones, coste de render, derechos de autor, contenido inapropiado y suplantación de uniformes); el contenido publicado debe tener revisión y mecanismos de reporte/retirada.
- Los uniformes o cosméticos no conceden permisos profesionales, policiales ni administrativos.
- Ofrecer controles de visibilidad por campo y opciones de bloqueo; privacidad reforzada por defecto para 16–17 años. No publicar datos laborales privados, ubicación precisa del usuario real, correo, edad exacta ni saldo económico por defecto.
- Separar colecciones cosméticas del inventario de recursos de trabajo; evitar que la personalización visual conceda ventajas funcionales involuntarias.
- Definir rarezas sin asumir una taxonomía concreta, cajas de pago aleatorias ni convertibilidad monetaria real. Reglas de intercambio, protección de usuarios jóvenes y sostenibilidad en capítulos 10, 15 y 17.

## Pendientes

- Confirmar el catálogo de mascotas y compañeros.
- Dirección artística, resolución de texturas, proporciones exactas, representación 2D/3D, rigging y presupuesto de rendimiento (capítulos 14 y 16).
- Límites de altura/complexión, compatibilidad de prendas, colisiones, editor de diseños y emotes, accesibilidad y animaciones de interacción consensuada.
- Límites y reglas de inventario, equipamiento, almacenamiento, conjuntos automáticos, rarezas, comercio y recompensas.
- Visibilidad de perfiles, moderación de fotos y diseños, seguridad de contenidos generados por usuarios y controles especiales para menores.
- Prioridades de entrega: la aprobación de estas funcionalidades no implica disponibilidad en la primera versión.

## Criterios orientativos de aceptación

- El jugador puede personalizar su Teffi ampliamente conservando identidad, propiedades y progresión.
- La vestimenta modular y sus animaciones son coherentes desde los ángulos aprobados.
- Cambiar la apariencia no concede permisos ni modifica automáticamente las estadísticas del equipamiento.
- El mercado de cosméticos comunitarios valida los diseños antes de publicar.
- El perfil ciudadano permite proteger información personal y no expone datos profesionales privados.

Siguiente capítulo: 06 — Organización empresarial.
