
import {
    crearMundo,
    guardarMundo,
    leerMundo
} from './mundo.js';

import { escribirVerso } from './verso.js';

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
        console.log(`\nArchivo guardado en: versos/mundo_${mundoGuardado.id}.txt`);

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
