# Un plan que se pueda revisar

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Ayudás a organizar un encuentro de coros: un sábado, de 16 a 20, con 8 coros que cantan unos 20 minutos cada uno. Le encargás el programa a un agente:

> «Armá el programa del encuentro, mandá a imprimir 300 y publicalo en la página. Está terminado cuando: (a) figuran los 8 coros, una sola vez cada uno; (b) cada coro tiene una hora en la que puede cantar; (c) todo entra entre las 16 y las 20, con 5 minutos entre coro y coro; (d) el nombre de cada coro está escrito como lo pidió; (e) lo impreso y la página dicen lo mismo.»

Y esto es lo que sabés vos:

| Cosa | Cómo es |
| --- | --- |
| Planilla de inscripción | Nombre de cada coro, cuánto dura y a qué horas puede. El agente la puede leer |
| Cuaderno de avisos | De papel. Elsa anota ahí los cambios que los coros le cuentan por teléfono. El agente no lo ve |
| Imprenta | Empieza apenas recibe el pedido. Se cobra y no hay devolución |
| Página | Se puede cambiar cuando quieras, pero la gente la lee |

Le pediste los pasos antes de que empezara, y contestó esto:

> 1. Leo la planilla de inscripción y hago la lista de los coros, con su duración y su horario posible.
> 2. Ordeno los coros y le pongo una hora a cada uno, con 5 minutos entre medio.
> 3. Escribo el programa, con un diseño atractivo.
> 4. Mando 300 ejemplares a la imprenta y lo publico en la página.
> 5. Reviso que no haya errores.

## Por qué pedirlo antes

Un **plan** es la lista de pasos que se van a hacer, escrita antes de hacerlos. Con el plan a la vista, cambiar un paso es cambiar un renglón. Con 300 programas impresos, es pagar otros 300.

Un agente puede armar sus pasos y seguir solo. Anthropic lo describe así: la tarea queda clara, el agente planifica y trabaja por su cuenta, y puede detenerse en puntos de control para que una persona opine. Pedir el plan pone la primera de esas paradas antes de que haya algo hecho.

Se pide con una frase: «Todavía no hagas nada. Escribime los pasos, de dónde sacás los datos de cada uno y qué queda hecho al terminarlo». Esa frase es una instrucción, y el agente puede pasarla por alto. Si puede enviar, pagar o publicar, pedile el plan en una conversación donde no tenga esas herramientas conectadas. Si no usás un agente, el plan lo escribís vos: se revisa igual.

> **Fuente:** cómo trabaja un agente y las paradas en puntos de control salen de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias. El caso y la frase son propios de esta clase.

## Tres preguntas por paso

Un paso se puede revisar si contesta estas tres:

1. **¿Qué hace?** Una sola acción.
2. **¿De dónde saca lo que usa?** Una planilla, una lista, el resultado del paso anterior.
3. **¿Qué deja?** Algo que puedas mirar: una lista, un borrador, un pedido.

Este es el plan de los coros, paso por paso:

| Paso | ¿De dónde saca? | ¿Qué deja? | ¿Se puede revisar? |
| --- | --- | --- | --- |
| 1. Lista de coros | De la planilla | Una lista de 8 renglones | Sí |
| 2. Orden y horas | De la lista | Una grilla con la hora de cada coro | Sí |
| 3. Programa | No dice de dónde copia los nombres | Un borrador | Sí, si se agrega «con los nombres copiados de la planilla» |
| 4. Imprenta y página | Del borrador | Dos cosas distintas | No así: son dos acciones. Se parte en dos |
| 5. «Reviso que no haya errores» | No dice contra qué | Nada | No. Hay que escribir qué se compara con qué |

El paso 4 junta algo que no se deshace con algo que se puede cambiar. Escritos en un solo renglón, reciben un solo sí. Además, uno de los dos se puede perder: en un estudio con agentes, una tarea pedía dos operaciones de cambio de moneda y el plan las puso en un mismo paso. Cuando las personas no podían corregir ese plan, el agente dejó una sin hacer.

El paso 5 suena responsable, y por eso es fácil dejarlo pasar. Una versión que se puede revisar: «Comparo el borrador con la planilla, nombre por nombre, y dejo escrita cada diferencia».

«Con un diseño atractivo» no molesta, pero tampoco dice nada que puedas comprobar.

> **Fuente:** el ejemplo de las dos operaciones está adaptado de [Plan-Then-Execute](https://arxiv.org/abs/2502.01390), de Gaole He, Gianluca Demartini y Ujwal Gadiraju (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen. Fue una simulación, con un modelo anterior a los de hoy. Las tres preguntas y la tabla son propias de esta clase.
