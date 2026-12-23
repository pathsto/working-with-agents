# Un paso de IA dentro de pasos fijos

## La segunda pregunta

Entre los pasos fijos y el agente hay una forma intermedia que se usa mucho: **los pasos están fijos, pero uno de ellos lo hace un modelo de IA.** El camino lo escribiste vos; la IA solo hace ese paso y devuelve algo que el paso siguiente usa.

Para reconocerla, la segunda pregunta es: **¿hay algún paso que no puedas escribir como una regla?**

Los pasos que no entran en una regla suelen ser los de leer o escribir texto libre: entender qué pide un mensaje, encontrar la fecha en una factura que cada proveedor arma a su manera, resumir una respuesta abierta. La guía de OpenAI nombra este tipo de trabajo, el que depende de interpretar lenguaje o sacar datos de documentos, entre los tres donde las reglas de siempre se quedan cortas y conviene pensar en un agente. Los otros dos son las decisiones con muchas excepciones y los sistemas de reglas que ya nadie puede mantener.

Pero que un paso necesite IA no quiere decir que todo el proceso necesite un agente. La misma guía aclara que un sistema que usa un modelo sin dejarlo dirigir el proceso, por ejemplo uno que solo clasifica mensajes, no es un agente. Y Anthropic da como ejemplo de workflow justamente ese: clasificar las consultas que llegan por tipo y mandar cada tipo a su propio camino.

La diferencia importa para revisar. En un proceso de pasos fijos con un paso de IA sabés **dónde** se puede equivocar: en ese paso, no en el orden ni en lo que pasa después. Ahí va la revisión.

| Pregunta | Si la respuesta es… | Forma |
| --- | --- | --- |
| 1. ¿Podés escribir antes todos los pasos? | No | Pasos decididos: un agente o vos |
| 2. ¿Hay algún paso que no entra en una regla? | Sí | Pasos fijos con un paso de IA, y la revisión va en ese paso |
| | No | Pasos fijos, sin IA |

> **Fuente:** los tres tipos de trabajo donde las reglas se quedan cortas y que usar un modelo sin dejarlo dirigir el proceso no es un agente salen de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI; el ejemplo de clasificar consultas por tipo como paso de un workflow sale de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Erik S. y Barry Zhang, Anthropic. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias. La tabla y las preguntas son propias de esta clase.

## Un caso para completar

Parte 3 del taller: **separar los mensajes del correo, unos 40 por semana, en pedidos de turno, consultas de precio y reclamos.**

- ¿Podés escribir antes todos los pasos? Sí: para cada mensaje que llega, ponerle una de las tres etiquetas y dejarlo en la carpeta de esa etiqueta. Después, vos contestás cada carpeta. El orden no cambia nunca.
- ¿Hay algún paso que no entra en una regla? Sí: elegir la etiqueta. Una regla de palabras, como «si dice *precio*, va a consultas de precio», se equivoca con «me cobraron un precio distinto del que me dijeron», que es un reclamo. Ese paso lo hace la IA.
- ¿Qué pasa si la IA pone mal una etiqueta, y cuándo lo notarías? Esta razón la completás vos. Pensá si el error se puede deshacer, qué pasa con un reclamo que quedó en otra carpeta y en qué momento lo verías.

Escribí tu respuesta en un papel antes de seguir. El chequeo que viene la pone a prueba.
