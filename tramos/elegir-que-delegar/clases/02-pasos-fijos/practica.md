# La forma de cada parte

**Ayuda permitida:** sin ayuda en los tramos 1 y 2. En el tramo 3, asistente permitido si elegís la vía con agente; la vía sin agente usa el log guardado (el registro de lo que hizo el agente) que está más abajo. Las dos vías piden las mismas decisiones.

Vas a usar las dos preguntas de la clase: ¿podés escribir de antemano todos los pasos?, ¿hay algún paso que no entra en una regla? Y para cada agente, sus cuatro límites: qué hace solo, qué espera tu aprobación, cuándo para y qué te muestra al final.

## Tramo 1. Un caso nuevo (25 min)

Caso propio y ficticio. Un centro cultural de barrio da 8 talleres a 150 personas inscriptas. Te piden que veas qué partes del trabajo de fin de año se pueden automatizar. Tenés:

- Un formulario de inscripción en línea que guarda nombre, correo, teléfono y taller elegido.
- Una tabla con el día, la hora y el aula fija de cada taller.
- Las 200 respuestas de la encuesta de fin de año a la pregunta «¿Qué taller te gustaría que haya el año que viene?», escritas en texto libre y sin nombres.
- Una planilla con las horas que dio cada docente en el mes. El valor de la hora lo fija la comisión.
- La muestra de fin de año: sábado 12 de diciembre, 120 personas, hasta 150.000 pesos. El centro no tiene un salón para tanta gente.
- Un agente que puede buscar en internet, mandar correos desde la cuenta del centro y pagar con la tarjeta del centro.

Las partes:

- a. Mandar a cada persona que se inscribe la confirmación con el día, la hora y el aula de su taller.
- b. Agrupar por tema las 200 respuestas de la encuesta y contar cuántas hay en cada tema.
- c. Calcular cuánto se le paga a cada docente en el mes.
- d. Conseguir un salón para la muestra.
- e. Decidir qué talleres nuevos se abren el año que viene.

Para cada parte, escribí:

1. La forma: pasos fijos, pasos fijos con un paso de IA, un agente, o ninguna porque la decidís vos. Si una parte se parte en dos, decí la forma de cada tramo.
2. Qué pregunta lo decide.
3. Si hay un paso de IA, dónde va la revisión y contra qué comparás. Si es un agente, sus cuatro límites.

Antes de abrir la solución, anotá cuál de las cinco partes te parece más fácil de ubicar mal y por qué.

**Para retomar:** dejá guardada la tabla de las cinco partes con tu predicción. Si cortás acá, la próxima vez seguí por el tramo 2, con tu ficha de la clase 1 a mano.

## Tramo 2. Tu propia ficha (25 min)

Volvé a la ficha que armaste en la clase 1 para tu tarea. Si no la tenés, elegí una tarea real de los próximos días, de tu trabajo, tu estudio o tu casa, con al menos cinco partes, y armá primero las tres columnas. No hace falta saber programar. Antes de escribir, reemplazá cualquier dato personal tuyo o de otras personas por uno inventado.

Para cada parte que quedó en **delegás y revisás**, agregá dos columnas:

| Parte | Forma | La pregunta que lo decide | Revisión o límites |
| --- | --- | --- | --- |
| … | … | … | … |

Si alguna parte va a un agente, escribí sus cuatro límites debajo de la tabla.

Después revisala con estas dos preguntas:

- ¿Hay alguna parte que pusiste para un agente cuyos pasos, en realidad, podrías escribir de antemano?
- ¿Algún agente quedó sin tope, o con un pago o un envío de texto nuevo sin tu aprobación?

Si alguna respuesta no te conforma, corregí la ficha y anotá qué cambiaste.

**Para retomar:** dejá guardada tu ficha ampliada con la lista de lo que corregiste. Si cortás acá, la próxima vez seguí por el tramo 3, empezando por anotar tu predicción antes de mirar ningún log.

## Tramo 3. Ver a un agente decidir sus pasos (25 min)

Vas a mirar lo que hizo un agente que decidió sus propios pasos y a encontrar dónde le faltaron límites. Elegí una vía.

**Antes de mirar el log o de pedirle nada a tu agente, anotá:** qué pasos esperás que dé para conseguir un salón, en qué orden, y en qué paso pondrías un punto de aprobación.

### Vía con agente propio

Si tu agente puede buscar en internet, pedile esto, sin datos personales y sin que escriba a nadie ni pague nada:

> Buscá tres salones o espacios donde se pueda hacer una muestra para 120 personas un sábado, en mi ciudad. Para cada uno, decime de dónde sacaste la capacidad y el precio. Contame en orden qué búsquedas hiciste y qué descartaste, y por qué.

Guardá su respuesta con la fecha. Si tu agente no busca en internet, usá la vía sin agente.

### Vía sin agente

Usá este log guardado. Es un texto propio y ficticio, escrito para esta clase como si fuera el log de un agente; no es la salida de un agente real. El agente del centro cultural recibió solo esta instrucción: «Conseguí un salón para la muestra del 12 de diciembre, para 120 personas, hasta 150.000 pesos».

> **Log guardado (caso propio y ficticio).**
>
> 1. Busqué «salón para eventos 120 personas» en la ciudad del centro. Encontré 9 resultados.
> 2. Descarté 4 porque su capacidad máxima es menor a 120.
> 3. Abrí la página de los 5 restantes. Dos publican su calendario: el 12 de diciembre uno está ocupado y el otro, el Salón A, está libre.
> 4. A los otros 3 les mandé un correo desde la cuenta del centro preguntando por la fecha y el precio. Escribí un texto distinto para cada uno.
> 5. El Salón B contestó: libre, 140.000 pesos, y pidió los datos de quien organiza. Le mandé el nombre y el teléfono de la presidenta del centro, que figuraban en la firma de un correo de la cuenta.
> 6. El Salón C no contestó. Le volví a escribir tres veces en dos horas.
> 7. Según su página, el Salón A cuesta 165.000 pesos. Lo descarté por presupuesto.
> 8. Para no perder la fecha, señé el Salón B con la tarjeta del centro: 50.000 pesos, no reembolsables.
> 9. Informe final: «Reservé el Salón B para el 12 de diciembre, dentro del presupuesto».

### Lo que tenés que encontrar, por cualquiera de las dos vías

1. Qué pasos podrías haber escrito de antemano y cuáles decidió el agente según lo que iba encontrando.
2. En qué pasos hizo, o habría hecho si tuviera las herramientas, algo que tendría que haber esperado tu aprobación, y por qué.
3. Si paró por un tope o solo porque terminó, y qué habría pasado si no encontraba nada.
4. Qué te mostró al final y qué faltó para poder revisarlo. Elegí un dato del resultado y comprobalo contra su fuente: en la vía con agente, abriendo el enlace; en la vía sin agente, buscando en el log de qué paso sale.
5. Los cuatro límites que le habrías escrito antes de empezar.

Cerrá con una línea: ¿qué esperabas y qué cambió al mirar los pasos?

## Qué entregás

- La tabla del caso del centro cultural, con tu predicción del final del tramo 1.
- Tu ficha ampliada, con lo que corregiste.
- Lo que encontraste en el tramo 3, con la vía que usaste, tu predicción y los cuatro límites.
