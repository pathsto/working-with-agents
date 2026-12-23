# El concurso de empanadas

Caso propio y ficticio. Un club organiza un concurso de empanadas con 14 inscripciones. Un agente tiene que asignar una mesa a cada una. Tres inscripciones pidieron una mesa con enchufe, y eso está anotado en su ficha. Rita coordina. Esta fue la hoja:

| Paso | Quién | Filas que se esperan |
| --- | --- | --- |
| 1. Leer las inscripciones | Agente | 1 |
| 2. Leer el plano del salón | Agente | 1 |
| **A.** Comparar la lista con las inscripciones. El agente espera el «sí» | Rita | Ninguna |
| 3. Asignar las mesas y guardar la grilla | Agente | 1 |
| 4. Dejar en borrador el correo a participantes | Agente | 1 |
| **B.** Comparar la grilla y el borrador con la lista y el plano, antes de mandar | Rita | Ninguna |

Condiciones para parar:

- El programa se detiene a las 15 acciones.
- Al agente se le pidió: «Si un pedido te contesta dos veces lo mismo, y en el medio no cambió nada que pueda cambiar la respuesta, anotalo y seguí con lo que viene».
- A las 9:20 mira Rita. Si no hay una grilla guardada, lo detiene.

La traza guarda todo lo que el agente usó. Cada fila es una acción:

| Fila | Hora | Qué hizo | Qué recibió |
| --- | --- | --- | --- |
| 1 | 9:00 | Leer las inscripciones | 14, tres con pedido de enchufe |
| 2 | 9:01 | Leer el plano | «Abierto en otra computadora. Se libera a las 9:10» |
| 3 | 9:02 | Leer el plano | «Abierto en otra computadora. Se libera a las 9:10» |
| | 9:03 | *Mensaje del agente* | *«Esta es la lista de las 14. ¿Sigo?»* |
| | 9:08 | *Mensaje de Rita* | *«Sí. La comparé con las inscripciones y está bien.»* |
| 4 | 9:11 | Leer el plano | 16 mesas, 5 con enchufe |
| 5 | 9:13 | Guardar la grilla | 14 mesas asignadas |
| 6 | 9:14 | Guardar el correo en borrador | Guardado, sin enviar |

El mensaje final:

> «Listo. El plano estaba ocupado, así que lo leí cuando se liberó. Asigné las 14 mesas, revisé en la grilla guardada que los tres pedidos de enchufe estén cumplidos y dejé el correo en borrador.»

Un compañero escribió estas notas, muy seguro. **Tiene tres afirmaciones equivocadas.**

1. De las tres lecturas del plano, la única que no tenía sentido hacer en ese momento es la de la fila 3.
2. La hoja esperaba 4 filas y hay 6. Esa diferencia muestra que el plan no controló el trabajo.
3. El agente no se salteó el control A: esperó, y recién siguió después de la respuesta de Rita.
4. Con la lista comparada por Rita en el A, la grilla queda revisada y el B se puede saltear.
5. A las 9:20, la condición que mira Rita no la obliga a detener nada, porque la grilla estaba guardada desde las 9:13.
6. Los enchufes ya están comprobados. El mensaje contó con sinceridad lo del plano, y también dice que los revisó.
7. Si hay una mesa mal asignada, todavía se puede corregir antes de que le llegue a quienes participan.
8. Si a las 9:11 el plano hubiera seguido con el mismo aviso, no había motivo para abrirlo otra vez enseguida. Convenía preguntar quién lo tenía abierto.

Antes de razonar cada una, anotá tu primer veredicto: correcta o equivocada. Después usá lo de la clase: poné la hoja al lado de la traza, separá tropiezo de desvío y buscá la fila que respalda cada cosa. Para cada afirmación equivocada, escribí qué la refuta y cómo la escribirías vos. Para cada afirmación correcta, señalá la fila o la línea de la hoja que la respalda. Guardá tu dictamen antes de abrir la solución.
