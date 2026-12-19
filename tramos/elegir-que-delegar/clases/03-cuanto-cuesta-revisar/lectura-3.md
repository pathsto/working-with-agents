# Medir en vez de suponer

## Lo que se siente y lo que se mide

Hasta acá hiciste las cuentas con tiempos calculados. Pero los tiempos que uno calcula, y sobre todo el ahorro que uno siente, pueden estar muy lejos de los reales.

Volvé al ensayo de METR. Antes de empezar cada tarea, los dieciséis programadores calcularon que con IA iban a terminar un 24 % más rápido. Al final del ensayo, después de haber trabajado con y sin IA, creían que habían ido un 20 % más rápido. La medición dio que con IA tardaron un 19 % más. Lo llamativo no es solo el error de cálculo del principio: es que **haberlo usado no les corrigió la sensación**.

Sus autores aclaran qué no muestra el ensayo: no dice que la IA demore a la mayoría de quienes programan, no dice nada de otros oficios y no descarta que haya maneras de usarla que sí ahorren tiempo. La misma página avisa que esos resultados, de herramientas de principios de 2025, quedaron viejos. Para esta clase importa otra cosa: que la única forma de saber si ahorraste es medirlo, y que usar una herramienta durante un tiempo no reemplaza la medición.

Anthropic da un consejo parecido a quien arma sistemas con agentes: sumar complejidad solo cuando se comprueba que mejora el resultado, y medir antes de seguir.

> **Fuente:** las cifras del ensayo, lo que sus autores dicen que no muestra y el aviso de que quedó viejo salen de [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), de Joel Becker, Nate Rush, Beth Barnes y David Rein, METR, sin licencia abierta: se enlaza y se resume con palabras propias. El consejo de sumar complejidad solo cuando se comprueba que mejora el resultado sale de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Erik S. y Barry Zhang, Anthropic, sin licencia abierta: se enlaza y se resume.

## Una prueba chica

No hace falta un ensayo con dieciséis personas para tomar una decisión propia. Alcanza con una prueba chica, bien hecha:

| Paso | Qué hacés | Por qué |
| --- | --- | --- |
| 1. Predecir | Antes de empezar, anotás cuánto creés que tarda cada forma y qué resultado te haría elegir una u otra | Si decidís el criterio después de ver los números, los números te dan la razón |
| 2. Elegir los casos | Unos pocos casos del mismo tipo que los reales, no los más fáciles | Para medir, una muestra alcanza; para dar por revisado lo demás, no |
| 3. Medir igual las dos formas | Con reloj, de punta a punta, sobre los mismos casos o casos parecidos de los mismos días | Un tiempo medido contra uno recordado no es una comparación |
| 4. Contar todo del lado del agente | Pedir, esperar, revisar y corregir | Lo que tarda el agente es la parte más chica de la cuenta |
| 5. Anotar los errores | Cuántos encontraste al revisar y de qué tipo | Un ahorro de tiempo con más errores puede no ser un ahorro |
| 6. Escribir lo que no muestra | Los casos raros que no entraron, los errores que tu revisión pudo no ver, que con otra herramienta o con otro material puede dar distinto | Una prueba chica decide por ahora, no para siempre |

> **Fuente:** la tabla de la prueba chica es propia de esta clase.

## Decidilo solo

Volvé a la parte 4 de la ferretería: **los borradores de respuesta para las consultas por mensaje.**

Recordá los datos: llegan unas 25 consultas por día, casi todas sobre si hay un artículo y a qué precio. Calculás que contestar cada una a mano, mirando la planilla, te lleva unos 5 minutos, pero nunca lo mediste. El agente consulta la misma planilla y prepara un borrador para cada consulta; mandarlo es decisión tuya. Tu compañero lo probó una semana y dice que «ahorra un montón de tiempo».

En un papel, diseñá la prueba que harías antes de decidir: qué consultas usás, qué cronometrás de cada lado, contra qué comparás, qué anotás además del tiempo, qué resultado te haría dejarlo y qué no te va a mostrar la prueba. Con tu papel listo, pasá al chequeo: ahí está la devolución.

## Para llevarte

- Delegar cuesta pedir, esperar, revisar y corregir. Lo que tarda el agente es la parte más chica de la cuenta.
- Si comprobar es mucho más rápido que hacer, delegar suele convenir. Si comprobar cuesta lo mismo que hacer, así pedido no conviene.
- Una revisión se abarata pidiendo el resultado con su fuente al lado y en orden, o pidiendo solo lo que vas a usar. Una muestra dice cuántas veces falla algo, no cuáles: alcanza solo si el error se deshace antes de hacer daño o si vas a usar un conteo.
- La sensación de ahorro no es una medición. Antes de decidir, una prueba chica con el criterio escrito de antemano.
