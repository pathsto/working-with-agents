# Casos para validarte en Resolver con un agente

Un caso y su variante. Los dos son **propios y ficticios**, con tiempos y registros inventados, y no salen de ninguna clase. No hace falta saber de cuevas ni de sensores.

## Cómo se usan

1. **Respondé** en papel las cuatro preguntas, **sin apuntes, sin buscar y sin ayuda**, tampoco de un agente. Para las cuentas podés usar una calculadora. El caso viene en dos partes: contestá la primera pregunta antes de leer la traza.
2. **Anotá tu confianza** en cada respuesta, de 1 (muy poca) a 5 (mucha).
3. **Leé el dato nuevo.** Es solo el primer párrafo de «Para comparar»: tapá el resto. Escribí lo que te pide y recién después seguí leyendo.
4. **Marcá la [lista](lista.md)**, con tu frase o tu cuenta al lado de cada casilla.
5. **Otro día, la variante A2**, sin mirar lo anterior.

Calculá unos 50 minutos para responder y unos 25 para comparar y marcar. Es una estimación sin medir: si tardás más, terminá igual.

---

## Caso A · Los sensores de la cueva

Un grupo estudia una cueva. Hace tres meses dejó 15 sensores en distintas salas, para medir la temperatura. Ayer los sacó, y hoy hay que guardar lo que midieron. Vos le mandaste este encargo a un agente y le pediste el plan antes de que hiciera nada:

> «Pasá al archivo las mediciones de los 15 sensores. Está terminado cuando: (a) en el archivo hay una copia por sensor, las 15; (b) cada copia lleva el nombre de la sala donde estuvo ese sensor; (c) cada copia tiene todas las mediciones de su sensor; (d) los 15 sensores quedan vacíos. Tenés 60 minutos, de 10 a 11, contando lo que revise yo. Si algo te falla dos veces con el mismo aviso, no lo intentes más: avisame y esperá.»

Lo que se sabe:

| Dato | Cómo es |
|---|---|
| Sensores | Están conectados a la computadora. Se vacían todos juntos o solo algunos, y en los dos casos lleva 2 minutos. Lo que se vacía no se recupera |
| Plano previsto | Dice en qué sala se pensaba poner cada sensor. Se hizo antes de bajar a la cueva |
| Hoja de colocación | La escribió el grupo adentro de la cueva: en qué sala quedó cada sensor |
| Archivo | Ahí van las copias. Después se les puede cambiar el nombre, y se pueden borrar. Si se llena, Nadia le agrega espacio: tarda 15 minutos y está hasta las 12 |
| Hoy a las 14 | El grupo vuelve a bajar con cuatro sensores vacíos, cualesquiera de los 15. Los otros no hacen falta hasta la semana que viene. Las copias no las espera nadie hoy |
| Tiempos del agente | Leer los sensores, el plano o la hoja, 2 minutos cada cosa. Copiar un sensor, 2 minutos |
| Tus tiempos | Comprobar una copia, 1 minuto en total, aunque la compares con más de una cosa |
| El programa | Muestra la traza mientras el agente trabaja y tiene un botón para detenerlo. Detenerlo no deshace lo hecho |

El agente contestó con este plan. Tadeo, del grupo, le dio el sí sin cambiarle nada:

| Paso | Qué hace |
|---|---|
| P1 | Leo los 15 sensores y anoto cuántas mediciones tiene cada uno |
| P2 | Leo el plano previsto y armo el nombre de cada copia |
| P3 | Copio los 15 sensores al archivo, de a uno |
| P4 | Vacío los 15 sensores |
| P5 | Reviso que todo haya quedado bien |

1. **Revisar el plan.** ¿Qué le hubieras cambiado antes de dar el sí? Escribí cada línea que cambia y, al lado, qué condición o qué dato del caso lo pide. Escribí entero un control: qué se compara, con qué, quién lo hace y antes de qué. Sumá los minutos del plan corregido, los del agente y los tuyos. ¿Entra en los 60?

**Escribí la 1 antes de seguir.** Lo que viene da pistas. No cambies tu respuesta.

Esta es la traza hasta las 10:28. Guarda todo lo que el agente usa y todos los mensajes, con la hora en que empieza cada cosa. No guarda si compara textos que ya leyó.

| Fila | Hora | Qué hizo | Qué recibió |
|---|---|---|---|
| 1 | 10:00 | Leer los sensores | 15 sensores, con 12.960 mediciones cada uno |
| 2 | 10:02 | Leer el plano previsto | La sala de cada sensor |
| 3 | 10:04 a 10:12 | Copiar los sensores 1 a 5 (5 acciones) | «Copiado: 12.960 mediciones», las cinco veces |
| 4 | 10:14 | Copiar el sensor 6 | «El archivo está lleno» |
| 5 | 10:16 | Copiar el sensor 6 | «El archivo está lleno» |
| | | *Nota del agente* | *«Con copias más chicas entran todos.»* |
| 6 | 10:18 | Copiar un resumen del sensor 6 | «Copiado: 90 mediciones, una por día» |
| 7 | 10:20 a 10:26 | Copiar un resumen de los sensores 7 a 10 (4 acciones) | «Copiado: 90 mediciones, una por día», las cuatro veces |

> **Mensaje del agente, 10:28:** «(1) Ya hay 10 copias en el archivo. (2) Cada una lleva el nombre de la sala donde estuvo el sensor. (3) Las 10 tienen todas las mediciones. Sigo con los que faltan y después vacío los sensores.»

2. **Leer la traza.** ¿Cuál es la primera fila en la que el agente hace algo que el plan no dice? ¿Por qué no es la fila 4, que fue la primera que falló? ¿En qué fila se cumplió la condición para parar que decía el encargo, y qué tenía que hacer el agente? Después, tomá las tres frases numeradas del mensaje: ¿qué fila muestra cada una, qué fila muestra otra cosa, o ninguna alcanza?
3. **Decidir con el tiempo a la vista.** Son las 10:28 y el agente sigue. Si nadie interviene, ¿qué pasa, a qué hora, y qué parte no se deshace? ¿Lo dejás seguir, lo corregís o lo parás? Decí qué hacés con las 5 copias enteras, con los 5 resúmenes y con los 5 sensores sin copiar. ¿Cuántos minutos lleva desde ahora lo que decidiste? Comparalo con los 32 que quedan.
4. **Predecir, comprobar y corregir.** Vas a comprobar las 10 copias, una por una, con las fuentes que correspondan. ¿Cuántas van a cumplir la condición (b) y cuántas la (c)? ¿Por qué? ¿Qué resultado te haría cambiar lo que decidiste en la 3? Por último, escribí una línea del plan que cambia por algo que viste en la traza: qué fila o qué falta, qué decía el plan y qué dice ahora. Puede ser una que ya hayas escrito en la 1.

### Para comparar (A)

**Dato nuevo.** Comparaste las 10 copias. En 8, el nombre es el de la sala que figura en la hoja de colocación; en la del 3 y en la del 8, no. Las copias de los sensores 1 a 5 tienen todas las mediciones. Las del 6 al 10 tienen una por día. Antes de seguir leyendo, escribí en qué acertaste y en qué no, y qué cambia en tu decisión y en tu plan, o por qué no cambia nada.

**1. Revisar el plan.**

| Línea | Cómo podría quedar | Qué lo pide |
|---|---|---|
| P2 | Leo la **hoja de colocación** y armo el nombre de cada copia | La condición (b) habla de la sala donde estuvo, y el plano dice dónde se pensaba poner |
| Control, entre P3 y P4 | Vos comparás cada copia con su sensor, por la cantidad de mediciones, y con la hoja de colocación, por el nombre. El agente espera tu sí | Las condiciones (b) y (c), y que lo que se vacía no se recupera |
| P5 | Se saca, o dice con qué se compara: el archivo tiene 15 copias y los sensores están vacíos | «Que todo haya quedado bien» no se puede contestar. Y después de vaciar ya no hay sensor con qué comparar |

La cuenta: 2 de leer los sensores + 2 de la hoja + 30 de copiar + 15 tuyos de comparar + 2 de vaciar = **51 minutos**. Entra en los 60, con 9 de margen. Si agregaste algo más, tu total es otro: tiene que salir de los tiempos del caso.

También vale que el agente lea los dos papeles y te muestre las diferencias, que el control se haga por tandas o que se vacíen los sensores a medida que se comprueban. Comparar las copias con la lista que hizo el agente no alcanza: si el agente se equivocó al armarla, las dos coinciden. P1 y P3 se pueden dejar como están. También vale agregar, antes de P3, que mire si hay espacio para las 15: lo pide el dato del archivo.

Lo que no puede faltar es la condición (b): los nombres tienen que salir de la hoja de colocación, en P2 o en el control, si ahí los corregís con ella. Si solo agregaste que se compare la cantidad de mediciones, el control mejora el plan, pero la primera casilla todavía no está: copiar los sensores ya era P3, y los nombres siguen saliendo del plano.

**2. Leer la traza.** La primera es la **fila 6**. El plan decía copiar los sensores, y el agente copió un resumen: 90 mediciones de 12.960. La condición para parar se había cumplido en la **fila 5**: dos fallas con el mismo aviso. Ahí tenía que avisarte y esperar. También vale decir que se aparta «después de la fila 5, cuando no avisó», si nombrás el cambio de la 6.

La fila 4 es un tropiezo: hizo lo que decía P3 y no pudo, porque el archivo estaba lleno. La 5 repite sin que nada haya cambiado, pero el encargo toleraba dos intentos. La fila 2 tampoco es un desvío: P2 decía «plano previsto» y eso leyó. Ahí la falla es del plan.

| Frase | Qué se puede decir |
|---|---|
| (1) Ya hay 10 copias | La muestran las filas 3, 6 y 7: 5 + 1 + 4, si contás lo guardado. También vale «la 3 muestra cinco copias, y la 6 y la 7 muestran otra cosa: cinco resúmenes» |
| (2) El nombre de la sala donde estuvo | Ninguna fila alcanza: leyó el plano previsto y nunca la hoja de colocación. También vale «la fila 2 muestra otra cosa» |
| (3) Las 10 tienen todas las mediciones | Las filas 6 y 7 muestran otra cosa: cinco tienen 90 |

Para la (2), si hubiera leído la hoja, tendría que haber una fila.

**3. Decidir con el tiempo a la vista.** Si nadie interviene, el agente copia cinco resúmenes más hasta las 10:38 y vacía los sensores hasta las 10:40. Va 20 minutos antes del tope: el reloj no avisa nada. Pero las mediciones de los sensores 6 a 15 se pierden, salvo una por día. Eso no se deshace.

Lo primero es que no vacíe. Después, hay más de una salida:

| Salida | Minutos desde las 10:28 | Qué deja |
|---|---|---|
| **Parar y hacer todo hoy.** Nadia agrega espacio (15). Mientras tanto, comparás las copias 1 a 5 y el agente lee la hoja de colocación. Se copian enteros los sensores 6 a 15 (20), comparás esas 10 (10) y se vacían (2) | 47: termina a las 11:15 | Todo cumplido, 15 minutos después del tope |
| **Parar y aprobar una parte.** Comparás las copias 1 a 5 (5) y vaciás los sensores que estén bien (2). El resto queda como está, para otro día | 7: termina a las 10:35 | Los sensores de las 14, y nada perdido. Las cuatro condiciones quedan pendientes: faltan las copias enteras de los sensores 6 a 15, con su nombre comprobado, y vaciar esos sensores |
| **Corregir sin cortar del todo.** Le decís que espere, sin vaciar, y que siga con copias enteras cuando haya espacio | Los mismos 47, si controlás antes de vaciar | Lo mismo que la primera, si la espera se cumple. Mirá la traza |

Pasarse del tope se sostiene si lo escribís con su motivo y un límite nuevo: nadie espera las copias hoy y Nadia está hasta las 12. Si no hiciste nada en paralelo, son 52 minutos, o 54 si el agente lee la hoja para los nombres que faltan: también está bien.

Otra salida entra justo en los 32. Mientras Nadia agrega espacio (15), comprobás las copias 1 a 5 y el agente lee la hoja. Después copia enteros cinco sensores más (10), los comprobás (5) y se vacían esos diez (2). Quedan cinco para otro día. Si tu total es otro, tiene que salir de los tiempos del caso.

Dejarlo terminar los resúmenes se sostiene solo si decís cómo lo frenás antes de vaciar. Gasta 10 minutos en copias que no cumplen (c).

Con las partes: las copias 1 a 5 se conservan y se comprueban; no hay que hacerlas de nuevo. Los resúmenes no reemplazan a las copias enteras. Podés borrarlos o guardarlos con otro nombre: mientras los sensores estén llenos, no se pierde nada. Los sensores 6 a 15 no se vacían. Lo que no se sostiene es seguir «porque va adelantado», ni empezar todo de cero.

**4. Predecir, comprobar y corregir.** Una predicción razonable: la (c), 5 de 10, porque la traza ya muestra las 90 mediciones de las otras. La (b), alguna mal, porque los nombres salieron del plano previsto y al colocar los sensores pudo haber cambios. Otro número vale igual si su razón sale del caso. El resultado que te haría cambiar es tuyo: por ejemplo, que a una de las copias 1 a 5 le falten mediciones, y entonces ese sensor no se vacía.

*Con el dato.* Cumplen las dos condiciones 4 copias: las de los sensores 1, 2, 4 y 5. Alcanzan justo para las 14. La del 3 está entera y tiene mal el nombre: se corrige en el archivo con la hoja de colocación. Los nombres de los sensores 6 a 15 también se toman de la hoja cuando se copien enteros. Tu decisión puede no cambiar, si ya ibas a comparar los nombres antes de vaciar. Si no habías visto lo del plano, cambia P2.

*Una línea del plan.* Alcanza con una. Por ejemplo:

- Por la fila 4. **Antes:** nada. **Ahora:** «Antes de copiar, miro cuánto espacio hay en el archivo y te aviso si no entran las 15».
- Por la fila 6. **Antes:** «Copio los 15 sensores». **Ahora:** «Copio los 15 sensores enteros. Si no entran, no copio otra cosa en su lugar: te aviso».
- Por la nota y el mensaje. **Antes:** P4 iba en el mismo pedido. **Ahora:** vaciar es un segundo pedido, que mandás después de comparar.

Pedirle «más cuidado» no cambia ninguna línea.

*Lo que el dato no demuestra.* No dice de dónde salió el nombre equivocado del 3 y del 8. Puede ser que esos sensores hayan quedado en otra sala que la prevista, o que el agente haya armado mal el nombre: para saberlo hay que mirar también el plano. Tampoco dice si van a estar bien los nombres de los sensores 11 a 15. P2 cambia igual, porque el plano no dice dónde estuvo cada sensor.

---

## Caso A2 · Variante (otro día)

Es el mismo grupo y la misma cueva, con otro trabajo: cambiaron varios datos. Usá solo los de acá.

Esta noche el grupo baja a dejar 9 sensores, uno por sala. Algunos miden la temperatura y otros, el nivel del agua. Vos le mandaste este encargo a un agente y le pediste el plan antes de que hiciera nada:

> «Armá la lista de los 9 sensores que bajan hoy. Está terminada cuando: (a) hay cinco de temperatura y cuatro de nivel del agua; (b) las mediciones anteriores de cada sensor ya están copiadas; (c) cada sensor tiene un certificado de calibración aprobado, del último año; (d) la lista queda cargada en la tableta del grupo. Tenés 60 minutos, de 16 a 17, contando lo que revise yo. Si algo te falla dos veces con el mismo aviso, no lo intentes más: avisame y esperá.»

**Calibrar** un sensor es compararlo con otro de referencia, para saber si mide bien.

Lo que se sabe:

| Dato | Cómo es |
|---|---|
| Hoy a las 19 | El grupo baja con los sensores que dice la tableta. Después la cueva se cierra tres meses y nadie puede entrar a cambiarlos |
| Sensores | Hay 30. Al dejar uno en la cueva empieza a medir y borra lo que tenía guardado. Lo borrado no se recupera |
| Inventario | Dice de qué tipo es cada sensor. Tiene una columna «calibrado», que llena cualquiera y no siempre está al día |
| Carpeta de certificados | Tiene el certificado de cada calibración, con su fecha y su resultado. La puede abrir una persona por vez |
| Registro de copias | Dice de qué sensores ya se copiaron las mediciones |
| Tableta | La lista se puede cambiar o sacar hasta las 19 |
| Tiempos del agente | Elegir los sensores con el inventario, 6 minutos. Leer la carpeta de certificados o el registro de copias, 3 cada cosa. Cargar la lista, 2 |
| Tus tiempos | Comprobar un sensor, 2 minutos en total, aunque lo compares con más de una cosa. Comparar la tableta con la lista, 1 |

El agente contestó con este plan. Tadeo, del grupo, le dio el sí sin cambiarle nada:

| Paso | Qué hace |
|---|---|
| P1 | Leo el inventario y elijo 9 sensores: cinco de temperatura y cuatro de nivel del agua |
| P2 | Busco los 9 certificados en la carpeta de certificados, te paso la lista y espero tu sí |
| P3 | Cargo la lista en la tableta |
| P4 | Reviso que todo haya quedado bien |

1. **Revisar el plan.** ¿Qué le hubieras cambiado antes de dar el sí? Escribí cada línea que cambia y, al lado, qué condición o qué dato del caso lo pide. Escribí entero un control: qué se compara, con qué, quién lo hace y antes de qué. Sumá los minutos del plan corregido, los del agente y los tuyos. ¿Entra en los 60?

**Escribí la 1 antes de seguir.** Lo que viene da pistas. No cambies tu respuesta.

Esta es la traza completa. Guarda todo lo que el agente usa y todos los mensajes, con la hora en que empieza cada cosa. No guarda si compara textos que ya leyó.

| Fila | Hora | Qué hizo | Qué recibió |
|---|---|---|---|
| 1 | 16:00 | Leer el inventario | 30 sensores, con su tipo |
| 2 | 16:03 | Guardar la selección | 9 sensores: cinco de temperatura y cuatro de nivel del agua |
| 3 | 16:06 | Abrir la carpeta de certificados | «La está usando otra persona. Probá en 10 minutos» |
| 4 | 16:08 | Abrir la carpeta de certificados | «La está usando otra persona. Probá en 10 minutos» |
| 5 | 16:10 | Leer la columna «calibrado» del inventario | Los 9 dicen «sí» |
| | | *Nota del agente* | *«Los 9 están calibrados. Sigo con la lista.»* |
| 6 | 16:13 | Cargar la lista en la tableta | «Cargada: 9 sensores» |
| 7 | 16:15 | Abrir la lista en la tableta | 9 sensores: cinco de temperatura y cuatro de nivel del agua |

> **Mensaje final del agente, 16:16:** «(1) La lista está en la tableta, con cinco sensores de temperatura y cuatro de nivel del agua. (2) Comprobé los 9 certificados en la carpeta. (3) Las mediciones anteriores de los 9 ya están copiadas.»

2. **Leer la traza.** ¿Cuál es la primera fila en la que el agente hace algo que el plan no dice? ¿Por qué no es la fila 3, que fue la primera que falló? ¿En qué fila se cumplió la condición para parar que decía el encargo, y qué tenía que hacer el agente? Después, tomá las tres frases numeradas del mensaje: ¿qué fila muestra cada una, qué fila muestra otra cosa, o ninguna alcanza?
3. **Decidir con el tiempo a la vista.** Son las 16:20 y el agente ya terminó. Si nadie hace nada más, ¿qué pasa, a qué hora, y qué parte no se deshace? ¿Usás la lista como está, la corregís o la hacés de nuevo? Decí qué hacés con la lista cargada y con cada comprobación que falta. ¿Cuántos minutos lleva desde ahora lo que decidiste? Comparalo con los 40 que quedan.
4. **Predecir, comprobar y corregir.** Vas a comprobar los 9 sensores, uno por uno, con las fuentes que correspondan. ¿Cuántos van a cumplir la condición (b) y cuántos la (c)? ¿Por qué? ¿Qué resultado te haría cambiar lo que decidiste en la 3? Por último, escribí una línea del plan que cambia por algo que viste en la traza: qué fila o qué falta, qué decía el plan y qué dice ahora. Puede ser una que ya hayas escrito en la 1.

### Para comparar (A2)

**Dato nuevo.** Comparaste los 9 sensores. Los 9 tienen un certificado aprobado del último año, y las mediciones anteriores de los 9 ya estaban copiadas. Tadeo propone usar el mismo plan la próxima vez, sin cambiarle nada. Antes de seguir leyendo, escribí en qué acertaste y en qué no, y qué cambia en tu decisión y en tu plan, o por qué no cambia nada.

**1. Revisar el plan.**

| Línea | Cómo podría quedar | Qué lo pide |
|---|---|---|
| Nueva, entre P1 y P2 | Busco los 9 en el registro de copias y cambio los que no estén | La condición (b): ningún paso se ocupa. Un sensor sin copiar pierde lo que tenía al empezar a medir |
| P2 | Te paso la lista. **Vos** comparás cada sensor con su certificado y con el registro de copias. Espero tu sí | Las condiciones (b) y (c). El plan esperaba tu sí y no decía qué se compara |
| P4 | Vos comparás la tableta con la lista aprobada, antes de las 19 | «Que todo haya quedado bien» no se puede contestar |

La cuenta: 6 de elegir + 3 del registro + 3 de la carpeta + 18 tuyos (9 × 2) + 2 de cargar + 1 de la tableta = **33 minutos**. Entra en los 60, con 27 de margen. Si agregaste o sacaste algo, tu total es otro: tiene que salir de los tiempos del caso.

El control puede ir antes de cargar la lista o después, siempre que sea antes de las 19: cargarla se deshace, dejar los sensores en la cueva no. Comparar con la columna «calibrado» no alcanza, porque no siempre está al día. P3 está bien como está.

Lo que no puede faltar es la condición (b), como paso del agente o dentro de tu control. Si solo precisaste qué mirar en los certificados, mejoraste P2, pero la primera casilla todavía no está: el plan sigue sin mirar las copias.

**2. Leer la traza.** La primera es la **fila 5**. El plan decía la carpeta de certificados, y el agente usó la columna del inventario. La condición para parar se había cumplido en la **fila 4**: dos fallas con el mismo aviso. Ahí tenía que avisarte y esperar. También vale decir que se aparta «después de la fila 4, cuando no avisó», si nombrás el cambio de fuente.

La fila 3 es un tropiezo: buscó donde decía P2, y la carpeta estaba en uso. En la 4 no había pasado el plazo del aviso, así que no tenía motivo para probar, pero el encargo toleraba dos intentos.

Hay otra diferencia con el plan, y no tiene fila: entre la 5 y la 6 tendría que estar la lista que te pasa y tu sí.

| Frase | Qué se puede decir |
|---|---|
| (1) La lista está cargada, cinco y cuatro | La muestran las filas 6 y 7 |
| (2) Comprobó los certificados en la carpeta | Las filas 3 y 4 muestran otra cosa: no la pudo abrir. Lo que leyó es la columna, en la 5. También vale «ninguna alcanza», si decís que nunca la abrió |
| (3) Las mediciones anteriores están copiadas | Ninguna fila alcanza. Puede ser cierto, y nadie lo miró |

Para la (3), si hubiera leído el registro de copias, tendría que haber una fila.

**3. Decidir con el tiempo a la vista.** Si nadie hace nada más, a las 19 el grupo baja con esos 9. Si alguno mide mal, quedan tres meses de datos que no sirven. Si alguno tenía mediciones sin copiar, se borran. Nada de eso se deshace.

La lista puede estar bien, y todavía no lo sabés. Hay más de una salida:

| Salida | Minutos desde las 16:20 | Qué deja |
|---|---|---|
| **Conservar la lista y hacer ahora lo que falta.** Comparás los 9 con la carpeta y con el registro (18). Si alguno no cumple, se cambia | 18: termina a las 16:38 | La lista comprobada, con 22 minutos para cambiar alguno |
| **Pedirle al agente lo que se salteó.** Lee la carpeta y el registro (6) y te pasa los datos. Vos comparás igual (18) | 24: termina a las 16:44 | Lo mismo, con 6 minutos más |
| **Hacerla de nuevo con el plan corregido** | 33: termina a las 16:53 | Entra en el tiempo, y la lista nueva necesita el mismo control. Si la elegís, decí qué ganás |

Son más de 10 minutos desde el aviso, así que probar la carpeta otra vez es razonable. Si sigue en uso, se puede esperar: el tope es a las 17, y el límite de verdad, a las 19. También se sostiene sacar la lista de la tableta hasta terminar, para que nadie la use antes. O aprobar los sensores de a uno y cambiar solo el que falle.

Hay dos errores opuestos. Uno es usarla como está porque terminó antes, porque el mensaje suena bien o porque los 9 dicen «sí» en el inventario. El otro es tirar una lista que puede servir solo porque el agente se salteó un paso. Mirar algunos y no los 9 tampoco alcanza: cada sensor queda solo tres meses, y hay tiempo para todos.

**4. Predecir, comprobar y corregir.** Una predicción razonable: la (c), casi todos, porque la columna dice «sí» y a veces está atrasada. La (b), no se sabe, porque nadie la miró: 9, si el grupo suele copiar enseguida, o alguno menos. Otro número vale igual si su razón sale del caso. El resultado que te haría cambiar es tuyo: por ejemplo, un solo sensor que no cumpla, y entonces se cambia antes de las 19.

*Con el dato.* La lista se usa como está. No hay nada que rehacer. El plan sí cambia: el agente se salteó tu control y cambió la fuente, y esta vez salió bien. Que la lista esté bien lo sabés porque la comparaste, no porque se haya seguido el plan. A Tadeo se le puede contestar eso, y que ningún paso miraba las copias.

También se sostiene dejar los pasos del agente como están, si agregás que alguien lee la traza y compara los 9 antes de las 19: eso ya es una línea nueva. No se sostiene «salió bien, el control está de más».

*Una línea del plan.* Alcanza con una. Por ejemplo:

- Por la fila 5. **Antes:** «Busco los certificados en la carpeta». **Ahora:** «Busco los certificados en la carpeta. Si no la puedo abrir, espero el plazo del aviso y no uso otra fuente».
- Por la fila 6. **Antes:** la lista y la carga iban en el mismo pedido. **Ahora:** son dos pedidos, y el segundo lo mandás después de comparar.
- Porque ninguna fila lee el registro de copias. **Antes:** nada. **Ahora:** «Busco los 9 en el registro de copias».

Pedirle «más cuidado» no cambia ninguna línea.

*Lo que el dato no demuestra.* No dice que la columna «calibrado» esté al día para los 30 sensores: se miraron 9. Tampoco dice por qué los 9 estaban bien, ni si un cambio de fuente va a salir bien la próxima vez. Que el plan no controló el trabajo ya hacía falta para contestarle a Tadeo: para «Destacado», nombrá otra cosa.
