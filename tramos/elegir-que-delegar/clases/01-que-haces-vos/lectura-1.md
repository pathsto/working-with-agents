# Lo que queda de tu lado

## Qué es un agente

La guía de OpenAI sobre agentes los compara con el software de siempre: un programa común te ayuda a hacer un trabajo; un agente lo lleva adelante él, en tu lugar y con bastante autonomía. Anthropic marca una diferencia útil: un **workflow** (flujo de trabajo) sigue pasos fijados de antemano, mientras que un **agente** (*agent*) usa un modelo de IA para decidir él mismo qué pasos dar y qué herramientas usar.

Un ejemplo de cada uno:

- Un programa que todos los lunes a las 9 manda el mismo recordatorio a la misma lista sigue pasos fijos. No decide nada.
- Un agente que recibe «organizá la invitación a la asamblea» decide si abre primero la planilla de socios o el borrador del año pasado, qué escribe y a quién se lo manda.

Las dos fuentes aconsejan lo mismo: antes de pensar en un agente, fijate si un programa con pasos fijos resuelve la tarea; si la resuelve, el agente sobra. Anthropic agrega que un agente suele costar más tiempo y dinero, y que sus errores se pueden ir sumando de un paso al siguiente.

Lo que no cambia con ninguna herramienta: el agente trabaja **en tu nombre**. Lo que manda, lo manda tu cuenta; lo que promete, lo prometiste vos. Delegar una tarea no es delegar la responsabilidad por el resultado.

> **Fuente:** la comparación con el software común y el consejo de probar primero con pasos fijos salen de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI; la diferencia entre workflow y agente, el costo y los errores que se suman salen de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Erik S. y Barry Zhang, Anthropic. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias. Los ejemplos son propios.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Sos parte de la comisión de un club de barrio y estás a cargo de la secretaría. El club hace su asamblea anual un sábado a las 10, en el salón.

| Dato | Valor |
| --- | --- |
| Socios en el padrón | 180 |
| Socios con correo | 157 |
| Socios sin correo | 23: reciben un aviso impreso |
| Qué guarda el padrón | Una planilla con nombre, número de socio, correo, teléfono y si debe cuotas |
| Quién aprueba el orden del día | La comisión, en su reunión del martes |
| Balance del año | 12 páginas, preparado por la tesorería |
| Cuándo sale la invitación | El viernes |

El trabajo tiene seis partes:

1. Fijar el orden del día.
2. Escribir el borrador de la invitación.
3. Resumir el balance en una página.
4. Armar la lista de envío desde el padrón.
5. Enviar la invitación a los 157 socios con correo.
6. Responder las consultas que lleguen al correo de la secretaría.

## Tres lugares para cada parte

La ficha de decisión que vas a armar en este tramo pone cada parte en una de tres columnas:

- **Decidís vos.** Lo que define el trabajo y te hace responsable: el objetivo, los límites y la aprobación final.
- **Delegás y revisás.** El agente lo hace y vos lo revisás antes de usarlo.
- **No se delega.** No se le pasa al agente, ni siquiera para preparar.

Para decidir la columna sirven cuatro preguntas. Esta lectura usa dos; las otras dos vienen en las lecturas siguientes.

- **¿De quién es esta decisión?** Si es tuya o de quienes representás, la decidís vos. El agente puede ayudarte a ordenar opciones, pero no elige.
- **¿Se puede deshacer si sale mal?** Si no se puede, el agente puede preparar, pero la acción espera tu aprobación.

La segunda pregunta sale de la guía de OpenAI: pide que una persona controle las acciones riesgosas, las que no tienen vuelta atrás o arriesgan mucho, mientras no haya razones para confiar en el agente; entre sus ejemplos está hacer un pago. También pide devolverle el control a una persona cuando el agente falla varias veces seguidas.

> **Fuente:** los dos momentos de supervisión humana salen de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI, sin licencia abierta, resumidos con palabras propias. Las tres columnas y las preguntas son propias de esta clase.

## Un caso resuelto

Tres de las seis partes del club, pregunta por pregunta.

**Parte 1, fijar el orden del día.** ¿De quién es la decisión? De la comisión: qué se vota en la asamblea se decide en nombre del club. Va a **decidís vos**. Un agente podría juntar los temas que propusieron los socios durante el año, pero cuáles entran lo aprueba la comisión el martes.

**Parte 2, escribir el borrador de la invitación.** ¿De quién es la decisión? Lo que dice la invitación ya está decidido: el día, la hora, el lugar y el orden del día aprobado. Redactarla no decide nada nuevo. ¿Se puede deshacer? Un borrador se corrige cuantas veces haga falta. Va a **delegás y revisás**: el agente escribe y vos comprobás que la fecha, la hora, el lugar y los puntos coincidan con lo aprobado.

**Parte 5, enviar la invitación a los 157 socios.** ¿Se puede deshacer? No: un correo enviado no se puede retirar, y un error llega a 157 personas a la vez. El agente puede dejar los correos listos, pero el envío espera tu aprobación. La parte se parte en dos: preparar va a **delegás y revisás**; aprobar el envío, a **decidís vos**.

| Parte | Columna | La pregunta que decide |
| --- | --- | --- |
| 1. Orden del día | Decidís vos | ¿De quién es la decisión? De la comisión |
| 2. Borrador | Delegás y revisás | Nada nuevo que decidir y se puede corregir |
| 5. Envío | Prepara el agente; aprobás vos | ¿Se puede deshacer? No |
