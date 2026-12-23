# Cómo armar una clase

Cualquiera puede sumar una clase a este camino, o mejorar una que ya existe, siguiendo estas reglas y proponiéndola por pull request.

La forma de una clase es la misma en todos los caminos de Paths To y está explicada en la [guía de Ciberseguridad](https://github.com/pathsto/ciberseguridad/blob/main/COMO-ARMAR-UNA-CLASE.md): los pasos y su orden, los bloques de lectura con sus chequeos, la decisión antes de leer, el error plantado, la autoevaluación, la entrega, de dónde sale el material, cómo se traduce y qué controla el validador. Leela primero. Acá está solo lo que cambia o se agrega en este camino.

## 1. Dónde va cada cosa

```
camino.json                    # los ocho tramos, en orden
tramos/<id>/
  tramo.json                   # objetivo, las tres preguntas y la lista de clases
  recursos.json                # las fuentes externas, con su licencia
  clases/<NN-nombre-corto>/
    clase.json
    lectura-1.md, lectura-2.md…
    chequeo-1.json…
    practica.md, solucion-practica.md
    error.md, error-solucion.md
    autoevaluacion.json
    entrega.md
  evaluacion/
    casos.md, lista.md         # la evaluación sin ayuda
    validar-proyecto.md        # el prompt y la lista corta para validar el proyecto
```

`validar-proyecto.md` no está declarado en `tramo.json`, así que `npm run traducir` no lo controla: si cambia, hay que actualizar a mano su traducción y la huella.

Este camino no tiene laboratorios ni desafíos con contenedores: las prácticas se hacen en papel, en archivos locales o con el agente que cada persona ya tenga.

## 2. Las dos vías

Cada práctica tiene dos vías que piden **las mismas decisiones** y se evalúan con los mismos criterios:

- **Sin agente.** La clase trae casos preparados: el pedido, lo que un agente entregó y lo que pasó después, ya escrito. Quien estudia decide sobre ese material como si lo tuviera delante. Si la práctica necesita ver la consecuencia de una decisión, la clase trae una simulación: una tabla o una hoja donde cada decisión lleva a un resultado escrito de antemano.
- **Con un agente propio.** Quien tiene acceso a un agente hace la misma práctica con él y anota lo que pidió, lo que obtuvo y cómo lo comprobó.

Reglas:

- La consigna dice qué vía usa cada parte. Ninguna parte exige la vía con agente.
- Lo que se evalúa no depende de qué agente tenga cada uno: la autoevaluación y la entrega preguntan por decisiones y evidencia, no por la calidad de un producto.
- Una salida de un agente que la clase muestra como caso se guarda ya escrita, con la fecha y el contexto en que se obtuvo. Si es un caso armado para la clase, se marca como **caso propio y ficticio**.
- Nada de una clase depende de otra persona. Si una prueba sale mejor con alguien que no conoce el trabajo, la consigna dice también cómo hacerla sin nadie.
- Un resultado obtenido con un agente real y uno de la simulación son evidencias distintas: la entrega dice de cuál se trata.

## 3. Qué se delega en la clase misma

El camino enseña a delegar, pero cada destreza se practica primero a mano. En cada clase:

- La pregunta previa, los chequeos y la autoevaluación son siempre **sin ayuda**.
- La primera vez que se toma una decisión (qué delegar, qué condición de terminado poner, qué permiso dar), se toma sin agente.
- Si una práctica permite asistente, la línea «Ayuda permitida» lo dice, y la autoevaluación final trae una variante sin ayuda que cambia la relación entre las partes.

## 4. Datos y privacidad

- Ninguna práctica pide cargar en un agente datos personales, datos de otras personas ni documentos que no se puedan compartir. Si el trabajo propio de quien estudia los tiene, la consigna pide reemplazarlos por datos inventados antes de usar un agente.
- Nada se practica contra sistemas, cuentas ni datos de otras personas. Los casos de seguridad (por ejemplo, instrucciones escondidas en un documento) se estudian con documentos ficticios y herramientas desactivadas.

## 5. Fuentes

- Las fuentes de cada tramo están en su `recursos.json`. Muchas son documentación de proveedores sin licencia abierta: se enlazan y se resumen con palabras propias, nunca se copian ni se traducen.
- Un estudio se cita con lo que mide y con lo que sus autores dicen que **no** muestra. Por ejemplo, un ensayo con programadores no habla de quien no programa.
- Los nombres de productos son ejemplos. La clase enseña la decisión, no los botones de una herramienta.

## 6. Validar y proponer

```sh
git clone https://github.com/pathsto/app       # al lado de este repo
cd app && npm ci
npm run validar -- ../working-with-agents
npm run traducir -- ../working-with-agents
```

Tiene que terminar en `Contenido válido`. Para mirarla en el sitio: `CAMINOS=../working-with-agents BASES= npm run dev -w site`.

En la descripción del pull request van qué clase es, de dónde sale el material y cómo se verificó cada dato, la salida del validador y las dos preguntas «Para el repaso» para las clases que siguen, como pide la guía común.

## Licencia

Al proponer contenido aceptás publicarlo con la licencia de este repo, [CC BY-SA 4.0](LICENSE).
