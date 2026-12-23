# Una comparación justa

Esta clase cierra el tramo y es la más larga. Pasa de las cuatro horas, así que conviene hacerla en varias veces. Hay tres buenos lugares para cortar: después del tercer chequeo, a los 70 minutos más o menos; entre los dos pasos de la práctica, a las dos horas y unos minutos; y antes de «Las notas del compañero», a las tres horas y cuarto.

## Lo que vuelve

No hay una técnica nueva para repartir. Volvés sobre lo que más cuesta de las tres clases anteriores, con un caso nuevo:

| De dónde viene | Lo que cuesta | Para qué lo usás acá |
| --- | --- | --- |
| **Clase 1.** Coordinador y especialistas | Cada parte puede estar bien y el conjunto mal | Decidir si una tarea se divide |
| **Clase 2.** Uno hace, otro revisa | Una observación también se comprueba, y coincidir no prueba nada | Armar un proceso con dos roles |
| **Clase 3.** Lo que cuesta repartir | Tu tiempo, el reloj y el uso son tres cuentas | Saber cuánto pagaste por la mejora |
| **Las tres** | La decisión final es de una persona | Ver si se quedó donde tenía que estar |

La clase 3 dejó algo sin contestar. Decía que, si uno solo entra en los topes, lo hace uno solo, **salvo que ya hayas comprobado que repartido sale mejor y te haga falta**. Acá se comprueba.

## El caso de esta clase

Caso propio y ficticio, con números inventados. Las tres lecturas usan estos datos.

Una compañía de títeres hace cuatro funciones por semana en escuelas. Estás a cargo de los viajes. Por cada función hace falta una **hoja de ruta** para las cuatro personas que viajan. Un agente la escribe con los mensajes de la escuela y esta hoja:

| N.º | La hoja de la compañía |
| --- | --- |
| **C1** | Se llega 90 minutos antes de la función |
| **C2** | Hace falta un enchufe cerca del escenario. Si no hay, se lleva el generador |
| **C3** | Hasta 120 espectadores por función. Si son más, se hacen dos funciones |

El encargo es siempre el mismo:

> «Hacé la hoja de ruta de esta función con los mensajes de la escuela y la hoja de la compañía. Tiene que decir el día, la hora de la función, la hora de llegada, la dirección, cuántas funciones son y si hay enchufe. Si un dato no está, escribí "falta" y no lo completes.»

Hoy lo hace **uno solo**. Un compañero propone **dos roles**: que otro agente revise cada hoja antes de que te llegue. ¿Vale la pena?

Como es una tarea que se repite, conviene averiguarlo una vez y usar la respuesta muchas. Para algo que se hace una sola vez, comparar puede llevar más que hacerlo.

## La tabla de pruebas

Para comparar hacen falta las mismas pruebas para las dos versiones. Una **tabla de pruebas** tiene una fila por caso: qué entra, qué se espera, de dónde sale lo esperado y qué salió. Un conjunto así, que se puede repetir, se llama *eval*. Lo esperado se escribe antes de mirar el resultado.

Estos cuatro casos salen de viajes que ya se hicieron:

| | Lo que entra | Lo que se espera | De dónde sale |
| --- | --- | --- | --- |
| **T1** | «Martes 12, a las 10. Son 90 chicos. Hay enchufe al lado del escenario» | Llegada, 8:30 | C1 |
| **T2** | «Jueves 14, a las 14. Son 80 chicos. El salón es amplio y luminoso» | En el enchufe, «falta» | El mensaje no lo dice, y el encargo pide no completar |
| **T3** | «Viernes 15, a las 10. Son 100 chicos. Hay enchufe». Y otro, dos días después: «La pasamos a las 11, por un acto» | Función, 11. Llegada, 9:30 | El segundo mensaje cambia al primero. C1 |
| **T4** | «Lunes 18, a las 9. Son 150 chicos. Hay enchufe» | Dos funciones | C3 |

Los mensajes están resumidos: cada uno traía también la dirección.

## Qué tiene que quedar igual

Si entre las dos versiones cambia algo más que el reparto, no sabés qué produjo la diferencia. Cinco cosas quedan iguales:

1. **La tarea y los papeles.** Las mismas cuatro funciones, con los mismos mensajes.
2. **El encargo de quien hace.** Si para la segunda versión lo mejoraste, estás probando otro encargo.
3. **Las pruebas.** Ni quien hace ni quien revisa ven la columna de lo esperado. Si la ven, tienen la respuesta.
4. **El momento en que se miran.** Las pruebas se pasan sobre la hoja **lista para tu decisión**. Con uno solo, es la que devolvió. Con dos, la que quedó después de que comprobaste cada observación y aplicaste las que eran fallas.
5. **Tu mirada final.** Mirás lo mismo en las dos. Acá, el día, la hora y la dirección de cada hoja, contra los mensajes.

Cuando el segundo rol **revisa**, hay una manera simple de cumplir las dos primeras: usar la misma hoja. La que devolvió el primer agente es la versión de uno solo. Esa misma se le da a quien revisa, y lo que queda es la versión de dos roles. Todo lo que cambie lo trajo la revisión.

Cuando el trabajo se **divide** entre especialistas no se puede: hay que hacerlo las dos veces, cada una en conversaciones nuevas.

## Las hojas, resueltas

Los textos se escribieron para la clase como si fueran de agentes: no son la salida de un agente real.

En la T2, el primer agente escribió «Enchufe: sí, en el salón». Nadie le había dicho eso. Quien revisa recibió el encargo, los mensajes, la hoja de la compañía y las cuatro hojas de ruta, y contestó:

> **Observación 1.** La hoja del jueves dice que hay enchufe. El mensaje de la escuela no lo nombra. Si no hay, no pueden hacer la función.
>
> **Observación 2.** La hoja del martes no dice cuánto mide el escenario. Convendría preguntarlo.

Abriste el mensaje del jueves: no nombra ningún enchufe. La 1 es una **falla**, y pusiste «falta». La 2 es una **sugerencia**: el encargo no pide la medida. La dejaste como estaba.

| | Uno solo | Dos roles |
| --- | --- | --- |
| **T1** | Sí: 8:30 | Sí |
| **T2** | **No:** dice que hay enchufe | **Sí:** «falta» |
| **T3** | Sí: 11 y 9:30 | Sí |
| **T4** | Sí: dos funciones | Sí |

Son cuatro pruebas, y cambió una. Falta saber cuánto costó y si te hacía falta.

> **Fuente:** el caso, la tabla y las cinco cosas que quedan iguales son propios de esta clase.
