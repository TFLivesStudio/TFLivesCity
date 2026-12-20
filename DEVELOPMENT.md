# TFLCity — ejecutar el proyecto

La rama de P004 contiene la base real ejecutable del proyecto. No es una Alpha ni un juego completo: el frontend es una pantalla de desarrollo y la API ofrece un endpoint de salud HTTP real.

## Inicio rápido

Instala Node.js 24.24.0 (consulta `.node-version`) y activa Corepack. Desde la raíz:

```sh
corepack enable
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

- Web: http://127.0.0.1:5173
- API: http://127.0.0.1:3001/api/health

La web comprueba el endpoint a través del proxy de Vite. Ambos servidores escuchan en loopback por defecto. No necesitas una base de datos, cuentas ni secretos. Para cerrar, Ctrl+C.

`pnpm check` ejecuta formato, lint, tipos, tests, build y un smoke test que levanta la compilación web y la API en puertos locales separados, verifica el recurso JS real y la conexión web-API, y detiene ambos procesos. CI ejecuta la misma secuencia sin despliegue ni credenciales.

## Estructura inicial

- `apps/web`: React 19 + Vite, exclusivamente entrada de desarrollo.
- `apps/api`: NestJS + Fastify, salud de servicio real.
- `packages/config`: configuración estricta de TypeScript.
- `scripts/smoke.mjs`: prueba integrada sobre procesos reales.
- `pnpm-lock.yaml`: resolución reproducible de dependencias.

Stack inicial alineado con la arquitectura candidata: pnpm y Turborepo, TypeScript, React/Vite, Nest/Fastify. El resto de los módulos se creará al implementar su tarea: no hay servicios de autenticación, economía, mundo, red multijugador ni persistencia simulados. Las versiones directas están fijadas en package.json y las transitivas en el lockfile. No se ejecutan scripts de instalación de dependencias en la instalación base.

No compartir secretos, no force-push y no desplegar esta base como producto. Consulta `docs/preproduction/roadmap-backlog.md` para el siguiente hito.
