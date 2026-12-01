
import { crearMundo, guardarMundo } from './mundo.js';

const argumentos = process.argv.slice(2);

try {
    console.log('\nPASO 1: Validando los argumentos...');

    console.log('PASO 2: Creando el objeto del mundo...');
    const mundo = crearMundo(argumentos);

    console.log('PASO 3: Guardando el archivo JSON...');
    const ruta = guardarMundo(mundo);

    console.log('\n¡Mundo creado correctamente!');
    console.log(`Archivo guardado en: ${ruta}`);
    console.log('\nDatos del mundo:');
    console.log(JSON.stringify(mundo, null, 2));

} catch (error) {
    console.error(`\nNo se pudo crear el mundo: ${error.message}`);

    console.error('\nEjemplo de uso:');
    console.error(
        'npm start -- "Una noche especial" "Bosque mágico" amor paz alegría'
    );

    process.exitCode = 1;
}
