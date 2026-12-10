# Especificación maestra — alcance y reglas del producto

Estado: consolidación candidata de capítulos aprobados; los capítulos y anexo 10A prevalecen. Ver traceability.md para IDs, audit.md para conciliaciones, acceptance.md para criterios de Alpha.

## Visión y actores
TFLCity es un mundo social público y entorno profesional independiente para TFL Studio; expansión futura a organizaciones externas. Una cuenta permanente, un Teffi, perfil ciudadano y pertenencias profesionales independientes. Visitante limitado sin cuenta; ciudadano, colaborador, responsable, empresario, moderador, gobierno virtual y Owner no son una única jerarquía. Acceso 16+, retiros 18+ verificados en futuro. TFL Studio por invitación directa; usuarios no afiliados disfrutan juego. El producto es propietario, componentes públicos solo aprobados.

## Alpha privada: dos recorridos completos
Ciudadano: registro/edad/identidad → personalización → plaza central → desplazamiento y cámara → interacción con mueble → amistad/chat seguro → parcela gratuita idempotente → colocar/decorar con inventario real → comercio virtual → reconectar y conservar estado. NPCs básicos y Nori identificados como tales, ciclo día/noche continuo, ajustes gráficos y accesibilidad escritorio/móvil.
Colaborador: aceptar invitación → perfil profesional → acceder a sede y modo productividad → departamento/proyecto → crear tarea/subtarea y Kanban → adjunto/comentario/evidencia → revisión → notificación y panel → consultar GitHub autorizado y Nori profesional. Mismos datos y permisos desde ambos modos; sin caminar, hambre, rango lúdico o afiliación obligatoria para realizar trabajo.

## Sistemas y límites
- Mundo: núcleo gubernamental, plaza, sede de lujo, parcelas y naturaleza; exterior conectado, interiores independientes, propiedad autoritativa y expansión regional. No implementar 17 instituciones completas en Alpha.
- Gameplay: movimiento híbrido, cámara isométrica, construcción por cuadrícula, muebles interactivos; necesidades, combate, transporte y profesiones completas posteriores. Zonas seguras iniciales, sin PvP hasta reglas específicas.
- Teffis: silueta 3–4 cabezas, modularidad, apariencia separada de equipamiento, identidad persistente. Catálogo inicial acotado; editor UGC y mascotas avanzadas posteriores.
- Organización: 16 departamentos como plantilla de visión, no requieren 16 personas o plantas iniciales; cargos configurables, aislamiento y revocación. Organizaciones externas no disponibles inicialmente, pero modelo tenant-aware.
- Productividad: núcleo de proyectos/tareas/subtareas/Kanban/docs/adjuntos/revisión/chat/GitHub. Automatizaciones avanzadas, colaboración multimedia y CRDT ampliado según hitos; no prometer toda integración.
- Social: texto y amistades con bloqueo/reporte/privacidad desde Alpha; voz, redes, eventos y comunidades posteriores. Sin vídeo privado recreativo. Seguridad de menores bloqueante.
- Construcción: parcela inicial, piezas básicas, inventario, permisos y persistencia. Simulación completa de servicios, división de parcelas, turismo y coedición avanzada posteriores.
- Economía: TFC oficial virtual; libro mayor partida doble, inventarios, comercio atómico, emisión regulada, sin compras reales. Recursos como medio privado futuro; no alterar TFC. Canje separado y deshabilitado, no tasa prometida.
- Progresión y exploración: catálogo completo de capítulos 11/12 es visión posterior, no eliminarlo. Preparar identidad, eventos y expansión sin crear sistemas ficticios en Alpha.
- IA: Nori ciudadano y profesional con contextos separados, reglas/FAQ y herramientas acotadas; generativa solo si aprobada y financiada. NPCs deterministas, sin dependencia de LLM para mundo. Agentes complejos posteriores.
- Arte: pixel art híbrido 3D, Nori slime, Teffis estilizados, iluminación gradual y UI premium con modo profesional. Calidad escalable.
- Seguridad: servidor autoridad, MFA privilegiada, mínima autorización, roles separados, auditoría, respaldo y reporte; sin dinero real. Políticas 16–17 no desactivables.
- Negocio: gratuito en mecánicas fundamentales, no Pay to Win. Tienda, SaaS y marketplace futuros según viabilidad; Alpha sin cobros.
- Desarrollo: YY.N, fases por criterios, no fechas prometidas. Cada cambio con issue/PR, pruebas y revisión.

## No negociables
Invariantes: identidad no cambia al editar apariencia/nombre; revocar membresía no borra bienes; datos de otro tenant nunca aparecen en búsquedas/agentes; cliente no decide saldo, inventario, colisión o permiso; intercambio todo-o-nada; no pérdida silenciosa de construcción; no IA en autoridad financiera; ningún saldo de prueba canjeable; no sustitución salarial; no exposición de menores; no eliminación de requisito por prompt.

Los requisitos completos se conservan en traceability.md y capítulos; esta síntesis no reduce la visión. La lista Alpha exacta sigue DEV-003/004.
