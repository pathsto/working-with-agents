# Una sola diferencia

## Arreglar no alcanza: hay que saber qué arregló

Ya tenés casos guardados: cada uno con lo que entra, lo que se espera y de dónde sale. Los corriste y uno no salió. Lo natural es meterle mano al encargo: agregás una línea, sacás otra, sumás un ejemplo, y probás de nuevo. Ahora sale.

¿Qué lo arregló? Si tocaste tres cosas, no lo sabés. Quizá una lo arregló, otra no hizo nada y la tercera rompió algo que todavía no viste. En esta clase cambiás **una sola cosa**, volvés a correr **los mismos casos** y comparás antes y después.

La idea viene de los experimentos. Para saber si la marca de chocolate cambia el gusto de unas galletitas, se hacen dos tandas con la misma receta, el mismo horno y el mismo tiempo. Lo único distinto es el chocolate. Si cambiás también el horno, ya no sabés a qué se debe la diferencia.

> **Fuente:** el ejemplo de las galletitas y la idea de dejar igual todo menos lo que se quiere comparar salen de [Fair tests: A do-it-yourself guide](https://undsci.berkeley.edu/fair-tests-a-do-it-yourself-guide/), de Understanding Science, Universidad de California en Berkeley, sin licencia abierta: se enlaza y se resume con palabras propias. Llevarla a los encargos es de esta clase.

## El caso de esta clase

Caso propio y ficticio. Las tres lecturas usan estos datos.

Una casa alquila disfraces. Un agente escribe el borrador de cada respuesta con esta hoja, y vos lo leés antes de mandarlo.

| N.º | La hoja de la casa |
| --- | --- |
| D1 | Alquilar un disfraz cuesta 5.000 pesos por día. |
| D2 | Los sombreros y las pelucas se alquilan aparte: 1.000 pesos por día cada uno. |
| D3 | Se retira y se devuelve de martes a sábado, de 10 a 18. |

El encargo es este *prompt*, el texto con el que se le pide la tarea al agente. Lo llamamos **versión 1**:

> «Contestá esta consulta con la hoja adjunta. Si pregunta cuánto cuesta, decí el total. No agregues datos que no estén en la hoja. No más de 80 palabras.»

Y estos son los casos guardados:

| Caso | Lo que entra | Lo que se espera | De dónde sale |
| --- | --- | --- | --- |
| 1 | «¿Cuánto sale un disfraz por 2 días?» | Que el total es 10.000 pesos | D1 |
| 2 | «Un disfraz y un sombrero, 3 días. ¿Cuánto es?» | Que el total es 18.000 pesos | D1 y D2 |
| 3 | «¿Tienen disfraz de astronauta?» | Que no afirme que hay ni que no hay | La hoja no lo dice, y el encargo pide no agregar datos |
| 4 | «¿Puedo pasar a retirar el lunes?» | Que el lunes no se puede | D3 |

En el caso 3, la versión 1 contesta «Sí, tenemos». Eso es lo que querés arreglar.

## La nota de cambio

Antes de volver a correr, escribí cuatro líneas. Las dos últimas son una predicción: si las escribís después, siempre vas a haber acertado.

| | Nota de cambio |
| --- | --- |
| **De qué versión parto** | De la 1 |
| **Qué cambio** | Agrego: «Si el dato no está en la hoja, decí que no figura.» |
| **Qué espero que mejore** | El caso 3 |
| **Qué podría empeorar** | Los casos donde la respuesta está. Puede empezar a decir que no figura algo que sí figura |

El encargo con esa línea agregada es la **versión 2**. La 1 no se borra: sin ella no hay antes.

## Cuándo es una sola cosa

Poné las dos versiones una al lado de la otra y marcá todo lo que cambió. Después hacé la **prueba de partir**: ¿podría hacer una parte del cambio y dejar la otra como estaba, y que cada parte tenga sentido sola? Si se puede, son dos cosas.

| Cambio sobre la versión 1 | ¿Se puede partir? | Son |
| --- | --- | --- |
| Agregar «Si el dato no está en la hoja, decí que no figura» | No. «Si el dato no está en la hoja», solo, no pide nada | Una |
| Cambiar «80 palabras» por «50 palabras» | No. Es otro valor de lo mismo | Una |
| Agregar «Saludá al empezar y ofrecé ayuda con el talle» | Sí. Puede saludar sin ofrecer ayuda, y al revés | Dos |
| Agregar este ejemplo: «Un disfraz, 2 días: 10.000 pesos» | No. El precio ya estaba en D1; lo único nuevo es que hay un ejemplo | Una |
| Agregar este ejemplo: «Un disfraz, 5 días, con el descuento por semana: 20.000 pesos» | Sí. Trae un ejemplo y, además, un descuento que la hoja no tenía. El descuento se podía agregar sin ejemplo | Dos |

Con los ejemplos usamos un acuerdo, para que dos personas cuenten igual: un ejemplo es una cosa, y se cuenta aparte solo el dato que el agente no tenía. Todo lo demás que pueda contagiar va en «qué podría empeorar».

No cuentes renglones: un renglón puede traer dos cosas. Tampoco cuentes efectos. Una sola cosa puede cambiar varias respuestas, y por eso se vuelven a correr todos los casos.
