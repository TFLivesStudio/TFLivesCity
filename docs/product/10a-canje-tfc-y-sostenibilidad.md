# 10A — Canje de TFC y sostenibilidad

Fecha: 2026-12-10. Estado: modelo de diseño aprobado por el responsable del producto el 2026-12-10; NO habilitado, sin tasa prometida ni aprobación jurídica.

## Objetivo confirmado

Permitir que ciudadanos obtengan TFL Coins mediante actividades del juego y soliciten el retiro de ganancias elegibles en USD reales. Conservar la economía de juego gratuita, sin compra directa de TFC ni ventajas competitivas de pago. El alcance exacto, la tasa y los mínimos son decisiones delegadas aún no validadas. El diseño no presupone que todos los TFC en circulación sean canjeables.

## Diseño aprobado, sujeto a validación previa a la activación

- Un TFC universal para el comercio interno; distinguir en el libro mayor el saldo disponible para jugar y el importe elegible para canje, como atributos contables, no una segunda moneda comercial. El derecho de canje es personal, no libremente transferible. No puede duplicarse ni aparecer por transferencia ordinaria, préstamo, regalo, interés, subsidio, venta simulada, recompensa inicial, actividad ilícita o bot.
- Las actividades elegibles serán explícitamente anunciadas y prefinanciadas: encargos creativos, bienes y servicios de utilidad verificable, contratos de producción, contribuciones autorizadas y otras actividades de mérito que superen revisión. No toda venta entre jugadores genera elegibilidad: deberá corresponder a un programa financiado, con contraparte independiente, entrega comprobable y límites. El usuario puede gastar sus TFC normalmente; al gastar saldo elegible se reduce la capacidad de canje correspondiente, sin crear nuevos derechos al receptor. No sumar saldo canjeable al saldo total.
- Excluir apuestas, premios de azar, intereses y dividendos virtuales, crédito y ganancias ilícitas del canje; impedir esquemas de compraventa coordinada, cuentas alternativas, automatización abusiva, colusión y conversión de moneda regalada o de fondos externos. Las empresas, participaciones, bancos, seguros y préstamos virtuales no tendrán derecho directo a reservas USD ni constituirán productos financieros reales. No permitir comprar TFC ni derechos de retiro mediante dinero real.
- Tesorería real separada del banco central del juego: financiar con ingresos netos efectivamente cobrados y disponibles, aportes propios expresamente presupuestados u otras fuentes legítimas aprobadas. No depender del ingreso de nuevos jugadores. Excluir fondos necesarios para operación, impuestos, devoluciones y otras obligaciones. Reservar el 100% de obligaciones de canje comprometidas en USD, más colchón de comisiones y riesgos; conciliar contra fondos líquidos reales. Un saldo de tesorería TFC no constituye respaldo USD.
- Calcular cada cupo de nuevas ganancias elegibles a partir de fondos disponibles y obligaciones ya asumidas. Por ejemplo, capacidad adicional USD = máximo(0, reserva líquida − obligaciones pendientes/comprometidas − colchón). Emitir derechos elegibles solo si hay cobertura y retenerla hasta liquidación. No usar un límite de retiros para ocultar insuficiencia de fondos. Definir tasa prospectiva y comunicarla antes de cada programa; respetar los derechos ya comprometidos y no reducir retroactivamente su importe. No prometer tasa fija universal ni rentabilidad.
- Elegibilidad inicial propuesta: mayores de 18 años en países aprobados; identidad y titularidad de cuenta de cobro verificadas por proveedor autorizado, requisitos fiscales y de prevención de delitos financieros según jurisdicción, autenticación reforzada, revisión de procedencia y periodos antifraude. Ciudadanos de 16–17 pueden jugar con TFC no canjeables, sin presión para monetizar. No habilitar el canje para ellos hasta revisión específica.
- Solicitud → comprobar elegibilidad, tasa aplicable, mínimo, comisiones y límites → reservar TFC y USD de forma atómica → revisión de riesgo y aprobación → pago por proveedor → conciliación de resultado → consumir los TFC canjeados definitivamente o desbloquearlos ante fallo confirmado. Idempotencia, estados de pago inciertos, reconciliación y apelaciones; no reintentar ciegamente. No exponer datos KYC al mundo del juego. Separar operadores financieros de gobierno virtual.
- Límites de emisión elegible y retiro por persona/periodo, sin cambiar obligaciones adquiridas; controles de integridad, detección de anomalías y revisión humana. Parar nuevas asignaciones elegibles ante falta de cobertura o incidente, mantener obligaciones pendientes y procedimiento de contingencia. No confiscar indiscriminadamente saldos legítimos.
- El programa no equivale a empleo real, no sustituye salarios profesionales, no promete ingresos ni rendimientos por jugar. Revisar separadamente derechos del consumidor, tributación, trabajo, privacidad, menores, premios, prevención de fraude, lavado de activos, sanciones y regulación de pagos/activos convertibles según residencia y entidad operadora. Sin decisiones legales definitivas.
- Monetización no competitiva y sin caja aleatoria de pago; no permitir revender cosméticos adquiridos con dinero real por TFC canjeables. La actividad recreativa no depende del programa de retiros.

## Ejemplos matemáticos, no parámetros aprobados

| Escenario | USD/TFC | TFC para 10 USD | Obligación si 1.000 millones de TFC fueran elegibles |
|---|---:|---:|---:|
| Ejemplo del usuario A | 0,000001 | 10.000.000 | 1.000 USD |
| Ejemplo del usuario B | 0,02 | 500 | 20.000.000 USD |

A y B difieren por un factor de 20.000. Los valores nominales no determinan la facilidad de ganar dinero sin conocer la emisión, productividad, precios y distribución de saldos. No aplicar estos ejemplos como cotización real.

Ejemplo de tesorería: si existen 1.000 USD de reserva líquida, 600 USD de obligaciones pendientes y 100 USD de colchón, el máximo de nuevas obligaciones es 300 USD. Las cifras son ficticias. Si se ofrece una tasa de 0,000001 USD/TFC para ese programa, el máximo de nuevas unidades elegibles sería 300 millones, sin contar redondeos ni otras restricciones. Cualquier obligación aprobada debe quedar cubierta antes de acreditarse.

## Fases y condiciones de activación

1. Libro mayor, separación de saldos, atribución de procedencia, auditoría y simulador desde el núcleo técnico; retiros reales deshabilitados.
2. Economía cerrada de prueba, carga, concurrencia, seguridad, proyecciones de emisión/destrucción, comportamiento NPC, inflación y fraude; ningún saldo de prueba obtiene derecho de canje retroactivo automático.
3. Revisión jurídica por jurisdicción y entidad operadora, condiciones contractuales, fiscalidad, protección de menores, proveedor de pagos con aprobación escrita del modelo, verificación de identidad y plan de incidentes. Definir presupuesto, tasas, umbrales, comisiones y políticas transparentes.
4. Piloto limitado y financiado, con adultos verificados, control de reserva y conciliación; ampliar solo tras métricas y revisión de sostenibilidad. Si no resulta viable legal o financieramente, mantener retiros deshabilitados y conservar la experiencia lúdica.

## Criterios de aceptación previos al piloto

- Ninguna emisión elegible puede superar fondos reservados; ninguna transferencia ordinaria aumenta obligaciones de canje.
- Doble gasto, concurrencia, repetición de webhooks, pagos fallidos o inciertos y reversión no duplican TFC ni USD.
- Reconciliación completa entre libro mayor, derechos elegibles, pagos, obligaciones y tesorería real.
- El riesgo de fraude, acoso económico, abuso de menores y compulsión se evalúa antes de habilitar funciones.
- Las reglas aprobadas por el proveedor y asesoría jurídica se implementan antes de habilitar pagos; no se presupone que una API genérica autorice el modelo.

## Referencias de investigación (consulta 2026-12-10)

- Roblox, Developer Exchange Terms of Use: https://en.help.roblox.com/hc/en-us/articles/115005718246-Developer-Exchange-Terms-of-Use — referencia de ganancias elegibles y revisión, no precedente jurídico para TFLCity.
- Roblox, Earned Robux and DevEx Rates: https://en.help.roblox.com/hc/en-us/articles/27984458742676-Earned-Robux-Earned-Robux-Balance-and-DevEx-Rates — distingue ganancias y tasas; no copiar su tasa.
- FinCEN, aplicación de reglas a administradores/intercambiadores de moneda virtual convertible: https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-persons-administering — muestra que en EE. UU. la clasificación depende de la actividad y excepciones; no determina por sí sola la clasificación de TFLCity.
- Superintendencia Financiera de Colombia, elHub: https://www.superfinanciera.gov.co/publicaciones/10103299/innovasfcelhub-10103299/ — referencia para consulta de encuadre y requisitos; no implica que TFC sea criptoactivo ni autorización.
- Stripe, negocios prohibidos y restringidos: https://stripe.com/legal/restricted-businesses — revisar compatibilidad específica con cada proveedor antes de contratar.

## Pendientes

Entidad y jurisdicciones de operación, evaluación legal, proveedor, política de privacidad, programa de elegibilidad, datos de simulación, fuente y volumen de financiación, tasa, mínimos/máximos, frecuencia, comisiones, tratamiento fiscal, derechos de canje y condiciones de cierre. Coordinar capítulos 11, 15, 16, 17 y 18. No implementar ni prometer pagos antes de superar las condiciones anteriores.
