# Qué hacés con cada una

## La etiqueta no dice si es verdad

Antes de decidir, una aclaración que evita dos errores. La etiqueta dice **qué apoyo tiene la frase en esta fuente**. No dice si es verdadera.

- **Una frase con etiqueta de fuente puede ser falsa**, si la fuente está mal o quedó vieja. Si Nélida contó mal los préstamos, «hubo 96 préstamos» sigue siendo fuente. Los investigadores de la prueba de «según la fuente» lo separan igual: una cosa es si el texto respeta el documento, y otra, que se evalúa aparte, es si el documento es confiable.
- **Una frase de relleno puede ser verdadera.** Quizá las tres herramientas sí se rompieron por mal uso. Lo que falta es con qué afirmarlo.

¿Y no se podría confiar en que, casi siempre, lo agregado sea cierto? En el estudio de 2020 sobre resúmenes de noticias, más del 90 % de lo que los sistemas habían agregado por su cuenta era falso. Es un estudio con sistemas de ese año y resúmenes de una sola oración: no dice cuánto falla un agente de hoy. Sí muestra que «suena bien y no está en el documento» no es una razón para creerlo.

> **Fuente:** la separación entre respetar el documento y que el documento sea confiable sale de [Measuring Attribution in Natural Language Generation Models](https://aclanthology.org/2023.cl-4.2/), de Hannah Rashkin, Vitaly Nikolaev y otros, con licencia [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es): se enlaza y se resume con palabras propias. La cifra sale, resumida y traducida, de [On Faithfulness and Factuality in Abstractive Summarization](https://aclanthology.org/2020.acl-main.173/), de Joshua Maynez, Shashi Narayan, Bernd Bohnet y Ryan McDonald, ACL 2020, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción, resumen y la aclaración sobre lo que no muestra.

## De la etiqueta a la decisión

| Etiqueta | Qué hacés |
| --- | --- |
| **Fuente** | La usás. Si importa mucho, te preguntás además si la fuente está al día y quién la escribió |
| **Inferencia** | Revisás el paso y la usás como conclusión tuya, no como algo que dijo la fuente: «según los números del informe, más de 8 de cada 10…» |
| **Relleno que tuerce** | La reemplazás por lo que la fuente sí dice |
| **Relleno que agrega** | Elegís una de tres: la sacás, se la preguntás a quien puede saberlo, o la dejás escrita como pregunta |

Para elegir entre esas tres, mirá cuánto pesa la frase en lo que vas a decidir. «Por mal uso» no cambia nada de lo que se vota el sábado: se saca. **La frase 8, «Si se abre los sábados, va a haber más préstamos»**, es relleno también: habla de algo que no pasó, y siete personas que preguntaron no dicen cuántas van a ir. Pero la asamblea va a decidir justo eso. Sacarla y callarse esconde el problema. Conviene dejarla como pregunta: «No sabemos si abrir los sábados sumaría préstamos. ¿Probamos un mes y contamos?».

Si lo sabés por otro lado, por ejemplo porque la escalera se rompió delante tuyo, la frase tiene apoyo, pero en otra fuente. Anotá cuál: «lo vi yo, el 12 de junio». Lo que no vale es ponérselo a cuenta del informe.

## Las recomendaciones

«Conviene abrir los sábados» no es un dato: es un consejo. No se le pone etiqueta. Se etiquetan **las razones** que trae. Si las que sostienen el consejo son relleno, el consejo queda sin apoyo, aunque al lado haya cinco frases bien etiquetadas como fuente. No hay que contar cuántas frases están bien: hay que mirar cuáles sostienen la decisión.

## ¿Y si le pido al agente que etiquete?

Se puede pedir. La documentación de Anthropic sugiere, por ejemplo, que el modelo busque una cita de la fuente para cada afirmación y retire las que no la tengan. También aclara que estas técnicas reducen el problema y no lo eliminan. Te ahorran buscar la oración. No te ahorran leerla: ya viste que una frase puede señalar una oración que existe y decir otra cosa.

> **Fuente:** la sugerencia de buscar una cita para cada afirmación y la aclaración de que no elimina el problema salen de [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias. La tabla y los casos son propios de esta clase.

## Para llevarte

- Partí la respuesta en afirmaciones y poné una etiqueta por afirmación: fuente, si podés señalar la oración; inferencia, si podés escribir el paso; relleno, si no podés ninguna de las dos.
- Una inferencia no necesita ningún dato de afuera. Si lo necesita, es relleno hasta que alguien lo traiga. Que la cuenta dé bien no alcanza: la frase tiene que decir lo que la cuenta calcula.
- El relleno agrega algo que no está o tuerce algo que sí está. Para el segundo, leé la oración entera: quién, cuántos, qué hicieron, cuándo.
- La etiqueta habla del apoyo, no de la verdad. Qué hacés con la frase depende de cuánto pesa en tu decisión.

## Decidilo solo

Le preguntaste al agente: «¿Conviene abrir también los sábados?». Contestó, con el mismo informe:

> «(A) Hoy el banco abre seis horas por semana. (B) Con los cuatro voluntarios que hay alcanza para atender también el sábado. (C) Las siete personas que preguntaron por el sábado no pueden venir entre semana. Por eso recomiendo abrir los sábados de 10 a 13.»

Es un texto propio y ficticio, como el anterior. En un papel, para A, B y C escribí la etiqueta, qué la apoya o qué dato de afuera necesita, y qué hacés con la frase antes de la asamblea. Después escribí qué queda en pie de la recomendación. Con tu papel listo, pasá al chequeo: ahí está la devolución.
