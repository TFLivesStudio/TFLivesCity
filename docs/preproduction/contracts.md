# Modelo de datos y contratos iniciales

Estado: propuesta para revisión, no esquema SQL ejecutado ni API publicada. Campos aquí descritos son mínimos lógicos; ADRs fijan tipos exactos. Todas las referencias internas usan IDs opacos estables; timestamps UTC servidor; revisiones monotónicas por agregado; no usar nombres visibles como claves. No exponer IDs internos sensibles si no son necesarios. Todo dato profesional tiene tenant_id y autorización en servidor.

## Modelo relacional preliminar
| Agregado / tablas | Campos mínimos, restricciones |
|---|---|
| accounts / external_identities / sessions | account_id, status, age_band, verified_at, display_name, username_normalized UNIQUE; identidad externa UNIQUE(provider,subject); sesiones revocables, secretos en almacén apropiado |
| teffis / appearances | teffi_id, account_id UNIQUE, appearance_version, partes de catálogo y colores permitidos; equipo funcional separado |
| organizations / memberships / departments / invitations | org_id, account_id, role_id, state, version; UNIQUE(org_id,account_id); invite token hash, expiration, uso único; departamentos y roles pertenecen al mismo tenant |
| role_grants / policy_bindings | subject, resource, action, scope, condition, expiration, revision; denegación por defecto; no grants a partir de cosmético, rango o posición |
| regions / chunks / interiors / entity_positions | region_id, chunk coords, instance_id, authority_epoch, lease_until, entity_id, position, revision; UNIQUE entidad activa; referencias de región válidas |
| parcels / property_rights / build_objects / building_revisions | parcel_id, geometry, owner, zoning, version; permiso por acción, alcance y vigencia; objeto con asset_id, transform, revision; no solapamiento de parcela; propiedad e inventario atomizados |
| item_definitions / containers / stacks / inventory_events | catálogo versionado, unidades exactas no negativas, owner_scope, slot, quantity, reservation; identificador único para objetos singulares; historial de movimiento |
| wallets / ledger_transactions / ledger_entries / trade_offers | wallet_id, currency=TFC, transaction_id, command_id UNIQUE por actor/operación, status, amount exacto; entradas balanceadas; revisiones y reservas; ver security-economy.md |
| friendships / blocks / channels / messages / reports | par canónico de cuentas, status; block dirigido; channel scope e identidad tenant; message_id, author, safe content, timestamp; evidencias restringidas |
| projects / tasks / task_transitions / comments / evidence | org_id, project_id, parent_task_id opcional mismo proyecto, status, assignee, version; prohibir ciclos; revisiones y autor; evidencias con permisos |
| documents / document_versions / attachments | org_id, owner_scope, object_key generado, hash, MIME verificado, status quarantine/clean/rejected; edición con versión o CRDT autorizado; nunca confiar en ruta aportada por usuario |
| integration_installations / notifications | scope tenant, provider installation id, secret reference, permisos, revocation; notificación con dedup key y audiencia comprobada al leer |
| ai_config / ai_requests / audit_events / outbox | scope, allowed_tools, budget, actor, request_id, status, cost, timestamps, resultado minimizado; eventos outbox con id único, aggregate version y entrega idempotente |
| future_redemption (no Alpha operativo) | programa, cupo USD, lotes elegibles, reserva, estado, aprobación, idempotencia proveedor, conciliación; separado de TFC de prueba y sin integración real |

Consistencia: FK compuestas tenant+id para relaciones profesionales, controles en consultas y RLS cuando corresponda como defensa adicional. No usar solo filtros frontend. Migraciones forward-only revisadas; rollback de aplicación compatible, restauración probada; no reescribir migraciones aplicadas. Índices de acceso por tenant, región, estado y cursor, evaluar mediante EXPLAIN. No almacenar floats para cantidades financieras; JSON solo para metadatos versionados, no invariantes críticas.

## Contrato HTTP candidato
REST /api/v1, JSON validado en entrada y salida; sesión segura cookie HttpOnly/Secure/SameSite según flujo, protección CSRF para mutaciones y CORS restrictivo. Autenticación y autorización en cada operación. Idempotency-Key para mutaciones que gastan, emiten o crean recursos; misma clave y mismo hash devuelve resultado registrado, clave con payload distinto 409. If-Match/revision para edición concurrente, 409/412 con versión vigente. Cursor opaco paginado; límites y rate limiting por identidad, recurso y contexto. Errores: code, message seguro, requestId, detalles de campo no sensibles. 400 esquema, 401 autenticación, 403 autorización (404 si privacidad), 409 conflicto, 422 regla negocio, 429 límite, 503 indisponibilidad. No filtrar existencia de recursos privados.

| Operación candidata | Entrada esencial | Resultado / invariantes |
|---|---|---|
| POST /citizens/me/appearance | catálogo, revisión | apariencia validada; no cambia account ni permisos |
| POST /parcels/starter/claim | idempotency key | exactamente una parcela inicial por cuenta; colisión comprobada |
| POST /properties/{id}/build-commands | expectedRevision, assetId, transform, commandId | verificar derecho, geometría y materiales; commit único; rollback todo si falla |
| GET /inventory/me | cursor | solo contenedores autorizados, versión |
| POST /trades | destinatario, oferta/contraprestación | reservar según reglas; evitar duplicación |
| POST /trades/{id}/accept | revisión, clave | ambas partes autorizadas; inventario y TFC atómicos, no saldo negativo |
| POST /trades/{id}/cancel | revisión, clave | liberar reserva solo si pendiente, no revertir compra completada |
| POST /organizations/{id}/invitations | destinatario, role permitido | solo emisor autorizado; expira; no publicación abierta TFL Studio |
| POST /invitations/{token}/accept | sesión autenticada | uso único, verificar destinatario y edad/condiciones |
| POST /organizations/{id}/projects | nombre, scope | tenant vinculado por servidor |
| POST /organizations/{id}/tasks | projectId, parentId, fields | relaciones mismo tenant; validar estado/asignación |
| POST /tasks/{id}/transitions | estado, revisión, evidencia | transición válida y autorizada; auditoría |
| POST /attachments/upload-intent | tamaño, MIME, propósito | URL limitada; cuarentena; no acceso hasta validación |
| POST /social/friend-requests | targetId | respetar bloqueo, edad, privacidad y límites |
| POST /social/blocks | targetId | corte efectivo de contactos en todos los canales aplicables |
| POST /reports | objeto, categoría | reporte privado, evidencias acotadas |
| POST /ai/requests | contexto permitido, texto, requestId | presupuesto y permisos, respuesta o fallback; no mutación privilegiada |
Ninguna ruta de pagos reales operativa en Alpha. Rutas exactas y OpenAPI se aprueban en issue de contratos antes de que consumidores implementen.

## Protocolo multijugador candidato v1
Handshake: sesión de aplicación validada por API emite ticket de conexión corto, de uso único y ámbito región/interior, sin credenciales permanentes en URL. Servidor valida Origin y ticket; reconexión vuelve a autorizar. Envelope: protocolVersion, messageType, messageId, sequence, regionId, payload; servidor añade serverTick, epoch y ack cuando proceda. Tipos discriminados, límites de tamaño y frecuencia, rechazar versiones incompatibles de forma explícita.
- C→S InputMove: seq, intención normalizada o destino; nunca coordenada final, saldo o daño como autoridad. Servidor verifica velocidad, zona, colisión, timestamp razonable y rate limit.
- S→C Snapshot/Delta: baselineId, serverTick, epoch, entidades visibles autorizadas, posición/estado, ackSeq; excluir información privada y niebla no descubierta. Deltas no aplicables solicitan snapshot completo.
- C→S Interact: entityId, actionId, commandId; servidor verifica proximidad, permiso, estado y exclusión cuando aplique. Mutaciones durables se delegan a servicios transaccionales.
- S→C CommandResult: commandId, status, revision, errorCode; reintentos no duplican efectos.
- Transferencia: origen emite ticket de transferencia autorizado por coordinador, destino adquiere fencing epoch y confirma, origen deja de simular; caducidad, abort/recovery persistente; conexión nunca prueba propiedad.
- Chat: canal y texto limitados, servidor determina audiencia, aplica bloqueo y moderación; separar canales profesionales y recreativos. No voz por canal de simulación.
No transmitir secretos, datos de identidad, saldos ajenos ni contenido privado. Pruebas de paquetes malformados, replay, orden, pérdida, doble conexión y revocación.

## Eventos y compatibilidad
Outbox persistido en misma transacción de dominio; evento con eventId, schemaVersion, aggregateId/version, tenant scope, occurredAt y payload mínimo; consumidores guardan processed_event_id; reintentos acotados, DLQ y reconciliación. Eventos candidatos ParcelClaimed, InventoryMoved, TradeSettled, MembershipRevoked, TaskTransitioned, MessageReported. Evento no equivale a autorización para ejecutar otro cambio. Contratos versionados y cambios incompatibles con ADR, migración, pruebas consumidor/proveedor. No cambiar un contrato compartido sin coordinación.
