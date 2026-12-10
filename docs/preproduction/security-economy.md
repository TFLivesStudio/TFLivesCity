# Seguridad, amenazas y libro mayor — diseño inicial

Estado: especificación candidata de Alpha y condiciones futuras; no auditoría de seguridad ejecutada. Requisitos SEC, ECO, BIZ, AI, TEC y anexo 10A.

## Fronteras de confianza
Navegador y archivos/inputs no confiables; TLS → gateway/API → autorización por recurso y tenant → dominio y DB. World-server valida acciones y autoridad de región. Workers e IA usan identidades de servicio distintas, mínimo privilegio. Proveedores externos solo con scopes y datos mínimos; webhook firmado, replay protegido. Storage privado, archivos en cuarentena; KYC futuro separado del juego, proveedor autorizado, referencias mínimas. Redes privadas para DB/Redis, acceso administrativo con MFA y registro. Logs sin secretos ni PII innecesaria.

| Amenaza | Control | Prueba de aceptación |
|---|---|---|
| Suplantación / robo de sesión | MFA privilegiada, passkeys, rotación, revocación, rate limiting, recuperación segura | sesión revocada rechazada, vinculación no secuestra cuenta |
| IDOR / cruce de organizaciones | verificar tenant y relación en cada acceso, FK compuesta, RLS defensa adicional, cachés scoped | usuario A no lee docs/archivos/IA de B con ID válido |
| Trampa del cliente / replay | reglas autoritativas, secuencias, límites, idempotencia | teleport, saldo inventado y comandos repetidos rechazados |
| Doble gasto / carreras | bloqueos/aislamiento DB, restricciones, transacciones balanceadas | dos compras sobre mismo saldo no crean saldo negativo |
| Duplicación por recuperación | journal, asientos compensatorios, inventario y ledger reconciliados | restaurar parcela no crea objetos o dinero |
| Abuso social / menores | edad proporcional, privacidad reforzada, restricciones de contacto adulto-menor, bloqueo/reporte | adulto desconocido no contacta menor por texto/gestos/invites; bloqueo efectivo |
| Archivos maliciosos / UGC | tamaño, MIME real, validación, sandbox, cuarentena, publicación aprobada | archivo rechazado no se sirve |
| Prompt injection / abuso de agentes | separar datos de instrucciones, tools allowlist, scope, autorización humana, presupuestos | documento no altera permisos ni ejecuta pagos |
| Compromiso de integración | secretos separados, OAuth mínimo, revocación, firmas e idempotencia | credencial revocada no puede consultar recursos |
| DDoS / agotamiento | cuotas, backpressure, degradación, CDN compatible, límites por servicio | mundo y datos conservados al saturar IA |
| Abuso de administrador / agente de código | separación de funciones, auditoría, revisión y rulesets | cambio no autorizado no se integra; probar por cliente |
| Fraude de canje futuro | reserva íntegra, KYC, 18+, doble aprobación, conciliación, revisión legal | piloto bloqueado mientras falte una condición |

## Matriz inicial de capacidades
Visitante: explorar áreas públicas limitadas, no chat ni acciones durables sin controles. Ciudadano: su Teffi, inventario y parcela, visitar/editar según derecho, comercio consentido, chat permitido. Colaborador: únicamente tenant e invitación vigentes; permisos por proyecto/recurso, no por ubicación física. Responsable: capacidades delegadas del módulo/organización. Gobierno virtual: funciones de juego autorizadas, sin datos profesionales/finanzas reales. Moderación: casos/evidencias mínimos con auditoría, no tesorería. Admin técnico: infraestructura por función, no acceso general a contenido. Finanzas reales futuras: operadores separados y doble revisión, no disponible. Owner: acceso elevado justificado, no bypass cotidiano. Deny por defecto y revocación efectiva en HTTP, WS, documentos, storage, cachés, búsquedas y herramientas. Matriz detallada por acción debe revisarse antes de datos reales.

## Ledger de TFC
Usar importes enteros en unidad mínima definida por catálogo (propuesta: TFC entero en Alpha); PostgreSQL bigint o numeric exacto con límite de magnitud, nunca JS number para valores fuera de rango seguro; serializar como decimal string. Cuentas contables: wallets de ciudadanos/negocios, tesorería virtual y cuentas de contrapartida de emisión/destrucción. Movimientos append-only; correcciones mediante reversión compensatoria enlazada. Toda transacción: id, tipo, actor, idempotency key+hash, timestamp, referencia de dominio, motivo y entradas firmadas. Para una moneda, suma de entradas = 0; emisión/transacciones explícitas de cuenta de sistema; solo función autorizada crea unidades. Ejemplo: emisión 100 TFC: cuenta emisión -100, wallet +100; transferencia 30: origen -30, destino +30. Cuentas de usuario no negativas; cuenta contrapartida sistema no representa saldo gastable. Total circulante reconciliado contra emisión menos destrucción. Saldos derivados/materializados en misma transacción, nunca editables directamente.

Operación: validar sesión/permiso → empezar transacción → bloquear agregados en orden estable o aislamiento serializable con reintento acotado → comprobar versión, saldo, reservas, límites y recursos → insertar journal/entradas, actualizar saldos y contenedores, outbox y respuesta idempotente → commit → publicar evento. Fallo rollback integral. Restricciones y validación transaccional de sumas, no depender solo de check de aplicación. No hacer llamada externa irreversible dentro de transacción. Reconciliación programada compara entradas, saldos, reservas, inventario, emisión/destrucción; discrepancia bloquea nuevas operaciones afectadas y abre incidente; no corregir silenciosamente.

Comercio: oferta pendiente con cantidades exactas, expiración y reserva; aceptar en una sola transacción después de validar ambas partes, restricciones de edad/abuso, saldos y propiedad. Cancelación y expiración liberan una vez; trade completado no se cancela como pendiente. Recursos como medio de pago privados: futuro trueque atómico y unidades respaldadas si se validan; no emisión arbitraria ni creación de canje. Kit inicial idempotente y presupuestado; precios y cantidades pendientes, no inventar balance.

## Canje futuro, cerrado por defecto
Alpha: saldo elegible = 0, sin endpoint real, sin credenciales de proveedor, ningún fixture adquiere derechos retroactivos. Anexo 10A sigue normativo. Lotes futuros con valor USD comprometido previamente, provenance, saldo disponible y reserva; elegible <= TFC disponible; gasto reduce elegibilidad según regla publicada y no la transfiere. Diferenciar obligación real de saldo TFC; reservar fondos líquidos 100% obligaciones + colchón. Estados futuros requested→reserved→reviewed→submitted→settled; failed confirmado desbloquea; unknown requiere conciliación, no retry ciego. Doble aprobación, adultos verificados, proveedor aceptado y asesoría jurisdiccional; no IA con capacidad de emisión o pago. No tasa ni mínimo aprobado.

## Incidentes y privacidad
Registro de auditoría con actor, scope, motivo, before/after minimizado, requestId y timestamp; acceso restringido, retención por definir. Incidente: contener alcance, preservar evidencia, revocar secretos, suspender operaciones específicas, comunicar, reconciliar y recuperar; no usar reset destructivo. Backups externos cifrados, restauración en aislado; no volver a emitir obligaciones liquidadas. Reporte y apelación humana; no vigilancia indiscriminada. Política de edad, retención, consentimiento y jurisdicción pendiente de revisión antes de usuarios reales.
