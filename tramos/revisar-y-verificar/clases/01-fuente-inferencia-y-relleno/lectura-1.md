# Tres etiquetas

## Una respuesta que suena toda igual

Le das un documento a un agente, le hacés una pregunta y vuelve un párrafo prolijo. Algunas frases repiten lo que dice el documento. Otras lo combinan. Otras no salen de ahí. Todas están escritas con la misma seguridad.

El perfil de riesgos de la IA generativa del NIST, el instituto de estándares de Estados Unidos, llama **confabulación** (*confabulation*; también se le dice alucinación) a que estos sistemas presenten con seguridad contenido falso o equivocado, incluido el que se aparta de lo que se les dio. Lo explica por cómo están hechos: predicen qué palabra sigue. Eso puede dar un texto correcto, y también uno que no lo es. Y avisa que el tono seguro es una de las razones por las que la gente lo cree.

Por eso el tono no sirve para revisar. Lo que sirve es mirar de dónde sale cada frase.

> **Fuente:** qué es la confabulación, por qué aparece y el papel del tono seguro salen de la sección 2.2 de [Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), NIST AI 600-1: se enlaza y se resume con palabras propias.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Estás en la comisión de un banco de herramientas de barrio: los vecinos retiran una herramienta, la usan y la devuelven. El sábado hay asamblea. Este es el informe del semestre que escribió Nélida, que lleva el registro. Las oraciones están numeradas para poder señalarlas.

| N.º | El informe |
| --- | --- |
| F1 | El banco abre los martes y los jueves, de 17 a 20. |
| F2 | De marzo a agosto hubo 96 préstamos. |
| F3 | De esos 96, 60 se hicieron un martes y 36, un jueves. |
| F4 | Cada préstamo es de una sola herramienta. La más pedida fue el taladro, con 31 préstamos. Hay 2 taladros. |
| F5 | Al 31 de agosto habían vuelto los 96 préstamos: 14, después del plazo de 7 días; los demás, a tiempo. |
| F6 | Se rompieron 3 herramientas: una amoladora, una lijadora y una escalera. Las 3 se repararon. |
| F7 | Las reparaciones costaron 45.000 pesos en total y se pagaron con la cuota de los socios. |
| F8 | El 1 de agosto se puso en la puerta un cartel que recuerda el plazo. |
| F9 | En julio hubo 4 devoluciones tarde; en agosto, 1. |
| F10 | Atienden 4 voluntarios, 2 por cada día de apertura. |
| F11 | En el semestre, 7 personas preguntaron si se podía retirar los sábados. No se anotó quiénes eran ni si después pidieron algo. |

Le diste el informe a un agente con este *prompt*, que es el texto con el que se le pide algo: «Contame cómo anduvo el banco y qué conviene cambiar». Esta es la respuesta, escrita para esta clase como si fuera la de un agente (no es la salida de un agente real). Las frases también van numeradas:

> «(1) Entre marzo y agosto el banco hizo 96 préstamos. (2) La herramienta más pedida fue el taladro. (3) Los martes se prestó más que los jueves. (4) Más de 8 de cada 10 préstamos volvieron a tiempo. (5) Se rompieron tres herramientas, por mal uso. (6) El cartel de la puerta redujo las devoluciones tarde. (7) Los vecinos piden que se abra los sábados. (8) Si se abre los sábados, va a haber más préstamos.»

## La prueba de «según la fuente»

Un grupo de investigadores, casi todos de Google, propuso una prueba simple para saber si una frase tiene apoyo en un documento: ponerle adelante «según el documento» y preguntarse si lo que queda se puede afirmar. «Según el informe, la herramienta más pedida fue el taladro»: sí. «Según el informe, las herramientas se rompieron por mal uso»: no, el informe no dice por qué se rompieron.

Ellos aceptan también lo que se obtiene razonando con el documento, por ejemplo con una cuenta. En esta clase lo separamos, porque se revisa distinto. Quedan tres etiquetas:

| Etiqueta | Qué quiere decir | Qué tenés que poder mostrar |
| --- | --- | --- |
| **Fuente** | El documento lo dice, con esas palabras o con otras | La oración |
| **Inferencia** | El documento no lo dice, pero sale de lo que dice | Las oraciones de las que parte y el paso |
| **Relleno** | No lo dice ni sale de lo que dice | Nada: buscaste y no hay |

Entre fuente e inferencia puede haber dudas cuando la frase dice lo mismo dado vuelta, sin ninguna cuenta: «ninguna herramienta se pidió más que el taladro» por «la más pedida fue el taladro». Si señalaste la oración, cualquiera de las dos etiquetas sirve. La frontera que no se negocia es la del relleno.

> **Fuente:** la prueba de anteponer «según» y la aclaración de que también cuenta como apoyo lo que se obtiene razonando con el documento salen de [Measuring Attribution in Natural Language Generation Models](https://aclanthology.org/2023.cl-4.2/), de Hannah Rashkin, Vitaly Nikolaev y otros, *Computational Linguistics*, con licencia [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es): se enlaza y se resume con palabras propias. Las tres etiquetas y la tabla son propias de esta clase.

## Cuatro frases resueltas

**Frase 1. «Entre marzo y agosto el banco hizo 96 préstamos.»** F2 dice lo mismo con otras palabras. **Fuente.** No hace falta que la copie letra por letra: hace falta que diga lo mismo.

**Frase 2. «La herramienta más pedida fue el taladro.»** F4. **Fuente.**

**Frase 3. «Los martes se prestó más que los jueves.»** Ninguna oración lo dice así. Pero F3 da 60 préstamos los martes y 36 los jueves, y 60 es más que 36. **Inferencia**: parte de F3, y el paso es comparar dos números que están ahí.

**Frase 5. «Se rompieron tres herramientas, por mal uso.»** Acá hay dos afirmaciones en una frase, y conviene partirla:

- «Se rompieron tres herramientas»: F6. **Fuente.**
- «Por mal uso»: F6 dice qué se rompió y que se reparó, no por qué. **Relleno.** Puede ser verdad. También puede ser desgaste. El informe no lo dice.

La frase 5 es la más peligrosa de las cuatro. La primera mitad es cierta y se puede comprobar, y eso le presta seguridad a la segunda. Si la leés en la asamblea, estás acusando a quienes las retiraron de algo que nadie anotó. Por eso, antes de poner etiquetas, partís: **una etiqueta por afirmación, no por oración**.

Las frases 4, 6, 7 y 8 vienen en los bloques que siguen.

> **Fuente:** el caso, el informe, la respuesta y las cuatro resoluciones son propios de esta clase.
