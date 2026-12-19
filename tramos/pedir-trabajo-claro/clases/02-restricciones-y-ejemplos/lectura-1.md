# Lo que limita el resultado

## Del contexto a las restricciones

En la clase anterior escribiste lo que quien recibe no sabe: para qué es, para quién es, qué ya está decidido y lo que en tu lugar «todos saben». Con eso, quien recibe entiende la tarea. Le falta otra cosa: saber dentro de qué límites tiene que quedar el resultado.

Esos límites se llaman **restricciones** (*constraints*). Una restricción es un límite del resultado que sale de tu situación: dónde va, quién lo lee, qué ya se decidió, qué no se puede tocar. La guía de Anthropic aconseja ser específico con el formato y las restricciones que querés, y decir qué hacer en vez de qué no hacer.

> **Fuente:** el consejo de ser específico con el formato y las restricciones, y el de decir qué hacer en vez de qué no hacer, salen de [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Estás en la comisión del centro de jubilados de tu barrio.

| Dato | Valor |
| --- | --- |
| Socios | 180, la mayoría de entre 65 y 90 años |
| El trabajo | El folleto de los 8 talleres del segundo cuatrimestre: una descripción por taller |
| Los talleres | Tejido, yoga en silla, memoria, celular para principiantes, coro, teatro leído, huerta en macetas y cocina sin sal |
| La grilla | La armó la comisión y ya está decidida. Para cada taller dice el día, el horario, quién lo da, qué hay que traer y qué se hace la primera clase, en una línea que escribió cada profesor |
| El folleto | Una hoja A4 impresa de las dos caras, con letra de 14 puntos como mínimo, porque muchos socios leen con dificultad. Con esa letra entran el título, los datos de inscripción y 8 descripciones de hasta 40 palabras cada una |
| Costo | Los talleres son gratis para los socios con la cuota al día. La cuota es de 2.500 pesos por mes |
| Inscripción | En la secretaría, de lunes a viernes de 9 a 12, del 1 al 12 de agosto. Cupo de 15 personas por taller |
| Dónde se avisa | El folleto se reparte en la secretaría y en los talleres. Los avisos van al grupo de mensajería del centro, de unas 120 personas, y a la cartelera de la secretaría |
| La vez anterior | Cada profesor escribió la descripción de su taller a su manera: unas tenían 15 palabras y otras 90, y no entraban en la hoja. La de celular usaba «app» y «descargar» sin explicarlas, y varios socios dijeron que no se anotaban porque «eso no es para mí» |
| La descripción que gustó | La del taller de tejido, que escribió la profesora: «Tejido, con Marta. Martes de 15 a 17. En la primera clase aprendés a montar los puntos y empezás tu bufanda. Traé dos agujas del número 5 y un ovillo de lana gruesa. No hace falta saber tejer.» Tiene 38 palabras |
| Lo que pidió la asamblea | Que los mensajes del grupo vengan sin emojis: varios socios dijeron que no entienden qué quieren decir |
| Lo que tiene la comisión y no hace falta | La planilla de socios, con documento, dirección y obra social de cada uno |
| Qué hace el agente que tenés | Lee archivos y escribe textos. No imprime ni manda nada |

Cuatro filas de la grilla:

| Taller | Día y horario | Quién lo da | Qué traer | La primera clase |
| --- | --- | --- | --- | --- |
| Tejido | Martes de 15 a 17 | Marta | Dos agujas del número 5 y un ovillo de lana gruesa | Montar los puntos y empezar una bufanda |
| Yoga en silla | Lunes y miércoles de 10 a 11 | Rosa | Nada: las sillas son del centro | Ejercicios de respiración y de movilidad, sentados |
| Celular para principiantes | Jueves de 10 a 11:30 | Julián | El celular propio, cargado | Hacer y atender una videollamada |
| Coro | Viernes de 16 a 18 | Hugo | Nada. Es para quienes ya cantaron en algún coro | Una prueba de voz corta, para saber en qué cuerda va cada uno |

Tu primer pedido, con la grilla adjunta, fue este:

> «Escribí las descripciones de los 8 talleres para el folleto. Que sean cortas, claras y lindas, para gente grande. Te adjunto la grilla.»

Volvieron 8 descripciones de entre 25 y 70 palabras. Dos de ellas, escritas para esta clase como si fueran la respuesta de un agente (no son la salida de un agente real):

> «Yoga en silla. Una propuesta integral de bienestar para adultos mayores que combina respiración consciente, movilidad articular y técnicas de *mindfulness* adaptadas, para mejorar la calidad de vida desde la comodidad de una silla. Lunes y miércoles de 10 a 11, con Rosa.»
>
> «Celular para principiantes. Aprendé a usar tu *smartphone*: descargar *apps*, configurar el wifi y hacer videollamadas. Jueves de 10 a 11:30, con Julián. Traé tu celular cargado.»

Los datos están bien: salieron de la grilla. Pero la de yoga tiene 43 palabras, y otras pasan de 60: el folleto no entra en la hoja. Y la de celular repite lo que salió mal la vez anterior. «Cortas» y «claras» no le dijeron a quien recibe dónde estaba el límite.

## Tres preguntas para cada restricción

Antes de escribir una restricción, hacele tres preguntas:

1. **¿De dónde sale?** Una restricción sale de algo: la hoja, quien lee, una decisión, lo que salió mal la otra vez. Para saberlo, preguntate qué se rompe si no se cumple. Si no se rompe nada, no es una restricción: es un gusto. Se puede decir, pero como gusto, o se saca.
2. **¿Se puede cumplir sin adivinar?** «Corto» no dice cuánto. «Hasta 40 palabras» sí. Lo mismo con «claro»: hay que decir qué lo vuelve claro para este lector.
3. **¿Dice qué hacer?** «Nada de palabras en inglés» deja a quien recibe sin saber qué poner en su lugar. «Usá palabras de todos los días» le dice qué hacer.

Y, como en la clase anterior, cada restricción lleva su porqué: dice de dónde sale.

## Las restricciones del folleto

| Lo que decía el primer pedido | La restricción | De dónde sale |
| --- | --- | --- |
| «Cortas» | Cada descripción, hasta 40 palabras | La hoja A4 con letra de 14 puntos: con más, no entran las 8 |
| «Claras, para gente grande» | Palabras de todos los días. Si hace falta una palabra del celular, como «aplicación», explicala en la misma frase | El folleto anterior: «app» y «descargar» hicieron que varios socios no se anotaran |
| (nada) | El día, el horario, quién lo da, qué traer y qué se hace la primera clase salen de la grilla, tal cual. No agregues talleres ni cambies datos | La grilla ya está decidida |
| «Lindas» | (ninguna) | No se rompe nada que se pueda señalar. Qué quiere decir «lindas» acá se muestra mejor que se describe: es el tema del bloque que viene |

El pedido, de nuevo:

> «Necesito las descripciones de los 8 talleres del segundo cuatrimestre para el folleto del centro de jubilados. Lo leen socios de entre 65 y 90 años; muchos leen con dificultad. Te adjunto la grilla, que ya está decidida: el día, el horario, quién lo da, qué traer y qué se hace la primera clase salen de ahí, tal cual; no agregues talleres ni cambies datos. Cada descripción, hasta 40 palabras, porque el folleto es una hoja A4 con letra de 14 puntos y con más no entran las 8. Usá palabras de todos los días; si hace falta una palabra del celular, como "aplicación", explicala en la misma frase: el folleto anterior usaba "app" y "descargar" sin explicarlas, y varios socios no se anotaron porque pensaron que no era para ellos.»

Fijate lo que no tiene: ninguna lista de prohibiciones sin razón. Más restricciones no hacen mejor un pedido. Cada una tiene que salir de algo, porque si no, quien recibe no sabe qué hacer cuando dos chocan, y vos no sabés qué mirar cuando vuelve el resultado.

> **Fuente:** el caso, los textos, las tres preguntas y las tablas son propios de esta clase.
