
import fs from 'node:fs';
import path from 'node:path';

import {
    crearMundo,
    guardarMundo,
    leerMundo
} from './mundo.js';

import { escribirVerso } from './verso.js';
import { generarVoz } from './voz.js';

// Traduce los errores técnicos a mensajes comprensibles
function explicarError(error) {

    const coincidencia = error.message.match(
        /\b(400|401|403|402|429|404|410)\b/
    );

    const estado = coincidencia ? Number(coincidencia[1]) : null;

    if (estado === 401 || estado === 403) {
        return 'La API key no es válida. Revisa tu archivo .env.';
    }

    if (estado === 402 || estado === 429) {
        return 'Superaste el límite gratuito. Espera un momento (revisa el encabezado retry-after si existe).';
    }

    if (estado === 404 || estado === 410) {
        return 'El modelo o la URL no existen. Revisa tu configuración.';
    }

    if (estado === 400) {
        return 'El servicio rechazó la petición. Revisa el modelo, la voz o que el verso no supere los 200 caracteres.';
    }

    if (error.name === 'TypeError') {
        return 'No se pudo conectar. Revisa tu internet o la URL.';
    }

    if (error.name === 'TimeoutError') {
        return 'El servicio tardó demasiado en responder.';
    }

    return 'Ocurrió un error durante el proceso. Revisa la configuración e inténtalo nuevamente.';
}

async function main() {

    const argumentos = process.argv.slice(2);

    try {
        // Carga las variables del archivo .env
        process.loadEnvFile();

        console.log('\nPaso 1: Creando y guardando el mundo...');

        const mundo = crearMundo(argumentos);
        const ruta = guardarMundo(mundo);
        const mundoGuardado = leerMundo(ruta);

        console.log(`Mundo guardado correctamente: ${ruta}`);

        // Rutas de los archivos que se van a utilizar
        const rutaVerso = path.join(
            'versos',
            `mundo_${mundoGuardado.id}.txt`
        );

        const rutaAudio = path.join(
            'audios',
            `mundo_${mundoGuardado.id}.wav`
        );

        console.log('\nPaso 2: Generando o reutilizando el verso...');

        let verso;

        if (fs.existsSync(rutaVerso)) {

            console.log('El verso ya existe. Se reutilizará sin llamar al modelo de texto.');

            verso = fs.readFileSync(rutaVerso, 'utf-8');

        } else {

            verso = await escribirVerso(mundoGuardado);

            console.log('Verso generado y guardado correctamente.');
        }

        console.log('\nPaso 3: Generando o reutilizando el audio...');

        if (fs.existsSync(rutaAudio)) {

            console.log('El audio ya existe. Se reutilizará sin llamar al modelo de voz.');

        } else {

            const bytesAudio = await generarVoz(verso);

            fs.mkdirSync('audios', { recursive: true });

            fs.writeFileSync(rutaAudio, bytesAudio);

            console.log('Audio generado y guardado correctamente.');
        }

        console.log('\n¡Proceso completado correctamente!');
        console.log(`Verso: ${rutaVerso}`);
        console.log(`Audio: ${rutaAudio}`);

    } catch (error) {

        console.error('\nNo se pudo completar el proceso:');
        console.error(explicarError(error));

        console.error('\nEjemplo de uso:');
        console.error(
            'npm start -- "Una noche especial" "Bosque mágico" amor paz alegría'
        );

        process.exitCode = 1;
    }
}

await main();
