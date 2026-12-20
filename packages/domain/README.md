# P005 · Contratos compartidos v1

Estado: candidato ejecutable en rama de desarrollo, **no API publicada ni ADR aceptado**. Fuente: `docs/preproduction/contracts.md`, `architecture.md`, `security-economy.md`. No es una nueva decisión de producto.

## ADR-011 (candidato) — núcleo puro y contrato versionado

- REST durable: prefijo `/api/v1`, 17 rutas candidatas tipadas, códigos de error estables y texto seguro fijo, identificador de solicitud opaco. `routes` describe intención; no registra handlers. La salud de P004 sigue independiente en `/api/health`.
- IDs opacos, marcas nominales TypeScript por agregado, revisión no negativa segura, fechas UTC canónicas. Los parsers validan formato, **no** existencia, propiedad, sesión o permiso.
- Mutaciones durables sensibles: clave de idempotencia y revisión cuando corresponda. La clave se valida sintácticamente; almacenar actor/operación/clave/hash y respuesta atómicamente corresponde a P006 y módulos de negocio. La revisión se comprueba contra el estado persistido; nunca confiar en el valor enviado por el cliente. Cursor opaco de hasta 512 caracteres, límite candidato 1–100 (default 25). El servidor debe firmar/vincular cursor y contexto.
- TFC: decimal entero no negativo serializado como string con límite representable por bigint SQL firmado, sin flotantes ni conversión a number. Es solo formato; P015 decide límites de negocio y ejecuta journal, partidas dobles, reservas y transacciones. No genera TFC ni canje.
- Eventos: metadatos versionados y scope de organización explícito; miembros y tareas exigen organización. Validar audiencia y payload específico del módulo antes de cualquier outbox real; no pasar datos privados en estos metadatos.
- Datos de entrada desconocidos: validar propiedades exactas, tipos, tamaños y valores; códigos de validación no reflejan valor recibido ni nombre de campo desconocido. Limitar cuerpo HTTP antes de parsear. La validación del contrato no sustituye autorización, CSRF, rate limit, control de sesión ni transacción.
- Versionado: esquema y protocolo independientes de CalVer. Los parsers v1 rechazan campos desconocidos y versión incompatible; ampliar mensajes requiere negociación/versión y pruebas consumidor-proveedor, no añadir campos a ciegas a clientes v1. Las rutas y campos de dominio concretos seguirán ADRs/contratos por módulo.
- Alternativas: repetir DTOs en cada app (deriva), RPC dependiente de framework (acoplamiento), JSON Schema/OpenAPI generado (útil cuando existan rutas reales). Se elige una fuente TS pura más validación runtime inicial; OpenAPI fiel a handlers y schemas reales se añadirá con cada módulo, no se publica una API ficticia.
- Dependencias: `domain` no tiene dependencias runtime; `game-protocol` solo depende de `domain`. Ambos ESM, browser-safe, sin React/Nest/Colyseus/ORM/Node runtime. Tests AST y de manifiestos comprueban imports y dependencias de ambos paquetes. Sin nuevas dependencias externas; se reutilizan TypeScript y Node test del stack existente.
- Reversión: PR apilado de paquetes nuevos, sin migraciones ni consumidores productivos. No requiere rollback de datos. Revisión independiente antes de integrar, sin declaración de aceptación automática.

## Uso

Desde workspace: `pnpm check`. Los paquetes publican localmente JS + declaraciones en `dist`; Turbo construye la dependencia antes del typecheck/test del protocolo. Para importar desde otro workspace, declarar dependencia explícita `workspace:*` y construir via Turbo. No importar archivos internos.

Ejemplos de prueba: `parseTfcAmount('9007199254740993')`, `makeError('FORBIDDEN','req-1')`, `parsePageRequest({limit:25})`. Una entrada inválida arroja ContractError con código y ruta controlada; traducir a INVALID_INPUT en el adaptador, nunca enviar el stack.

No se implementan aún handlers REST, DTOs completos específicos de cada módulo, autenticación, permisos efectivos, base de datos, economía, juego, IA o pagos. Las rutas candidatas se concretarán al implementar sus servicios.
