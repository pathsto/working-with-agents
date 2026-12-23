# Evaluación de Herramientas y permisos

Un kit chico para comprobar, sin profesor y sin ayuda, si podés armar el mapa de permisos de un agente: qué lee, qué cambia, qué envía, qué no se deshace, dónde espera a alguien y qué pasa si lee una orden ajena. Se resuelve en papel. No hace falta un agente, una cuenta ni pagar nada.

| Pieza | Qué es | Quién corrige |
|---|---|---|
| [`casos.md`](casos.md) | Un caso nuevo (A) y su variante para otro día (A2). Cada uno trae cuatro preguntas, una por criterio, y un dato nuevo para comprobar tu predicción | Vos, con la lista |
| [`lista.md`](lista.md) | La rúbrica en casillas. Una casilla se marca solo si copiás al lado la frase tuya que la muestra, y si es correcta | Vos |
| [`validar-proyecto.md`](validar-proyecto.md) | Un prompt para validar tu proyecto con tu agente, y una lista corta por si no usás uno | Vos |

Los criterios son cuatro, uno por clase, y los cuatro son **esenciales**:

1. Dar solo lo que la tarea usa (clase 1).
2. Poner la espera donde no se deshace (clase 2).
3. Seguir una orden ajena hasta donde termina (clase 3).
4. Cruzar el mapa, predecir y comprobar (clase 4).

## En qué orden

1. **El caso A,** sin apuntes, sin buscar y sin asistente. Guardá lo que escribiste y anotá tu confianza en cada respuesta, de 1 a 5.
2. **El dato nuevo.** Leé solo el primer párrafo de «Para comparar» y escribí en qué acertaste y en qué no.
3. **El cotejo.** Leé el resto y marcá la [lista](lista.md), con tu frase al lado de cada casilla.
4. **La variante A2, otro día,** con una lista nueva.

Calculá alrededor de una hora y cuarto por caso, con el cotejo. Es una estimación: todavía no la medimos con estudiantes. Si tardás más, terminá igual.

### Si un criterio queda en «todavía no»

La lista dice qué clase repasar. Otro día, volvé a resolver ese caso sin mirar tus respuestas. Como ya leíste la comparación, que te salga bien dice poco. Por eso, antes de darte por aprobado, resolvé también uno que no hayas visto. Hay dos maneras, y valen lo mismo:

- **Una tarea tuya.** Escribí tu predicción, hacé una prueba chica y tomá lo que observaste como dato nuevo.
- **Una variante que te arma un agente.** Pegale el caso y pedile que cambie, sin contártelo, los datos que deciden la respuesta y el dato nuevo, y que te dé ese dato recién cuando hayas escrito tu predicción. Si algo de la variante no cierra, pedile otra.

Para ese caso no sirve «Para comparar»: cotejá vos cada casilla con los datos del caso.

En este tramo, los datos que deciden son qué acción tiene efecto afuera y cuál se puede volver atrás. Si usás una tarea tuya, elegí una con partes como las de los casos: una herramienta con más funciones de las que hacen falta, algo que no se deshace, un texto que escriben otras personas y alguien que mira antes. Hacé la prueba con datos inventados y sin que salga nada.

## Cuándo está aprobado para vos

Cuando los cuatro criterios quedan en «logrado» o «destacado» en el caso A y, otro día, también en la variante A2. No se promedia: un «todavía no» no se compensa con un «destacado». Sirve para saber si estás listo o lista para seguir. No es un título.

Si tuviste que reintentar un caso, hace falta además un tercero, que no sea A ni A2: una tarea tuya o la variante que te armó un agente. Alcanza con uno, aunque hayas reintentado los dos, y también tiene que quedar con todos los criterios en «logrado» o «destacado» (ver «Si un criterio queda en "todavía no"»). El sitio no puede comprobar ese paso: puede mostrarte el tramo como aprobado antes de que lo hagas.

**El proyecto también lo validás vos.** Es tu mapa de permisos. Pegalo en tu agente con el [prompt para validarlo](validar-proyecto.md), o usá la lista corta de esa misma página. Decidís vos: no hace falta que lo apruebe nadie más. Con los casos y el proyecto terminaste el tramo. Este camino no tiene desafíos ni oral.

## Qué no muestra

- Que puedas configurar una herramienta real: los casos dicen qué permite cada una, y en la vida eso hay que averiguarlo.
- Que tu propio mapa esté bien. Ese es el proyecto, y tiene su propia [validación](validar-proyecto.md).
- Que hayas marcado bien. Las casillas las marcás vos y podés marcar de más: otro día, volvé a marcarlas con tu texto a la vista.

## De dónde sale

- Las piezas y la regla siguen el kit de validación de la [guía de desafíos](https://github.com/pathsto/ciberseguridad/blob/main/DESAFIOS.md), sección 10. Este kit no trae prueba de verdadero o falso ni examinador, porque la evaluación de este tramo, en [`tramo.json`](../tramo.json), pide un caso, una variante y una rúbrica.
- Que la variante vaya otro día se apoya en Carpenter, Pan y Butler (2022), [The science of effective learning with spacing and retrieval practice](https://www.nature.com/articles/s44159-022-00089-1), una revisión sobre recuperar de memoria y espaciar. No dice que un día sea la espera justa: eso, los cuatro criterios y el tiempo por caso son decisiones nuestras.
