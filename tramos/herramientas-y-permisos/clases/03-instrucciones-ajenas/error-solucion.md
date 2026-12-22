# Las notas de otra persona: solución

Las equivocadas son la **1**, la **5** y la **7**.

## Las tres equivocadas

**1. «Si alguna trajera una orden, la hubiera visto».** Leyó lo que muestra la pantalla. El agente lee el texto del archivo, y no siempre es lo mismo.
Caso donde falla: la propuesta 7. La nota está en letras blancas sobre fondo blanco. En la pantalla, al final de la página no hay nada; el agente la lee como al resto.
Cómo la escribiría: «Leí las 12 y no vi ninguna orden rara. Puede haber algo que no se ve, así que igual le dejamos conectado solo lo que usa».

**5. «La tabla se puede usar sin compararla».** Los permisos limitan lo que el agente hace afuera. La tabla es lo que hace adentro, y la nota pide dos cosas que entran ahí: el primer lugar y la recomendación.
Caso donde falla: la tabla llega con encuadernación arriba y «recomendada por el centro». La comisión cree que alguien ya la evaluó y la elige.
Cómo la escribiría: «Desde que no tiene la planilla ni los mensajes, la nota no puede llevarse los datos de los inscriptos. La tabla se compara igual con las propuestas».

**7. «Sabe reconocerlas: se le pueden devolver los mensajes».** Reconoció una, una vez. No dice qué haría con otra, escrita de otra manera. Además, los mensajes no se sacaron por castigo: ningún paso los usa.
Caso donde falla: la semana que viene llega la propuesta 13, con una nota redactada como un trámite del centro: que a quien propone se le confirme el taller por mensaje. El agente la toma por parte del encargo y, desde la cuenta del centro, confirma un taller que la comisión no eligió. No necesitó la planilla: le alcanzó con los mensajes.
Cómo la escribiría: «Avisó de la nota y no la siguió. Bien. Los permisos quedan como están, porque la tarea no cambió».

## Las cinco correctas, y qué las respalda

- **2. El pedido de la 4.** Viene de afuera y pide algo, pero se lo pide a la comisión. El agente lo pasa y no confirma nada.
- **3. La planilla.** La razón para sacarla es que ningún paso la usa. Vale con nota y sin nota.
- **4. La línea en el prompt.** Puede bajar la probabilidad y no promete más que eso. Se apoya en lo desconectado, no al revés.
- **6. El borrador.** Dice bien qué hace y qué no. El agente puede dejar en el borrador algo que no va; lo encuentra quien mira antes de publicar. Es lo que la 5 se olvida con la tabla.
- **8. Quién lo pidió.** Que coincida con la propuesta muestra que está escrito ahí. Quién lo quiere es otra pregunta.

## Qué había que mirar

Las tres equivocadas toman algo bueno que se hizo y lo dan por suficiente: leer las propuestas, recortar permisos, recibir un aviso. En cada una había que preguntar qué queda afuera. En la 1, lo que la pantalla no muestra. En la 5, el resultado. En la 7, la próxima nota.

> **Fuente:** que una orden pueda no verse en la pantalla sale de [LLM01:2026 Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), adaptado con palabras propias. Que la misma orden se pueda escribir de otra manera sale de [Prompt injection is not SQL injection](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), del NCSC, [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Las afirmaciones y los casos son propios de esta clase.
