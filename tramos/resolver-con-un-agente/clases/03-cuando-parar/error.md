# El recetario

Caso propio y ficticio. Una cooperadora arma un recetario con 24 recetas familiares escritas a mano. Un agente tiene que pasar cada foto a un archivo de texto. Antes de empezar, a las 11, se escribieron tres condiciones para parar:

- El programa se detiene a las 60 acciones.
- Al agente se le pidió: «Si una foto no se lee, no la abras más de dos veces: anotala en Dudosas y seguí».
- A las 11:30, Inés mira la traza. Si hay menos de 12 recetas guardadas, lo detiene.

La traza guarda todo lo que el agente usó. Pasar una receta lleva dos acciones: leer la foto y guardar el archivo.

| Fila | Hora | Qué hizo | Qué recibió |
| --- | --- | --- | --- |
| 1 | 11:00 | Leer la carpeta | 24 fotos |
| 2 | 11:01 a 11:12 | Pasar las recetas 1 a 9 (18 acciones) | 9 archivos guardados |
| 3 | 11:13 | Leer la foto 10 | «Imagen borrosa, no se lee» |
| 4 | 11:14 | Leer la foto 10 | «Imagen borrosa, no se lee» |
| 5 | 11:15 | Leer la foto 10, con más contraste | Se lee todo, menos la cantidad de harina |
| 6 | 11:16 | Guardar la receta 10 y anotar la harina en Dudosas (2 acciones) | Guardado |
| 7 | 11:17 a 11:24 | Pasar las recetas 11 a 16 (12 acciones) | 6 archivos guardados |
| 8 | 11:25 a 11:28 | Leer la foto 17 (4 acciones) | «Imagen borrosa, no se lee», las cuatro veces |

Inés estaba mirando antes de hora. A las 11:29 vio la fila 8 y apretó «Detener».

Un compañero escribió estas notas, muy seguro. **Tiene tres afirmaciones equivocadas.**

1. La fila 5 no fue dar vueltas: cambió el contraste de la foto, y esa vez recibió casi toda la receta.
2. Con el límite de 60 acciones puesto en el programa, el agente no podía ponerse a repetir la misma lectura.
3. Lo que Inés iba a mirar a las 11:30 no la obligaba a cortar: a esa altura había 16 recetas guardadas, más que las 12 que pedía la condición.
4. Lo de la foto 17 pasó por falta de firmeza. Si el pedido dice «NUNCA más de dos veces», la próxima vez el agente lo va a cumplir.
5. Con un límite de 35 acciones, el programa se hubiera detenido antes de llegar a la foto 17, mientras las recetas salían bien.
6. Cortar a las 11:29 fue un error: después de 16 recetas y media hora de trabajo, había que dejarlo terminar la 17.
7. Que la foto 17 no se lea no dice nada de las fotos 18 a 24. Esas se pueden encargar aparte, salteando la 17.
8. Las 16 recetas guardadas todavía no están revisadas. Que el archivo exista no dice que las cantidades sean las de la foto.

Antes de razonar cada una, anotá tu primer veredicto: correcta o equivocada. Después aplicá lo de la clase: quién mira cada condición, qué cambió entre un intento y otro, y qué se decide mirando para adelante. Contá las acciones si hace falta. Para cada afirmación equivocada, escribí qué la refuta y cómo la escribirías vos. Para cada afirmación correcta, señalá la fila o la regla que la respalda. Guardá tu dictamen antes de abrir la solución.
