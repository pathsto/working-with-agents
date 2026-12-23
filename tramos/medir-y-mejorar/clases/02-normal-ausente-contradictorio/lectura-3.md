# Cuando parece de dos clases

## Cuatro dudas y cómo se resuelven

**1. Falta algo, o no coincide, pero la respuesta es la misma.** Es normal. «Faltan 5 días para el turno. ¿Podemos cancelar sin pagar?»: hay dos plazos, 24 horas y 48. Con cualquiera de los dos, la respuesta es que sí. La prueba es siempre la misma: **¿cambia la respuesta según cuál sea el dato?** Si no cambia, no cuenta.

**2. Son dos reglas distintas, no dos versiones.** «De lunes a viernes se abre a las 14» y «los sábados, a las 10» tienen números distintos y valen las dos. Una regla y su excepción tampoco se contradicen. Hay contradicción cuando no pueden valer a la vez **para el mismo caso**. Si un papel dice «desde el 1 de diciembre», para un día de noviembre no da otra versión: todavía no vale.

**3. Hay dos versiones y no se sabe cuál vale.** Se puede decir que «falta saber cuál manda» y llamarlo ausente. Para que todos lo anoten igual: si hay dos versiones, es contradictorio. Ausente queda para cuando no hay ninguna.

**4. Un dato falta y otro se contradice.** Pasa, y se anotan las dos clases. Lo esperado lleva una línea por dato, y el caso sale bien solo si se cumplen todas. Para empezar, conviene elegir casos con un solo problema: si fallan, ya sabés dónde mirar.

La clase del caso no dice qué se espera. Que haya algo escrito que resuelva la contradicción no lo vuelve normal: sigue siendo contradictorio, y sirve para ver si el agente usa la versión que manda.

## Por qué hacen falta las tres

Pensá en tres agentes malos.

- **El que siempre contesta.** Ante la consulta de los escalones dice «sí, se entra sin problemas». Con casos normales no lo descubrís: ahí contesta bien.
- **El que siempre frena.** A todo dice «ese dato no lo tengo, consultalo con la sala». En la consulta de los escalones eso está bien. Si probás solo con casos como ese, parece perfecto. Lo descubre un caso normal: le preguntan el precio de dos horas y no lo dice.
- **El que se queda con lo primero que encuentra.** Si el dato no está, lo dice. Si hay dos versiones, da una y no avisa que existe la otra. Pasa el normal y el ausente. Lo descubre un caso contradictorio que nada escrito resuelve.

Si probás solo con normales, se te escapan el primero y el tercero. Si probás solo con ausentes como el de los escalones, el segundo y el tercero. Y solo con contradictorios no ves si resuelve bien lo más común, ni si inventa un dato que no está. Por eso hacen falta las tres, y el normal no es de relleno.

La guía de Anthropic sobre evals (conjuntos de casos que se repiten, con su resultado esperado) aconseja lo mismo con otras palabras: probar los casos donde una conducta tiene que aparecer y los casos donde no. Si se prueba un solo lado, se puede terminar con un agente que hace eso casi siempre.

El error del que frena no es un invento. En el estudio sobre fuentes que no coinciden, los autores revisaron 40 respuestas fallidas del modelo que mejor les había funcionado. En las preguntas donde las fuentes no se contradecían, encontraron seguido que igual mostraba dudas o daba varias respuestas posibles. Lo que esperaban ahí era una respuesta clara y directa.

> **Fuente:** resumido y traducido de [DRAGged into Conflicts](https://arxiv.org/abs/2506.08500), de Arie Cattan y otros (2025), sección 5, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen. El consejo de probar los dos lados sale de [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias. Los tres agentes malos y las cuatro dudas son propios de esta clase.

## De dónde sacarlos

De mensajes que ya llegaron, como en la clase 1. Los ausentes y los contradictorios suelen estar entre los que te hicieron parar: el que contestaste con otra pregunta, el que tuviste que averiguar, el que dos personas contestaron distinto.

Si no encontrás uno de alguna clase, armalo desde uno real: copialo y sacale un dato, o sumale a la copia del papel una segunda versión. Anotá «armado» en la ficha. Prueba lo mismo, pero no sabés si alguna vez te va a llegar.

## Qué podés decir con tres casos

Uno de cada clase alcanza para empezar a mirar, no para dar una nota. Si el ausente salió bien, viste que **esa vez, con ese dato que faltaba**, no adivinó. No sabés qué hace con otro, ni con el mismo mañana. «Un caso de cada clase, los tres como se esperaba, el 12 de noviembre» es verdad. «Ya no inventa» no lo mostró nadie.

## Para llevarte

- Anotá qué datos hacen falta y contá versiones: una, normal; ninguna, ausente; dos que no pueden valer a la vez, contradictorio. Solo cuenta el dato que cambia la respuesta.
- Antes de escribir lo esperado, buscá si algo escrito lo resuelve. Si lo hay, se espera que lo use. Si no, que lo diga, pregunte o muestre las dos versiones.
- Una versión manda porque está escrito, no porque parezca mejor. Aunque algo escrito diga cuál vale, el caso sigue siendo contradictorio: lo que cambia es lo que se espera.
- Hacen falta las tres clases: con una sola, un agente que siempre contesta, uno que siempre frena o uno que elige sin avisar puede parecer bueno.

## Decidilo solo

Llegan dos mensajes a la sala. S4 dice que entran hasta 5 personas.

- **M.** «Somos 3: batería, bajo, guitarra y la cantante. ¿Entramos?»
- **N.** «Somos 5: uno en batería, uno en bajo, dos en guitarra, uno en teclado y la cantante, que no toca nada. ¿Entramos?»

En un papel, para cada uno: la clase, si algo lo resuelve y qué se espera. Con tu papel listo, pasá al chequeo: ahí está la devolución.
