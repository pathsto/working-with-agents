# Contribuir a Trabajar con agentes · Contributing

[English below](#english)

Este repo sigue la [guía general de Paths To](https://github.com/pathsto/.github/blob/main/CONTRIBUTING.md#español): cómo elegir una tarea, trabajar en tu máquina, abrir el pull request y qué reglas sigue el contenido. Acá está lo propio de este camino.

## Las guías

- [COMO-ARMAR-UNA-CLASE.md](COMO-ARMAR-UNA-CLASE.md): lo propio de este camino para escribir una clase (las dos vías, los casos preparados, qué se puede pedir a un agente).
- La forma común de una clase, de dónde sale el material, cómo se traduce y qué controla el validador: [COMO-ARMAR-UNA-CLASE.md de Ciberseguridad](https://github.com/pathsto/ciberseguridad/blob/main/COMO-ARMAR-UNA-CLASE.md).
- [Idiomas](https://github.com/pathsto/app/blob/main/docs/idiomas.md) y [formato](https://github.com/pathsto/app/blob/main/docs/formato.md), en el repo de la app.

## Antes de abrir el pull request

`main` está protegido: todo entra por pull request. Con la app clonada al lado de este repo (ver el [README](README.md#validarlo-en-tu-máquina)):

```sh
cd app
npm run validar -- ../working-with-agents     # tiene que terminar en «Contenido válido»
npm run traducir -- ../working-with-agents    # qué falta traducir, con la huella a anotar
```

## Reglas propias del camino

- Cada práctica se puede hacer completa sin agente, con casos preparados o una simulación, y sin pagar ni crear cuentas.
- Las salidas de un agente que use una clase se guardan ya escritas, con su fecha y su contexto: la clase no depende de que un agente vuelva a responder igual.
- Ninguna práctica pide cargar en un agente datos personales, datos de terceros ni documentos de trabajo que no se puedan compartir.
- Los casos inventados se marcan como ficticios en el mismo lugar donde aparecen.

---

## English

This repository follows the [Paths To contribution guide](https://github.com/pathsto/.github/blob/main/CONTRIBUTING.md#english). The guides are in Spanish, the language the material starts from: [COMO-ARMAR-UNA-CLASE.md](COMO-ARMAR-UNA-CLASE.md) (what is specific to this path) and the [Cybersecurity class guide](https://github.com/pathsto/ciberseguridad/blob/main/COMO-ARMAR-UNA-CLASE.md) (the common form of a class).

`main` is protected: everything goes in by pull request. Before opening one, run `npm run validar -- ../working-with-agents` from the app (cloned next to this repository): it must end with `Contenido válido`.

Every practice can be done in full without an agent and without paying or creating accounts.
