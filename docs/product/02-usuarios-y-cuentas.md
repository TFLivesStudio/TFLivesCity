# 02 — Usuarios y cuentas

Fecha: 2026-12-09. Estado: decisiones de producto acordadas; detalles técnicos y de seguridad pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| USR-001 | Los Teffis serán humanoides estilizados con identidad visual propia y personalización amplia (opción D). |
| USR-002 | Se aprueban las ocho categorías de usuario descritas abajo. Pueden coexistir en una misma persona; no constituyen necesariamente una jerarquía. |
| USR-003 | Una cuenta TFLCity con perfil ciudadano y perfil profesional separado cuando corresponda (opción B). |
| USR-004 | Métodos de acceso: correo electrónico y contraseña, Google, Discord, GitHub y passkeys. Microsoft y Apple no están aprobados en esta etapa. |
| USR-005 | Cada organización puede establecer sus propias políticas de incorporación. El sistema deberá contemplar invitaciones directas, solicitudes públicas y convocatorias/procesos de selección. |
| USR-006 | TFL Studio únicamente incorpora colaboradores mediante invitación directa. Las futuras organizaciones externas podrán habilitar los demás métodos según sus propias políticas. |
| USR-007 | El colaborador aparece en la ciudad al iniciar sesión (opción C), no obligatoriamente en la oficina ni en casa. La ubicación exacta y reglas de reaparición quedan abiertas. |
| USR-008 | Edad mínima para utilizar TFLCity: 16 años cumplidos. Las salvaguardas de privacidad y convivencia para usuarios de 16–17 años se definirán antes del lanzamiento. |
| USR-009 | Elementos modificables: nombre visible, nombre de usuario único, apariencia del personaje, correo electrónico, identidades externas vinculadas y nombre profesional independiente. |

## Categorías aprobadas

| Categoría | Función |
|---|---|
| Visitante | Explorar determinadas áreas sin registrarse; alcance por definir. |
| Ciudadano | Jugador registrado con acceso al videojuego. |
| Colaborador | Integrante de una organización real. |
| Responsable | Encargado de un equipo o departamento. |
| Empresario | Propietario de un negocio virtual. |
| Moderador | Encargado de convivencia y seguridad. |
| Gobierno | Administración del mundo virtual. |
| Owner | Administración integral de la plataforma. |

Un ciudadano puede ser a la vez colaborador y empresario. La condición de empresario virtual no implica una relación laboral real. Los permisos y límites concretos de cada categoría se definirán en los capítulos 6 y 15.

## Propuestas de diseño pendientes de validación técnica

- Identificador interno permanente independiente del nombre de usuario, proveedor de autenticación y nombre visible, para conservar propiedades, amistades y progreso tras cambios.
- Perfil ciudadano disponible para cuentas registradas; perfil profesional asociado a pertenencias verificadas a organizaciones, con información privada y permisos delimitados por organización.
- La revocación de una pertenencia profesional no debe eliminar la cuenta ciudadana ni sus bienes personales. Los datos laborales siguen las políticas de conservación de la organización.
- Vinculación/desvinculación de proveedores únicamente con verificación de titularidad y sin dejar al usuario sin un método de acceso o recuperación.
- Separar roles administrativos de cargos profesionales y de la economía virtual; no conceder acceso a información privada por tener poder dentro del juego.

## Cuestiones pendientes

- Unicidad, longitud, cambios y protección contra suplantación de nombres; identidad pública frente a datos privados.
- Flujo de registro, verificación de edad, consentimiento cuando proceda, recuperación, sesiones, MFA, passkeys y seguridad de cuentas.
- Límites de visitantes no autenticados, reglas para menores de 18 años, moderación, bloqueo, reportes y privacidad por defecto.
- Alcance del perfil profesional, pertenencia simultánea a organizaciones y administración de invitaciones.
- Procedimientos para desvinculación laboral, eliminación/exportación de cuentas y retención de datos.
- Punto de aparición preciso y comportamiento al reconectar.
- Diseño artístico, anatomía, cosméticos y personalización de Teffis (capítulo 5).

## Criterios de aceptación orientativos (propuestos)

- Un ciudadano puede jugar sin pertenecer a ninguna organización.
- Un colaborador utiliza una sola cuenta y dispone de perfiles diferenciados.
- TFL Studio no admite solicitudes públicas de ingreso; una futura organización puede habilitarlas sin alterar dicha política.
- Cambiar el nombre o proveedor vinculado no pierde el progreso ni concede permisos nuevos.
- Los mecanismos de acceso y seguridad se implementan con autorización real del servidor, no simulaciones locales.

Siguiente capítulo: 03 — Mundo virtual y gobernanza.
