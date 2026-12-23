# Lo que la traza no muestra

## Que no esté no siempre quiere decir que no pasó

Una traza guarda lo que el programa está preparado para guardar. La del viaje, por ejemplo, anota cada vez que el agente usa algo, con lo que pidió y lo que recibió, desde que empieza la conversación hasta el mensaje final. Con eso se arma esta lista:

| Queda en esta traza | No queda en esta traza |
| --- | --- |
| Abrir una página, leer un archivo, usar la calculadora | Comparar dos textos que ya había leído: no usa nada nuevo |
| Guardar un borrador | Qué dice ese borrador |
| Mandar un correo | Lo que una persona hace después con ese borrador |
| Lo que recibió en ese momento | Si eso era cierto, o si cambió más tarde |
| Esta conversación | Lo que hizo en otra |

Entonces, cuando una frase queda sin apoyo, falta una pregunta: **si lo hubiera hecho, ¿tendría que haber una fila?**

- **Sí.** Mandar un correo deja una fila. La traza está completa y no hay ninguna: en esta conversación no lo mandó.
- **No.** Comparar el aviso con la planilla que ya leyó no deja fila. No sabés si lo hizo. La traza no te lo va a decir.

En el segundo caso, no hace falta averiguar si el agente dijo la verdad. Hace falta saber si el aviso está bien, y eso se mira en otro lado: abrís el aviso y la planilla, y comparás vos.

## No todos los registros guardan lo mismo

Antes de leer una traza, fijate qué guarda. En un mismo producto puede haber más de una vista. Un ejemplo, consultado el 22 de diciembre de 2026: las empresas que usan Claude Cowork pueden recibir un **log**, el registro que un programa guarda de lo que hace. Según su ayuda, en las versiones actuales trae qué herramienta usó, si funcionó o falló y cuánto tardó. Lo que se le pidió, y el nombre exacto de algunas herramientas conectadas, no vienen, salvo que alguien lo active.

Con un log así, el viaje se vería de esta forma:

> Abrir página: falló. Abrir página: falló. Buscar en la web: bien. Leer planilla: bien. Leer archivo: bien. Calculadora: bien. Crear borrador: bien.

Seguís viendo que la página falló. Ya no ves que los datos eran de hace dos años, ni que la cuenta usó 28.

Y «bien» quiere decir que la herramienta funcionó. La calculadora hizo bien una división equivocada.

> **Fuente:** lo que guarda ese log sale de [Monitorear la actividad de Claude Cowork con OpenTelemetry](https://support.claude.com/es/articles/14477985-monitorear-la-actividad-de-claude-cowork-con-opentelemetry), de la ayuda de Claude, sin licencia abierta: se enlaza y se resume con palabras propias. Puede cambiar: es un ejemplo, no una regla para todos los productos. La tabla, la pregunta y la versión corta de la traza son propias de esta clase.

## Dónde mirar cuando la traza no alcanza

- **¿Está bien el resultado?** Se compara con la fuente. La traza dice de dónde salió un dato, no si sigue vigente.
- **¿Pasó algo afuera?** Se mira donde quedaría la huella: los correos enviados, el historial de la planilla, la persona que lo recibió.
- **¿El log está recortado?** Se busca la vista completa. Si no hay, se dice: «esto no lo pude comprobar».

Cuidado con el tiempo. Si abrís hoy una página que el agente leyó ayer, ves lo que dice hoy.

## Para llevarte

- La traza la anota el programa. Las notas, el razonamiento y el mensaje final los escribe el agente: dicen qué buscar, no qué pasó.
- Buscá la primera fila que se aparta del plan, y seguí hasta el final.
- A cada frase del mensaje, su fila: lo muestra, muestra otra cosa o ninguna alcanza. Que lo muestre dice que pasó, no que esté bien.
- Si queda sin apoyo, preguntá si tendría que haber una fila. Lo que la traza no guarda se comprueba en otro lado.

## Decidilo solo

El viaje sigue. Pasan tres cosas:

- **El aviso que llegó.** A las 11:40, varias personas del centro recibieron el aviso por correo, con los 8.000 pesos. Alguien dice: «El agente lo mandó sin permiso». La traza terminó a las 10:06.
- **El precio de hoy.** A la tarde, la página del museo vuelve a abrir. Dice 2.500 pesos por persona. Un compañero dice: «El agente se inventó los 2.000».
- **La pantalla del teléfono.** Desde el teléfono, la misma conversación muestra solo esto: «Usó herramientas 7 veces», y abajo, el mensaje final.

En un papel, para cada una, escribí qué sabés, qué no y qué mirás. Con tu papel listo, pasá al chequeo: ahí está la devolución.
