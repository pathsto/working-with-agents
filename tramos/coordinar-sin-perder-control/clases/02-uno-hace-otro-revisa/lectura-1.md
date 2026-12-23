# Qué recibe quien revisa

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Una escuela de música de barrio presta instrumentos. Estás a cargo de la hoja que lo explica a las familias. Las reglas las decide la comisión de la escuela, y están en el reglamento:

| N.º | Reglamento de préstamos |
| --- | --- |
| **R1** | Se prestan instrumentos a quienes están inscriptos en un taller |
| **R2** | Se retiran los lunes y los miércoles, de 17 a 19, con la credencial del taller |
| **R3** | Al retirar se dejan 20.000 pesos de depósito. Se reintegran cuando el instrumento vuelve en buen estado |
| **R4** | Si se rompe una cuerda, la repone quien tiene el instrumento. Los demás arreglos los paga la escuela |
| **R5** | Se devuelve la última semana de clases. El préstamo se puede renovar una sola vez, y solo si nadie espera ese instrumento |

Le hiciste este encargo a un agente:

> «Hacé una hoja para las familias sobre el préstamo de instrumentos, a partir del reglamento. Tiene que decir quién puede pedir uno, cuándo se retira y con qué hay que ir, cuánta plata hace falta, qué pasa si se rompe algo, y cuándo se devuelve y si se puede renovar. Que entre en media carilla. No agregues nada que el reglamento no diga: si falta algo, avisame.»

Volvió la hoja. Las frases están numeradas para poder señalarlas:

> **H1.** Puede pedir un instrumento quien esté inscripto en un taller.
>
> **H2.** Se retira los lunes y los miércoles, de 17 a 19.
>
> **H3.** El préstamo cuesta 20.000 pesos.
>
> **H4.** Si se rompe una cuerda, la repone quien tiene el instrumento. Los demás arreglos los paga la escuela.
>
> **H5.** Se devuelve la última semana de clases y se puede renovar.

Y con la hoja, una explicación:

> «Comparé todo con el reglamento. Puse que cuesta 20.000 pesos porque es lo que paga cada familia al retirar. Quedó clara y completa.»

Los textos se escribieron para la clase como si fueran de agentes: no son la salida de un agente real.

## Dos papeles

En el tramo Revisar y verificar revisabas vos. En esta clase, **uno hace** la hoja y **otro la revisa** antes de que te llegue. Los dos pueden ser agentes, o uno puede ser una persona. Anthropic llama **evaluator-optimizer** a una versión de este reparto: uno genera, otro evalúa y devuelve comentarios, y se repite. Dice que rinde sobre todo cuando hay criterios claros para evaluar y cada vuelta mejora algo que se puede medir.

Vos seguís en el mismo lugar que cuando coordinabas especialistas: elegís qué recibe cada uno y respondés por la hoja.

## La misma hoja, revisada dos veces

**Primera vez.** A quien revisa se le pasaron la hoja y la explicación. Contestó:

> «Muy buena hoja, clara y completa. Los 20.000 pesos son lo que se paga al retirar. Aprobada.»

**Segunda vez.** Otro agente recibió el encargo, el reglamento y la hoja. Entre otras cosas, contestó:

> «H3 dice que el préstamo "cuesta" 20.000 pesos. R3 dice que es un depósito y que se reintegra. Una familia puede no pedir el instrumento por creer que es un gasto.»

La primera revisión comparó la hoja con lo que decía quien la hizo. Las dos cosas salieron de la misma cabeza, así que coincidieron. La segunda la comparó con el reglamento.

De ahí sale qué se pasa y qué no:

| Pieza | ¿Se le pasa? | Para qué |
| --- | --- | --- |
| **El encargo** | Sí | Para ver si está todo lo que se pidió |
| **La fuente** | Sí | Para ver si lo que dice es cierto |
| **El resultado** | Sí, con la lista de lo que faltó o quedó dudoso, si vino una | Es lo que se revisa |
| **La explicación de por qué quedó bien** | No, hasta que termine de revisar | Adelanta la conclusión |
| **Tu opinión: «me encantó», «ya está casi lista»** | No | También la adelanta |

A veces la explicación trae un dato: «puse 18 a 20 porque la comisión cambió el horario ayer». Ese dato no se tira. Se comprueba con la comisión y se le pasa a quien revisa como una fuente más, con su origen.

## Qué se sabe de esto

- **La explicación pesa.** Un estudio de 2026 les dio a seis modelos código con una falla de seguridad conocida. Cuando el pedido afirmaba que esa falla no estaba, cinco de los seis la detectaron mucho menos: entre 16 y 94 puntos porcentuales menos. En el otro la baja fue más chica: unos 7 puntos. En las pruebas con herramientas de revisión, sacar la descripción y los comentarios del cambio recuperó los casos que se habían perdido por eso.
- **Tu opinión también.** En 2023, otro equipo probó cinco asistentes. Sus comentarios sobre un mismo texto solían ser más favorables si la persona decía que le gustaba o que lo había escrito, y menos si decía que no.

El primero es sobre código, con afirmaciones falsas puestas a propósito. El segundo usó asistentes de hace años. Ninguno dice cuánto le pasa al agente que uses hoy. Alcanzan para no adelantarle la conclusión.

> **Fuente:** el nombre evaluator-optimizer y cuándo rinde salen de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias. El primer estudio es [When AI Agrees Too Much: Manipulating Automated Code Review via Bias Injection](https://arxiv.org/abs/2603.18740), de Georgios Alexopoulos, Nikolaos Alexopoulos, Diomidis Spinellis y Dimitris Mitropoulos, 2026, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). El segundo, [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548), de Mrinank Sharma y otros, 2023, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios en los dos: traducción, resumen y la aclaración sobre lo que no dicen. El caso y la tabla son propios de esta clase.

## El encargo de quien revisa, resuelto

Lleva las mismas cuatro cosas que el de un especialista:

| Parte | Encargo |
| --- | --- |
| **Qué tiene que lograr** | Encontrar en qué se aparta la hoja del encargo o del reglamento, antes de que llegue a las familias |
| **Con qué** | El encargo, el reglamento y la hoja. Si tenés una lista de chequeo para textos así, también |
| **Hasta dónde** | Señala. No corrige la hoja, no la manda y no opina sobre el estilo |
| **Qué devuelve** | Una observación por problema: qué frase, contra qué línea y qué cambia para una familia. Al final, qué comparó y qué no pudo comprobar. Si no encuentra nada, lo dice |

La última línea importa. Si solo le pedís errores, «no encontré nada» parece una respuesta mal hecha.
