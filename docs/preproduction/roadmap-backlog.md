# Roadmap, dependencias y backlog de ejecución

Estado: backlog candidato, no tareas de código asignadas ni autorizadas. IDs TFL-Pxxx internos no son números de GitHub. Antes de crear issue de implementación: revisar readiness, concretar criterios, dueño humano y reservas, convertir cada fila a issue acotado. No todos los hitos deben abrirse simultáneamente.

## Secuencia
F0 preparación → validación y bootstrap → Pre-Alpha (núcleo visual, identidad y movimiento) → Alpha privada (juego + TFL Studio) → Alpha ampliada (profesiones/empresas/comunidades/exploración) → Beta cerrada (profundidad, NPCs, productividad avanzada) → Beta pública (capacidad, moderación, validación comercial) → estable → expansiones. YY.N público por año/secuencia, YY.N.P corrección, sufijos de canal. Sin fecha prometida. Programa de canje independiente.

| ID | Prioridad | Tarea candidata y salida | Depende | Reserva principal |
|---|---|---|---|---|
| P001 | P0 | Revisar paquete documental, decisiones abiertas y readiness; aprobación humana | — | docs/preproduction |
| P002 | P0 | Confirmar identidades, integrador, owners, acceso, ruleset y CODEOWNERS reales | P001 | GitHub config |
| P003 | P0 | Ejercicios de agentes y coordinación; validar instrucciones y handoff | P001,P002 | docs/development |
| P004 | P0 | Bootstrap monorepo, lockfile, config TS, lint, CI inicial, scripts reproducibles | P001–003 + autorización | raíz/.github/workflows |
| P005 | P0 | Contratos v1, tipos compartidos, error envelope, boundaries y ADRs | P004 | packages/domain, game-protocol |
| P006 | P0 | Postgres/Drizzle, migraciones y entornos locales, seeds de prueba aislados | P005 | packages/database, infra |
| P007 | P1 | Comparativa motores con escena representativa, WebGPU/GL2 y móvil, informe ADR | P004, revisión arte | packages/game-engine, assets/reference |
| P008 | P1 | Tokens y primitivas UI, responsive, accesibilidad, temas básicos | P004, revisión arte | packages/ui |
| P009 | P0 | Identidad, sesión, edad, métodos acceso y recuperación verificados | P005,P006 | packages/authentication, API identity |
| P010 | P0 | Autorización de dominio, tenant, roles, revocación, auditoría | P009 | API authorization, domain policy |
| P011 | P1 | Catálogo Teffi, apariencia persistente y render 4 vistas | P007,P009,P005 | avatar module/assets/avatar |
| P012 | P0 | Networking candidato Colyseus: tickets, sesiones, snapshots, prueba concurrencia/handoff | P005,P009,P010 | apps/world-server |
| P013 | P1 | Ciudad/plaza/sede/vivienda de referencia, acceso interiores | P007,P012 | world content |
| P014 | P1 | Movimiento, cámara, navegación, interacción mobiliario | P011,P012,P013 | game-engine/world actions |
| P015 | P0 | Ledger TFC exacto, idempotencia y reconciliación, prueba de doble gasto | P006,P010 | packages/economy |
| P016 | P0 | Inventario y contenedores, catálogo y transacciones | P006,P010,P015 contrato | inventory module |
| P017 | P1 | Propiedad/parcela única gratuita inicial, elección libre/diseño básico, permisos y geometría | P006,P010,P013 | property module |
| P018 | P1 | Construcción libre y diseño básico inicial (HOU-002), decoración persistente, preview/revisión y materiales | P014,P016,P017 | building module + UI reservada |
| P019 | P1 | Comercio atómico TFC y objetos, expiración/cancelación | P015,P016,P010 | trade module |
| P020 | P0 | Chat, amigos, bloqueos, reportes y protecciones edad | P009,P010 | social module |
| P021 | P1 | NPCs básicos, Nori FAQ y ciclo día/noche | P013,P014,P010 | world NPC/environment |
| P022 | P0 | TFL Studio, invitaciones, departamentos, membresías, directorio | P009,P010 | organization module |
| P023 | P1 | Proyectos, tareas/subtareas, Kanban, evidencia y revisión | P022,P008 | work module |
| P024 | P0 | Documentos y adjuntos privados, versiones y cuarentena | P022,P006 | content module |
| P025 | P1 | Chat profesional y notificaciones | P020,P022,P023 | org communication |
| P026 | P1 | GitHub integración limitada y revocable, panel dirección con datos reales | P022,P023,P010 | integrations/dashboard |
| P027 | P1 | Nori profesional contextual con presupuesto/fallback | P022,P023,P024 | packages/ai |
| P028 | P1 | Interfaz profesional y modo inmersivo integrados, móvil | P008,P013,P023–027 | web professional |
| P029 | P0 | Pruebas cruzadas A-G/A-P, carga, seguridad, backups y restauración | P011–028 | tests/ + revisión transversal |
| P030 | P0 | Staging Alpha, revisión de políticas/edad, capacidad, soporte y autorización humana | P029 | infra/operación |
| P031 | P1 | Alpha privada invitaciones y feedback; no monetización | P030 | release autorizado |

## Paralelización
Una vez P004/P005 integrados, líneas de trabajo: fundamentos/identidad/datos; mundo/render/arte; UI/productividad. Economía y seguridad requieren dueño y revisión especializada; no asignar simultáneamente el mismo contrato o lockfile. Prototipos gráficos aislados no deben inventar API. Registrar paths concretos en issue y resolver dependencias antes de Claim. Integrador serializa cambios compartidos; cada PR revisado por otro humano. P029 no es primera vez que se prueba: cada tarea aporta tests desde su inicio.

## Primera tarea de código (después de autorización)
P004, exclusivamente scaffold reproducible: pnpm workspace y Turborepo, TypeScript estricto, apps/packages mínimos con límites y scripts verificados, lint/format/test/build, CI sin despliegue ni secretos, README de arranque. No implementar login, mundo, IA ni economía como mocks presentados terminados. Proponer versiones con licencias y compatibilidad antes de fijar. Aceptación: instalación limpia con lockfile, comandos ejecutados y CI revisada, sin funcionalidades simuladas ni archivos ajenos. Un PR, revisión independiente.

## Fuera de Alpha
Catálogos completos, producción/negocios complejos, bancos privados, préstamos, seguros, clanes/PvP, múltiples ciudades, red social avanzada, LiveKit, agentes de autonomía amplia, monetización real, mercado USD y canje. Mantener sus requisitos en matriz. La primera versión estable se define por calidad y alcance autorizado, no por implementar de golpe toda la visión.
