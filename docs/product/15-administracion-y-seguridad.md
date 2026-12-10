# 15 — Administración y seguridad

Fecha: 2026-12-10. Estado: 24/24 apartados confirmados. Implementación, pruebas, políticas operativas y revisión jurídica pendientes.

## Decisiones confirmadas

| ID | Decisión |
|---|---|
| SEC-001 | D: administración centralizada, modular, auditable y delegable; TFLives conserva autoridad final. |
| SEC-002 | D: separación estricta de administración de plataforma, gobierno virtual y administración organizacional. |
| SEC-003 | 18 roles administrativos aprobados. |
| SEC-004 | D: permisos granulares mediante roles, atributos, relaciones, recursos, condiciones, delegaciones temporales y auditoría. |
| SEC-005 | 20 funciones del panel administrativo aprobadas. |
| SEC-006 | 16 medidas de seguridad de cuentas aprobadas; autenticación reforzada obligatoria para administradores y retiros. |
| SEC-007 | 15 medidas de protección de menores aprobadas; acceso 16+, retiros únicamente adultos verificados de 18+. Las salvaguardas obligatorias no son desactivables por preferencias ordinarias. |
| SEC-008 | D: moderación híbrida preventiva, reactiva y contextual con revisión humana y apelaciones. |
| SEC-009 | 18 herramientas de moderación aprobadas. |
| SEC-010 | D: sanciones configurables, proporcionales, contextuales, auditables y apelables. |
| SEC-011 | 15 funciones de policía y justicia ficticia aprobadas. |
| SEC-012 | 18 medidas anticheat aprobadas. Servidor autoritativo; cliente no confiable. |
| SEC-013 | D: política configurable contra abuso de multicuentas, bots y fraude, con controles adicionales para recompensas y canje. No sancionar únicamente por compartir IP. |
| SEC-014 | 20 medidas financieras aprobadas. Aplicar anexo 10A, separación de funciones y doble aprobación para operaciones críticas. |
| SEC-015 | 17 medidas de privacidad aprobadas. |
| SEC-016 | D: aislamiento integral por organización de datos, archivos, búsquedas, agentes, integraciones, credenciales y auditoría. |
| SEC-017 | 18 capacidades de auditoría aprobadas. |
| SEC-018 | 18 controles de contenido comunitario aprobados. |
| SEC-019 | 20 controles de infraestructura aprobados. |
| SEC-020 | D: recuperación integral, copias versionadas, restauración granular, replicación cuando corresponda y pruebas periódicas; 15 capacidades de respaldo aprobadas. |
| SEC-021 | 16 funciones de soporte aprobadas. |
| SEC-022 | 16 herramientas de emergencia aprobadas. |
| SEC-023 | 12 mecanismos de transparencia aprobados. |
| SEC-024 | 16 requisitos de políticas y cumplimiento aprobados; revisión jurídica previa a servicios regulados. |

## Roles administrativos (18)
Owner de plataforma; administrador general; administrador técnico; administrador de seguridad; administrador del mundo; administrador de contenido; administrador económico virtual; operador de tesorería real; auditor financiero; administrador de organizaciones; moderador sénior; moderador; responsable de protección de menores; agente de soporte; investigador de incidentes; tester autorizado; administrador de inteligencia artificial; roles administrativos personalizados.

## Panel administrativo (20)
Gestión de cuentas; gestión de roles y permisos; gestión del mundo; gestión de regiones; gestión de propiedades; gestión de NPCs; gestión de objetos y recursos; gestión económica virtual; gestión de retiros autorizados; gestión de organizaciones; moderación y reportes; gestión de eventos; gestión de contenido comunitario; administración de IA; gestión de integraciones; monitorización de infraestructura; auditoría y registros; configuración global; gestión de versiones; herramientas de emergencia.

## Seguridad de cuentas (16)
Verificación de correo electrónico; autenticación de dos factores; códigos de recuperación; gestión de sesiones activas; cerrar sesiones remotamente; historial de accesos; notificaciones de nuevos inicios de sesión; detección de accesos sospechosos; protección contra fuerza bruta; protección contra credenciales comprometidas; recuperación segura de cuentas; confirmación adicional para operaciones sensibles; revocación de dispositivos; autenticación reforzada para administradores; autenticación reforzada para retiros de dinero real; passkeys.

## Protección de menores (15)
Edad mínima de acceso de 16 años; retiros reales exclusivamente para mayores de 18 años; privacidad reforzada por defecto; restricciones de mensajes de adultos desconocidos; restricciones de relaciones románticas virtuales entre adultos y menores; protección contra solicitudes de información personal; control de invitaciones y seguimiento; restricciones de contenido según edad; protección contra explotación económica; moderación especializada; verificación de edad proporcional al riesgo; restricciones de exposición en clasificaciones públicas; herramientas accesibles de denuncia; revisión humana de incidentes graves; prohibición de monetización manipulativa dirigida a menores.

## Moderación (18)
Reportes de ciudadanos; reportes de mensajes; reportes de voz; reportes de imágenes y vídeos; reportes de construcciones; reportes de cosméticos; reportes de comunidades; reportes de negocios; sistema de casos e investigaciones; priorización de incidentes; asignación de casos a moderadores; consulta autorizada de evidencias; historial de sanciones; detección de evasión de sanciones; protección contra reportes abusivos; notas internas protegidas; apelaciones; estadísticas de moderación.

## Justicia virtual (15)
Policías jugadores autorizados; policías NPC autónomos; patrullaje virtual; registro de delitos ficticios; investigaciones dentro del juego; sistemas de alerta; detenciones virtuales; multas virtuales; cárceles virtuales; restitución de bienes virtuales; tribunales virtuales; mecanismos de revisión; rehabilitación y reintegración; protección contra abuso policial; historial de actuaciones gubernamentales.

## Anticheat (18)
Validación de movimiento en servidor; validación de colisiones; validación de inventarios; validación de acciones de combate; validación de construcción; validación de permisos territoriales; validación de recompensas; prevención de duplicación de objetos; prevención de duplicación monetaria; detección de automatizaciones abusivas; detección de modificaciones maliciosas del cliente; detección de comportamientos imposibles; límites de velocidad de operaciones; protección contra manipulación de paquetes; análisis de anomalías; revisión humana de falsos positivos; auditoría de acciones sospechosas; pruebas periódicas de seguridad.

## Seguridad financiera (20)
Libro mayor económico auditable; separación de tesorería real y banco virtual; registro de emisión monetaria; registro de eliminación monetaria; transacciones atómicas; prevención de doble gasto; conciliación financiera; verificación de identidad para retiros; verificación de titularidad del método de cobro; control de ganancias elegibles; control de reservas disponibles; límites financieros configurables; detección de fraude económico; detección de operaciones coordinadas; doble aprobación para operaciones críticas; separación de funciones financieras; suspensión preventiva de nuevas emisiones elegibles; interruptor de emergencia para pagos; revisión de pagos fallidos; auditoría independiente cuando corresponda.

## Privacidad (17)
Minimización de datos personales; consentimientos configurables; política de privacidad transparente; consulta de datos personales; corrección de datos personales; exportación de datos; solicitud de eliminación de cuenta; políticas de retención; separación de datos profesionales y recreativos; cifrado de información sensible; control de acceso a datos personales; registro de accesos administrativos; protección de documentos de identidad; gestión de incidentes de privacidad; revocación de consentimientos; restricción de exposición de información personal; configuración granular de visibilidad.

## Auditoría (18)
Historial de accesos administrativos; cambios de permisos; cambios de configuración; modificaciones económicas; modificaciones territoriales; cambios de inventario administrativo; sanciones y apelaciones; accesos a información sensible; acciones de agentes de IA; acciones mediante API; acciones mediante integraciones; identificación del responsable de cada operación; fecha y contexto de cada acción; valores anteriores y posteriores cuando corresponda; exportación de auditorías; protección contra alteración de registros; políticas de retención; alertas de operaciones críticas.

## Seguridad de contenido (18)
Moderación de cosméticos; moderación de mobiliario; moderación de diseños arquitectónicos; moderación de publicaciones sociales; moderación de fotografías y vídeos; validación de archivos importados; análisis de archivos potencialmente peligrosos; validación de formatos; límites de resolución y tamaño; límites de complejidad geométrica; protección de derechos de autor; detección de contenido inapropiado; protección contra suplantación; sistema de denuncias de contenido; retirada de recursos publicados; apelaciones de creadores; registro de procedencia de recursos; control de contenido generado mediante IA.

## Infraestructura (20)
Protección contra ataques DDoS; rate limiting; cifrado de comunicaciones; segmentación de redes; gestión segura de secretos; rotación de credenciales; aislamiento de servicios; privilegios mínimos; actualizaciones de seguridad; análisis de dependencias; detección de vulnerabilidades; protección de bases de datos; protección de almacenamiento; entornos de desarrollo separados; entornos de pruebas separados; monitorización de seguridad; pruebas de penetración autorizadas; protección de APIs y WebSockets; políticas de acceso a servidores; plan de respuesta a incidentes.

## Respaldos (15)
Copias automáticas de bases de datos; copias del mundo virtual; copias de propiedades; copias de inventarios; copias de documentos profesionales; copias de configuraciones; copias de registros económicos; almacenamiento externo de respaldos; cifrado de respaldos; políticas de retención; restauración puntual; restauración por ciudadano o propiedad cuando sea segura; restauración por organización; pruebas periódicas de recuperación; plan de continuidad operativa.

## Soporte (16)
Centro de ayuda; base de conocimiento pública; tickets de soporte; categorías de incidencias; asignación a equipos especializados; prioridades de atención; historial de conversaciones de soporte; archivos adjuntos; asistencia inicial mediante Nori; escalamiento a agentes humanos; seguimiento del estado del ticket; soporte económico especializado; soporte de recuperación de cuentas; soporte para organizaciones; reportes de errores; evaluación voluntaria de atención.

## Emergencias (16)
Modo mantenimiento global; modo mantenimiento por región; modo mantenimiento por servicio; desactivar temporalmente el comercio; desactivar temporalmente nuevos retiros; suspender emisión de moneda; suspender integraciones externas; desactivar agentes de inteligencia artificial; revocar sesiones comprometidas; aislar servicios afectados; desactivar funcionalidades mediante feature flags; limitar nuevas conexiones; congelar operaciones específicas bajo revisión; restaurar configuraciones anteriores; publicar avisos oficiales de incidentes; activar procedimientos de recuperación.

## Transparencia (12)
Página pública de estado de servicios; historial de incidentes; avisos de mantenimiento; notas de actualización; normas públicas de convivencia; políticas económicas virtuales; estadísticas económicas agregadas; información del programa de retiros; publicación de cambios gubernamentales; informes agregados de moderación; canal oficial de reporte de vulnerabilidades; comunicación transparente de incidentes relevantes.

## Políticas y cumplimiento (16)
Términos de servicio; política de privacidad; normas comunitarias; política de contenido generado por usuarios; política de propiedad intelectual; política de moderación y sanciones; política de protección de menores; política económica virtual; condiciones del programa de retiros; política de prevención de fraude; política de uso de inteligencia artificial; política de integraciones externas; políticas para organizaciones profesionales; política de retención de datos; evaluación jurídica por jurisdicción antes de habilitar servicios regulados; revisión periódica de políticas.

## Límites y propuestas de implementación
- Separar cuentas privilegiadas y acceso cotidiano; mínimo privilegio, denegación por defecto, autorización de servidor por recurso y ámbito, escalamiento temporal y revocación efectiva. El cargo virtual no concede acceso a administración real.
- MFA resistente a phishing para privilegios y retiros cuando sea viable; recuperación con garantías equivalentes; no revelar credenciales ni secretos en auditoría.
- Moderación humana de decisiones graves; evidencias limitadas al caso, acceso auditable y retención proporcionada; no vigilancia indiscriminada de voz o mensajes. Protección de adolescentes obligatoria; canales de denuncia y escalamiento humano.
- Anticheat mediante invariantes autoritativas, límites, validación e idempotencia; no exigir vigilancia invasiva del dispositivo ni sancionar automáticamente por IP compartida. Justicia ficticia no habilita acceso a datos privados o fondos reales.
- Tesorería real independiente, reserva completa de obligaciones elegibles, separación de funciones y doble aprobación. Si el equipo no permite controles independientes, los retiros reales siguen deshabilitados. Ninguna sanción confisca automáticamente obligaciones legítimas. Suspensión de pagos exige reconciliación y plan de resolución.
- Aislamiento multi-organización en cada capa, incluidas búsquedas y cachés; pruebas negativas de acceso cruzado. Evidencia y auditoría protegidas frente a alteración, con acceso y retención definidos.
- Restaurar mundo o propiedades no revierte pagos externos ni duplica inventarios. Libro mayor se corrige mediante asientos compensatorios trazables y conciliación. Respaldos externos cifrados y pruebas reales de restauración.
- Emergencias con acciones limitadas, justificación, registro, expiración cuando corresponda, aprobación y revisión posterior. No usar el interruptor de pagos para eludir obligaciones.
- Publicar estados e incidentes sin divulgar datos personales, secretos ni detalles que faciliten abusos. Políticas legales requieren revisión especializada; aprobación del producto no equivale a cumplimiento acreditado.

## Pendientes
Matriz de permisos; políticas de edad y moderación; plazos y apelaciones; modelo de amenazas; gestión de claves; controles de almacenamiento; RPO/RTO; procedimientos operativos, respuesta a incidentes y pruebas; jurisdicciones, proveedor de pagos y revisión legal; presupuesto, dotación humana y fases. Ningún control se considera implementado o probado.

Siguiente capítulo: 16 — Arquitectura técnica.
