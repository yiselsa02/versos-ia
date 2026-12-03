// Genera el audio utilizando el servicio de voz
export async function generarVoz(verso) {

    const respuesta = await fetch(process.env.VOZ_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.VOZ_API_KEY}`
        },
        body: JSON.stringify({
            text: verso,
            speaker: process.env.VOZ_NOMBRE,
            encoding: 'linear16',
            container: 'wav'
        }),
        signal: AbortSignal.timeout(60000)
    });

    // Comprueba si la petición fue exitosa
    if (!respuesta.ok) {
        const detalle = await respuesta.text();

        throw new Error(
            `Error al generar el audio: ${respuesta.status}. ${detalle}`
        );
    }

    const tipoContenido = respuesta.headers.get('content-type') || '';

    let bytes;

    // Comprueba si el audio llegó dentro de un JSON
    if (tipoContenido.includes('application/json')) {

        const datos = await respuesta.json();

        if (!datos.audio) {
            throw new Error(
                'La respuesta de Cloudflare no contiene audio.'
            );
        }

        // Convierte el audio en base64 a bytes
        bytes = Buffer.from(datos.audio, 'base64');

    } else {

        // Convierte la respuesta binaria a bytes
        bytes = Buffer.from(await respuesta.arrayBuffer());
    }

    // Comprueba que el audio no esté vacío
    if (bytes.length === 0) {
        throw new Error('El archivo de audio está vacío.');
    }

    // Comprueba que sea un archivo WAV
    if (bytes.toString('ascii', 0, 4) !== 'RIFF') {
        throw new Error(
            'La respuesta recibida no es un archivo WAV válido.'
        );
    }

    return bytes;
}