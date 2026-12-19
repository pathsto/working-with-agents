# De «que quede bien» a sí o no

## Cuando vuelve el resultado

En las dos clases anteriores escribiste lo que quien recibe no sabe, y los límites dentro de los que tiene que quedar el resultado. Falta lo último: cuando el resultado vuelve, ¿cómo sabés si está terminado?

Para eso sirven las **condiciones de terminado** (en inglés se habla de criterios de éxito, *success criteria*). Una condición de terminado es algo que se contesta con sí o no mirando el resultado y, si hace falta, su fuente. Si todas dan sí, el resultado está terminado. Si una da no, no lo está, aunque se vea bien.

La guía de Anthropic sobre criterios de éxito pide que sean específicos y medibles, y muestra cómo un criterio vago, del tipo «que funcione bien», se cambia por uno que dice exactamente qué se va a medir.

> **Fuente:** que los criterios de éxito tienen que ser específicos y medibles, y el contraste entre un criterio vago y uno que dice qué se mide, salen de [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests), de Anthropic, sin licencia abierta: se enlaza y se resume con palabras propias.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Estás en la comisión de la cooperadora de una escuela primaria de barrio.

| Dato | Valor |
| --- | --- |
| La escuela | De 1.º a 7.º grado, una sección por grado, unos 210 chicos |
| El trabajo | Pasar en limpio la lista de útiles del año que viene, una por grado, a partir de las 7 listas que entregaron las maestras |
| Las listas de las maestras | Cada una escribió la suya a su manera: unas a mano (les sacaste una foto), otras en la computadora. Algunas tienen notas al pie. Lo que pide cada una ya está decidido |
| Lo que decidió la dirección | Sin marcas: cada familia compra donde le convenga. Los materiales de uso común no van en la lista de ningún grado: los compra la cooperadora con la cuota |
| Los materiales de uso común | Según la lista de la cooperadora: papel afiche, plasticola grande, cinta de embalar y resmas de hojas A4 |
| Dónde va | Una hoja A4 por grado, con letra de 12 puntos como mínimo, que se entrega en la reunión de familias del 20 de febrero. El mismo texto va al grupo de mensajería de cada grado |
| Cuándo se traen los útiles | La primera semana de clases, del 2 al 6 de marzo |
| La vez anterior | En el archivo que se mandó faltaba la lista de 6.º. La de 4.º nombraba marcas de cuadernos y de lápices. A la de 2.º le faltaban las tijeras que la maestra había pedido. Y muchas familias compraron plasticola grande, que no tenían que comprar: figuraba por error en la lista de 1.º |
| Lo que tiene la cooperadora y no hace falta | La planilla de familias, con nombres, teléfonos y quién pagó la cuota |
| Qué hace el agente que tenés | Lee archivos, también fotos, y escribe textos. No imprime ni manda nada |

Dos de las listas de las maestras:

| 1.º grado, de Graciela (a mano) | 3.º grado, de Daniel (en la computadora) |
| --- | --- |
| 2 cuadernos de 48 hojas, tapa dura, rayados | 3 cuadernos de 48 hojas, rayados |
| 1 cartuchera completa | 1 regla de 20 cm |
| 1 caja de lápices de colores | 1 caja de 12 lápices de colores |
| 1 tijera de punta redonda | 1 diccionario, puede ser usado |
| 2 plasticolas chicas | 1 block de dibujo N.º 5 |
| 1 block de hojas de colores | 2 plasticolas chicas |
| Nota: «Todo con nombre y apellido.» | Nota: «Los libros de lectura se compran en la escuela en abril: no los compren ahora.» |

Tu primer pedido, con las 7 listas adjuntas, fue este:

> «Pasá en limpio las listas de útiles de los 7 grados para mandarles a las familias. Que queden claras, completas y prolijas. Te adjunto las listas de las maestras.»

Volvieron 7 listas en el mismo formato, cada útil en su renglón. La de 1.º, escrita para esta clase como si fuera la respuesta de un agente (no es la salida de un agente real):

> «Lista de útiles de 1.º grado
> - 2 cuadernos de 48 hojas, tapa dura, rayados
> - 1 cartuchera con lápiz negro, goma, sacapuntas, regla y lápiz adhesivo
> - 1 caja de 12 lápices de colores
> - 1 tijera de punta redonda
> - 2 plasticolas chicas
> - 1 block de hojas de colores
> - 1 resma de hojas A4
>
> Todo con nombre y apellido.»

Se ve prolija. ¿Está terminada? Con «claras, completas y prolijas» no hay cómo contestarlo: a primera vista, sí. Comparada con la lista de Graciela, no: la resma es material de uso común, y la dirección decidió que no va; lo que lleva la cartuchera y los 12 lápices no lo dijo Graciela. Quien recibe leyó «completas» como «agregá lo que suele faltar». No hizo nada raro: hizo lo que «completas» le permitía.

## Tres preguntas para cada condición

Una condición de terminado tiene que pasar tres preguntas:

1. **¿Se contesta con sí o no?** La prueba es esta: dos personas que miran el mismo resultado, ¿contestan lo mismo sin preguntarte? «Clara» no pasa: a vos te puede parecer clara y a una familia, no. «Están los 7 grados» sí pasa.
2. **¿Con qué se comprueba?** Algunas se miran en el resultado solo (cuántas listas hay); otras se cuentan (cuántas hojas ocupa); otras se comparan con una fuente (la lista de la maestra). Si hace falta una fuente, tiene que estar a mano: lo que no podés comparar, no lo podés comprobar.
3. **¿De dónde sale?** Igual que una restricción: qué se rompe si no se cumple. Si no se rompe nada, no es una condición: es un gusto.

Una restricción y una condición se parecen, pero no hacen lo mismo. La restricción le dice a quien recibe dentro de qué límites trabajar. La condición dice cuándo el resultado se da por terminado. Cada restricción da una condición («hasta una hoja» se comprueba con sí o no), pero también hacen falta condiciones sobre lo que el resultado tiene que traer: que esté todo, que coincida con la fuente y que no haya nada de más.

## Las condiciones de las listas

| Lo que decía el primer pedido | La condición (sí o no) | Con qué se comprueba | De dónde sale |
| --- | --- | --- | --- |
| «Completas» | Están los 7 grados | Contando las listas | La vez anterior faltó 6.º |
| «Completas» | En cada grado están todos los útiles de la lista de su maestra, con la cantidad que ella puso, y ninguno más | Renglón por renglón, con la lista de la maestra al lado | Lo que pide cada maestra ya está decidido. La vez anterior faltaron las tijeras de 2.º |
| (nada) | Ninguna lista tiene marcas ni materiales de uso común | Leyendo cada lista, con la lista de la cooperadora al lado | Lo decidió la dirección. La vez anterior se compró plasticola grande de más |
| «Prolijas» | Cada lista entra en una hoja A4 con letra de 12 puntos | Mirando la vista previa de impresión | La hoja que se entrega en la reunión |
| «Prolijas», lo demás | (ninguna) | — | No se rompe nada que se pueda señalar: es un gusto |
| «Claras» | Queda para el bloque que viene | | |

Con estas condiciones, la lista de 1.º que volvió no está terminada: la resma da no en la tercera, y lo que lleva la cartuchera da no en la segunda, porque es un útil que Graciela no puso así.

Fijate lo que cambió: antes, «terminado» quería decir «me parece bien». Ahora quiere decir que cada condición dio sí, y cualquiera de la comisión puede comprobarlo igual que vos.

> **Fuente:** el caso, las listas, los textos que «volvieron», las tres preguntas y la tabla son propios de esta clase.
