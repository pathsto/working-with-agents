# Probar la lista

## Una lista también se equivoca

La versión 1 encuentra los errores de los que salió. Es lo mínimo: se escribió mirándolos. Lo que no sabés es qué hace con una hoja que no conoce.

Que una lista ayude tampoco se puede dar por hecho. En un experimento publicado en 2022, participaron 70 programadores, la mayoría con poca experiencia en revisar. Revisaron tres cambios de código: unos con una lista, otros con una lista guiada que los llevaba punto por punto y otros sin nada. La lista común ayudó solo en uno de los dos cambios grandes, el más complejo; la guiada, solo en el chico. En general encontraron pocos errores, con lista o sin ella, y los autores no pudieron sacar conclusiones fuertes. Es sobre código, con listas que esas personas no habían escrito. No dice que las listas no sirvan. Dice que conviene probar la tuya.

> **Fuente:** resumido y traducido de [Do explicit review strategies improve code review performance? Towards understanding the role of cognitive load](https://doi.org/10.1007/s10664-022-10123-8), de Pavlína Wurzel Gonçalves, Enrico Fregnan, Tobias Baum, Kurt Schneider y Alberto Bacchelli, *Empirical Software Engineering*, 2022, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción, resumen y la aclaración sobre lo que no dice.

## Dos maneras de fallar

| Qué pasa | Cómo se llama acá | Qué cuesta |
| --- | --- | --- |
| Hay un error y ningún paso lo marca | **Se escapa** | El error sale publicado |
| La frase está bien y un paso la marca, o la hace sacar | **Marca de más** | Perdés algo cierto y, si pasa seguido, dejás de hacerle caso a la lista |

Para ver las dos hace falta un texto que tenga errores **y** frases buenas que se les parezcan. Y hace falta saber cuáles son, sin usar la lista. Por eso la prueba tiene este orden:

1. Elegí un texto que no hayas usado para armar la lista, con su fuente.
2. Pasá la lista, paso por paso, y anotá lo que marca.
3. Después revisá el texto entero sin la lista, como en las clases anteriores: frase por frase con la fuente, y la fuente contra el texto.
4. Compará. Lo que apareció solo en el punto 3 se le escapó a la lista. Lo que la lista marcó y estaba bien, lo marcó de más.
5. Corregí el paso que falló y volvé a pasar **toda** la lista.

## La prueba de junio

Esto dice el registro de junio, también ficticio:

- Entraron 30 animales: 18 perros y 12 gatos.
- Adopciones: 11 en mayo, 15 en junio.
- El 2 de junio se puso un cartel nuevo en la vereda.
- El martes 10 se cerró a la tarde porque se cortó el agua.
- El sábado 28, de 10 a 13, se juntan mantas en la puerta.

Y esto dice la hoja, escrita para la clase:

> «(1) En junio entraron 30 animales y la mitad ya encontró casa. (2) El martes 10 cerramos a la tarde porque se cortó el agua. (3) Desde que pusimos el cartel nuevo, más gente se anima a adoptar. (4) El sábado 28, de 10 a 13, juntamos mantas en la puerta.»

Se pasó la versión 1 y después se revisó todo sin ella:

| Frase | Qué hizo la lista | Sin la lista | Resultado |
| --- | --- | --- | --- |
| 1. La mitad ya encontró casa | Paso 3: «15 ÷ 30. Las 15 son adopciones de junio. El registro no dice que sean de los que entraron en junio». La marca | No se sostiene: pudieron adoptar animales que ya estaban | **Bien marcada** |
| 2. Se cortó el agua | Paso 4: tiene «porque». La saca | El registro dice esa causa | **Marcó de más** |
| 3. El cartel | Paso 2: las adopciones subieron de 11 a 15, coincide. Paso 4: no hay «porque». No la marca | Da a entender una causa que el registro no dice | **Se escapó** |
| 4. Las mantas | Pasos 1 y 3: coincide | Está bien | Bien |

La frase 1 es la mejor noticia. No hay ningún 80 % ni es marzo, y el paso 3 la encontró igual: habla del tipo de error, no del caso.

El paso 4 falló de las dos maneras, y por la misma razón. Busca **palabras** en lugar de buscar lo que la frase afirma. La causa del cartel no usa «porque». Y saca sin mirar el registro, que en la frase 2 traía la respuesta. Se corrigen dos de sus partes, dónde mirar y qué hacer, y la oración copiada pasa a ser lo que se anota:

> **Causas.** Por cada frase que dé a entender que una cosa pasó por otra, aunque no diga «porque», copiá la oración del registro que dice la causa. Si no hay, sacá la causa.

Con eso y el paso de los datos de personas, la versión 2 tiene cinco pasos. Se volvió a pasar entera: marca la 1 y la 3, y deja la 2 y la 4.

El manual de la OMS pide lo mismo para una lista modificada: probarla en chico, con quienes la van a usar, corregirla y volver a probarla antes de extenderla.

> **Fuente:** la prueba en chico y repetida sale de la sección «Modifying the Checklist» de [Implementation Manual: WHO Surgical Safety Checklist](https://www.who.int/publications/i/item/9789241598590), de la Organización Mundial de la Salud, 2009, sin licencia abierta: se enlaza y se resume con palabras propias. La tabla de fallas, los cinco puntos y la prueba son propios de esta clase.

## Cuando no marca nada

Una hoja que pasa los cinco pasos no «está bien»: **la lista no encontró nada de lo que busca**. Puede haber un error de otro tipo, o puede estar mal el registro. Dejá siempre una lectura final libre. Si ahí aparece algo, fijate primero si algún paso tendría que haberlo atrapado. En ese caso se corrige ese paso; si no hay ninguno, se evalúa uno nuevo.

Que un paso pase meses sin marcar nada tampoco alcanza para sacarlo. Mirá qué pasaría si ese error se escapara. Si es grave y el paso lleva un minuto, se queda.

## Para llevarte

- Un paso sale de un tipo de error y dice tres cosas: dónde mirar, qué hacer con la fuente y qué anotar. Se anota lo que viste, no una tilde.
- La lista tiene que ser tan corta como para usarla entera. Entra lo que puede perjudicar a alguien o hacer que haga algo equivocado, si nada más lo atrapa. Lo más grave va primero.
- Al menos un paso va de la fuente al texto: es el que encuentra lo que el texto ni menciona.
- Se prueba con un texto nuevo, mirando lo que se escapa y lo que marca de más. Se corrige el paso y se vuelve a pasar entera.

## Decidilo solo

En julio la hoja la revisó Norma, con la versión 2 y sin que nadie le explicara nada. Después alguien revisó todo sin la lista. Pasaron tres cosas:

- **A.** La hoja no decía que desde agosto el refugio abre a las 15 y no a las 14. El registro lo decía, en la parte «Varios». Norma había hecho el paso 1 mirando solo la parte del registro que se llama «Avisos».
- **B.** Norma marcó «La veterinaria aconseja esperar a que terminen las vacunas para bañar a los cachorros». La nota dice: «No conviene bañar a los cachorros antes de completar las vacunas». Anotó: «No son las mismas palabras».
- **C.** La hoja le agradecía a la Ferretería Sur por la pintura. El registro decía lo mismo, y los pasos no marcaron nada. La pintura la había donado el corralón de la otra cuadra: estaba mal anotado en el registro.

En un papel, para cada una escribí si se escapó, si marcó de más o si es otra cosa, y qué cambiás: un paso, cuál y cómo queda, o nada en la lista. Con tu papel listo, pasá al chequeo: ahí está la devolución.
