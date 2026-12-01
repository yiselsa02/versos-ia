# Versos IA

## Descripción

Versos IA es una aplicación de consola desarrollada con Node.js que crea versos literarios a partir de una situación, un mundo y tres sentimientos elegidos por el usuario. Después, convierte el verso generado en un archivo de audio WAV.

El programa utiliza inteligencia artificial para generar el texto y la voz. También guarda los resultados para reutilizarlos en futuras ejecuciones y evitar llamadas innecesarias a las API.

## Requisitos

- Node.js 20.12 o superior.
- npm.
- Una cuenta y clave de API de Groq.
- Una cuenta y token de Cloudflare Workers AI.

## Instalación y configuración

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/yiselsa02/versos-ia.git
   ```

2. Entrar en la carpeta del proyecto:

   ```bash
   cd versos-ia
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Crear el archivo `.env` a partir de `.env.example`:

   En PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Abrir el archivo `.env` y completar las variables con las claves y los datos correspondientes de Groq y Cloudflare.

   No se debe compartir ni subir este archivo a GitHub, porque contiene información privada.

## Ejecución

El programa recibe cinco argumentos: una situación, un mundo y tres sentimientos diferentes.

Ejemplo:

```bash
npm start -- "Una noche especial" "Bosque mágico" amor paz alegría
```

Al ejecutarse, el programa:

1. Crea y guarda la información del mundo en un archivo JSON.
2. Genera un verso o reutiliza uno que ya exista.
3. Genera el audio WAV o reutiliza el archivo existente.

Los resultados se guardan en las carpetas `data/`, `versos/` y `audios/`.

## Servicios utilizados

### Groq

Se utiliza para generar los versos mediante su API de Chat Completions. El modelo configurado es `openai/gpt-oss-20b`.

Documentación: https://console.groq.com/docs/api-reference

### Cloudflare Workers AI - Deepgram Aura-2

Se utiliza para convertir el verso en voz mediante el modelo `@cf/deepgram/aura-2-es`. El audio se solicita en formato WAV y con la voz configurada en el archivo `.env`.

Documentación: https://developers.cloudflare.com/workers-ai/models/aura-2-es/

## Estructura del proyecto

```text
versos-ia/
│
├── src/
│   ├── index.js
│   ├── mundo.js
│   ├── verso.js
│   └── voz.js
│
├── data/
│   └── Archivos JSON de los mundos
│
├── versos/
│   └── Archivos TXT de los versos
│
├── audios/
│   └── Archivos WAV generados
│
├── evidencias/
│   └── Capturas de pantalla del proyecto
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── PROMPT.md
```

## Reutilización de resultados

Cada mundo recibe un identificador basado en sus datos de entrada. Esto permite reconocer cuándo se utilizan nuevamente los mismos argumentos.

Si el archivo del verso o del audio ya existe, el programa lo reutiliza y evita realizar otra petición al servicio correspondiente. De esta manera, se ahorran llamadas y consumo de API.

## Experimento npm

Se realizaron dos pruebas con `npm publish --dry-run`:

- **Con `.gitignore`:** npm excluyó `.env`, `data/`, `versos/` y `audios/`.
- **Sin `.gitignore`:** npm incluyó esos archivos, aumentando el paquete de 110,6 kB a 1,3 MB.

**Conclusión:** `.gitignore` evita incluir archivos privados, como las claves de API, y archivos generados que no necesitan publicarse. Sin esta protección, podríamos exponer información sensible.

