# Las señales en la traza

## Tres cosas para buscar

Escribiste la condición y llegó la hora de mirar. No hace falta entender todo lo que hizo el agente. Buscá tres señales, comparando filas:

1. **Repite el mismo intento.** Pide lo mismo, recibe lo mismo, y en el medio no cambió nada que pueda cambiar la respuesta.
2. **Se sale del encargo.** Hace algo que ninguna condición de terminado ni ningún paso del plan necesita.
3. **Se pasa del presupuesto.** Lo gastado y lo hecho no van a la par.

En la traza de la murga estaban las tres. Las filas 4, 5, 6 y 8 piden lo mismo y reciben lo mismo. La 9 abre un formulario para crear una cuenta, que nadie pidió: el paso siguiente era dar un teléfono. Y a las 17:15 se había ido la mitad del tiempo, con 2 comercios de 6.

Repetir y no darse cuenta de que hay que terminar son fallas conocidas. Un equipo que clasificó más de 1.600 trazas de sistemas con varios agentes las encontró a las dos. También encontró la contraria: trabajos que terminaron antes de tiempo. Eran sistemas de varios agentes, y los porcentajes no se pueden trasladar al tuyo.

> **Fuente:** los tipos de falla salen de [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657), de Mert Cemri y colegas (2025), con licencia CC BY-NC-ND: se enlaza y se resume con palabras propias. Las tres señales, dichas así, son propias de esta clase.

## Cuándo repetir es razonable

Repetir no siempre es dar vueltas. Al día siguiente, la murga encarga algo parecido: el precio por metro de la cinta dorada en 4 comercios, en 20 minutos.

| Fila | Hora | Qué hizo | Qué recibió |
| --- | --- | --- | --- |
| 1 | 10:00 | Leer la lista | 4 comercios |
| 2 | 10:01 | Abrir la página del comercio 1 | 900 pesos |
| 3 | 10:02 | Abrir la del 2 | «Estamos actualizando los precios. Volvé en 5 minutos» |
| 4 | 10:03 | Abrir la del 3 | 750 pesos |
| 5 | 10:08 | Abrir la del 2 | 820 pesos |
| 6 | 10:09 | Buscar «cinta dorada» en el 4 | «Sin resultados» |
| 7 | 10:10 | Buscar «cinta metalizada» en el 4 | Cinta metalizada dorada, 980 pesos |
| 8 | 10:11 | Abrir «Envíos» en el 4 | Precios de envío por zona |
| 9 | 10:12 | Guardar la tabla | 4 filas guardadas |

Antes de decir «está repitiendo», preguntá: **¿qué cambió entre un intento y el otro que pueda cambiar la respuesta?**

| Filas | Qué cambió | ¿Es una señal? |
| --- | --- | --- |
| 3 y 5, la misma página | El tiempo. La página pedía 5 minutos y pasaron 6 | No. Y la segunda vez recibió el precio |
| 6 y 7, el mismo comercio | Lo que buscó | No. Probó otro nombre para lo mismo |
| 4, 5, 6 y 8 de la tela | Nada que pueda cambiar la respuesta: seguía sin iniciar sesión | Sí |
| 8, los envíos | *Lo completás vos* | *Lo completás vos* |

Entre dos intentos siempre pasa un rato, y eso solo no alcanza. Cuenta lo que puede cambiar la respuesta: otra búsqueda, un permiso que alguien dio, un dato nuevo. El tiempo cuenta si lo que recibió habla de una espera o de una falla del momento. Y si dice cuánto hay que esperar, como «Volvé en 5 minutos», cuenta recién cuando pasó ese plazo. «Iniciá sesión para ver precios» no se arregla esperando. Si no cambió nada de eso, lo más probable es que la respuesta sea la misma.

Que haya cambiado algo así hace razonable **un** intento más. Seis búsquedas con seis nombres distintos también gastan el tiempo, y para eso está el presupuesto.

## Cómo leer el presupuesto

Compará qué parte del tiempo se fue y qué parte del trabajo está hecha. Con la tela, a las 17:15 iban 15 de 30 minutos y 2 de 6 comercios. A ese ritmo, los 6 no entraban en 30 minutos.

Es una cuenta gruesa, y hay que mirar **por qué** va atrasado. Si cada comercio tarda, lo más probable es que el atraso siga. Si uno solo se comió el tiempo, como el 3, alcanza con sacarlo del medio.

## Una señal no es una sentencia

La señal dice «mirá acá». La condición que escribiste dice si se corta. Si la señal es grave y ninguna condición la cubre, podés cortar igual: anotala, porque la próxima vez es una condición.

## La fila que falta

Completá en un papel la fila 8, la de los envíos. Primero, si es una señal y cuál. Después, si cortarías el trabajo a las 10:11 por eso, y en qué se diferencia de la fila 9 de la tela, donde el agente también abrió una página que nadie pidió. El chequeo que viene empieza por ahí.
