// Controles del plan del camino que no necesitan la app: camino.json se lee y tiene lo que pide, los ids no se repiten,
// los tramos van en un solo orden (un paso por tramo, del 1 en adelante, y cada uno requiere solo el anterior), y cada
// carpeta de tramos/ es un tramo del camino con su tramo.json del mismo id. El validador completo (esquemas, clases,
// traducciones) es el de la app, pathsto/app: su CI valida el main de este repo, y se corre a mano con
// npm run validar -- ../working-with-agents.
// Uso: node .github/validar-camino.mjs
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const errores = [];
const leer = (ruta) => {
  try {
    return JSON.parse(readFileSync(ruta, "utf8"));
  } catch (e) {
    errores.push(`${ruta}: no se puede leer como JSON (${e.message})`);
    return null;
  }
};

const camino = leer("camino.json");
const tramos = Array.isArray(camino?.tramos) ? camino.tramos : [];
if (camino) {
  for (const campo of ["id", "titulo", "version", "repo", "tramos"]) if (camino[campo] === undefined) errores.push(`camino.json: falta ${campo}`);
  const ids = new Set(tramos.map((t) => t.id));
  if (ids.size !== tramos.length) errores.push("camino.json: hay ids de tramo repetidos");
  tramos.forEach((t, i) => {
    if (!/^[a-z0-9-]+$/.test(t.id ?? "")) errores.push(`camino.json: el id ${JSON.stringify(t.id)} tiene que ir en minúsculas, sin acentos ni espacios`);
    if (t.desde) errores.push(`camino.json: ${t.id} viene de ${t.desde}; este camino no usa tramos comunes`);
    if (t.paso !== i + 1) errores.push(`camino.json: ${t.id} está en el lugar ${i + 1} y dice paso ${t.paso}`);
    if (t.numero !== undefined && t.numero !== i + 1) errores.push(`camino.json: ${t.id} está en el lugar ${i + 1} y dice numero ${t.numero}`);
    const esperado = i === 0 ? [] : [tramos[i - 1].id];
    if (JSON.stringify(t.requiere ?? []) !== JSON.stringify(esperado)) errores.push(`camino.json: ${t.id} tiene que requerir ${esperado.length ? esperado[0] : "nada"} (un solo camino, en orden)`);
  });
  for (const d of existsSync("tramos") ? readdirSync("tramos") : []) {
    if (!statSync(join("tramos", d)).isDirectory()) continue;
    if (!ids.has(d)) errores.push(`existe tramos/${d} pero camino.json no tiene ningún tramo con ese id`);
    const tramo = existsSync(join("tramos", d, "tramo.json")) ? leer(join("tramos", d, "tramo.json")) : (errores.push(`tramos/${d}: falta tramo.json`), null);
    if (tramo && tramo.id !== d) errores.push(`tramos/${d}/tramo.json: el id es ${tramo.id} y su carpeta se llama ${d}`);
  }
}

for (const e of errores) console.error(`error: ${e}`);
if (errores.length) process.exit(1);
console.log(`Plan del camino válido: ${tramos.length} tramos en orden.`);
