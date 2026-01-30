let frase = prompt("Escribe una frase para saber cuantas vocales tiene");

 frase = frase.toLowerCase();

let vocales = "aeiou";

let contador = 0;

for(let i= 0; i<frase.length; i++){
    let letra = frase.charAt(i);

    if (vocales.includes(letra)){
        contador ++;
    }
}

console.log(`La frase tiene ${contador} vocales`);
