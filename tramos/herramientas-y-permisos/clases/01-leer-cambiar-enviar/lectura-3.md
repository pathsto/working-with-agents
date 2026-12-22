# Los permisos se suman y quedan

## Lo que lee puede salir por donde envía

Hasta ahora miraste los permisos de a uno. Pero el agente los tiene todos juntos, y dos permisos que por separado parecen razonables pueden no serlo juntos.

El caso que más importa es **leer y enviar**. Un agente que lee la planilla de reservas y no envía nada puede poner un teléfono en un borrador, y vos lo ves antes de usarlo. Un agente que manda mensajes al grupo y solo lee la programación puede mandar un horario equivocado, pero no un teléfono, porque no lo tiene. Con los dos permisos, un teléfono puede llegar a 240 personas.

De ahí sale una pregunta para la tabla entera: **si algo de lo que puede leer saliera por donde puede enviar, ¿qué sería lo peor?** Si la respuesta no te gusta, sacá uno de los dos lados. Cuando enviar es la tarea misma, lo que se recorta es lo que lee.

## Un permiso es para una tarea

Un permiso se da para una tarea, no para un agente. Eso tiene dos consecuencias:

- **Cuando la tarea termina, el permiso se quita.** Un permiso que quedó prendido no molesta y no avisa. Sigue ahí el día que el agente se confunde.
- **Cuando la tarea cambia, la tabla se hace de nuevo.** Una tarea nueva no hereda los permisos de la anterior ni se suma a ellos sin mirar: se vuelve a preguntar qué necesita y qué puede salir.

Y quitar un permiso corta lo que viene, no lo que ya pasó: lo que el agente leyó, ya lo leyó. Por eso conviene decidir antes de conectar, no después.

> **Fuente:** la pregunta sobre leer y enviar y las dos consecuencias son propias de esta clase. Limitar cada herramienta a lo mínimo que necesita sale de [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), adaptado con palabras propias. Que quitar el acceso no borra lo que ya se copió sale de la [ayuda de Google](https://support.google.com/accounts/answer/14012355?hl=es-419), sin licencia abierta, resumida con palabras propias.

## Para llevarte

- Para saber si una acción lee, cambia o envía, preguntate qué es distinto después y dónde. Una acción puede ser de dos tipos.
- Que la herramienta lo permita no quiere decir que la tarea lo necesite. Un permiso dice qué acción y sobre qué, y sale de un paso de la tarea.
- Una instrucción no es un permiso. Si algo no tiene que pasar, apagá la función, achicá el lugar o dale una copia.
- Mirá los permisos juntos: lo que puede leer puede salir por donde puede enviar. Y cuando la tarea termina o cambia, volvé a la tabla.

## Decidilo solo

Volvé a la sala. El agente trabaja con la tabla nueva: lee los eventos de la semana, lee Programas y guarda un borrador en la página. En la reunión del equipo aparecen tres cosas:

- **El grupo.** Una compañera propone que el agente también lea el grupo y conteste solo las preguntas del público, como «¿a qué hora es la de mañana?». «Ya sabe los horarios», dice.
- **El permiso de marzo.** Al revisar la conexión ves que el agente tiene permiso para editar Programas. Se lo diste en marzo para que pasara todas las fichas al mismo formato. Terminó en marzo, y desde entonces no tocó ninguna.
- **Las últimas entradas.** Quieren que la cartelera diga «últimas entradas» cuando a una función le quedan menos de 10 butacas. Ese dato sale de Reservas. Un compañero propone darle permiso para leer la planilla: «es solo leer».

En un papel, para cada una, escribí qué permiso está en juego (qué acción y sobre qué), qué decidís y por qué. Con tu papel listo, pasá al chequeo: ahí está la devolución.
