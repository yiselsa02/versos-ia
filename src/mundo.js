
import fs from 'node:fs';
import path from 'node:path';
import objectHash from 'object-hash';

// Valida los argumentos recibidos desde la terminal
function validarArgumentos(args) {
    if (args.length !== 5) {
        throw new Error(
            'Debes ingresar exactamente 5 argumentos.'
        );
    }

    for (const argumento of args) {
        if (!argumento.trim()) {
            throw new Error(
                'Ningún argumento puede estar vacío.'
            );
        }
    }

    const sentimientos = args.slice(2);

    const sentimientosUnicos = sentimientos.map(
        sentimiento => sentimiento.trim().toLowerCase()
    );

    if (new Set(sentimientosUnicos).size !== 3) {
        throw new Error(
            'Los tres sentimientos deben ser diferentes.'
        );
    }

    return {
        situacion: args[0].trim(),
        mundo: args[1].trim(),
        sentimientos: sentimientos.map(
            sentimiento => sentimiento.trim()
        )
    };
}

// Crea el objeto que representa el mundo
export function crearMundo(args) {
    const datos = validarArgumentos(args);

    const id = objectHash({
        situacion: datos.situacion,
        mundo: datos.mundo,
        sentimientos: datos.sentimientos
    }).slice(0, 8);

    const mundo = {
        id: id,
        situacion: datos.situacion,
        mundo: datos.mundo,
        sentimientos: datos.sentimientos,
        creadoEn: new Date().toISOString()
    };

    return mundo;
}

// Guarda el objeto en un archivo JSON
export function guardarMundo(mundo) {
    const carpeta = 'data';

    fs.mkdirSync(carpeta, { recursive: true });

    const ruta = path.join(
        carpeta,
        `mundo_${mundo.id}.json`
    );

    fs.writeFileSync(
        ruta,
        JSON.stringify(mundo, null, 2),
        'utf-8'
    );

    return ruta;
}

// Lee un archivo JSON y lo convierte en un objeto
export function leerMundo(ruta) {
    const contenido = fs.readFileSync(ruta, 'utf-8');

    return JSON.parse(contenido);
}
