# La página entera

## Lo que ya tenés

En las tres clases anteriores armaste el pedido de a partes: lo que quien recibe no sabe, los límites y el ejemplo, y cuándo está terminado. Esta clase junta todo en un **encargo de una página**: un pedido completo, con cada parte en su lugar, que se puede leer entero de una vez. Cuando quien recibe es un agente, a ese texto se le dice *prompt*; acá se llama encargo porque también sirve para una persona.

Una página no es una medida mágica: es el límite que usa este tramo. Sirve por dos razones. Vos podés releerla completa antes de mandarla, y ver si una parte contradice a otra. Y te obliga a decidir qué se escribe y qué se adjunta: lo que no entra va en un archivo aparte, y la página dice qué mirar en él.

## Las cinco partes

| Parte | Qué contesta | De qué clase viene |
| --- | --- | --- |
| 1. Qué necesito y para qué | Qué es el resultado, para qué sirve y quién lo va a usar | Clase 1 |
| 2. Lo que ya está decidido | Los datos que no se inventan: escritos tal cual, o en un adjunto, con qué mirar en él | Clase 1 |
| 3. Límites | Cada restricción, con su medida y de dónde sale | Clase 2 |
| 4. Ejemplo | Qué tomar de él y qué no | Clase 2 |
| 5. Cuándo está terminado | Las condiciones que se contestan con sí o no | Clase 3 |

Cada parte lleva su título. La guía de OpenAI también propone separar un pedido en secciones con título, como instrucciones, ejemplos y contexto, para que se vea dónde empieza y termina cada una. El orden que da no es el de esta tabla, y ella misma aclara que el mejor puede variar. Lo que importa es que cada cosa esté en una sola parte y se encuentre rápido.

El orden en que se lee no es el orden en que se escribe. La guía de Anthropic pide tener los criterios de éxito antes de escribir el pedido, como viste en la clase 3. Empezá por la parte 5: si no sabés cuándo está terminado, todavía no sabés qué poner en las otras cuatro.

> **Fuente:** separar el pedido en secciones con título, con un orden que puede variar, sale de [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering), de OpenAI; tener los criterios de éxito antes de escribir el pedido, de [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview), de Anthropic. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias. Las cinco partes y el límite de una página son propios de este tramo.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Coordinás un refugio de perros de barrio que funciona con voluntarios.

| Dato | Valor |
| --- | --- |
| El refugio | 18 perros. De lunes a viernes hay dos turnos por día: mañana, de 8 a 11, y tarde, de 17 a 20. El fin de semana lo cubre la comisión |
| El trabajo | La grilla de turnos de la semana del lunes 6 al viernes 10 de abril: quién va en cada uno de los 10 turnos |
| Dónde va | Impresa en una hoja A4, pegada en la puerta del refugio |
| Lo que decidió la comisión | Dos personas por turno, porque una sola no llega a pasear a los 18 perros. En cada turno, al menos una con llave. Hasta 3 turnos por persona en la semana |
| Lo que salió mal | En febrero, dos personas sin llave esperaron en la puerta y los perros comieron dos horas tarde. En enero, dos voluntarios dejaron de ir porque les habían tocado cinco turnos en una semana |
| La grilla de marzo | Gustó: los días en columnas, la mañana y la tarde en filas, y quien tiene llave primero, con la marca (llave). Esa semana, el jueves a la tarde estuvo cerrado por fumigación |
| Lo que tenés y no hace falta | La planilla de voluntarios, con teléfono, dirección y por qué cada uno no puede en ciertos horarios |
| Qué hace el agente que tenés | Lee archivos, escribe textos y arma tablas. No imprime ni manda nada |

La lista de disponibilidad de esa semana, con los nombres de pila que ya figuran en la grilla de la puerta:

| Voluntario | Tiene llave | Puede |
| --- | --- | --- |
| Ana | Sí | Lunes, martes, jueves y viernes a la mañana |
| Beto | Sí | Lunes, martes y jueves a la tarde |
| Caro | Sí | Miércoles a la mañana; jueves y viernes a la tarde |
| Dani | Sí | Lunes y miércoles a la mañana; viernes a la tarde |
| Eli | No | Lunes a la mañana y a la tarde; miércoles a la tarde; jueves a la mañana |
| Fede | No | Martes a la mañana y a la tarde; miércoles a la tarde; viernes a la mañana |
| Gabi | No | Lunes a la tarde; miércoles a la mañana; jueves a la mañana y a la tarde |
| Iván | No | Martes a la mañana y a la tarde; miércoles a la tarde; viernes a la mañana y a la tarde |

## El encargo, resuelto

> **Encargo: la grilla de turnos del refugio, del lunes 6 al viernes 10 de abril**
>
> **1. Qué necesito y para qué.** La grilla de turnos de los voluntarios de esa semana: de lunes a viernes, mañana (8 a 11) y tarde (17 a 20). Se pega en la puerta del refugio, para que cada voluntario vea de una mirada qué turnos le tocan y con quién.
>
> **2. Lo que ya está decidido.** Te adjunto la lista de disponibilidad. Dice en qué turnos puede cada uno de los 8 voluntarios y si tiene llave. Un turno que no figura ahí es un turno en el que esa persona no puede.
>
> **3. Límites.**
> - Dos personas por turno: una sola no llega a pasear a los 18 perros.
> - En cada turno, al menos una con llave: en febrero, dos personas sin llave esperaron afuera y los perros comieron dos horas tarde.
> - Hasta 3 turnos por persona: en enero, dos voluntarios dejaron de ir porque les tocaron cinco.
> - Una hoja A4: es lo que entra en la puerta.
>
> **4. Ejemplo.** Te adjunto la grilla de marzo. Tomá la forma: los días en columnas, la mañana y la tarde en filas, y quien tiene llave primero, con la marca (llave). Los nombres, la fecha y el turno cerrado son de aquella semana.
>
> **5. La doy por terminada si:**
> 1. Están los 10 turnos.
> 2. Cada persona figura solo en turnos en los que la lista dice que puede.
> 3. Se cumple cada uno de los cuatro límites, turno por turno y persona por persona.

## Por qué está así

- **La lista va adjunta y no copiada.** Son 8 personas con sus horarios: en la página ocuparían la mitad, y si alguien cambia un día habría que corregir en dos lugares. La página dice qué mirar en la lista.
- **Cada límite está escrito una sola vez.** La condición 3 no los repite: los nombra. Al contrastar, los mirás de a uno, como en la clase 3.
- **Cada límite lleva su porqué**, corto. No cuenta toda la historia: dice qué se rompe.
- **No está lo que no rompe nada.** No dice «que quede prolija» ni «tomate tu tiempo».

Afuera de la página, para vos, quedan dos cosas. Lo que no le das y por qué: la planilla de voluntarios, porque la tarea no necesita teléfonos ni los motivos de cada uno. Y el resultado que esperás, escrito antes de mandar el encargo: «una tabla de 10 casilleros, con dos nombres en cada uno, y todos con uno, dos o tres turnos».

El encargo parece completo. En el bloque que viene lo vas a poner a prueba, y le falta algo.

> **Fuente:** el caso, la lista, el encargo y las decisiones de esta sección son propios de esta clase.
