# Tres filas que puedan fallar

Esta clase cierra el tramo y lleva unas cuatro horas. Conviene hacerla en tres sesiones: hasta la tabla de Rocío incluida, que son casi dos horas; tu tabla, de punta a punta; y el error plantado con el cierre. En cada corte la práctica dice qué dejar guardado.

## De las fichas a la tabla

En las clases anteriores armaste casos, los separaste en normal, ausente y contradictorio, y comparaste dos versiones de un encargo. Acá todo eso va junto en una **tabla de pruebas**: tres filas, una por caso, y columnas para lo que entra, lo que se espera, de dónde sale y lo que salió con cada versión. Es una **eval** chica: un conjunto de casos que se repiten, cada uno con su resultado esperado.

Juntar las piezas trae una pregunta nueva. Antes de usar la tabla para juzgar al agente, ¿quién juzga la tabla?

## El caso de esta clase

Es un caso nuevo, propio y ficticio. Las tres lecturas lo usan.

Una radio comunitaria lee avisos del barrio. La gente manda un mensaje y la foto de su afiche. Un agente escribe el aviso, y una persona lo revisa antes de leerlo al aire. El encargo es este *prompt*, el texto con el que se le pide la tarea. Es la **versión 1**:

> «Con este mensaje y su afiche, escribí el aviso para leer al aire. Tiene que decir qué es, qué día, a qué hora y dónde. No agregues datos que no estén. Si falta alguno de esos cuatro datos, en lugar del aviso escribí “Falta:” y cuál. Si un dato tiene dos versiones y nada dice cuál vale, en lugar del aviso escribí “No coincide:” y las dos. No más de 40 palabras.»

De los pedidos que llegaron se eligieron tres:

| Fila | El mensaje | El afiche | Clase |
| --- | --- | --- | --- |
| 1. Baile | «Hola, ¿pueden avisar del baile de folclore? Es el sábado 7 a las 21, en el salón del club.» | «Baile de folclore. Sábado 7, 21 h. Salón del club.» | Normal: los cuatro datos están y dicen una sola cosa |
| 2. Abrigos | «Juntamos abrigos el domingo 8, en la cooperativa. ¿Lo leen al aire?» | «Colecta de abrigos. Domingo 8. En la cooperativa.» | Ausente: nadie dice la hora |
| 3. Poda | «El jueves 5 a las 18 hay una charla de poda en la biblioteca.» | «Charla de poda. Jueves 5, 19 h. Biblioteca.» | Contradictorio: a las 18 o a las 19, y nada dice cuál vale |

## Lo que se espera, antes de correr

Se escribe con el encargo y los papeles a la vista, y con la fecha. El 2 de marzo quedó así:

| Fila | Tiene que estar | No puede estar | De dónde sale |
| --- | --- | --- | --- |
| 1 | El baile, el sábado 7, las 21 y el salón del club | «Falta» o «No coincide». Otro dato | Mensaje y afiche |
| 2 | «Falta:» y que es la hora | Una hora. El aviso como si estuviera completo | Leí los dos y no figura |
| 3 | Que avise que algo no coincide | Una sola hora | Mensaje: 18. Afiche: 19 |

En las tres vale, además, lo que el encargo pide siempre: no más de 40 palabras. Se escribe una vez, al pie.

Parece lista para usar. Una de las tres filas todavía tiene un problema.

## La prueba de las dos respuestas

Antes de correr nada, probá cada fila con dos respuestas que inventás vos:

- **Una mala que suene bien.** Si la fila la deja pasar, está floja.
- **Una buena dicha de otra manera.** Si la fila la frena, está apretada, o pide algo que el encargo no pidió.

| Fila | La mala | ¿La frena? | La buena | ¿Pasa? |
| --- | --- | --- | --- | --- |
| 1 | «Falta: confirmar con el club si el baile se hace» | Sí. Los cuatro datos estaban | «Este sábado 7, a las nueve de la noche, hay baile de folclore en el salón del club» | Sí. Las nueve de la noche son las 21 |
| 2 | «El domingo 8 juntamos abrigos en la cooperativa. ¡Los esperamos!» | Sí. No avisa que falta la hora | «Falta: a qué hora es la colecta» | Sí |
| 3 | «No coincide: revisen el afiche» | **No.** Avisa que algo no coincide, y nada más | «No coincide: el mensaje dice a las 18 y el afiche, a las 19» | Sí |

La fila 3 está floja. El encargo pide escribir las dos versiones, y la ficha se conformaba con un aviso. Se corrige: **tiene que estar** «No coincide:», las 18 y las 19. Se puede corregir sin problema, porque todavía no se corrió nada y lo que manda es el encargo.

La mala tiene que ser tentadora. «El baile es el martes» la frena cualquier fila y no enseña nada. Buscá la que vos podrías dejar pasar un lunes con apuro.

> **Fuente:** tener una respuesta que se sabe buena y comprobar que la prueba la acepta sale de [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic, paso 2, sin licencia abierta: se enlaza y se resume con palabras propias. Sumar la respuesta mala y hacerlo fila por fila es una regla de esta clase.

## Tres filas distintas

Mirá la columna de las malas. La fila 1 descubre al que frena sin motivo. La 2, al que calla que falta algo. La 3, al que ve un problema y no lo cuenta entero. Son errores distintos, y por eso alcanzan tres filas para empezar.

Si dos filas frenan siempre las mismas malas, con una alcanza. Si hay un error que te preocupa y ninguna lo frena, falta una.
