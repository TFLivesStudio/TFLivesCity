# Auditoría de coherencia y decisiones abiertas

Estado: revisión documental inicial, no certificación de requisitos exhaustiva. Se recuperaron los 18 capítulos y 10A de main; la matriz traceability.md conserva sus 337 IDs y blobs de referencia. No se revisó código de producción ni se ejecutaron benchmarks. El HTML original es antecedente, no fuente normativa; no se asume reutilización de recursos.

## Conciliaciones verificables
| ID | Fuentes | Interpretación operativa |
|---|---|---|
| AUD-01 | ECO-003, BIZ-005 | TFC única moneda oficial. Puntos de evento/progreso no son monedas comerciales oficiales. Recursos privados como medio de intercambio; unidades respaldadas son diseño pendiente. |
| AUD-02 | ECO-024, 10A, SEC-014, DEV-018 | Convertibilidad solo para ganancias elegibles, prefinanciadas y personales. Alpha exclusivamente virtual. Ningún parámetro ilustrativo aprobado. |
| AUD-03 | AVT-005/014, BIZ-004/024 | Cosméticos obtenidos jugando pueden intercambiarse según reglas; los comprados con USD no deben abrir vía de canje ni ventaja económica. Proponer vinculación a cuenta para compras reales; requiere definición de catálogo. |
| AUD-04 | USR-008, SEC-007 | Edad 16+; visitantes no autenticados no acceden a interacción social hasta control de edad. Canje adultos verificados 18+. Revisar acceso de menores a trabajo real por jurisdicción. |
| AUD-05 | VIS-002/005, ORG-010/013, PRD-018 | Ciudadano independiente, productividad sin navegación o necesidades lúdicas; recompensas profesionales opcionales no sustituyen salario. |
| AUD-06 | SOC-002, PRD-014, TEC-015 | Sin vídeo privado recreativo aprobado; vídeo profesional futuro. Chat de Alpha textual. |
| AUD-07 | WLD-012, TEC-009 | Mundo único lógico con regiones físicas e interiores; no fragmentar economía ni identidad. |
| AUD-08 | GAME-003, WLD-002, ART-002 | Cámara 4 orientaciones, sin rotación libre como requisito; motor candidato sujeto a benchmark. |
| AUD-09 | ORG-002, ART-011 | Sede lujosa; Nori cubito slime azul, variantes por rol; no robot humanoide. |
| AUD-10 | DEV-003/004, ECO-022, HOU-002 | Alpha incluye núcleo jugable y profesional. Kit completo de incorporación y todas las categorías de cada sistema no se presumen simultáneos; parcela gratuita sí, resto planificar por capacidad. |
| AUD-11 | DEV-007 | YY.N público; normalización YY.N.0 para paquetes; ejemplos 1.0 de plan anterior sustituidos por primera versión estable. |
| AUD-12 | SEC-020, TEC-013 | Restauración granular nunca revierte retiros ni duplica recursos; conciliación y asientos compensatorios. |
| AUD-13 | AI-012/020, SEC-002/014 | Nori asesora; ninguna IA modifica derechos de retiro, permisos o sanciones graves por sí sola. |
| AUD-14 | TEC-026, PRD-019 | API y extensibilidad confirmadas; cada integración debe validar permisos, compatibilidad y coste. |
| AUD-15 | PRO-010, DEV-014 | Temporadas no reinician progreso persistente; reinicios excepcionales de entornos experimentales anunciados, sin canje retroactivo. |

## Registro de decisiones pendientes
| ID | Decisión | Responsable por rol (no asignado) | Bloquea |
|---|---|---|---|
| OPEN-01 | Owner humano, integrador, responsables, revisores reales y protección main | Producto | Inicio de código |
| OPEN-02 | Versiones exactas y licencias de dependencias; comparar motor y red con benchmark | Arquitectura | Consolidación de stack, no diseño documental |
| OPEN-03 | Coordenadas, dimensiones, densidad, escala Teffi, formatos, presupuesto de render | Mundo/Arte | Escena de referencia y mundo final |
| OPEN-04 | Flujos de edad, recuperación, privacidad adolescente, moderación, retención | Seguridad/Producto | Alpha con usuarios reales |
| OPEN-05 | Límites de construcción, catálogo, precios, cantidades iniciales, asignación parcelaria | Gameplay/Economía | Alpha persistente |
| OPEN-06 | Matriz real de roles, permisos y titularidad de organización | Seguridad/Productividad | Datos profesionales reales |
| OPEN-07 | GitHub OAuth/App, capacidades permitidas, datos y contrato de integración | Productividad | Integración externa |
| OPEN-08 | Presupuesto, capacidad, proveedor y región de infraestructura | Operación/Producto | Despliegue Alpha |
| OPEN-09 | Entidad, jurisdicciones, términos, proveedores, tasas, reserva, controles de pago | Producto/Legal/Finanzas | Solo comercial/canje |
| OPEN-10 | Definición de recursos privados como moneda: respaldo y liquidación | Economía | Monedas privadas avanzadas, no comercio básico |
| OPEN-11 | Aceptación visual de Teffis, Nori, sede, UI y recursos licenciados | Arte/Producto | Art Bible final |
| OPEN-12 | Pruebas de instrucciones con cada agente y controles reales de GitHub | Integración | Inicio de código |

Conservar requisitos posteriores en backlog; no borrar los capítulos originales. Los parámetros candidatos de este paquete requieren revisión antes de consolidar ADR. La política change-control prevalece; ninguna conciliación autoriza eliminación funcional. Fuente legal no revalidada en esta auditoría; no activar dinero real.
