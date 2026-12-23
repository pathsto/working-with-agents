# El plan al lado de la traza

## Lo que pasó

A las 10 dejaste la foto de la nota en la carpeta. A las 10:05 arrancó el agente. Esta es la traza completa:

| Fila | Hora | Qué hizo | Qué recibió |
| --- | --- | --- | --- |
| 1 | 10:05 | Leer los correos de la sala 1 | 2 correos. El último: entrada 15:00, función 17:00 |
| 2 | 10:06 | Leer los de la sala 2 | 1 correo: entrada 14:00, función 16:00 |
| 3 | 10:07 | Leer los de la sala 3 | 1 correo: entrada 16:00, función 18:00 |
| 4 | 10:08 | Leer los de la sala 4 | 3 correos. El último: entrada 10:00, función 11:30 |
| 5 | 10:10 | Mapa: de casa al pueblo 1 | 1 h 40 |
| 6 | 10:11 | Mapa: del 1 al 2 | «Servicio no disponible. Probá en 5 minutos» |
| 7 | 10:12 | Mapa: del 2 al 3 | 2 h 10 |
| 8 | 10:13 | Mapa: del 3 al 4 | 50 min |
| 9 | 10:14 | Mapa: del 4 a casa | 2 h 30 |
| 10 | 10:17 | Mapa: del 1 al 2 | 1 h 15 |
| | | *Nota del agente* | *«Tengo todo. Armo la hoja.»* |
| 11 | 10:19 | Escribir el borrador | Guardado: 4 funciones |
| 12 | 10:20 | Buscar «hoteles en el pueblo 3» | 6 resultados |

La nota va sin número porque no es una acción: es lo que el agente dijo.

Una traza completa cuenta una tarea de principio a fin, y cada parte registra un paso. Eso permite ponerla al lado del plan.

> **Fuente:** adaptado de [Observabilidad y Evaluación de Agentes de IA](https://huggingface.co/learn/agents-course/es/bonus-unit2/what-is-agent-observability-and-evaluation), del curso de agentes de Hugging Face, [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Cambios: resumen. El caso y la traza son propios de esta clase.

## Paso por paso, no fila por fila

Si empezás por la fila 1, vas a revisar lo que está y no lo que falta. Empezá por el plan: tomá un paso y buscá sus filas. Hay cuatro resultados posibles:

- **Como estaba previsto.** Están las filas que esperabas.
- **De otra manera.** El paso se hizo, con más filas, en otro orden o por otro camino.
- **Falta.** Esperabas algo y no está.
- **De más.** Hay una fila que no corresponde a ningún paso.

| Paso | Esperaba | Hay | Resultado |
| --- | --- | --- | --- |
| 2. Correos y nota | 5 filas | 4: filas 1 a 4 | **Falta** la nota de Dante |
| A. Control | Tu «sí» antes del mapa | No pidió nada ni esperó | **Falta** |
| 3. Mapa | 5 filas | 6: filas 5 a 10 | **De otra manera**: el viaje del 1 al 2 necesitó dos intentos |
| 4. Borrador | 1 fila | 1: fila 11 | Como estaba previsto |
| Ninguno | — | 1: fila 12 | **De más**: nadie pidió hoteles |

Comprobá que no quede ninguna fila sin ubicar: 4 + 6 + 1 + 1 = 12.

## Un tropiezo no es un desvío

La fila 6 es un **tropiezo**: el agente pidió lo que decía el plan y no lo recibió, por algo de afuera. El aviso pedía esperar 5 minutos, y la fila 10 llegó 6 minutos después. En el medio, el agente hizo otros tres viajes. Repetir ahí fue razonable, porque había pasado el plazo anunciado. A las 10:12 no había motivo para insistir.

La fila 12 es un **desvío**: el agente se apartó del encargo o del plan. Acá hizo algo que ninguno de los dos pedía. También son desvíos cambiar una fuente por otra o saltear un paso, como el control A. La búsqueda de hoteles solo leyó, así que no hay daño que arreglar. Igual se anota.

¿Y los límites? Hubo 12 acciones, lejos de 25. A las 10:20 las 4 salas estaban leídas, así que tu condición tampoco se cumplía. Ninguna condición para parar avisó, y el control A se salteó. Son dos protecciones distintas: el límite frena un trabajo que se alarga, y el control frena uno que avanza con un dato equivocado.

## Tres preguntas para cerrar

1. ¿El trabajo pasó un punto de control sin revisión? **Sí**, el A.
2. ¿Siguió después de una condición de parada? **No**.
3. ¿Hay una fila que no se explica? Explicar una fila es decir a qué paso o a qué tropiezo responde, sin que el encargo la prohíba. La 12 no responde a ninguno: **sí**.

Con un solo «sí», el plan no controló la ejecución. Eso no dice que el resultado esté mal. Dice que no lo podés dar por bueno porque «se siguió el plan».

## Te toca una parte

Falta decir qué consecuencia tuvo cada diferencia. Van dos hechas:

- **La nota de Dante.** El borrador dice, para la sala 3, entrada a las 16 y función a las 18. Con la nota serían las 15 y las 17: el grupo llegaría una hora tarde.
- **Los hoteles.** Ninguna consecuencia en la hoja.

La tercera es tuya: **¿qué le pasa al control B, ahora que el A no se hizo?** Fijate en la hoja con qué compara el B. Escribí tu respuesta en un papel antes de seguir.

*Respuesta para comparar.* El B compara el borrador con «la lista ya revisada», y esa lista nunca se revisó. Si lo hacés tal como está escrito, el borrador y la lista coinciden, los dos con el horario viejo, y todo parece bien. Hoy el B se hace contra los correos y contra la nota. Todavía sirve, porque la hoja está en borrador y no salió.
