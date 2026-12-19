# Cuando los pasos los decide el agente

## Lo que cambia

Con pasos fijos, revisás el camino una vez, antes de usarlo. Con un agente no hay camino para revisar antes: lo arma mientras trabaja. Por eso, lo que con pasos fijos revisarías en los pasos, con un agente lo tenés que fijar **en los límites**, antes de empezar.

Anthropic describe así el trabajo de un agente: recibe la tarea de una persona, planifica y actúa por su cuenta, y puede volver a consultarla cuando necesita información o un criterio. Recomienda que el agente pueda pausar para recibir indicaciones en puntos de control, que tenga una condición para parar, por ejemplo un máximo de intentos, y que muestre los pasos que va planeando. OpenAI pide lo mismo desde otro lado: que el agente devuelva el control a una persona cuando falla varias veces seguidas y antes de una acción riesgosa.

De ahí salen cuatro límites que se escriben **antes** de darle la tarea:

| Límite | Qué se escribe | Por qué |
| --- | --- | --- |
| Qué hace solo | Las acciones que puede hacer sin preguntarte: buscar, leer, comparar, preparar | Si no lo decís, el agente usa todas las herramientas que tiene |
| Qué espera tu aprobación | Lo que no se deshace (un pago, un envío con un texto nuevo) y lo que pide datos que no le das | Es la cuarta pregunta de la clase 1, ahora antes de que el agente empiece |
| Cuándo para | Un tope de intentos o de tiempo, y qué hace al llegar: parar y contarte qué probó | Un objetivo que quizá no se cumple no es una condición para parar |
| Qué te muestra al final | El resultado y lo que hizo para llegar: dónde buscó, a quién escribió, qué descartó | No viste los pasos mientras pasaban: los revisás después, antes de usar el resultado |

Tres errores comunes al escribirlos:

- **Confiar en que el agente va a saber cuándo preguntar.** Si un pago no está escrito como «espera aprobación», para el agente es una herramienta más.
- **Poner como única condición de parada el objetivo.** «Hasta que lo encuentres» puede no terminar nunca, y cada intento cuesta.
- **Pedir solo el resultado.** Un resultado prolijo no dice de dónde salió. Si el agente no muestra qué hizo, no podés comprobarlo contra la fuente.

Los cuatro límites no le quitan al agente lo que lo hace útil: sigue decidiendo sus pasos, pero dentro de un espacio que fijaste vos.

> **Fuente:** el ciclo de trabajo del agente, los puntos de control, la condición para parar y mostrar los pasos planeados salen de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Erik S. y Barry Zhang, Anthropic; los dos momentos en que el agente devuelve el control salen de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias. La tabla de los cuatro límites y los errores comunes son propios de esta clase.

## Decidilo solo

Volvé a la parte 5 del taller: **conseguir el cambio trasero de 9 velocidades** que ya no se fabrica. Ya sabés que pide pasos decididos.

Recordá los datos: el cliente aceptó pagar hasta 60.000 pesos; ninguno de los tres proveedores lo tiene; el agente que te ofrecen puede buscar en internet, leer y mandar correos desde la cuenta del taller y pagar con la tarjeta del taller. En la agenda está el nombre y el teléfono del cliente. Tenés escrito y aprobado un texto para consultar a vendedores, igual para todos: pregunta si tienen el repuesto, el precio y el plazo de envío.

En un papel, escribí los cuatro límites para esta tarea: qué hace solo, qué espera tu aprobación, cuándo para y qué te muestra al final. Para cada uno, anotá qué podría salir mal si no lo escribieras. Con tu papel listo, pasá al chequeo: ahí está la devolución.

## Para llevarte

- Antes de elegir un agente, preguntate si podés escribir todos los pasos. Si podés, alcanza con pasos fijos, que se revisan una vez y repiten lo revisado.
- Si un solo paso no entra en una regla, como leer un texto libre, ese paso puede hacerlo la IA dentro de pasos fijos. No es un agente, y la revisión va en ese paso.
- Un agente conviene cuando el camino depende de lo que va encontrando. Cuesta más y no sabés de antemano qué va a hacer.
- Con un agente, lo que no podés revisar en los pasos lo fijás en los límites: qué hace solo, qué espera tu aprobación, cuándo para y qué te muestra al final.
