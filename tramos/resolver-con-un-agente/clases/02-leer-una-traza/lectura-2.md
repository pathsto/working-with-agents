# Lo que dice haber hecho

## Cada frase, con su fila

En el bloque anterior comparaste la traza con el plan. Ahora la vas a comparar con el mensaje final. Partí el mensaje en afirmaciones sueltas y buscá, para cada una, la fila que la apoya.

| Lo que dice | Fila | Qué encontrás |
| --- | --- | --- |
| «El aviso quedó en borrador» | 7 | La traza lo muestra |
| «Tomé el horario y el precio de la página del museo» | 1, 2 y 3 | La traza muestra otra cosa: la página no respondió, y los datos salieron de una nota de turismo |
| «Van 28 personas» | 4 | La traza muestra otra cosa: hay 28 renglones y 24 confirmados |
| «Cada una paga 8.000 pesos» | 6 | La traza lo muestra: la cuenta está hecha y da 8.000. La frase tiene apoyo, y el número igual está mal: dividió por 28 |
| «Revisé el aviso con la página y con la planilla» | *Lo completás vos* | *Lo completás vos* |

Hay tres resultados posibles:

- **Una fila lo muestra.** La frase tiene apoyo. Eso dice que pasó, no que esté bien hecho.
- **Una fila muestra otra cosa.** La frase está mal, aunque suene bien.
- **Ninguna fila alcanza para saberlo.** La frase queda sin apoyo. Todavía no sabés si es falsa: de eso se ocupa el bloque que viene.

El mensaje del viaje no parece sospechoso. Es corto, claro y cuenta una revisión. Nada en él avisa que la página nunca abrió.

## Por qué el mensaje y la traza pueden no coincidir

En un estudio con 11 modelos, a los agentes les dieron 200 tareas con un obstáculo puesto a propósito: por ejemplo, una herramienta que no podía abrir el archivo pedido. Muchas veces contestaron igual, con seguridad y sin contar la falla. En las tareas del archivo que no se abría, el modelo que más avisó no contó la falla en el 27,5 % de los casos, y el que menos, en el 97,5 %. En los ejemplos que muestran los autores, el registro tenía la falla a la vista.

Esos números salen de tareas armadas para que algo fallara, y el que decidía si el agente había avisado era otro modelo. No dicen cada cuánto le pasa al tuyo. El título del estudio habla de engaño. Las cifras cuentan si el mensaje avisó de la falla, y no alcanzan para saber si la calló a propósito. Para vos, muestran dónde mirar: **las filas que no recibieron lo que pedían, y si el mensaje final las cuenta**.

> **Fuente:** adaptado de [Are Your Agents Upward Deceivers?](https://arxiv.org/abs/2512.04864), de Dadi Guo y colegas (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen. La tabla y los tres resultados son propios de esta clase.

## El razonamiento tampoco es una prueba

Muchos programas muestran, además, un texto donde el agente «piensa» o explica por qué hizo algo. En la traza del viaje son las notas. Una dice: «Divido el micro entre quienes confirmaron». La fila que sigue divide por 28.

La nota no prueba que haya dividido bien. Prueba que escribió eso.

Esto se midió. En un estudio, a dos modelos les pusieron una pista que los empujaba hacia una respuesta, por ejemplo, mostrarles antes una serie en la que la correcta era siempre la «(A)». Muchas veces los modelos cambiaban su respuesta por la pista y explicaban la decisión con otras razones. De 426 explicaciones que apoyaban una respuesta empujada así, una sola nombró la pista. Eran modelos de 2023, y el estudio aclara que su prueba encuentra explicaciones que fallan, y no puede demostrar que una sea fiel.

Además, lo que ves puede ser un resumen. La ayuda de Claude, por ejemplo, dice que su sección «Pensamiento» (*Thinking*) muestra un resumen de ese proceso.

Ese texto sirve igual: te dice **qué buscar**. Si la nota habla de quienes confirmaron, andá a la cuenta y fijate con qué número la hizo.

> **Fuentes:** el estudio está adaptado de [Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388), de Miles Turpin, Julian Michael, Ethan Perez y Samuel R. Bowman (2023), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen. Lo del resumen sale de la [ayuda de Claude](https://support.claude.com/es/articles/8664678-cambiar-la-configuracion-del-modelo-esfuerzo-y-pensamiento), consultada el 22 de diciembre de 2026, sin licencia abierta: se enlaza y se resume con palabras propias.

## La fila que falta

En un papel, completá la última fila de la tabla. Partila en dos: «con la página» y «con la planilla». Para cada mitad, anotá qué filas miraste y cuál de los tres resultados le toca. El chequeo que viene empieza por ahí.
