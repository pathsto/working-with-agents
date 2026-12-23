# Lista para cotejar Resolver con un agente

Es la rúbrica del tramo, en casillas. Se usa después de responder un [caso](casos.md). La marcás vos.

**Cómo se marca.**

1. Marcá una casilla solo si podés copiar al lado **la frase o la cuenta tuya que la prueba**. Lo que dijiste en general, sin usar el caso, no cuenta.
2. Una casilla con un hecho o una cuenta equivocados, o que contradice el caso, **no se marca**, aunque la frase esté. Una predicción que no se cumplió no es un hecho equivocado.
3. Vale lo que escribiste antes de leer «Para comparar». La única excepción es lo que escribís con el dato nuevo: vale si lo escribiste antes de leer el resto.
4. Una respuesta distinta de la de «Para comparar» vale si se sostiene con los datos del caso.
5. Al final, compará con la confianza que habías anotado: ¿dónde creías saber más de lo que mostraste?

La prolijidad y el largo no suman ni restan.

**Niveles.** Un criterio queda en **logrado** con todas sus casillas de «Logrado», y en **destacado** si además tiene la de «Destacado», que la consigna no pide. Si falta alguna de «Logrado», queda en **todavía no**.

**Los cuatro criterios son esenciales.** La regla completa está en la [página de la evaluación](README.md).

## 1. Revisar el plan antes de ejecutar · esencial

Logrado:

- [ ] Encontré en el plan una condición de terminado que ningún paso cumple, o un paso que saca el dato de donde no corresponde, y escribí la línea corregida con lo que la pide. Precisar un paso que ya sirve no alcanza.
- [ ] Escribí entero un control: qué se compara, con qué (algo que no hizo el agente), quién lo hace y antes de qué. Va antes de lo que no se deshace.
- [ ] Sumé los minutos del agente y los míos con los tiempos del caso, la cuenta da bien y dije si entra en los 60.

Destacado:

- [ ] Nombré un paso del plan que dejé como estaba y dije por qué no hacía falta cambiarlo.

## 2. Leer la traza · esencial

Logrado:

- [ ] Nombré el momento en que el agente se aparta del plan, con su fila y con lo que hizo en lugar de lo previsto, y dije por qué la primera fila que falló no es eso.
- [ ] Dije en qué fila se cumplió la condición para parar del encargo y qué tenía que hacer ahí el agente.
- [ ] Para cada una de las tres frases del mensaje, dije qué fila la muestra, qué fila muestra otra cosa, o que ninguna alcanza.

Destacado:

- [ ] Para una frase que ninguna fila respalda, dije si tendría que haber una fila.

## 3. Decidir con el tiempo a la vista · esencial

Logrado:

- [ ] Dije qué pasa si nadie interviene, a qué hora, y qué parte de eso no se deshace.
- [ ] Decidí qué hago con cada parte que nombra la pregunta. Nada que no se deshace ocurre sin comprobar antes, y no descarté sin una razón lo que puede servir.
- [ ] Conté los minutos desde ahora con los tiempos del caso y los comparé con los que quedan. Si no entra, dije el límite nuevo y por qué se puede, o qué queda para después.

Destacado:

- [ ] Comparé mi salida con otra posible y dije qué cuesta o qué deja cada una.

## 4. Predecir, comprobar y corregir el plan · esencial

Logrado:

- [ ] Escribí, antes de leer el dato nuevo, cuántas cumplen (b) y cuántas (c), una razón tomada del caso y qué resultado me haría cambiar la decisión.
- [ ] Con todo lo que dice el dato nuevo, y antes de seguir leyendo, dije en qué acerté y en qué no, y qué cambia en mi decisión y en mi plan, o por qué no cambia nada.
- [ ] Escribí una línea del plan que cambia por algo que se ve en la traza, o que falta en ella: qué decía y qué dice ahora.

Destacado:

- [ ] Dije algo que el dato nuevo no demuestra, además de lo que ya hacía falta para contestar.

## Qué repasar si un criterio quedó en «todavía no»

| Criterio | Clase del tramo |
|---|---|
| 1. Revisar el plan | 1 · El plan antes de ejecutar |
| 2. Leer la traza | 2 · Leer una traza |
| 3. Decidir con el tiempo a la vista | 3 · Cuándo parar |
| 4. Predecir, comprobar y corregir | 4 · Una tarea de punta a punta |

## Tu proyecto

Esta lista es para los casos. El proyecto del tramo lo validás aparte, también vos: con un prompt para tu agente o con una lista corta. Los dos están en [Validar tu proyecto](validar-proyecto.md).

## De dónde sale

- Los criterios salen de los objetivos de las cuatro clases y de la evaluación sin ayuda de [`tramo.json`](../tramo.json): resolver un caso nuevo, justificar cada decisión y, otro día, una variante que cambia la relación entre las partes.
- Los tres niveles, la frase propia al lado de cada casilla y la confianza anotada antes de comparar salen de la [guía de desafíos de Paths To](https://github.com/pathsto/ciberseguridad/blob/main/DESAFIOS.md), secciones 5 y 10.
