# La prueba del colega y el porqué

## Leer tu pedido con los ojos de otro

El problema del bloque anterior es que no lo ves desde tu lado: cuando releés tu pedido, tu cabeza completa lo que falta. Hace falta alguien que no sepa lo que vos sabés.

La guía de Anthropic propone probar el pedido con un compañero que no conozca la tarea: si con lo escrito esa persona no puede hacerla sin confundirse, al modelo le va a pasar lo mismo. En el tramo anterior hiciste algo parecido con la ficha: la prueba del lector. Acá la prueba es con el pedido, y lo que buscás es lo que quien recibe tendría que adivinar.

Cómo se hace:

1. Le das el pedido tal como lo mandarías, con lo que adjuntarías, y nada más. No le contás de qué se trata.
2. Le pedís que no haga la tarea, sino que diga qué haría: qué entiende que tiene que lograr, para quién y con qué datos.
3. Le pedís que diga también qué tendría que suponer porque el pedido no lo dice.
4. Anotás cada pregunta y cada suposición. Cada una es un hueco del pedido, aunque haya supuesto bien.
5. Completás el pedido por escrito. Si se lo explicaste de palabra, quien reciba el pedido de verdad no va a tener tu explicación.

Si no tenés a quién dárselo, podés hacer la prueba vos al día siguiente, leyendo solo lo escrito. Es más débil, por la misma razón que en el tramo anterior: sabés lo que quisiste decir.

> **Fuente:** la prueba de mostrarle el pedido a un colega con poco contexto sale de [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias. Los pasos de la prueba son propios de esta clase.

## El porqué de cada instrucción

Hay un hueco que la prueba encuentra seguido: instrucciones sin razón. La misma guía de Anthropic aconseja explicar por qué pedís algo, porque con la razón quien recibe entiende mejor tu objetivo y puede aplicarla en casos que no previste. Su ejemplo, contado con otras palabras: «no uses puntos suspensivos» funciona peor que «esto lo va a leer en voz alta un programa, y no sabe pronunciar los puntos suspensivos».

En la feria:

| Sin porqué | Con porqué |
| --- | --- |
| «Sin emojis.» | «Va impreso en la cartelera de la plaza, en blanco y negro: sin emojis.» |

Con la razón, quien recibe puede deducir lo que no escribiste: en un papel pegado en la plaza tampoco sirve «tocá el enlace» ni «escribinos por privado». Sin la razón, cumple la regla y nada más.

El porqué no es una etiqueta. «Porque es importante» no dice nada; «porque va impreso» dice qué cambia.

> **Fuente:** el consejo de explicar la razón de una instrucción y el ejemplo de la lectura en voz alta salen de [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), de Anthropic, resumidos con palabras propias. El ejemplo de la cartelera es propio de esta clase.

## Un caso para completar

La segunda parte del trabajo de la feria: **el resumen del reglamento para los feriantes nuevos.** Recordá los datos: el reglamento tiene 8 páginas y lo aprobó la asamblea de feriantes. Además, la comisión decidió dos cosas para este resumen: se entrega impreso a cada feriante nuevo cuando se anota, y tiene que ocupar una sola carilla.

Tu primer pedido, con el reglamento adjunto, fue: «Resumí el reglamento de la feria en una página.»

Se lo diste a una vecina que nunca fue a una reunión de la feria, con la prueba del colega. Contestó esto:

- «¿Para quién es: para los feriantes que ya están o para los nuevos? Supongo que para todos.»
- «El reglamento habla de la asamblea, de cómo se elige la comisión, de las sanciones, del armado de los puestos… ¿Qué partes importan? Voy a poner un poco de cada una.»
- «¿Por qué una página? ¿Puede ser una y media si no entra?»

Dos huecos ya están resueltos:

- **Para quién:** «Es para los 6 feriantes nuevos de comida, que lo reciben impreso cuando se anotan; no conocen la feria.» Era el segundo de los cuatro: para quién es.
- **Qué partes importan:** «Lo que tienen que saber para su primer sábado: qué traer, cuándo y dónde pagar el canon, lo que se exige para vender comida y que no se revende.» Era el primero: para qué es.

El tercero lo completás vos. Escribí el porqué de «una página» de manera que la vecina pueda decidir sola qué dejar afuera y si una y media sirve. Fijate qué cambia para quien lo va a recibir impreso, y qué partes del reglamento no le sirven a alguien en su primer sábado.

Escribí tu línea en un papel antes de seguir. El chequeo que viene la pone a prueba.
