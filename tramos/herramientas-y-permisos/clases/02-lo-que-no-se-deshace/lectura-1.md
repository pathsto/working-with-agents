# Deshacer no es corregir

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Trabajás en un taller de bicicletas de barrio, con dos personas más. Rita hace los arreglos y anota cada uno, a mano, en una hoja que cuelga del banco de trabajo: la **hoja del banco**. Todos los viernes hay que cerrar la semana, y se lo encargaron a un agente:

| Paso | Qué hace el agente | Cómo funciona la herramienta |
| --- | --- | --- |
| 1 | Marca como terminadas, en la planilla de órdenes, las que figuran terminadas en la hoja del banco | La planilla guarda cada versión y se puede volver a cualquiera |
| 2 | Les avisa a esos clientes que pueden retirar la bici el sábado, de 9 a 13 | El mensaje sale en el momento |
| 3 | Mueve a la papelera las fotos viejas. A cada bici se le sacan fotos al entrar, por si después hay un reclamo | Lo que va a la papelera se puede recuperar durante 30 días. Después se borra solo. También se puede vaciar antes |
| 4 | Le pide al proveedor los repuestos que faltan | El pedido se anula sin costo hasta las 18 del mismo día. Después se despacha y se cobra, sin devolución |

El viernes pasado el agente arrancó a las 17:30, cuando el taller cerraba, y terminó a las 17:40. Hizo todo sin preguntar: marcó 9 órdenes, mandó 9 avisos, movió 40 fotos y confirmó un pedido. Hubo tres errores:

- **La orden 118.** La hoja del banco decía «faltan las pastillas de freno». El agente la marcó como terminada y le avisó a Julián, que reparte con esa bici.
- **El pedido.** Faltaban 2 pastillas de freno. Pidió 20.
- **Las fotos.** Entre las 40 estaban las de la orden 97, que tiene un reclamo abierto por un rayón.

El sábado a las 9, Rita vio los dos primeros. Volvió la planilla a la versión anterior en un minuto. Pero Julián ya había cruzado la ciudad en colectivo para buscar la bici, y el pedido ya estaba despachado. Lo de las fotos lo notaron el miércoles, y las recuperaron de la papelera.

Tres errores parecidos, y lo que se pudo hacer con cada uno fue muy distinto.

## Tres preguntas

**Deshacer** es que todo quede como si la acción no hubiera pasado. **Corregir** es arreglar lo que se pueda después de que pasó. Mandarle a Julián otro mensaje, «perdón, todavía no está», es corregir: hay que hacerlo, pero no le devuelve la mañana.

Para saber de cuál se trata, hacé tres preguntas:

1. **¿Puede volver a como estaba?** ¿Hay una versión anterior, una papelera, un botón de anular?
2. **¿Hasta cuándo, y quién se daría cuenta antes?** Un plazo sirve si alguien mira a tiempo.
3. **¿Alguien ya hizo algo por esto?** Si una persona leyó, viajó, pagó o decidió, eso no vuelve.

Con las respuestas, cada acción cae en uno de tres grupos. Este es el viernes, resuelto:

| Acción | ¿Puede volver? | ¿Hasta cuándo? | ¿Alguien ya hizo algo? | Grupo |
| --- | --- | --- | --- | --- |
| Marcar la 118 en la planilla | Sí, a la versión anterior | Sin plazo | No por la planilla: por el aviso | **Se deshace** |
| Mover 40 fotos a la papelera | Sí | 30 días | No | **Se deshace con plazo** |
| Pedir 20 pastillas | Sí, anulando | Las 18, y a esa hora no miraba nadie | Después de las 18, el proveedor despachó | **Se deshace con plazo**, y el plazo se perdió |
| Avisarle a Julián | No | — | Sí: viajó | **No se deshace** |

Fijate en dos cosas. Un mismo error, creer que la 118 estaba lista, dejó dos consecuencias: la de la planilla se deshizo y la del aviso no. Por eso se mira cada acción y no «la tarea». Y las fotos y el pedido son del mismo grupo, pero terminaron distinto: el plazo de las fotos era largo y alguien miró a tiempo.

El nombre del botón tampoco ayuda acá. «Borrar» asusta y muchas veces se deshace. «Confirmar» o «avisar» suenan a trámite y muchas veces no.

## Mirá cómo funciona la tuya

Que haya una papelera no alcanza: hay que saber qué hace. En Google Drive, por ejemplo, lo que mandás a la papelera se borra de forma definitiva a los 30 días, y vaciarla lo borra en el momento. Además, mientras un archivo está en la papelera, las personas con las que lo compartiste lo pueden seguir abriendo. Si el error fue compartirlo, mandarlo a la papelera no lo deshace.

> **Fuente:** los 30 días, qué pasa al vaciar la papelera y quién sigue viendo el archivo salen de [Cómo borrar archivos en Google Drive](https://support.google.com/drive/answer/2375102?hl=es-419), de la ayuda de Google, sin licencia abierta: se enlaza y se resume con palabras propias. Otras herramientas funcionan distinto. Que una acción se pueda revertir o no cuente para medir el riesgo de una herramienta sale de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI, también sin licencia abierta. El caso, las tres preguntas y los tres grupos son propios de esta clase.
