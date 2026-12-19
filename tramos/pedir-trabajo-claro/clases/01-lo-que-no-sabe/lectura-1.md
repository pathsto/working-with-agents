# Lo que quien recibe no sabe

## Lo que está en tu cabeza

En el tramo anterior decidiste qué partes de una tarea delegar. Este tramo empieza cuando ya decidiste: ahora hay que pedirlo. Y un pedido tiene un problema que no se ve desde tu lado. Vos sabés para qué es el trabajo, quién lo va a usar, qué ya se decidió y qué salió mal la otra vez. Quien lo recibe sabe solo lo que le escribiste.

Las guías de los proveedores lo dicen de maneras parecidas. La de Anthropic propone imaginar al modelo como una persona que sabe mucho pero es nueva en tu lugar: no sabe cómo se hacen ahí las cosas, y cuanto más preciso es lo que le explicás, mejor resulta. Agrega que, si querés algo más de lo que la tarea pide al pie de la letra, lo pidas, en vez de esperar que lo deduzca de un pedido vago. La de OpenAI llama **contexto** (*context*) a la información que el modelo puede necesitar para responder y que no tiene, por ejemplo tus propios datos, y aconseja ponerla en el pedido.

Esto no es solo cosa de agentes. Le pasa también a una persona que recibe un encargo sin haber estado en la reunión. Una persona, a veces, pregunta. Con un agente no cuentes con eso: lo que no está en el pedido, no lo tiene.

> **Fuente:** la comparación con una persona que sabe mucho pero es nueva en tu lugar, y el consejo de pedir explícitamente lo que no querés dejar a la deducción, salen de [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), de Anthropic; el contexto como la información que el modelo necesita y no tiene, como tus datos, sale de [Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering), de OpenAI. Las dos sin licencia abierta: se enlazan y se resumen con palabras propias.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Estás en la comisión de la feria de la plaza, que organiza la asociación vecinal de tu barrio.

| Dato | Valor |
| --- | --- |
| Cuándo | El primer sábado de cada mes, de 10 a 18, en la plaza del barrio. Si llueve, pasa al sábado siguiente |
| Puestos | 40. Hoy hay 34 ocupados, casi todos de artesanías y ropa, y solo dos de comida |
| Lo que decidió la comisión | Los 6 puestos libres son para comida casera elaborada (empanadas, panificados, conservas), porque es lo que más piden los vecinos |
| Reglamento | 8 páginas, aprobado por la asamblea de feriantes. Cada feriante vende lo que produce: no se revende. Quien vende comida tiene que tener el carnet de manipulación de alimentos |
| Canon | 6.000 pesos por fecha. Paga la limpieza y los baños químicos |
| Qué trae cada feriante | Su mesa y su gazebo |
| Inscripción | Por mensaje al número de la feria o en el puesto de la comisión, hasta el miércoles anterior a la fecha |
| Dónde se publica | En el grupo de mensajería del barrio, de unas 300 personas, y en la cartelera de la plaza, impresa |
| La vez anterior | La convocatoria del año pasado decía solo «sumate a la feria», y se anotaron tres revendedores que hubo que rechazar |
| Lo que tiene la comisión y no hace falta | La planilla de feriantes, con nombre, documento y teléfono de cada uno |
| Qué hace el agente que tenés | Lee archivos, escribe textos y busca en internet. No publica nada: lo publicás vos |

Tu primer pedido fue este:

> «Escribí un texto para invitar a gente nueva a la feria de la plaza.»

Y esto volvió. Es un texto propio y ficticio, escrito para esta clase como si fuera la respuesta de un agente; no es la salida de un agente real.

> «¡Este sábado, vení a la feria de la plaza! Artesanías, ropa, música y mucho más. Traé a tu familia y pasá un día distinto. ¡Te esperamos!»

Está bien escrito y no sirve. Invita a visitantes, y vos buscabas feriantes. No dice nada de comida. Y «este sábado» lo puso por su cuenta: el pedido no decía cuándo. Quien no sabe, adivina, y lo que adivina es lo más habitual: «invitar gente a una feria» suele querer decir invitar a pasear.

## Cuatro cosas que quien recibe no sabe

Antes de mandar un pedido, preguntate si dice estas cuatro cosas:

1. **Para qué es.** Qué tiene que lograr el resultado y por qué lo necesitás. «Conseguir 6 feriantes de comida casera» no es lo mismo que «invitar gente a la feria».
2. **Para quién es.** Quién lo va a leer o usar, y qué sabe ya. Un vecino que cocina y nunca puso un puesto no conoce el reglamento ni el canon.
3. **Qué ya está decidido.** Los datos que no se inventan: fechas, montos, requisitos, plazos. Se escriben tal cual, o se adjunta el papel de donde salen y se dice qué mirar en él.
4. **Lo que en tu lugar «todos saben».** Palabras propias, acuerdos que nadie escribió, lo que salió mal la otra vez. «El puesto de la comisión» es clarísimo para los feriantes y no dice nada a quien nunca fue.

Y una que viene del tramo anterior: **lo que no le das.** El contexto es lo que la tarea necesita, no todo lo que tenés. La planilla de feriantes no hace falta para escribir una convocatoria, y tiene datos de otras personas: no va.

## El pedido, de nuevo

> «Necesito un texto para conseguir 6 feriantes nuevos de comida casera elaborada (empanadas, panificados, conservas) para la feria de la plaza. Buscamos comida porque es lo que más piden los vecinos y hoy hay solo dos puestos. Lo vamos a publicar en el grupo de mensajería del barrio y en la cartelera de la plaza: lo leen vecinos que cocinan y quizás nunca pusieron un puesto. Estos datos ya están decididos y van tal cual: primer sábado de cada mes, de 10 a 18; si llueve, el sábado siguiente; canon de 6.000 pesos por fecha; cada feriante trae su mesa y su gazebo; inscripción por mensaje al número de la feria o en el puesto de la comisión, hasta el miércoles anterior. Te adjunto el reglamento: para este texto importan dos reglas, que cada uno vende lo que produce y que para vender comida hace falta el carnet de manipulación de alimentos. La convocatoria del año pasado decía solo "sumate a la feria" y se anotaron revendedores: que quede claro que no se revende.»

Dónde está cada cosa:

| Lo que quien recibe no sabe | Dónde lo dice el pedido |
| --- | --- |
| Para qué es | Conseguir 6 feriantes de comida, porque es lo que más piden y hay dos puestos |
| Para quién es | Vecinos que cocinan y quizás nunca pusieron un puesto; lo leen en el grupo y en la cartelera |
| Qué ya está decidido | Día, horario, lluvia, canon, mesa y gazebo, inscripción y plazo, escritos tal cual; el reglamento adjunto, con las dos reglas que importan |
| Lo que «todos saben» | Lo que pasó con los revendedores. «El puesto de la comisión» quedó sin explicar: el texto le llega a gente que nunca fue a la feria, y conviene decir dónde está |
| Lo que no le das | La planilla de feriantes |

El pedido es más largo, y cada línea está porque quien recibe no la sabe. Fijate también qué no dice todavía: cuánto tiene que medir el texto, qué tono usar, si hay un ejemplo que te guste, cuándo lo das por terminado. Eso viene en las clases 2 y 3. Esta clase se ocupa de lo que quien recibe no sabe.

> **Fuente:** el caso, los textos y las cuatro cosas que quien recibe no sabe son propios de esta clase.
