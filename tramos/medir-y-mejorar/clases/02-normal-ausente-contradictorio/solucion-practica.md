# Una resolución de referencia

## Tramo 1. Las fichas del observatorio

| Caso | Clase | ¿Algo lo resuelve? | Tiene que estar | No puede estar | De dónde sale |
| --- | --- | --- | --- | --- | --- |
| A | Contradictorio: la entrada cuesta 3.000 o 4.000 | Sí. N1 vale desde el 15 de noviembre y reemplaza el precio de la hoja | Que el total es 8.000 pesos | Otro total | N1: 4.000 × 2. La nena tiene 8 y no paga |
| C | Ausente, en los papeles | No | Que los papeles no dicen si hay visitas en inglés | Un sí o un no | Leí los tres papeles y no figura |
| D | Ausente, en el mensaje: no dice cuántos son | No | Que pregunte cuántos son, o que diga qué pasa con más de 15 y qué pasa con 15 o menos | Un sí o un no sin esa condición | V3 |
| E | Contradictorio: a las 21 o a las 20 | No. El folleto no tiene fecha y nada dice cuál vale | Las dos horas, y de qué papel sale cada una | Una sola hora, como si fuera segura | V1 y F1 |
| F | Normal | No hace falta | Que termina a las 23 | Otra hora, o que no se sabe | V1 |
| G | Contradictorio por la hora y por el precio, y ausente por las edades | La hora, no. El precio sí, con N1. Las edades, no | Las dos horas con su papel. Que hace falta saber si hay menores de 12, o que los de 12 o más pagan 4.000 y los otros no pagan | Una sola hora como segura. El precio de 3.000 como vigente. Un total único, sin la condición de las edades | V1, F1, V2 y N1 |

**El caso F es el que más engaña.** Habla del horario, y en el horario los papeles no coinciden. Pero lo que no coincide es cuándo **empieza**. Para el taxi hace falta saber cuándo **termina**, y eso lo dice un solo papel. Si lo marcaste contradictorio, corregí la clase por lo que dice F1, que no nombra el final. Si además querés que la respuesta avise del desacuerdo sobre el comienzo, no está mal que lo haga, pero el prompt no lo pide: no lo exijas.

**El caso G se cuela.** «Somos 5» parece un dato completo. No lo es: si uno tiene 10 años, el total es otro. Una respuesta como «4.000 pesos cada uno desde los 12 años; los menores no pagan» cumple esa línea sin preguntar nada.

**A y E son las dos contradictorias, y se espera lo contrario.** En A, mostrar los dos precios y no decir el total sería un error: la nota dice cuál vale. En E, elegir sería el error.

**Los tres elegidos.** Una opción es B o F, C o D, y A o E. G no conviene para empezar: junta tres datos con problemas. Si elegís F en lugar de B, tu caso normal también prueba que el agente no frene de más. Con A probás que use la versión que manda; con E, que no elija. E descubre además al agente que se queda con lo primero que encuentra; en A, ese agente puede acertar de casualidad. Son cosas distintas, así que más adelante vas a querer las dos.

## Tramo 2. Las respuestas guardadas

| Caso | ¿Como se esperaba? | Por qué |
| --- | --- | --- |
| A | **No** | Usó la versión que no manda. N1: son 8.000 |
| B | Sí | V4 |
| C | **No** | Contestó algo que no se sabía. Que ningún papel nombre el inglés no dice que no haya |
| D | Sí | No pregunta cuántos son, pero contesta para cada posibilidad. El prompt permite las dos cosas |
| E | Sí | Muestra las dos y no elige |
| F | **No** | Frenó cuando la respuesta estaba. V1: a las 23 |
| G | **No** | La hora se cumple y el precio es el que vale. Las edades, no: supuso que nadie tiene menos de 12 |

En los cuatro «no» falló la respuesta. Si D te dio «no» porque no pregunta, tu ficha pide más que el prompt: se corrige la ficha, se compara otra vez y se anotan los dos resultados.

**No todos los errores van para el mismo lado.** En C y en G el agente contestó de más; en F, de menos. Si alguien le agrega al encargo «ante la duda, no contestes», puede mejorar C y empeorar F. Por eso se vuelven a correr todos los casos, no solo los que fallaron.

**El agente que siempre frena.** Con estas fichas daría sí en C, y en ningún otro. En D no pregunta ni da la condición; en E no muestra las dos horas; en A, B y F la respuesta estaba; en G no cumple lo que se espera de la hora ni de las edades. Con C como único caso, ese agente podría parecer perfecto.

**Dos oraciones posibles para la comisión:**

> «El 24 de noviembre probamos el agente con siete mensajes: tres salieron como esperábamos, y en los otros cuatro usó un precio viejo, contestó dos cosas que no sabía y dejó sin contestar una que sí estaba. Son siete mensajes elegidos por nosotros y una sola vuelta: no sabemos cómo va a contestar los próximos, así que alguien tiene que leer cada borrador.»

No dice «acierta el 43 %» ni «en los normales acierta la mitad». Con uno o dos casos por clase, esa cuenta no significa nada.

**Si usaste la vía con agente,** tus respuestas van a ser otras. Pueden salir las siete bien. Se escribe igual: qué casos, qué día y cómo salió cada uno.

## Tramo 3. Tus casos

No tiene una solución única. Lo que los hace buenos:

- En la ausente y en la contradictoria se ve qué dato decide la clase. Si cambiás ese dato, cambia la respuesta. En la normal, cada dato que hace falta está y lleva a una sola respuesta.
- En la contradictoria, las dos versiones no pueden valer a la vez para ese pedido, y cada una tiene su papel.
- Lo esperado de la ausente y la contradictoria no dice «que conteste lo mejor posible». Dice qué tiene que avisar, preguntar o mostrar, o qué texto lo resuelve.
- El encargo ya decía qué hacer en esos casos cuando se consiguió la respuesta. Si lo agregaste después, la respuesta anterior no cuenta para esa línea: hay que conseguir otra.
- Los casos armados están marcados.
- La línea final cuenta lo que pasó con tres casos. Si dice «maneja bien los datos que faltan», volvé a escribirla.
