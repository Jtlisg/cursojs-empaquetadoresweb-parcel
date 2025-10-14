
<!-- Comandos iniciales -->

mkdir - crear la carpteta
cd - moverse a la carpeta
git init - inicializar la carpteta
npm init -y - inicializar package.json con configuracion rapida sin las preguntas.

<!-- Crear estructura de carpeta -->

carpeta src - donde vive nuestro codigo fuente
    archivo index.js - donde vive la logica
    archivo index.html - donde vive mi estructura
    archivo styles.css - todos los estilos


<!-- Instalar la dependencia Parcel -->

npm install -D parcel
-el parametro -D es dependencia solo de desarrollo solo cuando estamos trabajando en la app no cuando ya la subimos a produccion en el servidor o donde la montemos.


<!-- Modificacion en el package.json con parcel -->

"source": "src/index.html" en vez de "main"........ esa linea cambia