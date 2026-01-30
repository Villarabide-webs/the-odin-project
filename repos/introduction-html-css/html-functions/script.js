function add7(number){
    return number + 7;
}
console.log("add7(10) =", add7(10));

function multiply(a, b){
    return a * b;
}

console.log("multiply 2 * 3 =", multiply(2, 3));


function capitalize(frase){
    if(!frase) return frase;//Si la frase esta vacia devuelve los mismo

    const primero = frase.charAt(0).toUpperCase();//Declaramos first y ponemos la primera letra en posicion (0) en mayus con uppercase

    const resto = frase.slice(1).toLowerCase();// CON SLICE desde el segundo en adelante (1) oasamo a minus con lowecase

    return primero + resto;
}

console.log('capitalize("abcd") ->', capitalize("abcd")); 
console.log('capitalize("ABCD") ->', capitalize("hola que tal estas 12"));
console.log('capitalize("aBcD") ->', capitalize("aBcD")); 

/* 4) lastLetter: devuelve la última letra de un string
   Explicación: str.length es la longitud (por ejemplo "abc" -> 3).
   La última posición es length - 1 (para "abc" es 2), charAt(...) devuelve el carácter.
*/
function ultimaletra(frase){

    if (!frase) return"";//si esta vacia devolvemos ""

    return frase.charAt(frase.length -1);
    
}

console.log('Ultima letra de (La maia es la mas guapa del mundo)', ultimaletra("La maia es la mas guapa del mundo"))