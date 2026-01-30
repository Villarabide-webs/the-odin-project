//funcion que crea el contenido menú
export default function loadMenu(){

//contenedor principal
const menu = document.createElement('div');

//titulo
const title = document.createElement('h1');
title.textContent = 'Menú';

const list = document.createElement('ul');

const items = ['Pizza', 'Pasta', 'Ensalada'];

//creamos cada oplato 

items.forEach(item =>{
    const li = document.createElement('li');
    li.textContent('item');
    list.appendChild(li);
});

menu.appendChild(title);
menu.appendChild(list);

return menu;
}