# PROMPT.md

## A. ¿Usé IA?

Sí. Utilicé ChatGPT como ayuda para desarrollar el proyecto paso a paso, entender el código y solucionar errores.

## B. Herramientas utilizadas

- ChatGPT para recibir ayuda con el código.
- Groq para generar los versos.
- Cloudflare Workers AI para generar el audio.
- JavaScript y Node.js para desarrollar el proyecto.

## C. Mi primer prompt

Este fue el primer mensaje que le envié a ChatGPT:

```text
necesito hace3r un proyecto completo y funcional conectado a una ia y demas, aqui te pasare el enunciado completo

Para versos-ia: Groq: si. Cloudflare: si. Carpeta: nuevo. Comencemos paso a paso. primero quiero terminar la estructura y que quwede funcional para leuego estudiar los conceptos, y como funciona el codigo detalladamente, ademas, aqui te pasar eel prompt recomendado para que actues mejor, asegura explicarme bien, no saltarte pasos o ignorar las restricciones, vamos a hacerlo paso a paso y bien hecho. Ademas haz que el codigo sea simple, facil de entender, quiero trabajar con cloudfare, y quizas groq y prefiero usar module en vez de common porque se me hace mas facil en lo personal, entonces vamos primero con lo de las IAS, o la estructura? o crear cuenta o buscar lo que se necesita, ademas no olvides esta parte, sera par alo ultimo con mis prompts. emas ya cree el repositorio, pero no lo he contectado, me dices que hacer y cada vez que se tenga que crear un commit o cuantos commits son, igual cuando terminemos una parte y creemos un commit te estare enviado de nuevo el enunciado de la parte especificada siguiente
```

## D. Algunos prompts y cómo me ayudó la IA

**1. Configurar GitHub**

Le pregunté si mi repositorio estaba bien y si estábamos usando la versión correcta.

La IA me indicó qué comandos ejecutar para revisar Node.js, npm y Git. Yo ejecuté esos comandos y compartí los resultados.

**2. Generar los versos**

Le pedí ayuda para conectar el proyecto con Groq.

La IA me explicó cómo organizar el código y conectar el servicio. Copié el código en los archivos y probé que los versos se generaran correctamente.

**3. Generar el audio**

Le pedí ayuda para conectar Cloudflare y convertir los versos en audio.

La IA me ayudó con el código y después probé que se generara el archivo WAV y que pudiera escucharse.

*Los dos últimos puntos son resúmenes de las solicitudes que hice, no copias exactas de mis mensajes.*

## E. ¿Qué cambios hice al código?

No hice cambios directamente al código que me proporcionó la IA. Lo fui copiando en los archivos y probando.

Sin embargo, tomé algunas decisiones:
- Elegí trabajar con Groq y Cloudflare.
- Preferí usar módulos (`import` y `export`) en lugar de CommonJS.
- Pedí que el código fuera sencillo y que trabajáramos paso a paso.

## F. Una línea que al principio no entendía

```js
const bytes = Buffer.from(await respuesta.arrayBuffer());
```

Al principio no entendía para qué servía. Ahora sé que obtiene los datos del audio que devuelve Cloudflare y los convierte en un formato que Node.js puede guardar como archivo.

## G. Un error que tuve y cómo lo solucioné

Durante las pruebas utilicé intencionalmente una API Key incorrecta de Groq para comprobar cómo respondía el programa.

El programa mostró un mensaje indicando que la clave no era válida.

Lo solucioné restaurando la API Key correcta y ejecutando nuevamente el proyecto. Después de eso volvió a funcionar.

## Preguntas de reflexión

**1. ¿Por qué el `id` se calcula sin la fecha? ¿Qué pasaría si la incluyeras?**

Porque así el programa puede reconocer el mismo mundo aunque lo creemos otro día. Si incluyéramos la fecha, el ID cambiaría y no podría reutilizar los archivos anteriores.

**2. ¿Por qué el idioma del verso debe coincidir con el idioma de la voz?**

Porque si los idiomas no coinciden, la voz puede pronunciar algunas palabras de forma extraña. Por eso es mejor usar el mismo idioma para el verso y el audio.

**3. ¿Qué diferencia hay entre la respuesta JSON de texto y los bytes del audio? ¿Qué es base64?**

El JSON contiene información en forma de texto. En cambio, los bytes del audio son los datos que permiten guardar y reproducir el sonido. Base64 es una forma de representar esos datos usando texto.

**4. ¿Qué pasaría si guardáramos el audio usando `utf-8`? ¿Por qué?**

El audio podría dañarse porque no es un texto normal. Por eso debemos guardar sus bytes directamente, sin convertirlos a UTF-8.

**5. ¿Qué pasos consumen la cuota gratuita y cómo podemos evitar repetirlos?**

Generar el verso con Groq y crear el audio con Cloudflare consumen cuota. Podemos evitar repetir esas solicitudes guardando los resultados y reutilizándolos cuando ya existen.

**6. Si utilizaste IA, ¿qué fue lo más difícil de pedir y qué tuviste que corregir?**

Lo más difícil fue explicar bien lo que necesitaba para que el proyecto quedara completo y fácil de entender. Tuve que aclarar varias veces que quería trabajar paso a paso y usar código sencillo. También revisé las respuestas y probé el funcionamiento del programa.