# Leo y Comprendo — versión 1.5.0

Aplicación web progresiva de comprensión lectora literal para grado quinto. Tiene 8 textos ambientados en Popayán y el Cauca, con 5 preguntas literales cada uno. Funciona sin internet después de abrirla una vez.

## Publicar en GitHub Pages

1. En GitHub, crea un repositorio público llamado `leo-y-comprendo`.
2. Sube todos los archivos de esta carpeta a la raíz del repositorio. La carpeta `icons` va completa.
3. Entra a **Settings → Pages**. En *Branch* elige `main` y la carpeta `/ (root)`, y guarda.
4. En uno o dos minutos la aplicación queda en `https://TU-USUARIO.github.io/leo-y-comprendo/`.

## Instalar en el celular

1. Abre el enlace en Chrome con internet.
2. Toca el menú ⋮ y luego **Agregar a pantalla principal** o **Instalar aplicación**.
3. Desde ese momento funciona sin conexión.

## Datos

- El estudiante entra con un código, por ejemplo E07, nunca con su nombre (Ley 1581 de 2012).
- Se registran el tiempo, las lecturas, las respuestas y los usos del audio, y todo se guarda solo en el celular.
- El panel del docente está en **Soy docente**. La primera vez se crea un PIN. Desde el panel se descargan dos archivos CSV que se abren en Excel.

## Actualizar

Si cambias un texto en `content.js`, cambia también el número de versión en `sw.js` (`leo-y-comprendo-v1.0.1`). Así los celulares descargan la versión nueva la próxima vez que tengan internet.

## Audios

Los audios de los textos se generan con las voces neuronales colombianas de Microsoft (es-CO-SalomeNeural, femenina, en los textos impares, y es-CO-GonzaloNeural, masculina, en los pares) mediante la herramienta de código abierto Edge-TTS, a una velocidad 8 % menor que la normal. El script está en `herramientas/generar_audios.py`. Además de los audios, calcula el segundo en que empieza cada oración (`window.TIEMPOS` en `content.js`), que se usa para la lectura sincronizada.

## Ilustraciones

Cada texto tiene una ilustración original de estilo infantil a crayón (`img/textos/Tn.svg`), generada con `herramientas/dibujos.py`. Las ilustraciones muestran el ambiente del texto y evitan a propósito los datos que se preguntan (por ejemplo, la cometa del texto 1 no tiene color y en el texto 2 no se pueden contar los arcos del puente), para que el estudiante responda leyendo y no mirando el dibujo.

## Reto opcional: crucigrama

Al terminar cada texto, el estudiante puede resolver un crucigrama de cinco palabras. Las pistas son preguntas literales cuyas respuestas están en el texto, y se escribe con un teclado propio de la aplicación. El reto se registra aparte (`lyc_retos`) y no cuenta en el puntaje de comprensión ni en las estrellas. Las palabras y pistas están en `herramientas/crucigramas_palabras.json`, y la cuadrícula se calcula con `herramientas/crucigramas.py`.
