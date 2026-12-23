# Antes de pasar la lista

## Un texto que tu lista no conoce

En la clase anterior armaste una **lista de chequeo**: unos pocos pasos, sacados de errores que ya encontraste, que dicen dónde mirar, qué hacer con la fuente y qué anotar. Por ejemplo: «Por cada cifra, copiá la oración de donde sale o escribí la cuenta. Anotá de qué es, sobre qué total y de cuándo».

Ahora llega un texto de otro tema: un resumen de varios documentos, con sus citas, que alguien va a usar para decidir algo. Antes de pasar la lista, hacé tres cosas:

1. **Escribí en una línea qué se va a decidir con el texto.** Sirve para saber qué falta y qué frase pesa.
2. **Numerá todas las frases, también las que no llevan cita.** Si una tiene dos afirmaciones, son dos.
3. **Compará la lista con el texto.** Si un paso no tiene nada que mirar, anotalo. Y buscá lo contrario: qué parte del texto no mira ningún paso.

La segunda parece un detalle. Un resumen con citas invita a revisar las citas, y lo que no lleva ninguna pasa de largo. En 2023, un estudio miró las respuestas de cuatro buscadores con IA que ponen enlaces. Contó por separado cuántas citas apoyaban su frase y cuántas frases quedaban apoyadas del todo por sus citas: esto último pasaba solo en la mitad, más o menos. Son sistemas de ese año, y no dice cuánto falla uno de hoy. La diferencia entre las dos cuentas sí sirve: revisar las citas no es lo mismo que revisar las frases.

> **Fuente:** la cifra sale, resumida, traducida y redondeada, de [Evaluating Verifiability in Generative Search Engines](https://aclanthology.org/2023.findings-emnlp.467/), de Nelson F. Liu, Tianyi Zhang y Percy Liang, 2023, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es): 51,5 % de las frases. Los tres preparativos son propios de esta clase.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos. Las personas, las organizaciones y las publicaciones no existen.

Estás en el consejo de un edificio. Las luces de los pasillos quedan prendidas toda la noche, y alguien propone poner sensores que las prendan cuando pasa una persona. Es la primera semana de agosto de 2025, y el sábado se vota si se hace el gasto. En la carpeta hay cuatro documentos:

| N.º | [1] Administración del edificio, *Planilla de luz*, 2025 |
| --- | --- |
| P1 | El edificio tiene 9 pisos. Un solo medidor cuenta la luz de los pasillos, la escalera y la entrada. |
| P2 | Entre enero y junio ese medidor marcó 1.800 kWh. |
| P3 | Nadie anotó cuántas horas por día quedan prendidas las luces. |

| N.º | [2] Irma Lezcano, electricista, *Presupuesto de sensores*, julio de 2025 |
| --- | --- |
| T1 | Poner sensores en los pasillos de 8 pisos cuesta 640.000 pesos, con la instalación. |
| T2 | No incluye la escalera ni la entrada. |
| T3 | El precio vale hasta el 31 de agosto. |

| N.º | [3] Red de Consorcios Albor, *Guía de luces comunes*, 2022 |
| --- | --- |
| G1 | Medimos el consumo de los pasillos en 6 edificios, tres meses antes y tres meses después de poner sensores. |
| G2 | En 4 bajó entre un 20 % y un 35 %. En los otros 2 no cambió. |
| G3 | En esos 2, los sensores habían quedado mal regulados: la luz seguía prendida diez minutos después de que pasaba alguien. |
| G4 | Antes de comprar, conviene contar cuántas horas por día está prendida cada luz. |

| N.º | [4] Boletín *Pasillo y Portería*, «Luces que se apagan solas», 2023 |
| --- | --- |
| N1 | Según la Guía de la Red Albor, los sensores bajan el consumo de los pasillos hasta un 35 %. |
| N2 | No hicimos mediciones propias. |

El kWh es la unidad en la que se mide el consumo de luz. Este es el resumen, escrito para la clase como si fuera el de un agente (no es la salida de un agente real):

> «(1) Entre enero y junio, las luces comunes gastaron, en promedio, 300 kWh por mes [1]. (2) Poner sensores en los pasillos del edificio cuesta 640.000 pesos [2]. (3) Los sensores bajan el consumo de los pasillos hasta un 35 % [3]. (4) Otra publicación llegó al mismo resultado [4]. (5) El edificio ahorraría 105 kWh por mes. (6) El presupuesto vence el 31 de agosto [2]. (7) Conviene aprobar el gasto el sábado.»

## La lista prestada

Si guardaste tu lista, usá la tuya. Si no, usá esta: está hecha con errores de las clases 1 y 2. En las lecturas se le agregan dos pasos.

> **Lista prestada, para resúmenes con citas, versión 1**
>
> 1. **Lo que falta.** Recorré cada documento. Por cada cosa que pueda cambiar la decisión, copiá la frase del resumen que la cuenta. Si no hay, anotá «falta».
> 2. **Citas.** Por cada una, buscá la obra por título y autor. Anotá dónde la encontraste y si coinciden los datos.
> 3. **Frases con cita.** Copiá la oración entera del documento. Anotá si cambia quién, cuántos, qué pasó o con qué condición.
> 4. **Cifras.** Por cada una, copiá la oración o escribí la cuenta. Anotá de qué es, sobre qué total y de cuándo.
> 5. **Causas y futuro.** Por cada frase que diga por qué pasó algo o qué va a pasar, copiá la oración que lo dice. Si no hay, va como pregunta o se saca.

Al compararla con el resumen aparece un hueco. La frase 5 no lleva cita. El paso 4 la mira porque trae una cifra, pero otra frase sin cita y sin cifra no la miraría nadie. Se agrega un paso:

> 6. **Frases sin cita.** Por cada una, anotá de qué oraciones sale y cuál es el paso. Si necesita un dato que ningún documento trae, anotá cuál.

## El registro

Lo que vas anotando es el **registro de la revisión**. Tiene una fila por afirmación y tres resultados posibles:

| Resultado | Cuándo va |
| --- | --- |
| **Se sostiene** | Lo que dice está en los documentos o sale de ellos con una cuenta o una comparación |
| **No como está** | Miraste lo que había que mirar, y la frase dice otra cosa, dice más o calla algo que cambia la decisión. También va acá si presenta algo como un hecho y ningún documento la apoya |
| **No lo pude saber** | Te falta ver algo que puede apoyarla: un acta que guarda otra persona, una obra que no podés abrir, o una cita que no encontraste y que no tiene una lista completa donde mirar |

Lo que en la clase 1 era fuente o inferencia, acá se sostiene; el relleno va como «no como está». «No lo pude saber» viene de la clase 2: allá contestaba si una **cita** existe, y acá, si una **frase** se sostiene. Si buscaste la cita donde tendría que estar y no está, ya lo sabés: la frase que dependía de ella va como «no como está».

El resultado dice qué viste. Si la frase se corrige, se saca o se pregunta, se decide después. Una recomendación se deja para el final: se sostiene si se sostienen sus razones y si alcanzan para lo que recomienda.

Así quedan cuatro frases:

| Frase | Paso y lo que se vio | Resultado |
| --- | --- | --- |
| 1. 300 kWh por mes | Paso 4: P2, 1.800 ÷ 6 meses = 300. De todas las luces comunes, de enero a junio | Se sostiene |
| 2. 640.000 pesos | Paso 3: T1, «los pasillos de 8 pisos». T2, sin escalera ni entrada; la frase habla solo de pasillos | Por ahora, se sostiene. Queda anotado «8 pisos»: la frase dice «del edificio» |
| 3. Hasta un 35 % | Paso 4: G2, «En 4 bajó entre un 20 % y un 35 %. **En los otros 2 no cambió**» | No como está: cuenta solo el mejor resultado |
| 6. Vence el 31 de agosto | Paso 3: T3 | Se sostiene |

La 3 no trae ningún número falso. «Hasta» es cierto, y deja afuera que en dos edificios se gastó la plata y no pasó nada. Quien vota el sábado tendría que saberlo.

La 2 dice «por ahora» por algo: uno de estos cuatro resultados cambia en el bloque que viene. Las frases 4 y 5 también quedan para después.

Acá los cuatro documentos están en la carpeta. Si faltara el presupuesto y te lo tuviera que mandar la electricista, la 2 y la 6 irían como «no lo pude saber» hasta que llegue.

> **Fuente:** el caso, la lista y el registro son propios de esta clase.
