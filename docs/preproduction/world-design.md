# Especificación del mundo inicial

Estado: propuesta de diseño de Alpha basada en WLD, GAME, HOU, ORG, ART y DEV-003/004. Las cifras son hipótesis de prototipo, no balance aprobado.

## Plano funcional y zonas
Una región inicial conectada, con plaza cívica como punto de aparición, caminos, edificio TFL Studio, oficina gubernamental mínima, conjunto de parcelas residenciales y borde natural protegido con espacio de expansión. Interiores independientes mediante accesos autorizados. No construir ciudad completa ni todas las instituciones. Propuesta de ensayo: mapa de 128×128 unidades lógicas, chunks 16×16, parcela básica 8×8, límite inicial de piezas por parcela configurable; medir navegación, densidad, rendimiento y escala antes de fijar. No codificar tamaños como constantes irreversibles.

La sede tiene entrada pública y recepción con Nori; oficinas/departamentos autorizados y una sala de reuniones. La fachada debe destacar por lujo y detalle. El acceso profesional directo desde interfaz web no requiere entrar físicamente. Visitante: recorrido público acotado sin mutaciones; ciudadano: plaza, propiedad propia y zonas permitidas; colaborador: espacios profesionales según membresía. Teletransporte entre interior/exterior autorizado por servidor; el portal no es una frontera de seguridad por sí mismo.

## Recorridos de Alpha
- Onboarding: verificación de cuenta/edad → Teffi inicial → plaza → tutorial contextual repetible → reclamar parcela única y mobiliario según catálogo inicial aprobado → editar → persistir. Si no hay parcela disponible, informar y no prometer una inexistente. Cualquier nueva asignación usa clave idempotente.
- Cámara: seguimiento y pan, zoom, cuatro orientaciones como objetivo de diseño; vista de construcción y foto se priorizan según requisitos del hito. Controles teclado/clic y táctil; no exigir teclado físico para tareas esenciales. Movimiento libre/autopaseo con navegación y colisión autoritativa, interpolación cliente.
- Construcción: seleccionar pieza, preview de cuadrícula/rotación, verificar permiso, límites, geometría, colisión, material e inventario, confirmar y guardar revisión; rechazo no consume materiales. Mover/retirar pieza requiere misma autorización; devolución de recurso según política de balance, no duplicar. Edición simultánea rechaza revisión obsoleta y ofrece recarga.
- Mobiliario inicial candidato: silla, mesa, cama, lámpara, puerta y decoración; interacciones sentarse y abrir/cerrar/encender con validación de proximidad y exclusión. No declarar todos los 18 tipos de interacción implementados. NPCs deterministas con rutas, horarios y actividad básica; Nori identificado, ayuda contextual y fallback FAQ.
- Tiempo: reloj autoritativo y ciclo visual continuo, independiente de FPS; velocidad de día/noche y clima a elegir tras escena. No alterar permisos ni saldo al cambiar hora. Simular offline solo en sistemas aprobados y acotados.
- Social: chat de texto y amistad con bloqueo/reporte, audiencia/edad aplicadas en servidor; sin voz, vídeo privado recreativo, PvP, crimen, préstamos ni canje en Alpha.
- Comercio: interfaz de oferta y confirmación de ambas partes, cantidades visibles, expiración, resultado verificable; inventario y TFC persisten de forma atómica. Sin ofertas falsas de dinero real.

## Catálogo inicial y parámetros
Registrar assets versionados y licenciados con ids, dimensiones, colisiones, pivotes, texturas y coste. Proponer presupuesto de objetos, NPCs, parcelas, distancia de interés, límites de chat y saldo de inicio mediante benchmark/simulación. No decidir valor de TFC por referencia USD. Aprobación visual de la escena y prueba de recorrido en escritorio y móvil antes de ampliar mapa. Ver art-bible.md y acceptance.md.
