// Seleccionamos el div con id="container" del HTML
const container = document.querySelector("#container");

// Creamos un elemento <p> (todavía NO está en la página)
const p = document.createElement("p");

// Añadimos texto al <p>
p.textContent = "Hey I’m red!";

// Cambiamos el color del texto a rojo
p.style.color = "red";

// Insertamos el <p> dentro de container
container.appendChild(p);

// Creamos un <h3>
const h3 = document.createElement("h3");

// Añadimos el texto
h3.textContent = "I’m a blue h3!";

// Cambiamos el color a azul
h3.style.color = "blue";

// Añadimos el <h3> al container
container.appendChild(h3);

// Creamos un <div>
const div = document.createElement("div");

// Le damos un borde negro
div.style.border = "2px solid black";

// Le damos fondo rosa
div.style.backgroundColor = "pink";

// Creamos un <h1> para meterlo dentro del div
const h1 = document.createElement("h1");

// Texto del <h1>
h1.textContent = "I’m in a div";

// Creamos un <p> para dentro del div
const divP = document.createElement("p");

// Texto del <p>
divP.textContent = "ME TOO!";

// Añadimos el <h1> al div
div.appendChild(h1);

// Añadimos el <p> al div
div.appendChild(divP);

// Finalmente añadimos el div completo al container
container.appendChild(div);

//Seleccionamos boton por su id
const btn = document.querySelector("#btn");



//parametro e es el evento
btn.addEventListener("click", (e) =>{

    //La pagina ejecuta eso al hacer click
    alert("Hello World");
    //Muestra que disparó el evento
    console.log(e.target);
    //cambia el fondo a azul
    e.target.style.backgroundColor = "blue";
})



const containerdiv = document.querySelector("#containerdiv");
const buttons = containerdiv.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    alert(button.id);
  });
});

const containerdiv2 = document.querySelector("#containerdiv2");

// Creamos 3 botones usando un bucle
for (let i = 1; i <= 3; i++) {

  // Creamos el botón
  const btn = document.createElement("button");

  // Texto dinámico según i
  btn.textContent = `Button ${i}`;

  // Evento click para cada botón
  btn.addEventListener("click", () => {

    // Muestra cuál se pulsó
    alert(`You clicked Button ${i}`);
  });

  // Insertamos el botón en el DOM
  container.appendChild(btn);
}