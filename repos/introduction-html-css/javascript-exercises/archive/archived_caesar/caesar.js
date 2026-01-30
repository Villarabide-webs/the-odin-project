function caesar(str, shift) {
  // Número total de letras del alfabeto
  const alphabetLength = 26;

  // Normalizamos el desplazamiento por si es muy grande o muy pequeño
  shift = shift % alphabetLength;

  // Convertimos la cadena en un array de caracteres para procesar cada uno
  return str.split('').map(char => {

    // ---------- LETRAS MAYÚSCULAS ----------
    // Comprobamos si el carácter está entre 'A' y 'Z'
    if (char >= 'A' && char <= 'Z') {

      // Obtenemos el código Unicode de la letra restando el código de 'A' (65)
      let code = char.charCodeAt(0) - 65;

      // Aplicamos el desplazamiento y usamos módulo para hacer el wrap-around
      let shifted = (code + shift + alphabetLength) % alphabetLength;

      // Convertimos el número de vuelta a letra sumando el código de 'A'
      return String.fromCharCode(shifted + 65);
    }

    // ---------- LETRAS MINÚSCULAS ----------
    // Comprobamos si el carácter está entre 'a' y 'z'
    if (char >= 'a' && char <= 'z') {

      // Obtenemos el código Unicode relativo restando el código de 'a' (97)
      let code = char.charCodeAt(0) - 97;

      // Aplicamos el desplazamiento y hacemos wrap-around
      let shifted = (code + shift + alphabetLength) % alphabetLength;

      // Convertimos el número en la letra correcta sumando 97
      return String.fromCharCode(shifted + 97);
    }

    // ---------- OTROS CARACTERES ----------
    // Si no es una letra (espacios, comas, signos...), se devuelve igual
    return char;

  // Volvemos a unir el array en un string final
  }).join('');
}

// Do not edit below this line
module.exports = caesar;
