# Pasos fijos o pasos decididos

## Dos maneras de automatizar

En la clase 1 viste que un agente decide él mismo qué pasos dar, y que un programa común sigue pasos que alguien fijó de antemano. Esta clase pregunta otra cosa: cuando una parte del trabajo se puede automatizar, **¿qué forma conviene?**

Anthropic llama **workflow** (flujo de trabajo) a un sistema donde el camino está escrito antes: primero esto, después aquello, y si pasa tal cosa, tal otra. Un **agente** (*agent*), en cambio, recibe un objetivo y va eligiendo los pasos a medida que avanza, según lo que encuentra. La guía de OpenAI lo explica con una comparación: un sistema de reglas trabaja como una lista de chequeo, que marca lo que cumple ciertas condiciones; un agente se parece más a alguien que investiga, mira el contexto y saca conclusiones aunque ninguna regla escrita lo diga.

Ninguna de las dos formas es mejor en general. Cada una sirve para otra cosa:

- **Pasos fijos.** Hacen siempre lo mismo ante lo mismo. Se revisan una vez, antes de usarlos, y después se puede confiar en que repiten lo revisado. Son baratos y predecibles.
- **Pasos decididos.** Sirven cuando el camino no se puede escribir antes. A cambio, no sabés de antemano qué va a hacer el agente, cuesta más y, como dice Anthropic, un error en un paso puede arrastrarse a los siguientes.

Por eso Anthropic aconseja empezar por la solución más simple que resuelva la tarea y sumar complejidad solo si hace falta, y aclara que eso puede significar no usar un agente. OpenAI pide algo parecido: antes de armar un agente, comprobar que la tarea de verdad lo necesita.

> **Fuente:** la diferencia entre workflow y agente, que un agente cuesta más y sus errores se pueden encadenar, y el consejo de empezar por lo más simple salen de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Erik S. y Barry Zhang, Anthropic; la comparación entre la lista de chequeo y quien investiga, y comprobar antes que la tarea necesita un agente, salen de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Llevás la administración de un taller de bicicletas de barrio. Te ofrecen un agente de IA que «se encarga de todo».

| Dato | Valor |
| --- | --- |
| Quiénes atienden | Dos personas; vos llevás la administración |
| Turnos | Unos 30 por semana, en una agenda: una planilla con nombre, teléfono, día, hora y arreglo de cada cliente |
| Recordatorio | El día anterior a cada turno, un mensaje igual para todos, con el día y la hora |
| Lista de precios | Una planilla con 60 arreglos y repuestos, cada uno con su precio |
| Proveedores | Tres, que mandan sus facturas en PDF, cada uno con su propio formato |
| Correo del taller | Unos 40 mensajes por semana: pedidos de turno, consultas de precio y reclamos |
| El repuesto difícil | Un cambio trasero de 9 velocidades que ya no se fabrica y que no tiene ninguno de los tres proveedores. El cliente aceptó pagar hasta 60.000 pesos |
| Qué puede hacer el agente que te ofrecen | Buscar en internet, leer y mandar correos desde la cuenta del taller y pagar con la tarjeta del taller |

Las cinco partes que el agente promete resolver:

1. Mandar el recordatorio de cada turno el día anterior.
2. Armar el presupuesto de cada arreglo con la lista de precios.
3. Separar los mensajes del correo en pedidos de turno, consultas de precio y reclamos.
4. Cargar en la planilla de gastos las facturas de los proveedores: proveedor, fecha e importe.
5. Conseguir el cambio de 9 velocidades.

## La primera pregunta

Para cada parte que ya decidiste delegar, la primera pregunta es: **¿podés escribir de antemano todos los pasos, y qué hacer en cada caso?**

Si podés, alcanza con pasos fijos: una planilla con fórmulas, un envío programado, una regla del correo. Si no podés, porque el camino depende de lo que se vaya encontrando, la parte pide pasos decididos.

Ojo con una confusión común: que los **datos** cambien no quiere decir que cambien los **pasos**. Una agenda con turnos distintos cada semana se lee siempre de la misma manera.

> **Fuente:** la pregunta y el caso son propios de esta clase.

## Un caso resuelto

**Parte 1, el recordatorio.** ¿Podés escribir los pasos? Sí: cada día, buscar en la agenda los turnos de mañana y mandarle a cada cliente el mismo texto con su día y su hora. No hay nada que decidir. Va a **pasos fijos**: la agenda o un envío programado lo hacen sin IA. Lo que se revisa es el texto y la regla, una sola vez, antes de activarlo.

**Parte 5, el repuesto.** ¿Podés escribir los pasos? No. No sabés en qué tiendas va a aparecer, si hay que preguntar en foros o a coleccionistas, cuántas búsquedas hacen falta ni qué hacer si aparece uno usado en otra ciudad. Cada paso depende del anterior. Va a **pasos decididos**: es trabajo para un agente, o para vos.

| Parte | ¿Se pueden escribir los pasos antes? | Forma |
| --- | --- | --- |
| 1. Recordatorio | Sí: mismos pasos, cambia solo el dato de la agenda | Pasos fijos |
| 5. Repuesto | No: cada paso depende de lo que encuentra | Pasos decididos |

Las partes 2, 3 y 4 vienen en el chequeo y en el bloque siguiente.
