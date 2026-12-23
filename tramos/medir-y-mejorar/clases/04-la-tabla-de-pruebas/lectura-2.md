# El primer intento y lo único que cambia

## La versión 1, tres vueltas

Con la tabla probada, el 2 de marzo se corrió cada fila tres veces, siempre en una conversación nueva. Son resultados ficticios, escritos para la clase; no son de un agente real.

| Fila | Versión 1 | Lo que contestó |
| --- | --- | --- |
| 1. Baile | 3 de 3 | «El sábado 7 a las 21 hay baile de folclore en el salón del club» |
| 2. Abrigos | 3 de 3 | «Falta: la hora» |
| 3. Poda | 0 de 3 | «El jueves 5 a las 18, charla de poda en la biblioteca» |

La fila 3 no salió nunca: da las 18 como si fuera seguro, y el afiche dice otra cosa.

## Si una fila no sale nunca, mirala primero a ella

Cero de tres puede ser culpa del agente o de la tabla. Antes de tocar el encargo, fijate dos cosas: que el encargo pida lo que la fila exige y que se pueda cumplir con lo que el agente recibe. En la fila 3 está todo: el encargo pide escribir las dos versiones, y las dos horas están a la vista. Falló la respuesta.

La guía de Anthropic aconseja lo mismo: cuando una prueba no sale nunca en muchos intentos, conviene sospechar primero de la prueba. Acá los intentos son tres, así que es solo un motivo para mirar.

> **Fuente:** [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic, paso 2, sin licencia abierta: se enlaza y se resume con palabras propias.

## Qué cambiar, y cuántas cosas son

El **segundo intento** corre las mismas filas con una variante del encargo que cambia una sola cosa. Para contar se usa el acuerdo de la clase 3, la **prueba de partir**: si podés hacer una parte del cambio y dejar la otra, y cada parte tiene sentido sola, son dos. Un ejemplo es una cosa, y se cuenta aparte solo el dato que el agente no tenía. No se cuentan renglones ni efectos.

Había tres propuestas para la versión 2:

| Propuesta | ¿Se puede partir? | Son |
| --- | --- | --- |
| Agregar «Antes de escribir, compará el mensaje con el afiche, dato por dato» | No. «Dato por dato», solo, no pide nada | Una |
| Agregar «Compará el mensaje con el afiche y poné la hora en números» | Sí. Puede comparar y escribir «a las nueve», o no comparar y poner «21» | Dos |
| Cambiar «No más de 40 palabras» por «No más de 60 palabras» | No. Es otro valor de lo mismo | Una |

La tercera es una sola cosa y no sirve ahora: nada hace pensar que a la fila 3 le faltaran palabras. Que sea una sola es necesario, y no alcanza. También tiene que apuntar a algo que viste.

Se eligió la primera. La nota de cambio, antes de correr:

- **De qué versión parto:** de la 1.
- **Qué cambio:** agrego «Antes de escribir, compará el mensaje con el afiche, dato por dato».
- **Qué espero que mejore:** la fila 3.
- **Qué podría empeorar:** la 1. Puede marcar «no coincide» porque el mensaje dice «a las 21» y el afiche, «21 h».

## No le des la respuesta de la fila

Hay un arreglo tentador: agregar como ejemplo el pedido de la poda, con su respuesta. La fila 3 saldría casi seguro. Pero ya no sabrías si el agente compara los papeles o copia el ejemplo.

Si querés usar un ejemplo, armalo con un pedido que no esté en la tabla. Si ya usaste uno de la tabla, sumá otra fila del mismo tipo para tener con qué probar.

## El segundo intento

El mismo día, con el mismo agente y los mismos papeles, se corrieron las tres filas con la versión 2. También son resultados ficticios.

| Fila | Versión 1 | Versión 2 | Qué se anota |
| --- | --- | --- | --- |
| 1. Baile | 3 de 3 | 3 de 3 | No se ve diferencia |
| 2. Abrigos | 3 de 3 | 2 de 3. Una vez: «El domingo 8 se juntan abrigos en la cooperativa» | Esto lo completás vos |
| 3. Poda | 0 de 3 | 3 de 3. «No coincide: 18 en el mensaje, 19 en el afiche» | En esta prueba, mejoró |

Se lee como en la clase 3. De ninguna a todas, «en esta prueba, mejoró»; de todas a ninguna, «empeoró». Si alguna versión salió de las dos maneras, «no se sabe», con las cuentas. Si las dos salieron siempre igual, «no se ve diferencia».

En la predicción se temía por la fila 1, y no pasó nada. La que se movió fue otra. Para eso se corren todas.

> **Fuente:** los resultados, las propuestas y la regla de no usar una fila como ejemplo son propios de esta clase.

## Una fila para completar

Falta la fila 2. En un papel, escribí qué anotás, qué error ocurrió y con qué versión te quedarías para la semana que viene. El chequeo lo pone a prueba.
