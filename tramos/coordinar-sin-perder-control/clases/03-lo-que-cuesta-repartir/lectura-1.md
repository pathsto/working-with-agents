# Tres cuentas, no una

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos. Los números se inventaron para que puedas rehacer las cuentas a mano: no son tiempos típicos de ningún agente.

Los bomberos voluntarios de un pueblo cumplen 80 años y hacen una muestra. Estás a cargo de dos cosas. La primera es **la cronología**: una tabla de unos 60 hechos, cada uno con su año y el número del boletín que lo cuenta. Los boletines están digitalizados en cuatro archivos:

| Archivo | Años | Boletines |
| --- | --- | --- |
| **1** | 1946 a 1965 | 1 a 80 |
| **2** | 1966 a 1985 | 81 a 160 |
| **3** | 1986 a 2005 | 161 a 240 |
| **4** | 2006 a 2025 | 241 a 320 |

Un agente tarda 75 minutos en leer un archivo y armar su parte de la tabla. Uno solo lee los cuatro, de a uno por vez. Un compañero propone usar cuatro agentes, uno por archivo: «En vez de cinco horas, son 75 minutos».

Los archivos son distintos y cada parte se puede encargar sin saber qué devuelven las otras. **Se puede** repartir. Esta clase se ocupa de lo que sigue: cuánto cuesta y si se justifica.

## El trabajo que aparece por ser varios

En el tramo Elegir qué delegar está [la cuenta de delegar en uno](https://pathsto.org/working-with-agents/tramos/elegir-que-delegar/03/): pedir, esperar, revisar y corregir. Cuando hay varios, esas partes siguen, y se suma trabajo:

| Trabajo | Qué es | En la cronología |
| --- | --- | --- |
| **Más encargos** | Uno por parte, además de lo común | Qué cuenta como «hecho», para los cuatro, y qué archivo le toca a cada uno |
| **Pasar información** | Lo que uno sabe y otro necesita | El archivo 1 explica qué era «el galpón». El 2 lo nombra sin explicarlo |
| **Juntar** | Unir las partes y hacer que hablen igual | Una tabla dice «autobomba» y otra «camión 1» |
| **Mirar el conjunto** | Las partes juntas. Revisar cada una contra su fuente ya hacía falta con uno solo | Las cuatro tablas juntas |
| **Decidir** | Elegir cuando dos partes no encajan | Dos tablas ponen el mismo hecho en años distintos |

Alguien hace ese trabajo. Si lo hace un agente que coordina, gasta uso y también hay que mirarlo. Lo demás lo hacés vos.

## Dónde se anota cada cosa

«Cuesta más» o «es más rápido» no dice qué se está contando. Son tres cuentas distintas:

- **Tu tiempo.** Los minutos en que una persona trabaja: encargar, pasar información, juntar, revisar y decidir.
- **El reloj.** Lo que pasa desde que empezás hasta que podés usar el resultado. Es tu tiempo **más la espera**. Si varios agentes trabajan a la vez, la espera es la del **más lento**. No es la suma ni el promedio. Si varias personas trabajan a la vez, pasa lo mismo: en el trabajo se suman todas, y en el reloj cuenta la que más tarda.
- **El uso.** Lo que gastan los agentes. Según la herramienta se cuenta en mensajes, en tokens (los pedacitos de texto que lee y escribe un modelo) o en créditos. Acá trabajan todos, así que **se suma todo**.

Para no quedarnos cortos, contamos como si no adelantaras nada mientras los agentes trabajan. Si adelantás algo, llegás antes, y a veces eso cambia la decisión: ahí hay que rehacer la cuenta.

## La cronología, resuelta

El cuartel tiene un plan con créditos. Leer un archivo gasta 10, y cada agente gasta 3 más en leer lo común.

| Minutos | Uno solo | Cuatro a la vez |
| --- | --- | --- |
| Encargos | 15 | 35 (15 de lo común y 5 por cada uno) |
| Pasar información | 0 | 10 |
| Juntar | 0 | 20 |
| Revisar los 60 hechos | 60 | 60 |
| Decidir y corregir | 10 | 15 |
| **Tu tiempo** | **85** | **140** |
| La espera | 300 (4 × 75) | 75 (los cuatro a la vez) |
| **El reloj** | **385** | **215** |
| **El uso** | **43 créditos** (4 × 10 + 3) | **52 créditos** (4 × 13) |

Repartir la entrega casi tres horas antes: 170 minutos. A cambio, te pide 55 minutos más de trabajo y gasta 9 créditos más. Tu compañero miró solo la espera. Los 75 minutos son ciertos, y la tabla no está lista a los 75 minutos.

Estos tiempos son **estimados**: los calculaste antes de empezar. El de juntar es el más difícil de acertar, porque depende de cuánto se parezcan las cuatro tablas.

## Qué se midió en otros casos

- **El uso crece.** En 2025, Anthropic contó que, en sus datos, un agente gastaba unas 4 veces más tokens que una conversación común, y sus sistemas con varios agentes, unas 15 veces más. Lo cuenta de su propio producto y lo compara con una conversación, no con hacer la misma tarea con uno solo.
- **También las idas y vueltas.** Un estudio con versión de 2026 probó hasta nueve modelos en seis conjuntos de tareas: finanzas, búsqueda en la web, programación y otras. Uno solo hizo 7,2 turnos en promedio. Un equipo con alguien que coordina hizo 27,7, casi cuatro veces más. Un turno es una vuelta de razonar y responder.

Son mediciones de agentes en pruebas. Ninguna midió el tiempo de la persona, y no sirven para calcular tu caso: para eso está la tabla.

> **Fuente:** las 4 y las 15 veces salen de [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system), de Anthropic (2025). Los turnos, de la tabla 5 de [Towards a Science of Scaling Agent Systems](https://arxiv.org/abs/2512.08296), de Yubin Kim y otros, versión 3, de abril de 2026. Ninguno tiene licencia abierta: se enlazan y se resumen con palabras propias. El caso, las tres cuentas y las tablas son propios de esta clase.
