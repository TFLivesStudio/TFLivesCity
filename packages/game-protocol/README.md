# Protocolo de mundo v1 — candidato P005

Contrato independiente del motor gráfico y servidor de mundo. Envelopes discriminados, serialización JSON y validación runtime estricta. No hay conexión WebSocket operativa; P012 implementará transporte, sesiones, tickets, revocación, rate limiting, replay y autoridad. P007 puede continuar sin importar este paquete.

| Dirección          | Mensaje       | Semántica                                                        |
| ------------------ | ------------- | ---------------------------------------------------------------- |
| Cliente → servidor | Connect       | Ticket opaco de uso único, región solicitada                     |
| Cliente → servidor | InputMove     | Solo intención x/z normalizada, sin posición final               |
| Cliente → servidor | Interact      | Entidad, acción y commandId; validar distancia, permiso y estado |
| Cliente → servidor | Resync        | Solicitud de snapshot tras perder baseline                       |
| Servidor → cliente | Snapshot      | Baseline y entidades autorizadas                                 |
| Servidor → cliente | Delta         | Baseline previo y siguiente, upserts y removals disjuntos        |
| Servidor → cliente | CommandResult | Aplicado con revisión o rechazado con código público             |
| Servidor → cliente | Transfer      | Destino diferente, ticket opaco y caducidad                      |

Todos contienen protocolVersion=1, messageType, messageId, sequence, regionId y payload; servidor agrega serverTick, epoch (>0), ackSeq. La conexión inicial requiere ticket por mensaje, no por URL. Los IDs y secuencias están validados sintácticamente, no autenticados; el servidor de mundo deberá garantizar orden, replay/reconexión y fencing persistente. Un delta se aplica solo si coincide baseline y epoch; si falta, solicitar Resync. Transfer no concede propiedad ni doble autoridad. El cliente nunca envía coordenadas finales, saldo, epoch ni actorId como autoridad.

Límites técnicos **candidatos**, no objetivos de rendimiento medidos: 4 KiB C→S, 64 KiB S→C UTF-8, máximo 256 entidades por actualización, coordenadas finitas hasta ±1.000.000 (no define extensión del mundo), magnitud de intención ≤1. Transporte debe aplicar cap antes de descomprimir/decodificar, límites por sesión/tiempo y límites de colisión/velocidad autoritativos. Los encode/decode validan ambas direcciones; no registrar frames de conexión o transferencia (contienen bearer tickets). Chat queda separado hasta P020. Apariencia, animaciones y estado de entidades ampliados requieren acuerdo de versión y pruebas.

Los codecs no pretenden ser un anticheat, un servidor, autorización ni benchmark. Pruebas de bytes, dirección, formato, mensajes discriminados, campos extra, rangos, versiones y duplicados están en `test/`. La prueba de replay real, reconexión, handoff y concurrencia pertenece a P012.
