# Qué se mira después, y quién

La tabla de riesgos cuenta cómo está el trabajo hoy. A partir del lunes lo usa otra gente, y algunas cosas van a cambiar.

## Las pruebas tienen fecha

La eval salió bien el 30 de marzo. Eso habla de esas tres preguntas, con ese prompt, esas bases y el agente de ese día. Puede dejar de valer por tres lados:

- **Cambian las fuentes.** El municipio publica una aclaración, y la hoja queda vieja sin que nadie la toque.
- **Cambia el modelo.** La empresa que hace el agente lo actualiza, y el mismo prompt da otra cosa.
- **Cambia el uso.** Alguien empieza a dar la hoja para otra beca, o Mabel deja de comparar porque «siempre viene bien».

Cuando los resultados se corren con el tiempo sin que nadie haya tocado el trabajo, en el oficio se habla de ***drift***.

El del modelo es el más difícil de creer, así que va un ejemplo. En 2023, un estudio les hizo las mismas mil preguntas, sobre si un número es primo, a dos modelos de OpenAI, en marzo y otra vez en junio. GPT-4 pasó de acertar el 84 % al 51 %. GPT-3.5 fue al revés: del 50 % al 76 %. Son modelos viejos y una tarea muy particular. No dice que los agentes empeoren con el tiempo, ni cuánto cambia el tuyo. Muestra que un servicio con el mismo nombre puede contestar distinto tres meses después, y que hay que volver a mirar.

> **Fuente:** las cifras salen de [How is ChatGPT's behavior changing over time?](https://arxiv.org/abs/2307.09009), de Lingjiao Chen, Matei Zaharia y James Zou (2023), sin licencia abierta: se enlaza y se resume con palabras propias. La lista de los tres cambios es propia de esta clase.

## Un seguimiento que nadie puede hacer

> «Vamos a ir monitoreando cómo funciona y haremos los ajustes necesarios».

Suena responsable. Ahora imaginá que es lunes a las 9 y Mabel quiere cumplirlo. ¿Qué abre? ¿Qué busca? ¿Le toca a ella? Una fila de seguimiento contesta cinco cosas:

| Parte | Pregunta | En la escuela |
| --- | --- | --- |
| **Señal** | ¿Qué se mira, y dónde? | La página de la beca, en el sitio del municipio: la fecha de las bases y si hay avisos o aclaraciones nuevas |
| **Quién** | ¿Quién mira, y quién si no está? | Mabel. Si falta, Celia |
| **Cada cuánto** | ¿Qué día? | Los lunes, antes de abrir |
| **Qué la dispara** | ¿Qué tiene que pasar para actuar? | La fecha no es la que figura en la hoja, o hay una aclaración que no estaba |
| **Qué se hace** | ¿Qué se hace entonces, y quién? | Mabel saca la hoja, frena los borradores, contesta con las bases y lo nuevo, y me avisa. Yo corrijo la hoja y la comparo antes de que vuelva. Después repito la eval |

La prueba es parecida a la de los riesgos: **¿otra persona podría hacerlo el lunes sin preguntarte nada?**

La guía británica de riesgos para oficinas públicas pide algo muy parecido para cada medida: qué se va a hacer, quién responde, con qué indicadores y cuándo. La de ciberseguridad agrega que se vuelve a mirar **cada cierto tiempo y también apenas cambia algo importante**. Las dos cosas hacen falta: el calendario encuentra lo que nadie anunció, y el aviso no espera al calendario.

## Las otras tres filas

| Señal | Quién | Cada cuánto | Qué la dispara | Qué se hace |
| --- | --- | --- | --- | --- |
| La respuesta sobre el tope de ingresos, en el correo de la secretaría | Yo. Si falto, Mabel | Todos los días hasta que contesten | Contestan, o llega el 13 de abril sin respuesta | Si contestan, corrijo la hoja y la comparo. Si no, llamo y le aviso a Celia. Mientras tanto, la hoja sigue mandando a confirmarlo en la oficina |
| Las tres preguntas de la eval, dos veces | Yo. Si falto, Celia | El primer lunes de cada mes, y el día que cambie el prompt o la herramienta | Una respuesta que no es la esperada | Mabel contesta con la hoja, sin borradores. Si lo que cambió fue el prompt, vuelvo al anterior y pruebo otra vez. Si fue la herramienta, ajusto el prompt y pruebo antes de volver a usarlo |
| Las correcciones que hace Mabel. Las anota en un ***log***, un registro donde cada cosa que pasa deja un renglón con su fecha | Mabel anota. Yo leo. Si Mabel falta, no se usan borradores. Si falto yo, lee Celia | Mabel, en el momento, y me avisa ese día si es un requisito o una fecha. Yo, los viernes | Tres correcciones en la semana, o una sola en un requisito o una fecha | Mabel deja de usar los borradores y contesta con la hoja. Yo busco qué pasó |

El «tres» es una elección para este caso, no una medida general. Escribilo antes de empezar: cuando el número ya está a la vista, es fácil decir que cuatro tampoco son tantas.

En el log va la fecha, el tema de la pregunta y qué se corrigió. No va quién preguntó.

## Volver atrás, o dejar de usarlo

Volver a la versión anterior se llama ***rollback***. Sirve si pasan dos cosas: **guardaste** la versión anterior, y esa versión **todavía vale**.

- Cambiaste el prompt y salió peor. El anterior está guardado y las bases son las mismas. Volvés.
- Cambiaron las bases. La versión anterior de la hoja también está vieja. Volver no arregla nada: se **deja de usar** hasta tener una nueva.

Y ninguna de las dos alcanza a lo que ya salió. Si diez personas se llevaron la hoja con un dato viejo, hay que avisarles.

El marco del NIST pide que esté previsto cómo retirar o apagar un sistema que da resultados que no corresponden, y que esté claro a quién le toca. Dejar de usarlo por un tiempo es parte del plan. Por eso conviene decir también **qué se usa mientras tanto**: acá, las bases.

El plan tiene un final. El 30 de junio cierra la inscripción: Mabel tira las hojas y el seguimiento termina. Un trabajo que se usa una sola vez puede tener un plan de dos renglones.

> **Fuente:** qué especificar en cada medida sale de [The Orange Book](https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts), sección D, de HM Treasury, y revisar cada cierto tiempo y ante un cambio, de [A basic risk assessment and management method](https://www.ncsc.gov.uk/collection/risk-management/a-basic-risk-assessment-and-management-method), paso 11, del National Cyber Security Centre, los dos con [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Retirar o apagar sale del [AI RMF 1.0](https://doi.org/10.6028/NIST.AI.100-1), del NIST, MANAGE 2.4 y 4.1. Cambios: traducción, resumen y uso en un trabajo chico. Las cinco partes de la fila, las dos condiciones para volver atrás y el plan son propios de esta clase.

## Para llevarte

- Un riesgo dice qué no se comprobó, a quién afecta, qué tan grave sería y quién lo acepta. Si quien lo lee no puede hacer nada distinto, no dice nada.
- Lo que se comprueba en un rato, se comprueba. No va a la tabla.
- Acepta quien lo conoce, puede decir que no y responde si pasa. Casi nunca es quien hizo el trabajo.
- Un seguimiento tiene señal, dueño, día, disparador y qué se hace. Volver atrás sirve si la versión anterior está guardada y todavía vale.

## Decidilo solo

Pasaron cinco semanas. La oficina de becas contestó a tiempo, y el tope ya está comparado y corregido en la hoja. Es lunes 11 de mayo, y hay tres novedades:

- **La aclaración.** El municipio publicó el viernes un cambio en el requisito 4. Desde el 6 de abril, 14 personas se llevaron la hoja. Alguien propone volver a la versión de marzo.
- **El aviso.** La herramienta anuncia que desde hoy usa un modelo nuevo. Nadie tocó el prompt.
- **El silencio.** Mabel dice: «En cinco semanas no se quejó nadie. Dejemos de anotar las correcciones».

En un papel, para cada una, escribí qué hacés hoy, quién lo hace y por qué. Con tu papel listo, pasá al chequeo: ahí está la devolución.
