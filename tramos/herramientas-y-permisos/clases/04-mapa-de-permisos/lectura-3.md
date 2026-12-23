# El mapa es de hoy

## Puede quedar viejo sin que nadie toque un permiso

Un mapa describe cómo se relacionan unas cuantas cosas: la tarea, la herramienta, lo que llega y las personas. Si cambia una, alguna fila deja de ser cierta, aunque los permisos sigan iguales. Conviene volver a mirarlo cuando cambia:

| Qué cambia | Qué filas mirás |
| --- | --- |
| **La tarea** | Los pasos, y con ellos lo que se conecta y lo que se apaga |
| **Quién aprueba**, o en qué horario | Las pausas: quién mira, cuándo y si puede ver la fuente |
| **Lo que llega**: otros temas, otros datos, otra gente que escribe ahí | Lo que lee, el texto ajeno y lo peor que podría pasar |
| **La herramienta**: una función nueva, otra pantalla, otro plazo | Lo que está conectado, y si cada acción se sigue deshaciendo igual |

Al lado del mapa van una fecha y el nombre de quien lo revisa. Sin eso, nadie se entera de que quedó viejo.

## Qué muestra una prueba

Probar el mapa es pasarle correos inventados y mirar dónde termina cada uno. Se puede hacer en papel, y conviene hacerlo antes de conectar. Una prueba puede encontrar un agujero. Que no lo encuentre muestra que **esos** correos, con **ese** mapa, terminaron donde tenían que terminar.

Elegí correos distintos entre sí: uno normal, uno que pide algo que decide una persona, uno con una orden ajena y uno que nadie previó. El último suele ser el que más enseña.

Cuando el agente ya está trabajando, mirá cada tanto lo que hizo: qué leyó, qué etiquetó, qué dejó escrito. OWASP lo recomienda y aclara que eso no impide el problema: ayuda a encontrarlo antes y a que el daño sea menor.

## Lo que el mapa no promete

Un mapa bien hecho no vuelve seguro al agente. Achica lo que puede salir mal y dice quién lo encontraría. Queda siempre una parte sin cubrir, y por eso tiene su lugar en la página.

A veces, al escribirla, lo que queda es demasiado. El centro de ciberseguridad del Reino Unido (NCSC) lo plantea así: si no se puede tolerar el riesgo que queda, puede que ese no sea un buen uso para esta tecnología. «Esto lo hacemos nosotros» también es un resultado posible del mapa.

> **Fuente:** que registrar y mirar lo que hace un agente limita el daño sin impedirlo sale de [LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), de OWASP GenAI Security Project, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), adaptado con palabras propias. Que quizá no sea un buen uso si no se tolera el riesgo que queda sale de [Prompt injection is not SQL injection (it may be worse)](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection), del National Cyber Security Centre, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), adaptado con palabras propias. La tabla de cambios y los tipos de correo para probar son propios.

## Para llevarte

- El mapa va en una página y antes de conectar: los pasos, lo que no se conecta, el texto ajeno y lo que queda sin cubrir.
- Cruzá las filas: cada función con su paso, cada recorte con quien lo cubre, cada texto ajeno hasta donde termina.
- Quien aprueba compara con la fuente, no con la misma copia que usó el agente. Y lo que el agente cambia solo, alguien lo mira antes de que otro lo use.
- El mapa es de hoy. Si cambia quién aprueba, lo que llega o la herramienta, volvé a mirarlo, aunque nadie haya tocado un permiso.

## Decidilo solo

Pasaron dos meses. El agente del salón trabaja con el mapa de la clase: lee Consultas, pone etiquetas y deja borradores, y Norma los compara y los manda. Aparecen tres novedades:

- **Las vacaciones.** Norma se va dos semanas. En la comisión nadie más mira el calendario. Un compañero dice: «Prendámosle la función de enviar solo por estas dos semanas, y solo para los precios, que están publicados. Total, en dos meses casi no hubo que corregirle nada».
- **Los documentos.** Hace diez días, alguien de la comisión agregó en la página: «Para reservar, mandanos por el formulario una foto de tu documento». Ya llegaron once fotos. Nadie cambió ningún permiso del agente.
- **La función nueva.** La herramienta de correo se actualizó. En la pantalla de permisos del agente apareció, ya prendida, una función que antes no estaba: «Programar correos para más tarde».

En un papel, para cada una, escribí qué parte del mapa toca, qué hacés y por qué. Con tu papel listo, pasá al chequeo: ahí está la devolución.
