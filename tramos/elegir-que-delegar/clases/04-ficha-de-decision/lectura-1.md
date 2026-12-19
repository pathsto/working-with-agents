# La ficha completa

## Lo que ya tenés

En las tres clases anteriores armaste la ficha de a partes. Esta clase la junta en una sola. Para cada parte de una tarea, la ficha contesta cinco preguntas, en este orden:

1. **¿Qué tendrías que darle al agente?** Si la parte necesita datos de otras personas que no te dieron permiso para compartirlos, así no se delega: la hacés vos o sacás esos datos antes. Es de la clase 1.
2. **¿De quién es la decisión?** Si es tuya, de quienes representás o sobre una persona concreta, va a **decidís vos**. El agente puede ordenar opciones, pero no elige. Es de la clase 1.
3. **¿Qué forma conviene?** Pasos fijos, pasos fijos con un paso de IA o un agente. Si es un agente, con sus cuatro límites escritos antes: qué hace solo, qué espera tu aprobación, cuándo para y qué te muestra al final. Es de la clase 2.
4. **¿Cómo vas a revisar y cuánto cuesta?** Una revisión que se contesta con sí o no, contra algo que no hizo el agente, antes de usar el resultado. Todo, una muestra o solo lo que vas a usar. Y la cuenta completa: pedir, esperar, revisar y corregir, contra hacerla vos. Es de las clases 1 y 3.
5. **¿Se puede deshacer?** Si no, el agente puede preparar, pero la acción espera tu aprobación. Es de la clase 1.

El orden importa. Las dos primeras preguntas pueden sacar una parte de la mesa antes de pensar en cómo se revisa: no tiene sentido calcular cuánto ahorra delegar algo que no se le puede dar al agente. La forma va antes que la revisión porque dice dónde puede estar el error: en un paso de IA, la revisión va en ese paso; en un agente, también en lo que hizo para llegar.

Estas preguntas no son un invento de este tramo. La guía de OpenAI pide que una persona controle las acciones que no tienen vuelta atrás o arriesgan mucho, como hacer un pago, y que antes de armar un agente se compruebe si alcanza con una solución de pasos fijos. Anthropic aconseja buscar la solución más simple que funcione, sumar complejidad solo cuando hace falta y ponerle al agente una condición para parar, como un máximo de intentos.

> **Fuente:** el control humano antes de una acción riesgosa y la idea de comprobar primero si alcanza con pasos fijos salen de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI; la solución más simple y la condición para parar salen de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Erik S. y Barry Zhang, Anthropic. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias. Las cinco preguntas y su orden son propios de este tramo.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Estás en la comisión de un centro de jubilados de barrio, a cargo de la tesorería. El techo del salón se llueve y hay que arreglarlo antes del invierno.

| Dato | Valor |
| --- | --- |
| Socios | 210. Hay 160 en el grupo de mensajería del centro; los otros 50 leen la cartelera de la entrada |
| Padrón | Una planilla con nombre, documento, fecha de nacimiento, teléfono y si cada socio está al día con la cuota |
| Presupuestos | Tres, de tres empresas, en PDF de 3 a 5 páginas, cada uno con su formato. Cada uno trae el nombre y el teléfono de quien lo firma |
| Qué hay que comparar | Seis datos de cada presupuesto: precio total, anticipo, plazo de obra, materiales, garantía y si incluye retirar los escombros. En total, 18 casilleros |
| Comparar a mano | Unos 90 minutos: buscar cada dato en tres formatos distintos y armar la tabla |
| Comprobar un casillero | Cerca de 1 minuto si la tabla trae la página de donde sale el dato; unos 3 si hay que buscarlo en el PDF |
| Quién elige la empresa | La comisión, en su reunión del jueves |
| El anticipo | El 30 % del precio. Lo transfiere la tesorería desde la cuenta del centro, después de firmar con la empresa |
| Durante la obra | El salón cierra unas tres semanas. Los talleres de los martes y jueves (tejido, memoria y gimnasia suave) necesitan otro lugar cerca, para unas 25 personas, gratis o hasta 60.000 pesos por las tres semanas |
| Qué hace el agente que tenés | Lee archivos PDF, escribe textos, busca en internet y manda correos y mensajes desde la cuenta del centro. No tiene acceso a la cuenta del banco |

Las seis partes:

1. Armar la tabla que compara los tres presupuestos.
2. Elegir la empresa.
3. Pedirles a las tres empresas que aclaren lo que falta en sus presupuestos.
4. Transferir el anticipo a la empresa elegida.
5. Avisar a los socios que el salón cierra tres semanas.
6. Conseguir un lugar cerca para los talleres mientras dure la obra.

## Dos partes resueltas

**Parte 1, la tabla de los presupuestos.**

1. ¿Qué le das? Los tres PDF. El nombre y el teléfono de quien firma no hacen falta para comparar precios y plazos: los tapás antes.
2. ¿De quién es la decisión? Comparar no decide nada. Elegir es la parte 2, y es de la comisión.
3. ¿Qué forma? Los pasos se escriben todos: buscar seis datos en cada presupuesto y ponerlos en la tabla. Lo que no entra en una regla es leer tres formatos distintos. Son pasos fijos con un paso de IA; un agente sobra.
4. ¿Cómo se revisa y cuánto cuesta? Todo: con esa tabla la comisión decide cómo gasta la plata del centro, y cada casillero puede estar mal por su cuenta. La pedís con la página de cada dato al lado, así comprobar un casillero lleva cerca de 1 minuto. La cuenta, con tiempos calculados: a mano, unos 90 minutos; delegada, unos 10 para tapar los datos y pedirla, 18 para comprobar los 18 casilleros y unos 5 para corregir, cerca de 33 minutos.
5. ¿Se puede deshacer? Una tabla se corrige: sí.

Va a **delegás y revisás**.

**Parte 6, el lugar para los talleres.**

1. ¿Qué le das? Los días, el horario, cuántas personas son, el barrio y el tope de 60.000 pesos. No le hace falta el padrón.
2. ¿De quién es la decisión? Qué lugar se usa lo decide el centro. El agente puede buscar y comparar; elegir no.
3. ¿Qué forma? No sabés de antemano dónde buscar ni a cuántos lugares habrá que consultar: el camino depende de lo que vaya encontrando. Es un agente, con sus cuatro límites:
   - **Qué hace solo:** buscar, leer y comparar capacidad, precio y distancia.
   - **Qué espera tu aprobación:** cualquier mensaje a un lugar, porque sale de la cuenta del centro con un texto nuevo y no se retira, y cualquier reserva.
   - **Cuándo para:** cuando tenga tres lugares que cumplan o después de revisar 15, lo que pase primero, y te cuenta qué probó.
   - **Qué te muestra:** cada lugar con su enlace, de dónde sacó la capacidad y el precio, y lo que descartó y por qué.
4. ¿Cómo se revisa y cuánto cuesta? Solo lo que vas a usar: comprobás en la página de cada uno de los tres candidatos la capacidad y el precio, antes de escribirles. Lo que descartó no lo revisás, y lo sabés. La cuenta, calculada: buscar vos, unas 2 horas; con el agente, unos 15 minutos para escribir el pedido con los límites y otros 15 para comprobar los tres candidatos.
5. ¿Se puede deshacer? Buscar, sí. Escribirle a un lugar o reservar, no.

La parte se parte: buscar y comparar va a **delegás y revisás**; escribirles a los lugares, a **aprobás vos**; elegir el lugar, a **decidís vos**.

## La ficha en limpio

| Parte | Columna | Por qué | Forma | Cómo se revisa | Cuenta (calculada) |
| --- | --- | --- | --- | --- | --- |
| 1. Tabla de presupuestos | Delegás y revisás | Comparar no decide; se corrige | Pasos fijos con un paso de IA | Vos, antes del jueves: ¿cada casillero dice lo mismo que la página citada?, contra los tres PDF | Unos 90 min a mano; unos 33 delegada |
| 6a. Buscar lugares | Delegás y revisás | Buscar no decide; se deshace | Agente con sus cuatro límites | Vos, antes de escribirles: ¿la capacidad y el precio son los que dice la página de cada candidato? | Unas 2 h a mano; unos 30 min delegada |
| 6b. Escribirles a los lugares | Aprobás vos | Un mensaje enviado no se retira | El agente prepara | Vos aprobás cada mensaje antes de que salga | — |
| 6c. Elegir el lugar | Decidís vos | La decisión es del centro | — | — | — |

Cada fila tiene su razón, y la razón es la pregunta que la decide, no una etiqueta como «es delicado». Las otras partes del centro vienen en los chequeos y en los bloques siguientes.

> **Fuente:** el caso, los tiempos y la ficha son propios de esta clase.
