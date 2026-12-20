# P006 · Persistencia PostgreSQL local

**Estado:** implementación candidata, exclusivamente local/experimental. No activa cuentas, autorización, datos reales, economía, pagos, canje ni despliegue. Fuente: roadmap P006, contracts.md, architecture.md y security-economy.md.

## ADR-005 / ADR-010 candidatos

- PostgreSQL (ensayo nativo 18.7), Drizzle ORM 0.45.4 y node-postgres 8.23.1. Drizzle Kit 0.31.11 genera SQL y snapshots, solo desarrollo. PGlite 0.6.3 (motor PostgreSQL WASM) solo en pruebas. Licencias declaradas por paquetes: Drizzle ORM/PGlite Apache-2.0, pg y Drizzle Kit MIT. No se incorpora servidor embebido nativo como dependencia del proyecto.
- Alternativas: ORM voluminoso, SQL sin tipos, NoSQL. Drizzle conserva SQL revisable y tipos, PostgreSQL ofrece restricciones y transacciones; el ensayo no es prueba de escalabilidad ni auditoría completa.
- Esquema `tflcity`: accounts, organizations, memberships, departments, department_memberships, outbox. IDs UUID opacos permanentes; revisiones entre 0 y MAX_SAFE_INTEGER (no son dinero); timestamps timestamptz. Account pending/edad unknown por defecto, no provee acceso ni verifica edad. Roles/sesiones/recuperación corresponden P009–P010, modelos más completos por módulo.
- Aislamiento relacional: las referencias de departamento y colaborador usan claves compuestas organization_id + ID. Unicidad de membresía, a lo sumo un departamento principal por organización/cuenta, conservación de cuenta ciudadana al revocar, restricción explícita de borrado referenciado. **No equivale a autorización de lectura, RLS ni revocación efectiva**: P010 debe validar sesión, recurso, tenant y estado; P022 concreta roles, invitaciones y departamentos.
- Outbox: metadatos versionados y scope (prohíbe eventos profesionales conocidos con scope world); payload JSON objeto únicamente. No publica eventos; antes de productores reales se debe validar payload con su contrato y permisos, definir consumidores, reintentos, deduplicación y conciliación. Transactional insert/rollback probado.
- No se crean wallets, ledger, saldos, inventario ni tablas/endpoint de canje. P015/P016 definen sus invariantes específicas. No se crean credenciales de cuenta ni tokens persistidos aquí.
- Red local: solo TCP loopback literal 127.0.0.1 o ::1, base tflcity_dev/tflcity_test, puerto explícito, usuario/password explícitos, sin parámetros URL o fallback. Pool acotado, timeout de conexión/consulta/lock, cierre explícito. No usar configuración local en staging/producción. Nunca mostrar URL/password ni detalles crudos del driver. Compose usa enlace loopback y volumen independiente, no publica PostgreSQL en red externa.
- Migraciones: esquema separado `tflcity_migrations.history`; SQL versionado y generado, journal cronológico y hash SHA-256 de cada migración aplicada verificado antes y después. Advisory lock de sesión dedicado; si otro migrador está activo, detener. Drizzle aplica SQL y registro en transacción. No editar SQL aplicado, usar nueva migración forward-only. No usar `drizzle-kit push`, reset ni scripts destructivos. Restauro respaldos y PITR quedan para P029; prueba de reapertura no es backup/restore.
- Dependencias nuevas exactas y lockfile reproducible. pnpm resuelve peers opcionales de Vite con esbuild/tsx introducidos por herramientas de desarrollo, sin cambiar versiones directas de apps: smoke de web/API cubre regresión básica. Drizzle Kit arrastra subdependencias @esbuild-kit marcadas deprecadas; se usan solo como CLI de desarrollo. Revisar actualización en hito de mantenimiento y auditar antes de integración.
- Reversión: no exponer la rama, dejar migraciones de desarrollo intactas y volver al código P005 si se requiere. Nunca borrar ni revertir historia de una DB con datos; usar migración correctiva revisada.

## Desarrollo local

Desde la raíz del repositorio, sigue `infra/postgres/README.md` para levantar el servicio local (Docker no se necesita para la suite automática). No se conectan bases remotas.

- `pnpm --filter @tflcity/database db:generate --name=descripcion`: generar migración offline y revisar SQL + snapshot + journal; usar solo después de cambios de esquema autorizados.
- `pnpm --filter @tflcity/database db:migrate`: requiere TFLCITY_DATABASE_URL apuntando a tflcity_dev local; ejecuta/verifica historial sin reset.
- `pnpm check`: ejecuta chequeo Drizzle de snapshots y pruebas reales contra PGlite en temporal privado, con fixtures sintéticos, restricciones, transacciones, persistencia tras cierre/apertura, sin credenciales ni contenedores.
- `pnpm --filter @tflcity/database db:test:postgres`: prueba opt-in del driver y servidor PostgreSQL nativo (ver infra); exige TFLCITY_TEST_DATABASE_URL y una base tflcity_test nueva y vacía. Verifica lock de migraciones, hash alterado en fixture aislado/restaurado, unicidad concurrente, FK tenant, rollback y reconexión TCP. Rechaza base no vacía; no borra sus datos. Descartar solo el entorno de prueba creado específicamente para esta ejecución.

Los módulos del backend pueden importar `@tflcity/database` (dist generado por Turbo), pero aún no hay consumidor de producción. Nunca importar en el navegador. Los fixtures viven en test/ y no forman parte de las exportaciones ni migraciones.
