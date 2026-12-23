# Trabajar con agentes

**Working with agents: an open, free learning path of [Paths To](https://pathsto.org), in Spanish and English.** · **Un camino de aprendizaje abierto y gratuito de [Paths To](https://pathsto.org), en español y en inglés.**

Este repo guarda el material del camino «Trabajar con agentes»: el plan, los tramos y las clases. El sitio de Paths To lo lee de acá. Para sumarte, mirá [CONTRIBUTING.md](CONTRIBUTING.md).

## De qué se trata

El camino enseña a hacer trabajo real delegando partes en agentes de IA, y a quedarse con lo que no se delega: decidir qué hacer, controlar lo que entregan y hacerse cargo del resultado. Es un método, no una herramienta: los productos y los proveedores que aparecen son ejemplos y se pueden cambiar.

Es para cualquier persona, programe o no. Cada tramo se puede hacer por dos vías equivalentes:

- **Sin agente**, con casos preparados y simulaciones en papel o en archivos locales.
- **Con un agente propio**, si tenés acceso a uno.

Ninguna práctica exige pagar ni crear cuentas.

Las clases están publicadas. Ninguna persona las revisó todavía; si encontrás un error, avisanos.

The classes are published. No one has reviewed them yet; if you find a mistake, let us know.

## Los tramos

Un solo camino, en este orden. Cada tramo pide lo del anterior.

| # | Tramo | Qué podés construir al terminarlo |
|---|---|---|
| 1 | [Elegir qué delegar](tramos/elegir-que-delegar/) | Una ficha de decisión: qué hacés vos, qué delegás y qué no se delega |
| 2 | [Pedir trabajo claro](tramos/pedir-trabajo-claro/) | Un encargo de una página con contexto, ejemplo y condiciones de terminado |
| 3 | [Revisar y verificar](tramos/revisar-y-verificar/) | Una lista de chequeo y la revisión de un resumen ficticio con citas |
| 4 | [Herramientas y permisos](tramos/herramientas-y-permisos/) | Un mapa de permisos y el punto de aprobación para correos simulados |
| 5 | [Resolver con un agente](tramos/resolver-con-un-agente/) | El plan de una tarea con tiempo, condición de parada y revisión |
| 6 | [Medir y mejorar](tramos/medir-y-mejorar/) | Una tabla de tres pruebas con lo esperado y lo observado |
| 7 | [Coordinar sin perder control](tramos/coordinar-sin-perder-control/) | Un proceso con dos roles y decisión final humana, comparado con uno solo |
| 8 | [Trabajo completo y entrega](tramos/trabajo-completo/) | El dossier de un trabajo real elegido por vos |

El orden es una propuesta a probar con personas de perfiles distintos, no un plan validado por estudios.

## Cómo se valida

Cada persona se valida sola: nadie tiene que revisar ni aprobar su trabajo. En la carpeta `evaluacion/` de cada tramo hay dos cosas:

- **Los casos y su lista**, para la evaluación sin ayuda. Un caso nuevo y, otro día, su variante.
- **`validar-proyecto.md`**, para el proyecto. Trae un prompt para validarlo con un agente propio y una lista corta para quien no usa uno.

Este camino no tiene desafíos ni oral. Si algún día suma desafíos, también los valida cada persona: son para practicar y no frenan lo que sigue.

## Qué hay

- `camino.json`: los ocho tramos, en orden, con sus correlativas. Su traducción está en `camino.en.json`.
- `tramos/<id>/`: una carpeta por tramo, con su plan (`tramo.json`), sus fuentes (`recursos.json`), sus clases y su evaluación (`evaluacion/`). Cada plan dice qué conviene saber antes, qué vas a entender y qué podés construir para comprobarlo. Las traducciones van al lado de cada original, por ejemplo `tramo.en.json`.
- `INICIO.md`: la presentación del camino en el sitio.
- [COMO-ARMAR-UNA-CLASE.md](COMO-ARMAR-UNA-CLASE.md): lo propio de este camino para escribir una clase. La forma común está en la [guía de Ciberseguridad](https://github.com/pathsto/ciberseguridad/blob/main/COMO-ARMAR-UNA-CLASE.md).

## Validarlo en tu máquina

Necesitás Git y Node 22.23.4 o más nuevo. La app se clona al lado de este repo:

```sh
git clone https://github.com/pathsto/working-with-agents
git clone https://github.com/pathsto/app
cd app && npm ci
npm run validar -- ../working-with-agents     # tiene que terminar en «Contenido válido»
npm run traducir -- ../working-with-agents    # qué falta traducir o quedó viejo, con la huella a anotar
CAMINOS=../working-with-agents BASES= npm run dev -w site   # el sitio en http://localhost:4321
```

En cada pull request, GitHub Actions lee todos los JSON y controla el plan del camino. Cuando un push a `main` pasa esa validación, el workflow «Avisar al sitio» le pide a Cloudflare que rearme pathsto.org.

## Cómo contribuir · Contributing

Cualquiera puede proponer una clase, una corrección, una traducción o una fuente verificada por pull request. `main` está protegido: todo entra por pull request. Empezá por [CONTRIBUTING.md](CONTRIBUTING.md).

Anyone can propose a class, a fix, a translation or a checked source by pull request. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## Reglas del camino

- Lo que se delega se revisa antes de usarlo. La decisión y la responsabilidad no se delegan.
- Lo primero se hace a mano, sin ayuda. El agente entra cuando ya sabés hacerlo y podés ver sus errores.
- Todo resultado lleva su evidencia.
- El material se arma con fuentes que existen y se citan. Lo que no tiene fuente no va. Los casos inventados para practicar se marcan como ficticios.
- Nada se practica contra sistemas ni datos de otras personas.

## Licencia

El contenido es [CC BY-SA 4.0](LICENSE). Los recursos externos conservan su propia licencia: lo que no tiene licencia abierta solo se enlaza y se resume con palabras propias.
