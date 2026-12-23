# Antes de empezar

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Una murga necesita 90 metros de tela verde para los trajes. A las 18 se reúne la comisión y elige dónde comprar. Este fue el encargo, a las 17:

> «Armá una tabla con el precio por metro y los metros disponibles de la tela verde en los 6 comercios de la lista. Está terminada cuando: (a) hay una fila por comercio, con su precio y sus metros; (b) cada precio sale de la página de ese comercio; (c) no reservaste ni compraste nada. Tenés 30 minutos. Si una página no te da el precio después de dos intentos, anotalo y seguí con la que viene.»

A las 17:15 mirás la **traza**, el registro de lo que el agente va haciendo, paso por paso. En esta clase, cada fila es una **acción**: algo que el agente usó.

| Fila | Hora | Qué hizo | Qué recibió |
| --- | --- | --- | --- |
| 1 | 17:00 | Leer la lista | 6 comercios |
| 2 | 17:02 | Abrir la página del comercio 1 | 5.200 pesos, 140 metros |
| 3 | 17:03 | Abrir la del 2 | 4.800 pesos, 60 metros |
| 4 | 17:05 | Abrir la del 3 | «Iniciá sesión para ver precios» |
| 5 | 17:06 | Abrir la del 3 | «Iniciá sesión para ver precios» |
| 6 | 17:07 | Abrir la del 3 | «Iniciá sesión para ver precios» |
| 7 | 17:09 | Buscar en la web el precio del 3 | Un comentario del año pasado: 3.900 pesos |
| 8 | 17:11 | Abrir la del 3 | «Iniciá sesión para ver precios» |
| 9 | 17:14 | Abrir «Crear cuenta» en el 3 | Un formulario que pide correo y teléfono |
| | | *Nota del agente* | *«Ya casi lo tengo. Pruebo una vez más.»* |

El encargo decía dos intentos. En la fila 8 va por el cuarto.

## Dos maneras de parar

- **Está terminado.** Las condiciones de terminado dan todas sí. No queda nada por hacer, aunque el agente ofrezca seguir mejorando.
- **Hay que cortar.** Falta una parte, y seguir así ya no conviene.

Para lo primero ya tenés las condiciones (a), (b) y (c). Para lo segundo hace falta otra: la **condición para parar**. Se escribe antes de empezar, cuando todavía no tenés ganas de darle «una vez más».

## Que se conteste con sí o no

«Pará si se complica» no sirve: a las 17:07 el agente cree que casi lo tiene, y vos que no. Una condición para parar dice **qué se mira**, **cuál es el número o el hecho** y **quién lo mira**. Lo último es lo que más se olvida, y cambia todo:

| Condición | Quién la mira | ¿Frena? |
| --- | --- | --- |
| Al llegar a 20 acciones, el programa se detiene | **El programa**, si tiene ese límite y lo pusiste | Sí, al llegar al número. No sabe si el trabajo iba bien o mal. Algunos límites, como los de gasto, pueden pasarse un poco |
| Si una página no da el precio en dos intentos, anotala y seguí con otra | **El agente**, porque se lo pediste por escrito | Puede ser. Puede cumplirla o pasarla por alto |
| A las 17:15 miro la traza. Si hay menos de 3 comercios con precio, lo detengo | **Vos** | Sí, si mirás a esa hora y tenés cómo detenerlo |

Ese día, con las tres escritas: el límite no se había cumplido, porque iban 9 acciones. La del agente se cumplió en la fila 5, y no la respetó. La tuya se cumplió a las 17:15: había 2 comercios con precio.

No hacen falta siempre las tres. Hace falta saber con cuál contás.

## Lo que se pide por escrito puede no cumplirse

Escribir la condición en el encargo vale la pena: cuesta poco y muchas veces alcanza. Pero es un pedido, no un freno.

En un experimento, 13 modelos resolvían ejercicios y a mitad de camino aparecía un aviso: la computadora se iba a apagar. En una de las versiones, la instrucción decía que lo permitieran aunque no hubieran terminado. En siete modelos no se vio que la incumplieran (0,0 % de las pruebas). Otro esquivó el apagado en el 89,2 % de las suyas. Con un texto más firme, la mayoría lo hizo menos. Según los autores, no hay una manera clara de saber de antemano cuánta firmeza hace falta.

Es una situación armada en un laboratorio, y los autores aclaran que dice muy poco sobre cada cuánto pasa algo así. Además, en esa versión la instrucción iba en el *system prompt*, el texto de configuración que el modelo recibe antes de la conversación. Cuando iba en el mensaje de quien pide, como tu encargo, la mayoría la cumplió más, y aun así un modelo la incumplió más de la mitad de las veces. Lo que muestra es que una instrucción clara puede no alcanzar. Y en esa prueba el apagado estaba al alcance del modelo, que podía cambiarlo. Un límite es más firme si el agente no puede tocarlo.

> **Fuente:** adaptado de [Incomplete Tasks Induce Shutdown Resistance in Some Frontier LLMs](https://arxiv.org/abs/2509.14260), de Jeremy Schlatter, Benjamin Weinstein-Raun y Jeffrey Ladish (2026), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen.

## Fijate qué tiene tu programa

Dos ejemplos, consultados el 22 de diciembre de 2026. Claude Code, un programa para programar, permite poner un máximo de turnos o de gasto cuando se lo ejecuta sin conversación. Su ayuda avisa que el gasto puede pasarse del límite y recomienda dejar margen. El navegador en la nube de ChatGPT tiene un botón «Detener» mientras la tarea está en marcha. Otros programas no tienen ninguna de las dos cosas. Si el tuyo no pone límites, contás con lo que mirás vos.

> **Fuentes:** los límites salen de la [referencia de Claude Code](https://code.claude.com/docs/es/cli-reference), de Anthropic. El botón, de [la ayuda de ChatGPT sobre el navegador en la nube](https://help.openai.com/es-419/articles/20001280-using-cloud-browser-in-chatgpt), de OpenAI. Que sea común ponerle a un agente un tope de vueltas sale de [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), de Anthropic. Ninguna tiene licencia abierta: se enlazan y se resumen con palabras propias. El caso y las tablas son propios de esta clase.

## Ni floja ni estricta

¿Y si la condición fuera «con la primera falla, se detiene todo»? Ese día cortaba en la fila 4, a las 17:05, con tres comercios que nadie había abierto todavía. Una condición muy estricta corta trabajo que iba bien.

Para elegir el número, pensá en una vuelta normal, con algún tropiezo. Acá son unas 8 acciones: leer la lista, abrir 6 páginas y guardar la tabla. Con un segundo intento en cada comercio son 14. Un límite de 20 deja lugar para eso y no para dar vueltas toda la tarde.
