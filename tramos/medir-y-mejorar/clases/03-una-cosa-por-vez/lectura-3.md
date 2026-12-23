# Cuando cambió algo más

## Lo que cambia sin que toques el encargo

La prueba de partir mira todo lo que recibe el agente, y también al agente. Entre una corrida y otra puede cambiar:

- **El agente.** Otro producto, otro modelo, otra opción activada. A veces el proveedor lo actualiza y no avisa.
- **La fuente.** Una hoja con otro precio.
- **Lo que entra.** Otra consulta, o la misma en una conversación que ya tenía respuestas a la vista.

Si agregaste una línea y además cambió algo de esto, ya no cambiaste una sola cosa.

En el estudio de la lectura anterior, una misma actualización del modelo mejoró los resultados de unos prompts y empeoró los de otros. Un encargo que elegiste con cuidado puede dejar de ser el mejor sin que lo toques.

> **Fuente:** resumido y traducido de [(Why) Is My Prompt Getting Worse?](https://arxiv.org/abs/2311.11123), de Wanqin Ma, Chenyang Yang y Christian Kästner (2023), introducción y sección 3.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen.

## Qué hacer entonces

**Volvé a correr la versión anterior ahora**, con el agente y la fuente de hoy. Ese es tu nuevo antes. El viejo se guarda con su fecha, pero no se usa para comparar.

Para que pase menos, corré las dos versiones el mismo día y anotá la fecha, el producto y el modelo, si lo muestra. No asegura que todo lo demás quedó igual, porque puede haber cambios que no ves. Saca los que sí podés controlar.

Si lo que cambió es la fuente, también hay que rehacer lo esperado en los casos que usan el dato que cambió. Si cambió solo el agente, las fichas quedan igual. En los dos casos se vuelven a correr todos.

## ¿Nunca se cambian dos cosas?

Se puede, y a veces conviene. Si el texto lo necesitás hoy, no lo vas a volver a pedir y solo importa que quede bien, cambiá lo que haga falta y revisá el resultado. Lo que perdés es saber **cuál** de los cambios fue.

También pasa en el trabajo. En una empresa se miraron 57 sesiones de personas que corregían sus prompts, elegidas entre las largas y con muchos cambios. Alrededor de una de cada cinco ediciones cambiaba más de una cosa a la vez. No dice cuánto pasa en otros lugares. Los autores señalan que puede parecer más eficiente, pero que complica seguir qué efecto tuvo cada cambio.

> **Fuente:** [Exploring Prompt Engineering Practices in the Enterprise](https://arxiv.org/abs/2403.08950), de Michael Desmond y Michelle Brachman (2024), sin licencia abierta: se enlaza y se resume con palabras propias.

Si cambiaste dos y después querés saber cuál fue, volvé a la versión anterior y probá cada una sola. Puede pasar que ninguna haga nada sola y que hagan falta las dos juntas. Eso también es una respuesta.

## Decidir y dejar escrito

Con los resultados a la vista se completa la nota de cambio:

| | Se agrega después de correr |
| --- | --- |
| **Qué mejoró** | Caso por caso, con las cuentas |
| **Qué empeoró** | Lo mismo. Si no empeoró nada en esta prueba, se escribe |
| **Qué no se sabe** | Las filas mezcladas |
| **Qué decido** | Me quedo con la nueva, vuelvo a la anterior o corro más veces |

Depende de qué error hace más daño, no de qué total es más alto. Y la próxima vuelta parte de una versión guardada, con su número. Puede ser la nueva o la vieja: lo que importa es que digas cuál.

## Para llevarte

- Si el cambio se puede partir en dos y cada parte tiene sentido sola, son dos cosas.
- Se corren todos los casos con las dos versiones, contra lo mismo que esperabas antes.
- Cambiar una cosa dice qué fue distinto. Repetir muestra cuánto varía. Con pocas corridas se cuenta lo que pasó, sin porcentajes ni promesas.
- Si cambió el agente o la fuente, volvé a correr la versión anterior.

## Decidilo solo

Con la versión 2 de los disfraces, en esa prueba, mejoró el astronauta y empeoró el lunes. Hay dos propuestas para la próxima vuelta:

- **R.** Volver a la versión 1 y agregarle: «Si preguntan por un disfraz que la hoja no nombra, decí que no figura.»
- **S.** Seguir con la versión 2, agregar a D3 «Los lunes está cerrado» y, de paso, pasar a otro agente que te recomendaron.

En un papel, para cada una: de qué versión parte, cuántas cosas cambia, qué casos correrías y qué vas a poder decir si todo sale bien. Con tu papel listo, pasá al chequeo: ahí está la devolución.
