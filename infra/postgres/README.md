# PostgreSQL local de TFLCity (P006)

Solo desarrollo, sin datos reales. Docker Compose v2, imagen PostgreSQL 18.7 Bookworm, escucha en 127.0.0.1:55432; volumen dedicado. PostgreSQL 18 usa el volumen de /var/lib/postgresql. No usar en un VPS público; el usuario local es administrador del clúster de desarrollo. No desplegar ni abrir firewall.

## Iniciar DB local

Desde raíz, en PowerShell (Windows):

```powershell
$env:TFLCITY_LOCAL_DB_PASSWORD = node -e "console.log(require('node:crypto').randomBytes(24).toString('hex'))"
$env:TFLCITY_DATABASE_URL = "postgresql://tflcity_local:$env:TFLCITY_LOCAL_DB_PASSWORD@127.0.0.1:55432/tflcity_dev"
docker compose -f infra/postgres/compose.yaml up -d --wait
pnpm --filter @tflcity/database db:migrate
```

En Bash:

```bash
export TFLCITY_LOCAL_DB_PASSWORD="$(node -e "console.log(require('node:crypto').randomBytes(24).toString('hex'))")"
export TFLCITY_DATABASE_URL="postgresql://tflcity_local:$TFLCITY_LOCAL_DB_PASSWORD@127.0.0.1:55432/tflcity_dev"
docker compose -f infra/postgres/compose.yaml up -d --wait
pnpm --filter @tflcity/database db:migrate
```

**Generar la contraseña solo al inicializar un volumen nuevo.** Conservarla localmente en un gestor de secretos o variable privada, y reusar la misma cuando se retome el volumen. Cambiar POSTGRES_PASSWORD en Compose no cambia un clúster existente. No imprimir URL, no incluir secretos en commits ni pegar credenciales en issues.

Para detener conservando el volumen: `docker compose -f infra/postgres/compose.yaml stop`. No usar `down -v` ni eliminar volúmenes como solución a errores. La prueba de smoke HTTP general no necesita DB todavía.

## Suite nativa opcional independiente

La suite `db:test:postgres` realiza escrituras sintéticas, incluida una alteración temporal del hash de migración para comprobar rechazo; **solo** contra un servidor de pruebas desechable, con base nueva vacía `tflcity_test`, acceso loopback y credenciales propias. No usar el volumen local de desarrollo ni una DB de otro proyecto. Crear una instancia/volumen aislado (por ejemplo PostgreSQL 18.7), base tflcity_test y su usuario local; seleccionar otro puerto, definir TFLCITY_TEST_DATABASE_URL y ejecutar desde raíz:

```bash
pnpm --filter @tflcity/database db:test:postgres
```

El test exige una DB vacía y no ejecuta DROP, TRUNCATE o limpieza de servidores; al terminar, detener únicamente la instancia desechable. Las pruebas CI normales usan PostgreSQL WASM (PGlite) en carpeta temporal propia sin acceso a redes, no aseguran rendimiento/carga, backup/restore ni TLS remoto.
