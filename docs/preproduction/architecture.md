# Arquitectura técnica candidata y ADR iniciales

Estado: propuesta técnica detallada, no stack consolidado. TEC-001/008/014 requieren validación. No código autorizado.

## Límites de módulos y propiedad
| Módulo lógico | Propietario de datos y reglas | Consumidores |
|---|---|---|
| Identity | Account, external identity, session, age band | Todos, solo identificadores mínimos |
| Authorization | Membership, scoped role, policy, revocation | API, mundo, chat, archivos, IA |
| World | Region, chunk, interior, entity, authority epoch | Render, navegación, construcción |
| Avatar | Teffi, appearance, equipment reference | Mundo, perfil |
| Property | Parcel, rights, geometry, building revision | Mundo, economía |
| Inventory | Item definitions, quantities, containers, reservations | Construcción, mercado |
| Economy | TFC ledger, balances, issuance, trade, future eligibility | Mercado, gobierno, auditoría |
| Organization | Org, departments, invites, membership metadata | Productividad, acceso físico |
| Work | Project, task, transitions, evidence, comments | Web, Nori, integraciones |
| Content | Document metadata, file assets, visibility, moderation | Work, social, mundo |
| Social | Friendship, blocks, channel, message, report | Mundo, work (ámbitos separados) |
| AI | Agent config, budget, context refs, invocation audit | Nori, workers |
| Audit/Operations | Audit events, security incident, outbox, job status | Admin, observabilidad |
Propietarios humanos por asignar. Dependencias dirigidas: dominio puro y contratos sin imports de apps; identidad/autorización base → servicios de dominio → adaptadores API/world/worker → UI. El dominio no importa React, Colyseus ni ORM; adaptadores implementan puertos. Evitar dependencia circular economía/inventario mediante coordinador transaccional y misma base en Alpha. Los módulos no escriben tablas ajenas directamente salvo servicio transaccional expresamente documentado.

## Layout
apps/web (juego y productividad), admin, api (NestJS/Fastify), world-server (Colyseus candidato), worker. packages/domain, database (Drizzle + SQL), authentication, economy, game-protocol, game-engine, ui, ai, config, sdk. Separación interna por módulos, contratos versionados, boundaries verificadas en CI. No crear carpetas vacías como implementación. assets/art/audio; infra; tests; docs. pnpm workspace + Turborepo; versiones fijadas tras evaluación y lockfile único. No microservicios prematuros.

## Flujos
HTTP REST /api/v1 para operaciones durables; WebSocket para input y snapshots; servicios internos autorizados; WebRTC aparte futuro; objetos S3 privados con URL temporal; PostgreSQL transacciones y outbox. Redis/Valkey caché/presencia/cola compatible, nunca dinero. Workers al menos una vez e idempotentes. Tiptap/Yjs/Hocuspocus solo documentos; no CRDT en dinero, permisos o inventario. Gateway IA usa herramientas limitadas y revisión, presupuesto y fallback; nunca direct SQL o credenciales crudas.

## ADRs candidatos (aceptación formal por integrador pendiente)
| ADR | Decisión | Alternativas / criterio de validación |
|---|---|---|
| ADR-001 | Babylon.js candidato, WebGPU preferente y WebGL2 fallback | Three.js/PlayCanvas; mismo contenido y hardware, comparar frametime, memoria, carga, compatibilidad y esfuerzo |
| ADR-002 | React/Vite separado del loop gráfico | Svelte/Vue; medir re-render, no pasar frames por estado React |
| ADR-003 | Monolito modular Nest/Fastify + procesos mundo/worker | Microservicios; aislar dominio y escalar según carga |
| ADR-004 | Colyseus candidato, región con autoridad única | WebSockets propio/Nakama; reconexión, pérdida y handoff sin doble autoridad |
| ADR-005 | PostgreSQL ACID, exactitud monetaria y outbox | MariaDB/NoSQL; pruebas de concurrencia, restauración, aislamiento |
| ADR-006 | Better Auth candidato, autorización de dominio independiente | Keycloak/gestionado; verificar MFA/passkeys/social, revocación y edad |
| ADR-007 | Redis/Valkey y BullMQ compatible | Cola DB inicial; prueba fallos, duplicados, backpressure |
| ADR-008 | Tiptap/Yjs/Hocuspocus para documentos | Edición simple inicial; probar acceso revocado y convergencia |
| ADR-009 | IA SDK + gateway propio; reglas sin LLM | API única/local exclusivo; evaluar coste, privacidad, calidad |
| ADR-010 | Docker Compose aislado y backups externos | Kubernetes/gestionado; crecer por carga y capacidad |
| ADR-011 | API versionada y contrato compartido | RPC específico; clientes compatibles y errores explícitos |
| ADR-012 | CalVer YY.N público y SemVer normalizado | SemVer comercial; protocolo y schema independientes |
Cada ADR final requiere contexto, decisión, consecuencias, alternativas, versión/licencia, evidencias, revisor y estado. No convertir decisiones candidatas en benchmark ganado.

## Mundo distribuido
Región/instancia tiene propietario con lease y fencing epoch persistente; un proceso vencido no puede escribir. Chunks de interés, snapshots delta, secuencia y baseline; reconexión con snapshot completo si falta base. Transferencia: congelar origen, persistir estado y token único, adquirir autoridad destino, confirmar y retirar origen. Fallo deja entidad en estado recuperable; no dos autoridades. Interiores con permisos servidor; exterior continuo lógico. Tick candidato 20 Hz movimiento; interpolación cliente, NPC por relevancia, tareas offline por reloj servidor limitado. No garantizar escala hasta probar.

## Restricciones
Versiones reales de librerías, datos exactos, esquema migratorio, puertos, cuotas y SLAs se definen en tareas de fase 0 con evidencia. No producción ni pagos. Ver contracts.md, security-economy.md, verification.md.
