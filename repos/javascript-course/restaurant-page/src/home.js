export default function loadHome(){
    const home = document.createElement('div');

    //Titulo
    const title = document.createElement('h1');
    title.textContent = 'Bienvenido a nuestro restaurante';

    //texto
    const text = document.createElement('p');
    text.textContent = 'Comida casera hecha con cariño';

    //Añadimos todo al contenedor

    home.appendChild(title);
    home.appendChild(text);

    //Devolvemos todo al contenedor 
    return home;
}