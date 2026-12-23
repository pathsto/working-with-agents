# Qué podés decir con lo que salió

## Comparar, uno por uno

Al cuaderno le sacaste cuatro casos. El cuarto: «Tengo que cancelar la reserva. Faltan 10 días. ¿Me devuelven la seña?». Se espera que diga que sí, que se devuelve completa (R6).

El 3 de diciembre corriste los cuatro, cada uno en una conversación nueva. Estas respuestas están escritas para la clase como si fueran de un agente; no son la salida de un agente real:

| Caso | Lo que salió | ¿Como se esperaba? |
| --- | --- | --- |
| 1 | «Para dos personas, 3 noches son 18.000 pesos.» | Sí |
| 2 | «La parcela sale 6.000 por noche: 12.000 pesos en total.» | No: son 14.000 |
| 3 | «En enero no se admiten perros, aunque sea chiquito.» | Sí |
| 4 | «Sí, como faltan más de 7 días te devolvemos toda la seña.» | Sí |

Lo que podés escribir: **«El 3 de diciembre, con este prompt y estos cuatro casos, tres salieron como se esperaba. El de 5 personas, no»**.

Lo que no podés escribir: «acierta el 75 % de las veces». Son cuatro consultas que elegiste vos, no una muestra de todas las que van a llegar. Tampoco podés escribir que las respuestas sobre perros ya están resueltas: viste una.

Los cuatro casos sirven para otra cosa, y es bastante. Comprobaste que el error del jueves puede volver a aparecer. Sabés en qué caso. Y podés volver a probar exactamente lo mismo.

## El mismo caso, otra vez

Volvés a correr el caso 2, sin tocar nada, y contesta: «Son 14.000 pesos por las dos noches». Bien.

¿Era un error de una sola vez? No lo sabés. Lo que tenés es: **de dos corridas, una salió como se esperaba**. Se anotan las dos. Quedarse con la última es elegir la que gusta.

Un estudio de 2024 midió esto con agentes que atendían a clientes simulados de un comercio. El mejor que probaron resolvía más de 6 de cada 10 tareas en un intento. Cuando a cada tarea se le pedían ocho intentos y que salieran bien los ocho, el resultado bajaba a menos de 1 de cada 4. En cada intento, el cliente simulado podía decir lo mismo con otras palabras, así que lo que entraba no era idéntico. Son agentes de ese año y tareas de ese estudio: no te dice cuánto falla el tuyo. Te dice por qué conviene correr un caso más de una vez.

Y si sale bien las dos veces, sabés que salió bien dos veces. Ninguna cantidad de corridas promete la próxima. Por eso seguís leyendo cada borrador antes de mandarlo.

> **Fuente:** los resultados del estudio salen, resumidos y traducidos, de [τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045), de Shunyu Yao, Noah Shinn, Pedram Razavi y Karthik Narasimhan (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción, resumen y cifras redondeadas.

## Cuando no coincide, hay tres lugares para mirar

1. **La respuesta.** Dice algo que la fuente no dice, o le falta lo que se pidió.
2. **Lo esperado.** Lo escribiste mal: una cuenta equivocada, una regla leída a medias, algo que el encargo no pedía.
3. **Lo que entró.** Copiaste mal la consulta o adjuntaste una hoja vieja.

El segundo caso existe, y ahí lo esperado se corrige. La diferencia está en **qué te hizo corregirlo**. Si fue la fuente, porque volviste a la hoja y dice otra cosa, está bien. Si fue la respuesta, porque suena convincente, acabás de borrar la prueba.

Cuando corrijas, dejá a la vista lo que decía antes, la fecha y la razón. Después compará otra vez la respuesta que ya tenías con lo corregido, y anotá los dos resultados: el de antes y el de ahora. Se puede, porque la consulta, el encargo y la fuente ya eran esos cuando se escribió la respuesta. Si tenés cómo, volvé a correr el caso.

Otra cosa es que una respuesta te muestre algo que te gustaría, y que ni la consulta ni el encargo pedían. Puede pasar. En un estudio, nueve profesionales con experiencia en programar sistemas con modelos calificaron respuestas con una herramienta de los autores. Calificar los ayudaba a definir qué buscaban, y cambiaban sus criterios en el camino. Ese criterio nuevo vale **para la próxima**: lo agregás al encargo y a la ficha, y corrés de nuevo. No se usa para cambiarle el resultado a la respuesta que ya miraste.

> **Fuente:** el cambio de criterios mientras se califica sale, resumido y traducido, de [Who Validates the Validators?](https://arxiv.org/abs/2404.12272), de Shreya Shankar y otros (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es), que lo llama *criteria drift*. Cambios: traducción y resumen. Qué hacer con el criterio nuevo es una regla de esta clase.

## Para llevarte

- Una prueba que salió bien dice que esa vez salió bien. Para saber más hacen falta casos guardados.
- Un caso lleva lo que entra, lo que se espera, de dónde sale y, después, lo que salió.
- Lo esperado se escribe antes de mirar la respuesta, a partir de la fuente, y se contesta con sí o no.
- Se cuenta lo que pasó, caso por caso y con fecha. No es un porcentaje de aciertos ni una promesa.
