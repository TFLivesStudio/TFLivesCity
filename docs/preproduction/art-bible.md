# Art Bible inicial — guía candidata

Estado: dirección aprobada en ART y AVT; esta guía define hipótesis de producción, no diseños finales ni recursos creados. Aprobar escena y siluetas antes de fabricar catálogo masivo. Inspiración de referencias aprobadas sin copiar assets.

## Lenguaje visual
Mundo 2.5D/3D pixelado, proporciones coherentes, materiales pixel art y luz moderna. Evitar mezcla de texturas borrosas, voxel genérico, brillo excesivo y detalles sin escala. Propuesta de prueba: unidad de suelo 1 m lógico, textura de referencia 32 texels por unidad, comparar 16/32/64; ortográfica isométrica aproximada y 4 orientaciones, zoom continuo, ocultación de paredes en interiores; las cifras son candidatas, fijar tras benchmark y legibilidad móvil. Rejilla modular, pivotes en suelo, dimensiones declaradas y colisión independiente del modelo visual. Filtrado y mipmaps probar para reducir shimmering sin perder pixelado. No imponer pixel art a textos de lectura.

## Teffis y Nori
Teffi: 3–4 cabezas de altura, silueta humana estilizada, articulaciones legibles, modularidad de pelo, cara, ropa, accesorios y colores; base y animación compartidas; colisión constante dentro de límites; outfit no altera permisos. Prueba 4 vistas, caminar/idle/sentar, distintas pieles/cabellos/complexiones y ropa sin clipping. Aprobar representación 2D/3D tras comparación.
Nori: cubito tipo slime, ojos y boca tiernos, azul general, naranja/verde y otros por rol. Silueta y rostro reconocibles; manifestaciones por contexto, no robot humanoide. Propuesta de variantes: azul ciudadanía, verde orientación natural, naranja trabajo; roles exactos y colores por aprobar. Etiqueta/icono además de color; sin privilegios por apariencia. Animaciones suaves de squash/stretch, parpadeo y expresión, con alternativa movimiento reducido.

## Paleta y luz
Paleta regional propuesta de ensayo: residencial verde salvia #82976C, piedra cálida #C7B99E, madera #936A4F; institucional obsidiana #23354A, piedra clara #D8E0E5, acento azul #4589FF; cielo amanecer #E6B5A4, día #A7CDE3, ocaso #D79A75, noche #243651. No paleta oficial; revisar contraste y consistencia. TFL Studio debe destacar por calidad de materiales, acceso principal monumental, iluminación cálida, vegetación y detalle; no lujo basado solo en oro/brillos. Sede expandible, recepción Nori, zonas públicas y oficinas privadas.
Ciclo continuo con reloj servidor, interpolación de luz ambiental/solar/lunar y sombras, nubes, vegetación y agua coherentes. Sin saltos abruptos; animaciones sutiles y desactivables. Bloom, reflejos, niebla y sombras ajustables. No usar calidad gráfica para revelar información oculta.

## Sistema de diseño de interfaces
Fundamentos comunes: espaciado candidato 4/8 px, tipografía sans legible, pixel para acentos, escala tipográfica 12/14/16/20/24/32, componentes con focus visible, contraste y estados hover/pressed/disabled/loading/error/empty. Objetivo accesibilidad WCAG 2.2 AA sujeto a verificación, teclado, etiquetas, reducción movimiento y alto contraste. Variante juego HUD discreto, paneles contextual/inventario/construcción/mapa/teléfono; variante profesional limpia con navegación lateral, tablas y Kanban; mismas primitivas/tokens y permisos. Responsive con reflujo, controles táctiles, safe areas, sin hover obligatorio. Temas claro/oscuro/OLED/pixel, acentos y preferencias independientes. Fuentes, tokens y valores finales pendientes.

## Pipeline y audio
Cada asset: identificador, autor/licencia y procedencia, categoría, versión, escala/pivote, bounds/colisión, LOD, texturas y presupuesto, animaciones; glTF/GLB candidato, atlas/compression tras prueba. Validar dimensiones, polígonos, texturas, malware, clipping y licencias. UGC no entra sin moderación. Audio: música original/licenciada, ambiente por región y hora, pasos por superficie, controles separados de música/efectos/voz, equivalentes visuales, micrófono voluntario. Evitar picos sonoros y destellos.

## Escena de referencia (brief, no render)
Plaza pequeña con fuente, vía y árbol, fachada lujosa de TFL Studio y recepción accesible, vivienda modular, puertas/muebles, dos Teffis y Nori, movimiento y zoom, ciclo completo de luz, variante móvil y PC. Comparar motores con mismos assets, cámara, condiciones y escena; medir frametime, memoria, tiempos de carga, estabilidad y aspecto. Entregables posteriores: model sheet Teffi/Nori, paleta final, capturas día/noche, kit modular, catálogo inicial, UI tokens, licencias, informe de benchmark. Revisión humana artística antes de declarar Art Bible final.
