# Hasta dónde llega una tabla

## Tres de tres no es siempre

Imaginá un agente que en cierta fila acierta tres de cada cuatro veces. Falla bastante. Si lo corrés tres veces, ¿cuánto te puede engañar?

Que acierte las tres es 0,75 × 0,75 × 0,75, algo más de 0,42. O sea que **unas cuatro de cada diez veces que hagas esta prueba vas a ver tres de tres** y vas a pensar que esa fila está resuelta. La cuenta supone que cada vuelta es independiente de las otras y que el agente no cambia, y no dice cuánto falla el tuyo. Dice que tres de tres no descarta a un agente que falla una de cada cuatro.

Más vueltas ayudan: con diez, ese mismo agente sacaría diez de diez unas seis veces de cada cien. Nunca llega a cero.

> **Fuente:** el ejemplo del 75 % en tres intentos sale de [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), de Anthropic, donde explica la medida *pass^k*, sin licencia abierta: se enlaza y se resume con palabras propias. La cuenta con diez vueltas es de esta clase.

Y eso es dentro de una fila. De los pedidos que no están en la tabla no viste nada. La fila de los abrigos muestra qué pasa cuando falta **la hora** en **ese** mensaje; de uno sin lugar, no sabés. Agregar vueltas no lo arregla: para eso hacen falta filas.

| Si te preguntás… | Agregá |
| --- | --- |
| ¿Esto que salió bien sale siempre bien? | Vueltas |
| ¿Qué pasa con otra clase de pedido? | Filas |
| ¿Fue por lo que cambié? | Las dos versiones otra vez, con una sola diferencia |

## La conclusión, en cuatro líneas

Al pie de la tabla va lo que se puede decir. Con los resultados de la radio:

> **Qué se corrió:** tres pedidos, tres veces con cada versión, el 2 de marzo, con el mismo agente.
>
> **Qué se vio:** con la 2 se avisó siempre que la hora de la poda no coincidía, cosa que la 1 no hizo nunca. Una vez de tres, la 2 calló que faltaba la hora de los abrigos. En el baile no se ve diferencia.
>
> **Qué no se sabe:** si esa falla es por la línea nueva, y qué hace con pedidos distintos de estos tres.
>
> **Qué se decide:** se usa la 2. Antes de leer cada aviso, una persona mira que estén los cuatro datos.

No hay porcentajes: son tres pedidos elegidos a mano. Tampoco dice «funciona». Y la decisión nombra quién mira qué, porque la tabla no reemplaza la revisión.

## La tabla se vuelve a usar

Guardá la tabla con el encargo entero de cada versión. Se vuelve a correr cuando cambia algo: el encargo, el agente o las reglas de la radio. Y crece con lo que pasa. Si un aviso sale mal un martes, ese pedido es la próxima fila.

## Para llevarte

- Antes de juzgar al agente, probá la tabla: una respuesta mala que suene bien y una buena dicha de otra manera, en cada fila.
- El segundo intento cambia una sola cosa, que apunta a algo que viste, y corre todas las filas.
- No uses una fila como ejemplo en el encargo: después no sabés si entendió o copió.
- Tres filas muestran errores; no demuestran que el encargo funcione siempre. La conclusión dice qué se corrió, qué se vio, qué no se sabe y quién revisa.

## Decidilo solo

La semana siguiente alguien arma la versión 3: es la 2 más «Antes de entregar, fijate que estén los cuatro datos». Corre las tres filas, tres veces con cada versión, el mismo día. La 2 repite sus números: 3, 2 y 3. La 3 sale 3, 3 y 3. En la radio proponen: «Nueve de nueve. Desde mañana los avisos se leen al aire sin que nadie los revise».

En un papel: cuántas cosas cambió la versión 3, qué anotás en cada fila, qué contestás a la propuesta y qué fila agregarías. Con tu papel listo, pasá al chequeo.
