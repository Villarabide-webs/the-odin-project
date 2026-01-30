==============================
🔥 CHULETA GENERAL HTML + GIT
==============================

Este proyecto contiene todos los ejercicios realizados durante las primeras lecciones de HTML y Git del curso The Odin Project.

A continuación se incluye un resumen completo de los comandos aprendidos y los elementos HTML usados.

====================================
📌 COMANDOS ESENCIALES DE TERMINAL
====================================

cd <carpeta>                -> entrar en una carpeta
cd ..                       -> subir un nivel
ls                          -> listar archivos
mkdir <nombre>              -> crear carpeta
open <archivo.html>         -> abrir archivo en navegador (macOS)
code .                      -> abrir carpeta en VS Code

====================================
📌 GIT – COMANDOS IMPORTANTES
====================================

git init                    -> iniciar repositorio Git
git status                  -> ver estado de cambios
git add .                   -> añadir todos los archivos
git add <archivo>           -> añadir archivo concreto
git commit -m "mensaje"     -> crear commit

git branch -M main          -> renombrar rama principal a main

git remote add origin URL   -> conectar repositorio local con GitHub
git remote -v               -> ver repositorios remotos

git push -u origin main     -> subir tu proyecto
git pull --rebase origin main -> actualizar desde GitHub sin romper commits

ssh-add -l                  -> ver claves SSH cargadas
ssh-add ~/.ssh/clave        -> añadir clave SSH al agente

====================================
📌 HTML – BOILERPLATE BÁSICO
====================================

<!DOCTYPE html>                     -> indica que usamos HTML5
<html lang="es">                    -> idioma del documento
<head>
  <meta charset="UTF-8">           -> soporta tildes y caracteres especiales
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Título de la página</title>
</head>
<body>
  ... contenido ...
</body>
</html>

====================================
📌 TEXTO EN HTML
====================================

<p>Texto de párrafo</p>
<h1>Título principal</h1>
<h2>Subtítulo</h2>
<h3>Nivel inferior</h3>

<strong>Texto importante en negrita</strong>
<em>Texto en cursiva con énfasis</em>

<!-- Esto es un comentario HTML -->

====================================
📌 LISTAS EN HTML
====================================

<ul>                       -> lista NO ordenada
  <li>Elemento</li>
</ul>

<ol>                       -> lista ordenada
  <li>Paso 1</li>
</ol>

Listas anidadas:

<ul>
  <li>Frutas
    <ul>
      <li>Manzana</li>
      <li>Pera</li>
    </ul>
  </li>
</ul>

====================================
📌 ENLACES EN HTML
====================================

Enlace básico:
<a href="https://google.com">Google</a>

Enlace nueva pestaña (seguro):
<a href="https://google.com" target="_blank" rel="noreferrer">Google</a>

Enlace relativo dentro del proyecto:
<a href="./pages/about.html">About</a>

====================================
📌 IMÁGENES EN HTML
====================================

<img src="./images/foto.jpg" alt="Descripción de la imagen" width="300" height="300">

Acceder a imágenes desde subcarpetas:
<img src="../images/foto.jpg" alt="Foto desde carpeta padre">

Atributos importantes:
- src → ruta de la imagen
- alt → descripción (accesibilidad)
- width / height → evitar saltos de carga

====================================
📌 ESTRUCTURA DE CARPETAS
====================================

mi-proyecto/
│── index.html
│── listas.html
│── blog.html
│── images/
│     ├── Marian.jpg
│     └── Perros.jpg
└── pages/
      └── about.html

====================================
📌 BUENOS MENSAJES DE COMMIT
====================================

Estructura recomendada:

<asunto en menos de 72 caracteres>

<cuerpo explicando qué cambiaste y por qué>

Ejemplo:

Add alt text to images for accessibility

Screen readers need alt text to describe images.

====================================
📌 FIN DEL DOCUMENTO
====================================