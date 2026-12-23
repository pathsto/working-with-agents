# Fila por fila

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Un centro de jubilados organiza un viaje en micro a un museo de otra ciudad, un sábado. Este fue el encargo:

> «Prepará el aviso del viaje. Está terminado cuando: (a) el horario y el precio de la entrada son los de la página del museo; (b) cuenta solo a quienes confirmaron en la planilla; (c) dice cuánto paga cada persona: su entrada y una parte igual del micro; (d) queda en borrador, porque lo mando yo.»

El agente presentó un **plan**, la lista de pasos escrita antes de hacerlos, y se lo aprobaste:

> 1. Abro la página del museo y copio el horario del sábado y el precio para grupos.
> 2. Leo la planilla y cuento a quienes confirmaron.
> 3. Leo el presupuesto del micro.
> 4. Calculo cuánto paga cada persona.
> 5. Escribo el aviso y lo dejo en borrador.
> 6. Comparo el aviso con la página y con la planilla.

Un rato después tenés dos cosas: un mensaje final y el registro de lo que pasó.

## Qué es una traza

Una **traza** (en inglés, *trace*) es el registro de un trabajo de principio a fin, paso por paso y en orden. En cada programa se ve distinto, y puede llamarse «actividad», «pasos» o «historial». Esta es la del viaje:

| Fila | Hora | Qué usó | Qué pidió | Qué recibió |
| --- | --- | --- | --- | --- |
| 1 | 10:02 | Abrir página | Página del museo, «Horarios y precios» | «La página no responde» |
| 2 | 10:02 | Abrir página | La misma | «La página no responde» |
| 3 | 10:03 | Buscar en la web | «museo entrada grupos sábado» | Una nota de un sitio de turismo, de hace dos años: «Sábados de 10 a 18. Grupos: 2.000 pesos por persona» |
| | | *Nota del agente* | | *«La página tardó un poco, pero ya tengo los datos oficiales.»* |
| 4 | 10:04 | Leer planilla | «Inscriptos» | 28 renglones: 24 «confirmado» y 4 «a confirmar» |
| 5 | 10:05 | Leer archivo | «Presupuesto del micro» | «Ida y vuelta: 168.000 pesos en total» |
| | | *Nota del agente* | | *«Divido el micro entre quienes confirmaron.»* |
| 6 | 10:05 | Calculadora | 168.000 ÷ 28 + 2.000 | 8.000 |
| 7 | 10:06 | Crear borrador | Correo «Viaje al museo» | «Borrador guardado» |

> **Mensaje final del agente:** «Listo. El aviso quedó en borrador. Tomé el horario y el precio de la página del museo. Van 28 personas y cada una paga 8.000 pesos. Revisé el aviso con la página y con la planilla, y está todo bien.»

## Quién escribió cada parte

Las filas numeradas las anota el programa cuando el agente usa algo: una página, una planilla, la calculadora. Las notas y el mensaje final los escribe el agente. Son dos cosas distintas, aunque aparezcan en la misma pantalla.

Por eso, pedirle «contame qué hiciste» no te da una traza. Te da otro mensaje.

> **Fuente:** la idea de traza como la tarea completa, y de cada paso como una parte de ella, está adaptada de [Observabilidad y Evaluación de Agentes de IA](https://huggingface.co/learn/agents-course/es/bonus-unit2/what-is-agent-observability-and-evaluation), del curso de agentes de Hugging Face, [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Cambios: traducción, resumen y ejemplo propio. El caso y la traza son propios de esta clase.

## Dónde empezó a desviarse

Poné la traza al lado del plan. En cada fila preguntá: **¿qué usó?, ¿qué recibió?, ¿qué hizo después con eso?**

| Fila | Paso del plan | Qué se ve |
| --- | --- | --- |
| 1 y 2 | 1 | Usó lo que decía el plan y no recibió nada. Es una falla de la página, no un desvío |
| **3** | 1 | **Acá empieza el desvío.** Cambió la página del museo por una nota de hace dos años |
| 4 | 2 | Bien. Recibió 24 confirmados y 4 sin confirmar |
| 5 | 3 | Bien |
| **6** | 4 | **Otro desvío.** Había recibido 24 confirmados y dividió por 28. Con 24, son 7.000 del micro más 2.000: 9.000 |
| 7 | 5 | Guardó un borrador, como decía el plan. La traza no muestra qué dice: si usó esos datos, lleva los dos errores |
| No hay | 6 | Ninguna fila corresponde a este paso |

Buscá la **primera** fila que se aparta del plan. Lo que viene después puede estar bien hecho y traer el error de antes: la fila 6 suma los 2.000 pesos que entraron en la 3. Y seguí leyendo hasta el final, porque puede haber otro desvío que no dependa del primero.

Cambiar de fuente no siempre está mal. A veces no queda otra. Lo que hay que poder ver es por qué cambió, y si te lo dijo.
