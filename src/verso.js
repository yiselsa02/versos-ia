
import fs from 'node:fs';
import path from 'node:path';

// Genera un verso utilizando el modelo de texto
export async function escribirVerso(mundo) {

    const mensajeSistema = `
Eres un escritor de poesía.

Escribe un solo verso literario de 2 a 4 líneas en ${process.env.VERSO_IDIOMA}.

El verso debe:
- Evocar la situación y el mundo mediante imágenes y metáforas.
- Expresar los tres sentimientos presentes en los datos, preferiblemente de forma sutil.
- Tener un máximo de 180 caracteres en total, contando espacios y saltos de línea.

No escribas título, explicaciones, cuentos, markdown, comillas,
corchetes, emojis ni notas aclaratorias.
Responde únicamente con el verso.
`;

    const respuesta = await fetch(process.env.TEXTO_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.TEXTO_API_KEY}`
        },
        body: JSON.stringify({
            model: process.env.TEXTO_MODELO,
            messages: [
                {
                    role: 'system',
                    content: mensajeSistema
                },
                {
                    role: 'user',
                    content: JSON.stringify(mundo)
                }
            ]
        }),
        signal: AbortSignal.timeout(30000)
    });

    if (!respuesta.ok) {
        throw new Error(`Error al consultar el modelo de texto: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    let verso = datos.choices?.[0]?.message?.content?.trim();

    if (!verso) {
        throw new Error('El modelo de texto no devolvió ningún verso.');
    }

    // Recorta el verso si supera los 200 caracteres
    if (verso.length > 200) {
        const posicionSalto = verso.lastIndexOf('\n', 200);
        // Si hay un salto de línea antes del límite, recorta hasta allí; si no, recorta a 200 caracteres
        if (posicionSalto !== -1) {
            verso = verso.slice(0, posicionSalto);
        } else {
            verso = verso.slice(0, 200);
        }

        console.warn('Advertencia: el verso superaba los 200 caracteres y fue recortado.');
    }

    // Guarda el verso en un archivo de texto
    const carpeta = 'versos';

    fs.mkdirSync(carpeta, { recursive: true });

    const ruta = path.join(
        carpeta,
        `mundo_${mundo.id}.txt`
    );

    fs.writeFileSync(ruta, verso, 'utf-8');

    return verso;
}
