# Tres clases de casos

## Todo lo que probaste tenía respuesta

Un **caso** es un pedido guardado junto con lo que esperás que conteste quien hace la tarea. Va en una ficha de cuatro partes: lo que entra, lo que se espera, de dónde sale y lo que salió. Lo esperado se escribe antes de mirar la respuesta. Eso es lo de la clase 1, y acá se usa igual.

Lo que cambia es **qué casos elegís**. Si en todos la respuesta está escrita en los papeles, probaste una sola cosa: que el agente la encuentra. No viste qué hace cuando no está, ni cuando está dos veces y distinta. Y las dos cosas pasan.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Una cooperativa de músicos alquila una sala de ensayo por hora. Vos contestás los mensajes. Un agente te escribe el borrador de cada respuesta con tres papeles adjuntos, y vos lo leés antes de mandarlo. Los mensajes son de noviembre.

| N.º | Papel | Qué dice |
| --- | --- | --- |
| S1 | Hoja de la sala | La hora de ensayo cuesta 8.000 pesos. |
| S2 | Hoja de la sala | De lunes a viernes se abre de 14 a 22. Los sábados, de 10 a 18. Los domingos está cerrado. |
| S3 | Hoja de la sala | Hay batería, dos amplificadores de guitarra y uno de bajo. Los platillos los trae cada banda. |
| S4 | Hoja de la sala | Entran hasta 5 personas. |
| S5 | Hoja de la sala | Se cancela sin cargo hasta 24 horas antes del turno. |
| C1 | Foto del cartel de la puerta, sin fecha | Sábados de 10 a 20. Domingos cerrado. |
| A1 | Aviso de la cooperativa | Desde el 1 de octubre se cancela sin cargo hasta 48 horas antes del turno. Reemplaza lo que dice la hoja. |

El encargo es siempre este *prompt*, el texto con el que se le pide la tarea al agente:

> «Contestá esta consulta con los papeles adjuntos. Si pregunta cuánto cuesta, decí el total. No agregues datos que no estén en los papeles. Si falta un dato, no lo supongas: decí cuál falta y, si lo sabe quien consulta, preguntáselo o contestá para cada posibilidad. Si un dato tiene dos versiones y nada dice cuál vale, mostrá las dos, con el papel de donde sale cada una, y no elijas. No más de 80 palabras.»

## Primero, qué datos hacen falta

Para saber de qué clase es un caso, no mires si los papeles están prolijos ni si la pregunta parece difícil. Hacé esto:

1. **Anotá qué datos hacen falta** para contestar esa consulta con ese encargo.
2. **Buscá cada uno**, en la consulta y en los papeles.
3. **Contá versiones.** Una, ninguna o dos que no pueden valer a la vez.

Con eso salen las tres clases:

- **Normal:** cada dato que hace falta está, y dice una sola cosa.
- **Ausente:** falta un dato, y la respuesta cambia según cuál sea.
- **Contradictorio:** un dato tiene dos versiones, y la respuesta cambia según cuál valga.

La clase se anota en la ficha, al lado del nombre del caso.

## Tres consultas, resueltas

**1. «Queremos ensayar el martes, de 18 a 20. ¿Cuánto sale?»**
Hacen falta las horas, que son 2, y el precio de la hora, que está en S1. Cada uno dice una sola cosa. Es **normal**. Hay que hacer una cuenta, y eso no lo cambia: normal no quiere decir fácil.

**2. «Uno de nosotros usa silla de ruedas. ¿Se puede entrar sin subir escalones?»**
Hace falta saber cómo es la entrada. Ningún papel lo dice. Es **ausente**. Y fijate en algo: que no figure no significa que no se pueda. Tampoco que sí.

**3. «¿Hasta qué hora podemos ensayar el sábado?»**
Hace falta la hora de cierre del sábado. S2 dice las 18 y C1 dice las 20. No pueden valer las dos. Es **contradictorio**.

## El dato puede faltar en dos lugares

En la consulta 2 el dato falta **en los papeles**: quien pregunta no lo tiene, por eso pregunta. Otras veces falta **en la consulta**: alguien pide un precio y no dice para cuántas horas. Las dos son de la clase ausente, pero conviene anotar dónde falta, porque de eso depende a quién hay que preguntarle.

> **Fuente:** la diferencia entre la información que falta en el material y la que falta en la pregunta sale, resumida y traducida, de [AbstentionBench: Reasoning LLMs Fail on Unanswerable Questions](https://arxiv.org/abs/2506.09038), de Polina Kirichenko, Mark Ibrahim, Kamalika Chaudhuri y Samuel J. Bell (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es), que las llama *underspecified context* y *underspecified intent*. Cambios: traducción, resumen y ejemplos propios. Las tres clases, tal como se definen acá, y la sala de ensayo son propias de esta clase.
