
import fs from 'node:fs';
import path from 'node:path';

import {
    crearMundo,
    guardarMundo,
    leerMundo
} from './mundo.js';

import { escribirVerso } from './verso.js';
import { generarVoz } from './voz.js';

async function main() {

    const argumentos = process.argv.slice(2);

    try {
        // Carga las variables del archivo .env
        process.loadEnvFile();

        console.log('\nPASO 1: Validando los argumentos...');

        console.log('PASO 2: Creando el objeto del mundo...');
        const mundo = crearMundo(argumentos);

        console.log('PASO 3: Guardando el archivo JSON...');
        const ruta = guardarMundo(mundo);

        console.log('PASO 4: Leyendo nuevamente el archivo JSON...');
        const mundoGuardado = leerMundo(ruta);

        console.log('PASO 5: Solicitando el verso al modelo de texto...');
        const verso = await escribirVerso(mundoGuardado);

        console.log('\n¡Verso generado correctamente!');
        console.log('\n' + verso);

        console.log('\nPASO 6: Leyendo el verso desde el archivo TXT...');

        const rutaVerso = path.join(
            'versos',
            `mundo_${mundoGuardado.id}.txt`
        );

        const versoGuardado = fs.readFileSync(rutaVerso, 'utf-8');

        console.log('PASO 7: Generando el audio con Cloudflare...');
        const bytesAudio = await generarVoz(versoGuardado);

        console.log('PASO 8: Guardando el archivo WAV...');

        const carpetaAudios = 'audios';

        fs.mkdirSync(carpetaAudios, { recursive: true });

        const rutaAudio = path.join(
            carpetaAudios,
            `mundo_${mundoGuardado.id}.wav`
        );

        fs.writeFileSync(rutaAudio, bytesAudio);

        console.log('\n¡Proceso completado correctamente!');
        console.log(`Verso guardado en: ${rutaVerso}`);
        console.log(`Audio guardado en: ${rutaAudio}`);

    } catch (error) {
        console.error(`\nNo se pudo completar el proceso: ${error.message}`);

        console.error('\nEjemplo de uso:');
        console.error(
            'npm start -- "Una noche especial" "Bosque mágico" amor paz alegría'
        );

        process.exitCode = 1;
    }
}

await main();
