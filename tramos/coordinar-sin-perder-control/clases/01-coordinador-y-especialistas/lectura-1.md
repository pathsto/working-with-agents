# Qué recibe cada uno

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Trabajás en la secretaría de una escuela de barrio. El sábado 15 hay una kermés y la directora te dejó a cargo: lo que haya que decidir, lo decidís vos. Falta la hoja para las 180 familias. La información está en tres carpetas:

| Carpeta | Quién la lleva | Qué dice |
| --- | --- | --- |
| **Comida** | Olga, de la cooperadora | Empanada, 800 pesos. Porción de torta, 600. Jugo, 400. El puesto cierra a las 17:30 |
| **Juegos** | Teo, maestro | Embocar, pesca y sapo, toda la tarde: 2 fichas cada uno. Bingo a las 16:30, en el patio cubierto: 3 fichas el cartón. Al final se sortea la canasta |
| **Programa** | Dirección | 14, apertura. 15, coro, en el patio grande. 16:30, danza, en el patio cubierto. 17:45, sorteo de la canasta. 18, cierre |

Le encargaste la hoja a un agente que coordina a otros tres, uno por carpeta. Le escribiste:

> «Hacé la hoja de la kermés para las familias. Es el sábado 15, de 14 a 18. Que entre en una carilla. Todos los precios van en fichas: cada una vale 200 pesos y se compra en la mesa de entrada. Si llueve, pasa al sábado 22.»

Quien coordina les mandó a los otros tres un mensaje de una línea: «Escribí la parte de Comida», «Escribí la parte de Juegos», «Escribí el programa». Cada uno recibió esa línea y su carpeta. Después pegó las tres respuestas. La hoja salió así:

> **Kermés. Sábado 15, de 14 a 18.**
> **Comida.** Empanada, 800 pesos. Porción de torta, 600. Jugo, 400. Hasta las 17:30.
> **Juegos.** Embocar, pesca y sapo, toda la tarde: 2 fichas cada uno. Bingo a las 16:30 en el patio cubierto: 3 fichas el cartón. Al final, sorteo de la canasta.
> **Programa.** 14, apertura. 15, coro, en el patio grande. 16:30, danza, en el patio cubierto. 17:45, sorteo de la canasta. 18, cierre.

Cada parte copia bien su carpeta. Y la hoja no sirve:

- Los precios están en pesos en una parte y en fichas en otra, y en ningún lado dice cuánto vale una ficha.
- No dice qué pasa si llueve.
- El sorteo está dos veces: «al final» y a las 17:45.
- A las 16:30 hay dos cosas en el mismo patio.

## Tres papeles

| Papel | Qué recibe | Qué devuelve |
| --- | --- | --- |
| **Quien encarga** (vos) | La necesidad de alguien: las familias tienen que saber qué hay | El resultado, a quien lo va a usar |
| **Quien coordina** | Tu encargo completo | Un solo resultado, con lo que quedó sin resolver |
| **Cada especialista** | La parte que le pasa quien coordina | Esa parte, a quien coordina |

A los repartos con alguien que coordina se les dice **orchestrator-workers** o **manager**, según quién lo cuente. En el primero, además, quien coordina decide cuáles son las partes; acá ya venían dadas, una por carpeta. Cada papel lo puede ocupar una persona o un agente, y vos también podés coordinar.

«Especialista» acá quiere decir que se ocupa de una sola parte. No quiere decir que sepa más. Escribirle «sos experto en kermeses» no le cuenta que los precios van en fichas.

## Lo que no se le pasó, no lo sabe

Vos dijiste lo de las fichas y lo de la lluvia. Se lo dijiste a quien coordina, y ahí quedó. Quien escribió la parte de Comida vio una carpeta con precios en pesos y puso pesos. Con lo que recibió, estaba bien.

Por eso el encargo a cada especialista lleva cuatro cosas:

1. **Qué tiene que lograr.** Para qué sirve su parte y para quién.
2. **Con qué.** Su fuente, y lo común: los datos que todos necesitan igual.
3. **Hasta dónde.** Qué es suyo, qué es de otro y qué no decide.
4. **Qué devuelve.** La forma de la respuesta, y qué hace si un dato falta.

Es parecido a cualquier encargo. Lo nuevo es el punto 3: cuando hay varios, cada uno tiene que saber dónde empieza la parte de al lado, porque no la ve.

## Los encargos, resueltos

**Lo común, para los tres:** es una hoja para las familias, de una carilla. Sábado 15, de 14 a 18. Precios en fichas; cada una vale 200 pesos.

| | Comida | Juegos |
| --- | --- | --- |
| **Qué tiene que lograr** | Que una familia sepa qué hay para comer y cuánto sale | Que sepa a qué se juega, cuándo y cuánto sale |
| **Con qué** | La carpeta de Comida y lo común | La carpeta de Juegos y lo común |
| **Hasta dónde** | Solo comida y bebida | Los juegos y el bingo. El sorteo lo cuenta Programa. No cambia horarios |
| **Qué devuelve** | Un renglón por cosa, con su precio en fichas, y hasta qué hora atiende el puesto. Al final, lo que la carpeta no dice | Un renglón por juego: hora, lugar y fichas. Al final, lo que la carpeta no dice |

El encargo de Programa se arma igual, y el sorteo es suyo.

Quedan dos cosas que no son de ninguna carpeta: qué es una ficha y qué pasa si llueve. Se las queda quien coordina y van en el encabezado. Antes de repartir, cada línea de tu encargo tiene que tener a alguien a cargo.

A una empresa que arma un sistema así le pasó algo parecido. Anthropic cuenta que, al principio, su agente coordinador daba instrucciones cortas, y que varios agentes entendieron mal la tarea o hicieron las mismas búsquedas que otros. De ahí sacaron que cada uno necesita un objetivo, una forma de respuesta, indicaciones sobre herramientas y fuentes, y límites claros.

> **Fuente:** los cuatro elementos de un encargo y el relato de los trabajos repetidos salen de [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system), de Anthropic (2025). El nombre orchestrator-workers, de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), también de Anthropic, y el nombre manager, de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI. Ninguno tiene licencia abierta: se enlazan y se resumen con palabras propias. Las dos empresas hablan de sus propios productos. El caso y las tablas son propios de esta clase.
