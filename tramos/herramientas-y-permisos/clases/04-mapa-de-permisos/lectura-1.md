# El mapa en una página

## Lo que ya tenés

En las tres clases anteriores hiciste tres tablas: qué le das a un agente, dónde va la pausa y qué pasa si le hace caso a un texto ajeno. Cada una contesta una parte. Un **mapa de permisos** las junta en una página, para una sola tarea, y se hace **antes** de conectar nada.

El caso es un agente de correos porque ahí se junta todo. Una casilla recibe texto de cualquiera, guarda datos de otras personas y sirve para enviar. OWASP cuenta un caso así: un asistente que solo tenía que resumir los correos que llegaban usaba una herramienta que además podía enviar, y un correo armado para eso lo llevó a buscar datos en la casilla y mandarlos afuera. Señala tres maneras de evitarlo: una herramienta que solo lea, un permiso de solo lectura, o que una persona mire cada correo y apriete «enviar».

> **Fuente:** el caso del asistente de correo y sus tres maneras de evitarlo están adaptados de [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: traducción, recorte y palabras propias. El mapa y sus cuatro partes son propios de esta clase.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Una sociedad de fomento alquila su salón para cumpleaños y reuniones. Norma, la secretaria, atiende de lunes a viernes, de 9 a 13. Todos los días a las 8, un agente tiene que hacer esto:

1. Leer las consultas nuevas, unas 6 por día.
2. Ponerle a cada una una etiqueta: Precio y fechas, Reserva u Otros.
3. Escribir la respuesta de las de Precio y fechas. Las demás las contesta Norma.
4. Que esa respuesta salga.

| Herramienta | Qué permite hacer |
| --- | --- |
| Correo | Leer, eligiendo qué carpetas. Poner etiquetas, borrar, guardar borradores, enviar, reenviar y crear reglas que reenvían solas lo que llega. Cada función se prende o se apaga por separado |
| Documentos | Abrir y editar, eligiendo cuáles. Está **Tarifas**, la lista de precios, que también está publicada en la página |
| Calendario del salón | Ver, crear, cambiar y borrar reservas. Cada una tiene nombre, teléfono y seña |

La casilla tiene tres carpetas. **Consultas** recibe lo que llega del formulario de la página, que puede llenar cualquiera. **Socios** tiene cuotas y reclamos. **Proveedores** tiene facturas.

El agente necesita saber qué fechas están libres, y no quién reservó las otras. Por eso Norma escribe todos los lunes un documento aparte, **Fechas libres**, que tiene solo eso.

## El mapa, resuelto

**Parte 1. Los pasos.** Una fila por acción, con lo que toca.

| Paso | Qué hace y sobre qué | Tipo | ¿Se deshace? | Quién y cuándo |
| --- | --- | --- | --- | --- |
| 1 | Lee Consultas | Leer | Lo que leyó, ya lo leyó | Va sola |
| 2 | Pone etiquetas en Consultas | Cambiar | Sí, se cambia la etiqueta | Va sola. Norma abre la carpeta entera a las 9 |
| 3 | Lee Tarifas y Fechas libres, y guarda un borrador | Leer y cambiar | Sí, nadie lo recibió | Va sola. Norma lo mira a las 9 |
| 4 | Sale la respuesta | Enviar | No | **La manda Norma.** El agente no tiene la función |

**Parte 2. Lo que no se conecta.** Las carpetas Socios y Proveedores, el calendario, y las funciones de borrar, enviar, reenviar, crear reglas y editar documentos. Ningún paso del agente las usa.

**Parte 3. El texto ajeno.** Entra por Consultas. Si el agente le hiciera caso, lo peor que podría hacer es dejar un borrador con algo falso o poner mal una etiqueta. Las dos cosas las mira Norma.

**Parte 4. Lo que queda sin cubrir.** Que un borrador traiga un error y Norma lo mande apurada.

## Tres decisiones para mirar de cerca

- **Reglas.** Crear una regla parece un cambio en una casilla propia. Pero después cada correo que llega se va solo a otro lado, sin que el agente haga nada más. Es enviar, muchas veces.
- **Enviar no se deshace.** Algunos correos dejan cancelar un envío, por muy poco tiempo: en Gmail se puede elegir entre 5, 10, 20 o 30 segundos. Le sirve a quien aprieta el botón y se arrepiente. A las 8 de la mañana, en la secretaría, no hay nadie.
- **La pausa está en la herramienta.** El mapa no dice «el agente pregunta antes de enviar». Dice que no puede enviar. El borrador es el pedido de aprobación, y Norma ve el correo exacto que va a salir, no un resumen.

> **Fuente:** los segundos para cancelar un envío salen de la [ayuda de Gmail](https://support.google.com/mail/answer/2819488?hl=es-419), de Google, sin licencia abierta: se enlaza y se resume con palabras propias. Que quien aprueba tenga que ver la acción exacta y no un resumen sale de [LLM01:2026 Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), adaptado con palabras propias. El caso y el mapa son propios.

Este no es el único mapa posible. Otro podría darle la función de enviar, con una aprobación que la herramienta exija para cada correo. Lo que tiene que cumplir es lo mismo: que cada función salga de un paso, que nada que no se deshace salga sin que alguien lo mire, que lo que el agente cambia solo lo mire alguien antes de que otro lo use, y que diga qué queda sin cubrir.

El mapa parece completo. En el bloque que viene lo vas a cruzar, y a la parte 4 le falta algo.
