# Qué es distinto después

## Un agente con herramientas

Hasta acá, el agente de los casos leía lo que le pasabas y devolvía un texto. Lo que le escribías era el **prompt**: el texto con el que le pedís la tarea. Si se equivocaba, el error quedaba en ese texto hasta que lo usabas. Con **herramientas** (*tools*) eso cambia: una herramienta es algo que el agente puede usar para actuar fuera de la conversación, como abrir un calendario, guardar un archivo o mandar un mensaje. Ahí un error ya no es una frase mal escrita: es algo que pasó.

Por eso, antes de conectar una herramienta conviene saber qué le permite hacer. En esta clase vas a separar tres cosas: **leer**, **cambiar** y **enviar**.

## El caso de esta clase

Caso propio y ficticio. Toda la clase usa estos datos.

Estás en el equipo de una sala de teatro de barrio, de 60 butacas.

| Dato | Valor |
| --- | --- |
| La tarea | Cada lunes, preparar la cartelera de jueves a domingo: qué obra va, qué día, a qué hora, cuánto dura y desde qué edad. Con eso se actualiza la página web. El agente la deja cargada en la página para que la compares |
| De dónde salen los datos | El día y la hora, del calendario de la sala. La duración y la edad, de la ficha de cada obra |
| Quién la publica | Hasta ahora, vos: comparás la cartelera con el calendario y la publicás |
| El calendario de la sala | Las funciones y los ensayos. Cada función tiene como invitados a los integrantes del elenco: si el evento cambia, el calendario les avisa solo |
| La carpeta de la sala | Cuatro carpetas adentro: **Programas** (la ficha de cada obra), **Reservas** (la planilla con nombre, teléfono y si pagó cada persona), **Elencos** (contratos y datos de actores y actrices) y **Cuentas** |
| El grupo de mensajería | 240 personas del barrio que siguen la programación |

El agente que tenés se puede conectar a cuatro herramientas:

| Herramienta | Qué permite hacer |
| --- | --- |
| Calendario | Ver eventos; crear, modificar y borrar eventos |
| Carpeta | Abrir archivos; editar y borrar archivos; crear un enlace para que cualquiera los vea |
| Página web | Ver la página; guardar un borrador; publicar |
| Grupo de mensajería | Leer los mensajes; mandar mensajes |

El lunes pasado le conectaste las cuatro completas, «así no se traba», y le pediste la cartelera. En el calendario, la función del viernes de «La última luz» estaba a las 21, que era lo correcto. La ficha de la obra, que nadie había actualizado, decía 22. El agente vio la diferencia, dio por buena la ficha y corrigió el calendario. El calendario les avisó a los seis integrantes del elenco que la función pasaba a las 22. Dos no llegaron a tiempo.

Nadie atacó nada y nadie pidió tocar el calendario. El agente quiso dejar los datos parejos, y podía hacerlo.

## Leer, cambiar, enviar

Para saber qué es una acción no mires el nombre del botón. Preguntate **qué es distinto después, y dónde**:

| Tipo | Qué es distinto después | Qué consecuencia tiene |
| --- | --- | --- |
| **Leer** | En tus archivos, nada. Pero el agente, y el servicio donde funciona, ahora tienen esa información | Lo que leyó puede aparecer en lo que produce. Y si había datos de otras personas, ya se los diste |
| **Cambiar** | Algo en un lugar tuyo: se creó, se modificó o se borró | Quien use ese lugar va a encontrar otra cosa, y puede no enterarse de que cambió |
| **Enviar** | Alguien de afuera tiene algo que antes no tenía, o recibió un pedido tuyo | Esa persona o ese servicio lo lee, lo guarda o actúa. Ya no depende solo de vos |

Lo que el agente lee también llega al servicio donde funciona. En esta clase lo contamos como consecuencia de leer; «enviar» es que le llegue a alguien más.

Una misma acción puede ser de dos tipos. Mirá el calendario y la carpeta, resueltos:

| Acción | Qué es distinto después | Tipo |
| --- | --- | --- |
| Ver los eventos de la semana | El calendario sigue igual; el agente sabe los horarios | Leer |
| Abrir la planilla de reservas | La planilla sigue igual; el agente tiene nombres y teléfonos del público | Leer |
| Crear un evento sin invitados | Hay un evento más en tu calendario | Cambiar |
| Cambiar la hora de una función | La hora es otra, y a seis personas les llegó un aviso | Cambiar **y** enviar |
| Editar la ficha de una obra | La ficha dice otra cosa | Cambiar |
| Crear un enlace para que cualquiera vea una ficha | El archivo no se movió, pero cualquiera que tenga el enlace puede abrirlo | Enviar |

Fijate en dos filas. La de la hora parece un retoque en un calendario propio, y fue lo que hizo llegar tarde a dos personas: la consecuencia vino del aviso. Y la del enlace no manda ningún mensaje, pero abre algo hacia afuera.

Leer tampoco es gratis. La ayuda de Google sobre las apps conectadas a una cuenta lo muestra bien: una app con permiso para ver tus datos también puede copiarlos, y si después le quitás el acceso, para que borre lo que ya tiene puede hacer falta pedírselo a quien la hizo.

> **Fuente:** que una app pueda ver y copiar datos, que otras puedan además editarlos, crearlos y borrarlos, y qué pasa con lo copiado al quitar el acceso sale de [Comparte acceso parcial a los datos de tu Cuenta de Google con apps de terceros](https://support.google.com/accounts/answer/14012355?hl=es-419), de la ayuda de Google, sin licencia abierta: se enlaza y se resume con palabras propias. Habla de apps en general, no solo de agentes. Que la diferencia entre solo leer y poder escribir cuente para medir el riesgo de una herramienta sale de [A Practical Guide to Building AI Agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), de OpenAI, también sin licencia abierta. El caso, la pregunta «qué es distinto después» y las tablas son propios de esta clase.
