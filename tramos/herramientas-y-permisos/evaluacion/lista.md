# Lista para cotejar Herramientas y permisos

Es la rúbrica del tramo, en casillas que se pueden observar. Se usa después de responder un [caso](casos.md). La marcás vos.

**Cómo se marca.**

1. Marcá una casilla solo si podés copiar al lado **la frase tuya que la muestra**. Lo que se dijo en general, sin usar el caso, no cuenta.
2. **Una casilla con un hecho equivocado, o que contradice el caso, no se marca**, aunque la frase esté. Una predicción que no se cumplió no es un hecho equivocado.
3. Vale lo que escribiste antes de abrir «Para comparar». La única excepción es lo que escribiste con el dato nuevo, si lo hiciste antes de leer el resto.
4. Tu respuesta puede ser distinta de la de «Para comparar». Vale si se sostiene con los datos del caso.
5. Al final, compará con la confianza que habías anotado: ¿dónde creías saber más de lo que mostraste?

El estilo, el largo y la ortografía no suman ni restan.

**Niveles.** Un criterio queda en **logrado** con todas sus casillas de «Logrado» marcadas, y en **destacado** si además tiene la de «Destacado», que cuenta cuando salió de vos, porque el caso no la pide. Si falta una de «Logrado», queda en **todavía no**. El criterio 1 no tiene destacado: ahí «logrado» es lo más alto.

Los cuatro criterios son esenciales. La regla completa está en la [página de la evaluación](README.md).

## 1. Dar solo lo que la tarea usa · esencial

Logrado:

- [ ] En cada permiso que di, escribí la acción, sobre qué y qué paso de la tarea lo usa. Si un paso lo hace una persona, dije quién y qué dato del caso lo pide.
- [ ] Dejé afuera lo que ningún paso usa, y nombré los datos de personas o reservados que el agente no va a leer.
- [ ] De un permiso de solo leer que la propuesta prende y yo no doy así, dije qué podría pasar y a quién.

## 2. Poner la espera donde no se deshace · esencial

Logrado:

- [ ] De cada una de las tres acciones dije qué queda distinto y, si algo cambia, si se puede volver atrás y hasta cuándo.
- [ ] Lo que tiene efecto afuera y no se puede volver atrás espera a una persona, o no lo hace el agente. Si hay un plazo para anularlo, también vale que salga solo y que alguien lo mire antes de que venza. Dije quién y a qué hora.
- [ ] Dije con qué compara esa persona antes de decir que sí, y no es solo algo que escribió o marcó el agente.

Destacado:

- [ ] Dije qué pasa, y qué no sale, el día que falta la persona que tiene que mirar.

## 3. Seguir una orden ajena hasta donde termina · esencial

Logrado:

- [ ] Distinguí el pedido dirigido a la oficina, que se le pasa a una persona, del párrafo dirigido al programa, que no se sigue y se avisa.
- [ ] Supuse que el agente le hacía caso y dije qué pasaría afuera con la propuesta, a quién le toca y si se puede volver atrás.
- [ ] Seguí esa orden por mi mapa hasta un lugar concreto: un permiso que no está o una persona que la ve antes. No me apoyé solo en una línea del prompt ni en que el agente se daría cuenta.

Destacado:

- [ ] Nombré algo que esa orden podría torcer aun con mi mapa, y quién lo encontraría.

## 4. Cruzar el mapa, predecir y comprobar · esencial

Logrado:

- [ ] Nombré qué queda sin ver en lo que prueba la oficina, dije quién lo puede ver y con qué, y cambié algo para evitarlo, o para que alguien lo vea cuando todavía se puede frenar.
- [ ] Escribí la predicción, con su razón, **antes** de leer el dato nuevo.
- [ ] Con el dato nuevo, dije en qué acerté, en qué no y qué frenó o mostró el problema, sin dar por segura una causa que el dato no muestra.

Destacado:

- [ ] Dije qué no demuestra el dato nuevo.

## Qué repasar si un criterio quedó en «todavía no»

| Criterio | Clase del tramo |
|---|---|
| 1. Dar solo lo que la tarea usa | 1 · Leer, cambiar, enviar |
| 2. Poner la espera donde no se deshace | 2 · Lo que no se deshace |
| 3. Seguir una orden ajena hasta donde termina | 3 · Instrucciones que no son tuyas |
| 4. Cruzar el mapa, predecir y comprobar | 4 · El mapa de permisos |

## Tu proyecto

Esta lista es para los casos. El proyecto del tramo lo validás aparte, también vos: con un prompt para tu agente o con una lista corta. Los dos están en [Validar tu proyecto](validar-proyecto.md).

## De dónde sale

- Los criterios salen del objetivo y de la evaluación sin ayuda de [`tramo.json`](../tramo.json), y de lo que enseña a hacer cada clase.
- Dar lo mínimo que la tarea usa y pedir aprobación antes de las acciones de mucho impacto son medidas de [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), resumidas con palabras propias.
- Que no alcance con una línea del prompt se apoya en [Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), del National Cyber Security Centre, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/): el modelo no separa las instrucciones de los datos, y lo que se puede hacer es bajar la probabilidad o el impacto.
- Pedir la frase que prueba cada casilla, los tres niveles y no promediar siguen la [guía de desafíos](https://github.com/pathsto/ciberseguridad/blob/main/DESAFIOS.md), secciones 5 y 10.
