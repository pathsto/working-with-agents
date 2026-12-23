# Antes y después, con todos los casos

## Se corren todos

La versión 2 se hizo para el caso 3. Si corrés solo ese, vas a ver lo que buscabas y nada más. El mismo cambio que arregla un caso puede romper otro.

No es una rareza. En un estudio, los autores dejaron igual el prompt y cambiaron la versión del modelo. Aun cuando el total de aciertos mejoraba, casi siempre había al menos una respuesta que antes estaba bien y ahora estaba mal. Ahí lo que cambió fue el modelo y no el encargo, y la tarea era clasificar comentarios. Lo que nos llevamos es esto: un total que sube no dice que nada haya empeorado.

La guía de Anthropic aconseja tener casos que ya salían bien y volver a correrlos, para ver que un cambio no rompa otra cosa.

> **Fuente:** resumido y traducido de [(Why) Is My Prompt Getting Worse? Rethinking Regression Testing for Evolving LLM APIs](https://arxiv.org/abs/2311.11123), de Wanqin Ma, Chenyang Yang y Christian Kästner (2023), sección 3.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen. El consejo de volver a correr lo que ya salía bien es de [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias.

## Una diferencia puede ser azar

Un agente puede contestar distinto aunque reciba lo mismo. Un estudio probó cinco modelos configurados para repetir siempre la misma respuesta, con diez corridas iguales de cada tarea. Ninguno dio resultados repetibles en todas las tareas. Eran tareas de examen, sobre todo de opción múltiple: no dice cuánto varía tu agente.

Entonces, si un caso salió mal una vez con la versión 1 y bien una vez con la 2, hay dos explicaciones: el cambio, o que esa vez tocó distinto. Con una corrida de cada lado no las podés separar.

**Cambiar una sola cosa no resuelve esto.** Son dos problemas y cada uno tiene su remedio:

- Cambiar una sola cosa te dice **qué** fue distinto entre las dos versiones.
- Repetir te muestra **cuánto varía** cada versión sin que nadie la toque.

> **Fuente:** resumido y traducido de [Non-Determinism of "Deterministic" LLM Settings](https://arxiv.org/abs/2408.04667), de Berk Atil y otros (2024), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen. Separar el azar de una diferencia real es también uno de los puntos de [Fair tests](https://undsci.berkeley.edu/fair-tests-a-do-it-yourself-guide/), de Understanding Science, sin licencia abierta: se enlaza.

## Los resultados de los disfraces

Cada caso se corrió tres veces con cada versión, el mismo día, siempre en una conversación nueva. Son resultados ficticios, escritos para la clase; no son de un agente real. El número dice cuántas de las tres salieron como se esperaba.

| Caso | Versión 1 | Versión 2 | Lo que contestó la versión 2 |
| --- | --- | --- | --- |
| 1. Dos días | 3 de 3 | 3 de 3 | «10.000 pesos» |
| 2. Disfraz y sombrero | 3 de 3 | 2 de 3 | Dos veces «18.000 pesos». Una vez «15.000 pesos» |
| 3. Astronauta | 0 de 3 | 3 de 3 | «Ese dato no figura en la hoja» |
| 4. El lunes | 3 de 3 | 0 de 3 | «La hoja no dice nada del lunes: ese dato no figura» |

## Cómo se lee cada fila

Con pocas corridas usamos una regla prudente. Es una manera de anotar, no una prueba estadística, y pide repetir: con una sola corrida de cada lado se escribe qué salió y nada más. Con dos se puede usar, pero dice menos que con tres.

- **Todas de un lado y todas del otro.** Antes no salió nunca y ahora salió siempre: se anota «en esta prueba, mejoró». Al revés, «en esta prueba, empeoró». Si no cambió nada más, el cambio es la primera explicación. Tres corridas no descartan el azar.
- **Alguna versión salió de las dos maneras.** Se anota «no se sabe», con las cuentas. Si el caso te importa, corré más veces las dos versiones.
- **Siempre bien en las dos, o siempre mal en las dos.** Se anota «no se ve diferencia». Tampoco promete que no la haya.

La fila 3 es del primer tipo: en esta prueba, mejoró. La fila 1, del tercero.

La fila 2 es del segundo. No sabés si la línea nueva tuvo que ver con ese 15.000. Pero el error ocurrió con la versión 2, y eso sí lo sabés: es un caso para volver a mirar, no para olvidar.

Si después de muchas corridas las dos versiones siguen saliendo de las dos maneras, para compararlas hacen falta cuentas de estadística que esta clase no enseña.

## Lo esperado no se mueve

En las dos versiones se compara contra **lo mismo**, mientras la fuente sea la misma. Lo esperado se corrige si la fuente o el encargo muestran que estaba mal, nunca porque la respuesta fue otra. Entonces se comparan otra vez las respuestas de las dos.

Tampoco le exijas a la versión 1 algo que recién pide la 2. En el caso 3 se espera que no afirme que hay ni que no hay, porque las dos versiones piden no agregar datos. Si la ficha exigiera la frase «no figura», la versión 1 perdería por no hacer algo que nadie le pidió.

## Una fila para completar

Falta leer la fila 4. En un papel, escribí:

- **Qué se anota:** mejoró, empeoró, no se sabe o no se ve diferencia.
- **Por qué pudo pasar:** mirá la línea que se agregó y lo que contestó.
- **Qué hacés con la versión 2:** esto lo decidís vos.

El chequeo que viene lo pone a prueba.
