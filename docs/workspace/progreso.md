# Seguimiento verificable del avance de TFLCity

Guía complementaria candidata, no cambia el roadmap. Panel operativo: [issue #5](https://github.com/TFLivesStudio/TFLivesCity/issues/5). Fuente de hitos candidatos: [roadmap-backlog.md](https://github.com/TFLivesStudio/TFLivesCity/blob/0b734d157f4f98fa522ff89daedafe839785dd44/docs/preproduction/roadmap-backlog.md) de PR #2; después de revisión e integración consultar la versión aprobada de main. No es un cálculo de tiempo, costes ni tamaño de código.

## Tres indicadores y un bloqueo
- **Planificación de producto: 18/18 capítulos aprobados.** Mide decisiones de alto nivel, no código.
- **Preparación previa: P001–P003 terminadas de 3**, más estado de la autorización G3. No atribuir avance parcial numérico sin evidencia. P001=#1, P002=#3 con decisión #6, P003=#8.
- **Avance global hacia Alpha privada: 31 hitos P001–P031.** Fórmula = 100 × número de hitos DONE verificados / 31. Redondear a un decimal. Los 31 hitos tienen igual peso, no igual dificultad. Las expansiones, Beta, lanzamiento y retiros no forman parte del denominador; no declarar % de toda la visión ilimitada.
- **Funcionalidades Alpha verificadas: 38 criterios**, 21 de juego y 17 profesionales. Fórmula = 100 × PASS aceptados / 38. Referencias: [alpha-delivery.md](https://github.com/TFLivesStudio/TFLivesCity/blob/0b734d157f4f98fa522ff89daedafe839785dd44/docs/preproduction/alpha-delivery.md). Resultado NOT RUN no cuenta. Un hito puede terminar sin criterios de gameplay todavía; las dos cifras miden cosas distintas.

## Registro de cada hito
Todos los IDs están en el roadmap. No crear los 31 issues de golpe ni programar lo que siga bloqueado. Buscar ID en issues abiertos/cerrados y panel antes de crear un issue; solo materializar hitos desbloqueados con alcance aprobado, dividir en subtareas acotadas. Un Pxxx se cuenta una sola vez, al terminar todos sus hijos y cumplir su aceptación. No cambiar el denominador por subtareas. Si tras revisión el roadmap cambia, actualizar denominador y versión de forma explícita; no comparar porcentajes sin avisar.

La fuente de estado es el issue canónico y su evidencia:
- DONE requiere cierre por completado, enlace a PR integrado o acta verificable para tarea no código, aceptación de humano independiente, SHA/evidencia pertinente y dependencias satisfechas. Un PR abierto o un archivo generado no vale.
- Si un hito reabre o su evidencia falla, restar el hito hasta resolver. Registrar regresión; no forzar un porcentaje creciente.
- Criterios Alpha requieren registro de ID, SHA/entorno, prueba, resultado observado, aprobación humana y que siga siendo válido para la versión candidata. No contar un plan de tests como PASS.
- Si GitHub no permite consultar evidencia, mostrar «no verificable» con fecha de última evidencia; no inventar estado.

## Actualización del panel
Al final de cada sesión, la IA entrega un comentario de resumen en su issue. El integrador humano, o su IA tras autorización y bajo su coordinación en serie, actualiza #5 (releer antes de editar; si alguien más cambió, preservar y recomputar).
Mantener: fecha de actualización, SHA de main, fase, readiness/G1–G3, hitos completados/31, criterios aceptados/38, responsables y reservas, enlaces, siguiente acción para cada uno. El tablero es un resumen cacheado; recalcular antes de responder a cada consulta, leyendo evidencias nuevas. No hay automatización activa ni ejecución permanente detrás de este archivo; cuando se autorice el bootstrap puede diseñarse un cálculo CI posterior mediante tarea independiente. Hasta entonces el cálculo lo realiza la IA al leer GitHub.

**Referencia inicial verificada del 18/12/2026:** 18/18 capítulos aprobados, 0/3 hitos de preparación cerrados con evidencia, 0/31 hitos aceptados y 0/38 criterios Alpha probados; NO READY. PRs #2 y #4 abiertos sin reviews. Documentación candidata no contada como software completado. Consultar #5 para el estado vivo.
