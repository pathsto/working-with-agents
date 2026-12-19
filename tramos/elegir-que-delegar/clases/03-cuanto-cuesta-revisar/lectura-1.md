# La cuenta completa

## Lo que no se ve cuando el agente termina rápido

En la clase 1 viste que delegar ahorra tiempo solo si revisar lleva menos que hacerlo. Esta clase hace esa cuenta en serio: **¿cuánto cuesta de verdad delegar una parte?**

Cuando un agente te devuelve en dos minutos algo que a vos te lleva una hora, parece que ahorraste 58 minutos. Pero esos dos minutos son solo lo que tardó el agente. La cuenta completa tiene cinco partes:

1. **Pedir.** Darle lo que necesita: los archivos, un ejemplo de cómo querés el resultado, las condiciones.
2. **Esperar.** Lo que tarda en devolverlo, si mientras tanto no podés hacer otra cosa.
3. **Revisar.** Comprobar el resultado con sí o no, contra algo que no hizo el agente, como en la clase 1.
4. **Corregir.** Arreglar lo que encontraste mal, o rehacerlo si no sirve.
5. **Lo que cuesta un error que no viste.** No se mide en minutos, pero entra en la decisión: un precio mal cobrado, un cliente que compró lo que no era.

Delegar conviene cuando las cuatro primeras suman bastante menos que hacerlo vos, y la quinta es un riesgo que podés aceptar.

Esos costos no son un invento de esta clase. En el ensayo de METR de 2025 que viste en la clase 1, los investigadores grabaron la pantalla de los programadores mientras trabajaban. Cuando podían usar IA, pasaban menos tiempo escribiendo código y buscando información, y más tiempo pidiéndole cosas a la IA, esperando sus respuestas y revisándolas. Aceptaron menos de la mitad de lo que la IA les propuso, y todos contaron que lo que generaba la IA lo tenían que modificar. En una parte de las tareas grabadas, revisar y limpiar lo que entregaba la IA se llevó cerca del 9 % de su tiempo.

Es un ensayo con programadores con experiencia, en proyectos que conocían bien: no dice cuánto pesan esos costos en otros trabajos. Lo que sí muestra es que existen y que son fáciles de olvidar cuando se mira solo lo rápido que contesta la herramienta.

> **Fuente:** el reparto del tiempo grabado en pantalla, que aceptaron menos del 44 % de las propuestas, que tuvieron que modificar lo que aceptaban y el 9 % de tiempo para revisar y limpiar salen, traducidos y resumidos, de [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089), de Joel Becker, Nate Rush, Elizabeth Barnes y David Rein, METR, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción, selección de cifras y resumen con palabras propias. Las cinco partes de la cuenta son propias de esta clase.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Llevás la administración de una ferretería de barrio. Te ofrecen un agente de IA, y tu compañero de mostrador dice que con él cuatro tareas «salen en minutos». Los tiempos son los que vos calculás: nunca los mediste.

| Dato | Valor |
| --- | --- |
| Quiénes atienden | Tres personas; vos llevás la administración |
| Planilla de artículos | 800 artículos, cada uno con su código, su precio y cuántos hay |
| Lista del mayorista | Cada mes manda un PDF con unos 150 precios que cambian, cada uno con su código. No viene en el orden de tu planilla |
| Pasar los precios a mano | Unas 2 horas: cerca de 50 segundos por fila |
| Comprobar una fila contra el PDF | Unos 40 segundos si tenés que buscar el artículo en el PDF |
| Productos nuevos para la tienda en línea | 40, cada uno con la ficha técnica del fabricante: medidas, material y uso |
| Escribir una descripción a mano | Unos 10 minutos cada una |
| Comprobar una descripción contra su ficha | Unos 2 minutos |
| Contrato de alquiler del local | 14 páginas. Vence el 31 de marzo y tenés que decidir si lo renovás. Leerlo entero: cerca de una hora |
| Consultas por mensaje | Unas 25 por día, casi todas sobre si hay un artículo y a qué precio. Contestarlas a mano, mirando la planilla: unos 5 minutos cada una |
| Qué hace el agente que te ofrecen | Lee archivos PDF, escribe textos, consulta la planilla de artículos y prepara borradores de respuesta. No manda nada solo |

Las cuatro partes:

1. Pasar a la planilla los 150 precios nuevos del PDF del mayorista.
2. Escribir las descripciones de los 40 productos nuevos de la tienda en línea.
3. Resumir el contrato de alquiler para decidir si lo renovás.
4. Preparar borradores de respuesta para las consultas por mensaje, que mandás vos.

## Dos casos resueltos

**Parte 2, las descripciones.**

- Hacerlas vos: 40 descripciones de 10 minutos, unos **400 minutos**, casi siete horas.
- Delegarlas: pedirlas, con las 40 fichas y un ejemplo de cómo querés que quede cada texto, unos 15 minutos. Revisarlas: cada una contra su ficha, ¿las medidas y el material son los de la ficha?, 2 minutos por 40, unos 80 minutos. Corregir: suponé que una de cada cinco trae algo mal; son 8, a 3 minutos cada una, unos 24 minutos. En total, unos **120 minutos**.

Conviene, y por mucho: unas cuatro horas y media menos. La razón es que acá **comprobar es mucho más rápido que hacer**. Escribir una descripción pide pensar qué decir; comprobarla es leer dos números y una palabra contra la ficha.

**Parte 3, el contrato.**

- Hacerlo vos: leerlo entero, cerca de **60 minutos**.
- Delegarlo como lo pidió tu compañero, «resumime el contrato»: pedirlo, un par de minutos. Revisarlo: para saber si el resumen dice lo mismo que el contrato y no dejó afuera nada importante, tenés que leer el contrato. Otra vez, cerca de 60 minutos. En total, **más de 60 minutos**.

Así pedido, no ahorra nada. Y si no lo revisás, decidís una renovación de varios años sobre un texto que no comprobaste: la quinta parte de la cuenta, el error que no viste, es acá la más cara. Acá **comprobar cuesta lo mismo que hacer**.

| Parte | Hacerlo vos | Delegarlo: pedir, revisar y corregir | ¿Conviene así? |
| --- | --- | --- | --- |
| 2. Descripciones | Unos 400 min | Unos 120 min | Sí: comprobar es mucho más rápido que escribir |
| 3. Contrato | Unos 60 min | Más de 60 min | No: para comprobar el resumen hay que leer todo |

Que el contrato no convenga **así** no quiere decir que no se pueda delegar nada de él. En el bloque siguiente vas a ver si cambiar la forma del pedido cambia la cuenta. Las partes 1 y 4 vienen en el chequeo y en el último bloque.

> **Fuente:** el caso, los tiempos y la tabla son propios de esta clase.
