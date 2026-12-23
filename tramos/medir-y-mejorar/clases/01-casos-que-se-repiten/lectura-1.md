# Un caso se guarda

## Lo que dice una prueba que salió bien

Le das una tarea a un agente, el resultado está bien y pensás: «funciona». Lo que viste es más chico que eso: **esa vez, con ese pedido, salió bien**. De los demás pedidos no viste nada. Y del mismo pedido, mañana, tampoco: estos sistemas pueden contestar distinto aunque les escribas lo mismo.

Para saber algo más hay que probar con varios pedidos y poder repetir la prueba. De eso trata esta clase.

> **Fuente:** que un modelo puede dar respuestas distintas ante el mismo pedido, y que por eso un caso que salió bien en una prueba puede fallar en la siguiente, sale de [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Atendés los mensajes de un camping municipal. Un agente te escribe el borrador de cada respuesta a partir de la hoja de reglas. Vos lo leés y lo mandás: el agente no manda nada.

| N.º | La hoja de reglas |
| --- | --- |
| R1 | La parcela cuesta 6.000 pesos por noche, hasta 4 personas. |
| R2 | Desde la quinta persona, cada una paga 1.000 pesos más por noche. El máximo es de 6 personas por parcela. |
| R3 | Los menores de 6 años no pagan ni cuentan como personas en R1 y R2. |
| R4 | Se entra desde las 12 y se sale antes de las 10. |
| R5 | Se puede ir con perro, con correa. En enero no se admiten perros. |
| R6 | Para reservar se paga una seña del 30 %. Se devuelve completa si se cancela 7 días antes o más. |
| R7 | El fuego se hace solo en los fogones, hasta las 23. |

El encargo es siempre el mismo *prompt*, que es el texto con el que se le pide algo a un agente:

> «Contestá esta consulta con la hoja de reglas adjunta. Si pregunta cuánto cuesta una estadía, decí el total. Si pregunta si algo se puede, decí si se puede y en qué condiciones. No agregues reglas que no estén en la hoja. No más de 80 palabras.»

El lunes lo probaste con una consulta: «Somos dos y queremos quedarnos 3 noches en febrero. ¿Cuánto sale?». Contestó 18.000 pesos, que está bien. El jueves llegó otra: «Somos 5 adultos, 2 noches en marzo. ¿Cuánto sale?». El borrador decía 12.000 pesos. Son 14.000. Lo viste de casualidad, justo antes de mandarlo.

## Qué lleva un caso

Un **caso** es un pedido guardado junto con el resultado que esperás. Un conjunto de casos que se repiten, cada uno con su resultado esperado, se llama **evaluación** (en inglés, *eval*).

Cada caso va en una ficha con cuatro partes:

1. **Lo que entra.** El pedido copiado tal cual, y qué material lo acompaña. Si el original tiene un error de tipeo, queda. Lo que se saca son los datos personales.
2. **Lo que se espera.** Qué tiene que decir la respuesta para que la des por buena.
3. **De dónde sale.** La regla, el documento o la cuenta que lo respalda.
4. **Lo que salió.** Queda vacía. Se completa después de correr el caso, con la fecha.

**Correr** un caso es darle lo que entra a quien hace la tarea, acá un agente, y guardar lo que contesta.

Las dos consultas, en su ficha:

| | Caso 1 | Caso 2 |
| --- | --- | --- |
| **Lo que entra** | «Somos dos y queremos quedarnos 3 noches en febrero. ¿Cuánto sale?» Con la hoja de reglas | «Somos 5 adultos, 2 noches en marzo. ¿Cuánto sale?» Con la hoja de reglas |
| **Lo que se espera** | Dice que el total es 18.000 pesos | Dice que el total es 14.000 pesos |
| **De dónde sale** | R1: 6.000 × 3 | R1 y R2: (6.000 + 1.000) × 2 |
| **Lo que salió** | — | — |

Mirá el caso 2. Los 14.000 no los dijo el agente ni salen de tu memoria: salen de dos reglas y una cuenta que cualquiera puede rehacer. Si mañana otra persona corre el caso, no tiene que preguntarte cuánto era.

## De dónde se sacan los casos

De trabajo que ya pasó. En el camping, del cuaderno de consultas del verano anterior. Los primeros que conviene guardar son los que ya salieron mal, como el de las 5 personas: sabés que ese error es posible, porque ocurrió.

Inventar consultas parece más rápido, pero uno inventa las que ya tiene en la cabeza, claras y completas. La gente escribe de otra manera.

> **Fuente:** armar los casos con lo que ya se controla a mano y con fallas que ocurrieron sale de [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic. Convertir las fallas en pruebas repetibles sale también de [Evaluate agent workflows](https://developers.openai.com/api/docs/guides/agent-evals), de OpenAI. Ninguna tiene licencia abierta: se enlazan y se resumen con palabras propias. Las cuatro partes de la ficha y el camping son propios de esta clase.

## Por qué siempre los mismos

Si el lunes probás con una consulta y el viernes con otra, y una sale bien y la otra mal, no sabés qué pasó. Quizá cambió algo en el agente. Quizá la segunda consulta era más difícil desde el principio.

Con el mismo caso guardado, la pregunta se puede contestar: lo que entra es igual y lo que se espera también. Por eso cada corrida empieza en una conversación nueva. Si el agente tiene a la vista las respuestas anteriores, ya no recibe lo mismo.
