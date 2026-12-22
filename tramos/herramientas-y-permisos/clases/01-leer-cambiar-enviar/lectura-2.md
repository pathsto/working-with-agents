# Lo que puede, lo que necesita y lo que le das

## Poder no es tener permiso

Que un agente **pueda** hacer algo quiere decir que la herramienta conectada trae esa función. Que tenga **permiso** quiere decir que vos decidiste que la use en esta tarea. El lunes pasado las dos cosas eran la misma: todo lo que las herramientas traían quedó permitido, sin que nadie lo decidiera.

OWASP, un proyecto abierto de seguridad, llama a este problema **excessive agency**, un margen de acción mayor del que la tarea pide, y señala tres causas posibles: funciones que la tarea no necesita, permisos más amplios de lo necesario y acciones de mucho impacto que nadie confirma. Uno de sus ejemplos es el de una herramienta que se eligió para leer documentos y que además trae la posibilidad de modificarlos y borrarlos. El error puede venir de un modelo que se confundió, sin mala intención de nadie: lo que decide el tamaño del daño es lo que podía hacer.

> **Fuente:** adaptado de [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios: traducción, recorte y palabras propias. Las causas y el ejemplo son del original; el caso de la sala es propio.

## Un permiso dice qué y sobre qué

«Acceso a la carpeta» no es un permiso: es una puerta abierta. Un permiso se escribe con dos partes, **el tipo de acción y sobre qué**: «leer Programas». Con las dos partes se ve enseguida lo que sobra, porque Reservas, Elencos y Cuentas quedan afuera.

Para llegar ahí se llena una tabla con tres preguntas, en este orden:

1. **¿Qué puede hacer?** Todo lo que trae la herramienta, aunque no pienses usarlo.
2. **¿Qué necesita la tarea?** Recorré la tarea paso por paso. Si ningún paso usa la acción, no la necesita. «Por las dudas» no es un paso.
3. **¿Qué le doy?** Lo que necesita, y nada más.

| Herramienta | Qué puede | Qué necesita la cartelera | Qué le doy |
| --- | --- | --- | --- |
| Calendario | Ver, crear, modificar y borrar eventos | Saber el día y la hora de cada función | Leer los eventos de la semana |
| Carpeta | Abrir, editar y borrar todo; crear enlaces | Saber la duración y la edad de cada obra | Leer Programas |
| Grupo | Leer y mandar mensajes | Nada: la cartelera va a la página | No se conecta |
| Página web | Ver, guardar un borrador y publicar | *Lo completás vos* | *Lo completás vos* |

Con esta tabla, el lunes pasado hubiera sido otro. El agente encontraba la diferencia entre el calendario y la ficha y no podía tocar ninguno de los dos. En el peor caso ponía 22 en el borrador, y vos lo veías al compararlo con el calendario, antes de publicar.

Lo mínimo no es siempre «solo leer». Si la tarea es cargar resultados en una planilla, sin permiso para cambiar esa planilla no hay tarea. Lo que se recorta es lo que la tarea no usa.

## Cuando la herramienta no se deja recortar

A veces no hay forma de separar: la conexión da la carpeta entera o nada. Hay cuatro salidas, de la más firme a la más débil:

1. **Apagar la función o elegir otra herramienta** que haga solo lo que hace falta.
2. **Achicar el lugar:** compartirle solo la carpeta Programas, no la que contiene todo.
3. **Darle una copia:** los horarios de la semana en un archivo aparte. Si cambia la copia, el calendario sigue igual.
4. **Hacer vos ese paso.**

Falta la que más se usa: escribir en el prompt «no modifiques el calendario». Sirve, y conviene escribirla, pero **una instrucción no es un permiso**. El agente puede entenderla mal o pasarla por alto, y nada se lo impide. Si la función está apagada, no hay nada que entender. OWASP aconseja lo mismo: que lo que está permitido lo controle el sistema, no el criterio del modelo.

## La fila que falta

Completá en un papel la fila de la página web: qué necesita la tarea y qué le das. La función «publicar» tiene una razón a favor que suena bien: la cartelera termina publicada, así que publicar parece parte de la tarea. Escribí **la razón** por la que se la das o no, usando qué es distinto después. El chequeo que viene la pone a prueba.
