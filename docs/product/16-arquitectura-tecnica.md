# 16 — Arquitectura técnica

Fecha: 2026-12-10. Estado: 26/27 apartados confirmados; TEC-026 pendiente de confirmación explícita. Arquitectura candidata aprobada, no implementación validada.

## Decisiones

| ID | Estado | Decisión |
|---|---|---|
| TEC-001 | Confirmado | E: Babylon.js candidato principal, sujeto a prototipo comparativo antes de consolidar motor. Comparar Three.js y otras alternativas relevantes con escenas representativas. |
| TEC-002 | Confirmado | D: WebGPU preferente con alternativa WebGL 2 y perfiles de calidad. |
| TEC-003 | Confirmado | D: TypeScript principal; Rust y Python especializados cuando exista necesidad medida; SQL y GLSL/WGSL donde corresponda. |
| TEC-004 | Confirmado | D: React + TypeScript y renderizado del mundo independiente del árbol React. Stack candidato: Vite, Tailwind CSS, Radix UI, Motion, Zustand, TanStack Query, TanStack Router, Babylon.js. |
| TEC-005 | Confirmado | D: monolito modular y procesos independientes para simulación, workers, comunicaciones e IA. |
| TEC-006 | Confirmado | D: NestJS con Fastify, Node.js; servicios especializados en otros lenguajes solo si las mediciones lo justifican. |
| TEC-007 | Confirmado | Arquitectura lógica general aprobada, refinable durante implementación. |
| TEC-008 | Confirmado | D: Colyseus candidato inicial de networking autoritativo, con protocolo y gestión territorial propios; validar concurrencia y transferencias. |
| TEC-009 | Confirmado | D: mundo lógico único, regiones, chunks e interiores independientes; simulación y carga según relevancia. |
| TEC-010 | Confirmado | D: simulación híbrida, frecuencias diferenciadas, eventos, interpolación y niveles de relevancia. |
| TEC-011 | Confirmado | D: PostgreSQL como fuente de verdad principal; Drizzle ORM y SQL explícito para operaciones críticas. |
| TEC-012 | Confirmado | D: almacenamiento especializado progresivo, Redis/Valkey para estado temporal y coordinación, almacenamiento de objetos S3, búsqueda de texto PostgreSQL, pgvector y PostGIS cuando se justifiquen, IndexedDB como caché local no autoritativa. |
| TEC-013 | Confirmado | D: libro mayor de partida doble, transacciones atómicas, procedencia, conciliación, reservas, auditoría y servicio especializado de canje. |
| TEC-014 | Confirmado | D: Better Auth candidato inicial sujeto a revisión de seguridad; identidad permanente y autorización de dominio propias. |
| TEC-015 | Confirmado | D: LiveKit/WebRTC, despliegue propio o gestionado según pruebas y costes; voz espacial y autorización propias; vídeo profesional, no vídeo privado recreativo. |
| TEC-016 | Confirmado | Tiptap, Yjs, Hocuspocus, Markdown y PostgreSQL para documentos colaborativos; CRDT no utilizado para saldos, inventarios ni permisos autoritativos. |
| TEC-017 | Confirmado | D: gateway IA propio multimodelo, permisos, presupuestos, herramientas y ejecución aislada. AI SDK, MCP, Ollama/llama.cpp para experimentación e inferencia local; vLLM candidato para GPU dedicada, pgvector y BullMQ cuando proceda. |
| TEC-018 | Confirmado | D: colas y workers, BullMQ con Redis compatible, eventos persistentes, reintentos e idempotencia; transactional outbox en PostgreSQL para eventos críticos. |
| TEC-019 | Confirmado | D: Ubuntu Server LTS, Docker Compose, Nginx, Cloudflare donde compatible, GitHub Actions y Ansible cuando proceda. VPS inicial aislada de producción Minecraft; respaldos externos. |
| TEC-020 | Confirmado | Escalabilidad progresiva aprobada: local, VPS dedicada, separación por demanda, distribución territorial, alta disponibilidad y multirregión cuando se justifiquen. |
| TEC-021 | Confirmado | D: monorepo modular, pnpm workspaces y Turborepo; contratos compartidos, límites de paquetes y capacidad de extracción posterior. |
| TEC-022 | Confirmado | 20 medidas de pruebas aprobadas. |
| TEC-023 | Confirmado | Observabilidad progresiva: OpenTelemetry, Prometheus, Grafana, Loki, Pino y Sentry o alternativa equivalente. |
| TEC-024 | Confirmado | 20 optimizaciones aprobadas; objetivos de rendimiento como hipótesis sujetas a pruebas. |
| TEC-025 | Confirmado | D: web principal, PWA cuando viable, aplicaciones futuras reutilizando cliente y SDK; evaluar Tauri y Capacitor u otras alternativas. |
| TEC-026 | Pendiente | APIs y extensibilidad: recomendación D, REST/OpenAPI, WebSockets, webhooks, MCP, SDK TypeScript y extensiones autorizadas, versionadas y con contratos compartidos. PRD-019 ya confirma la capacidad de API/SDK/extensiones a nivel de producto; la selección técnica específica sigue pendiente. |
| TEC-027 | Confirmado | 20 principios de desarrollo aprobados. La respuesta numerada 26 contiene explícitamente la selección completa de 16.27; no se interpreta como respuesta a TEC-026. |

## Arquitectura lógica aprobada

Clientes web recreativo, profesional y administrativo → gateway/API con identidad, sesiones y autorización → backend modular, simulación autoritativa territorial, workers y gateway IA. Comunicación multimedia mediante servicio separado. PostgreSQL persiste datos de dominio y contabilidad; Redis/Valkey mantiene estado temporal y coordinación; object storage conserva recursos y archivos. Observabilidad, auditoría, seguridad y respaldos transversales.

El backend será modular y no requiere una máquina por módulo. La simulación tendrá autoridad por región y un protocolo controlado de transferencia de entidades entre procesos, con prevención de autoridades simultáneas y recuperación tras fallos. El cliente interpola estados, nunca decide resultados económicos, permisos o recompensas. El gateway de IA no puede ejecutar pagos ni emitir derechos de canje autónomamente.

## Pruebas (20)

Pruebas unitarias con Vitest; pruebas de integración; pruebas de API; pruebas E2E con Playwright; pruebas visuales automatizadas; pruebas de navegadores y dispositivos móviles; pruebas de carga con k6; simulación de múltiples jugadores; pruebas de sincronización territorial; pruebas de concurrencia económica; pruebas de propiedades e invariantes; pruebas contra duplicación de moneda y recursos; pruebas de recuperación de respaldos; pruebas de permisos y aislamiento organizacional; análisis estático de código; análisis de dependencias y vulnerabilidades; pruebas de regresión de IA; pruebas de rendimiento gráfico; pruebas de accesibilidad; CI/CD con controles obligatorios.

## Optimización (20)

Instanciación de geometría; agrupación de objetos estáticos; atlas de texturas; texturas comprimidas compatibles; modelos glTF/GLB; carga progresiva de recursos; frustum culling; occlusion culling cuando resulte rentable; niveles de detalle; carga y descarga de chunks; reutilización de entidades; partículas optimizadas; compresión de mensajes de red cuando corresponda; sincronización diferencial; interpolación de movimiento; Web Workers para tareas adecuadas; presupuestos de renderizado por escena; caché de recursos locales; resolución dinámica; degradación gráfica controlada.

## Principios de desarrollo (20)

TypeScript estricto; arquitectura modular; separación de responsabilidades; servidor autoritativo; configuraciones versionadas; migraciones de base de datos versionadas; contratos de red explícitos; documentación de decisiones arquitectónicas (ADR); pruebas para funcionalidades críticas; revisión de código; feature flags; compatibilidad entre versiones cuando corresponda; dependencias con versiones controladas; gestión segura de secretos; prohibición de datos ficticios en producción; entornos reproducibles; validación antes de cada despliegue; mediciones antes de optimizar; recursos artísticos versionados; estándares de desarrollo para agentes de IA.

## Organización orientativa del repositorio

- apps/: web, admin, api, world-server, worker.
- packages/: game-engine, game-protocol, domain, database, authentication, economy, ai, ui, config, sdk.
- assets/: art, audio.
- infra/: docker, deploy, monitoring.
- tests/: integration, e2e, load, security.
- docs/: product, architecture, art-bible.

Estructura propuesta y refinable; no creada por este commit.

## Objetivos iniciales de rendimiento (no medidos)

PC moderno: 60 FPS o superiores; PC modesto: 30–60 FPS; móvil de gama media: 30 FPS estables; 90–120 FPS opcionales. Chrome, Edge, Firefox y Safari compatibles, con matriz de pruebas. Movimiento/combate: 20 actualizaciones por segundo como punto de partida; renderizado independiente, NPCs y simulación offline por relevancia y eventos. Definir escenas, hardware de referencia, percentiles de latencia y frametime, consumo de memoria, límites de concurrencia y presupuesto de red antes de certificar objetivos.

## Condiciones técnicas y riesgos

- Motor: comparar escena realista de ciudad, personajes, mobiliario, luces, clima, construcción y rotación en WebGPU/WebGL 2 y móviles. No afirmar superioridad sin mediciones. Revisar compatibilidad de materiales, filtrado pixelado y shaders.
- Networking: probar reconexión, entrega duplicada, orden de mensajes, transferencia territorial, pérdida de proceso, permisos y carga real. No confundir salas Colyseus con un MMO distribuido completo.
- Persistencia: restricciones y transacciones ACID, precisión exacta monetaria, idempotencia, concurrencia, conciliación y asientos compensatorios. Redis no es fuente de verdad económica; ningún derecho de canje sin cobertura USD. Separar datos y accesos por organización, con pruebas negativas y defensa en profundidad.
- Autenticación: validar correo/contraseña, Google, Discord, GitHub, passkeys, MFA, recuperación, vinculación segura, sesiones y revocación. No confiar ciegamente en biblioteca o proveedor. Revisar licencias, mantenimiento y versiones antes de adoptarlas.
- Multimedia: comprobar ICE, TURN, UDP, latencia, ancho de banda, autorización y consentimiento. Cloudflare HTTP no sustituye transporte UDP/WebRTC ni protege automáticamente todos los puertos.
- Workers: entrega al menos una vez cuando corresponda; outbox y consumidores idempotentes, reintentos acotados, colas de fallos, reconciliación.
- IA: medir inferencia, calidad, coste y privacidad; usar reglas deterministas sin LLM cuando sea suficiente. Aislar ejecución de agentes y secretos. El fallo de proveedor externo no debe detener el mundo ni la productividad básica.
- Infraestructura: capacidad por medición; separar entornos, respaldos cifrados fuera del nodo, restauración probada y observabilidad sin datos sensibles. Alta disponibilidad futura no es garantía inicial. No compartir producción Minecraft sin aislamiento y mediciones.
- Canje: permanece desactivado hasta superar controles de capítulos 10A y 15, revisión jurídica, financiación y pruebas independientes. La aprobación de arquitectura no habilita transferencias.
- Introducir componentes por necesidad, evitando instalar todo el stack en la primera versión.

## Referencias técnicas para validación

Documentación oficial: https://doc.babylonjs.com/ ; https://threejs.org/docs/ ; https://developer.playcanvas.com/ ; https://docs.godotengine.org/ ; https://pixijs.com/ ; https://docs.nestjs.com/techniques/performance ; https://docs.colyseus.io/ ; https://www.postgresql.org/docs/ ; https://www.better-auth.com/docs/ ; https://docs.livekit.io/ ; https://tiptap.dev/docs/ ; https://docs.yjs.dev/ ; https://ai-sdk.dev/docs/ ; https://docs.bullmq.io/ .

Estas referencias orientan las decisiones; no acreditan compatibilidad entre versiones ni pruebas ejecutadas.

## Pendientes

Confirmar TEC-026; ADRs, versiones y licencias concretas, prototipos comparativos, contratos de red, modelo de datos, pruebas de carga y seguridad, objetivos SLO/RPO/RTO, coste de infraestructura, dimensionamiento, Art Bible, y alcance de lanzamiento. No hay implementación ni benchmarks ejecutados en este capítulo.

Siguiente capítulo: 17 — Modelo de negocio.
