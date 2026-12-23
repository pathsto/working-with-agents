# Dónde se comprueba

## Dos lugares para un control

Un **punto de control** es un lugar del plan donde el trabajo se detiene y alguien compara lo hecho con otra cosa. Hasta que no se compara, no se sigue.

No va en todos los pasos: revisar también cuesta. Va en dos lugares:

- **Antes de lo que no se deshace.** La imprenta cobra y no devuelve. Lo que se revise después ya no la cambia.
- **Antes de que un error se copie.** Una hora mal puesta en la grilla pasa al programa, a los 300 impresos y a la página. En la grilla se arregla en un renglón.

Y se escribe entero: **qué se compara, con qué, y quién lo hace**. «Revisar la grilla» no alcanza. «Comparo la grilla con la planilla: 8 coros, una vez cada uno, en una hora en la que puede. Y con la condición (c): 5 minutos entre coro y coro, y todo entre las 16 y las 20» sí.

## El plan de los coros, corregido

| # | Paso | Quién | Qué deja | Tus minutos |
| --- | --- | --- | --- | --- |
| 1 | Pasar a la planilla los cambios del cuaderno | Vos | La planilla al día | 10 |
| 2 | Leer la planilla y hacer la lista | Agente | Una lista de 8 coros | |
| 3 | Poner orden y hora, con pausas de 5 minutos, y terminar antes de las 20 | Agente | La grilla | |
| **A** | **Control:** comparar la grilla con la planilla al día y con la condición (c), pausas y horario | Vos | La grilla corregida | 15 |
| 4 | Escribir el programa, con los nombres copiados de la planilla | Agente | El borrador | |
| **B** | **Control:** comparar el borrador con la grilla, hora por hora, y con la planilla, nombre por nombre | Vos | El archivo final | 15 |
| 5 | Pedir los 300 a la imprenta. **No se deshace** | El agente lo prepara y vos lo confirmás | El pedido | 5 |
| 6 | Publicar el mismo archivo en la página | Agente | La página | |
| **C** | **Control:** abrir la página y compararla con el archivo final | Vos | La página comprobada | 5 |

La lista del paso 2 no tiene control propio: si le falta un coro, se ve en el control A. El control C va después de publicar, y ahí está bien: la página se corrige en el momento, y se mira enseguida.

El paso que no se deshace queda marcado en el plan. OpenAI, en su guía para armar agentes, aconseja que una persona intervenga en las acciones delicadas, irreversibles o de mucho impacto, al menos hasta tener más confianza en el agente.

> **Fuente:** el consejo sale de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI, sin licencia abierta: se enlaza y se resume con palabras propias. El plan y los dos lugares para un control son propios de esta clase.

## Ponele minutos

La última columna suma 50. Es una estimación, y sirve para dos cosas: saber si tenés ese tiempo y darte cuenta, mientras trabajás, de que algo está llevando mucho más. Por eso cuenta también lo que tardás vos en revisar, y no solo lo que tarda el agente.

Si no te alcanza el tiempo, cortá el trabajo en un control. Al retomar, fijate primero si cambió alguna fuente.

## Un plan aprobado todavía no es un resultado

Aprobar el plan dice que los pasos están bien elegidos. No dice que vayan a salir bien. En el estudio de los bloques anteriores hubo 717 casos con un plan de la mejor calidad, y 235 terminaron igual con un resultado equivocado. Son números de una simulación con un modelo anterior a los de hoy: no los uses para calcular cuánto falla el tuyo. Muestran que un plan bueno puede terminar mal: por eso también se revisa lo hecho.

> **Fuente:** los números están adaptados de [Plan-Then-Execute](https://arxiv.org/abs/2502.01390), de Gaole He, Gianluca Demartini y Ujwal Gadiraju (2025), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Cambios: traducción y resumen.

## Para llevarte

- Pedí el plan antes de que haya algo hecho. Cada paso dice qué hace, de dónde saca lo que usa y qué deja.
- Lo que falta no se ve releyendo. Se busca desde las condiciones y las fuentes: ¿qué paso se ocupa de esto?
- Un control compara una cosa con otra, y va antes de lo que no se deshace o antes de que un error se copie.
- Un plan aprobado no reemplaza los controles.

## Decidilo solo

El plan corregido está en marcha. Pasan tres cosas:

- **El atajo.** El agente propone juntar los controles B y C en uno solo, al final: «Con el programa impreso y la página publicada, comparás todo de una vez y ahorrás una vuelta».
- **El plan aprobado.** La grilla ya está. Un compañero dice: «El plan lo revisamos entre todos y quedó muy bien. El control A está de más».
- **Los 35 minutos.** Hoy tenés solo 35 minutos, y mañana otros 35. La imprenta tiene que recibir el pedido mañana a la noche. El plan te pide 50.

En un papel, para cada una, escribí qué decidís y por qué. Con tu papel listo, pasá al chequeo: ahí está la devolución.
