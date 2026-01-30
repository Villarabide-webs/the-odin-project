let answer = parseInt(prompt("Escribe un numero hasta donde quieras hacer FizzBuzz:"));

for(let i = 1; i<= answer; i++){

    if(i % 3 === 0 && i % 5 === 0){
      console.log("FizzBuzz");  
      }else if(i % 3 === 0){
        console.log("Fizz")
      }else if(i % 5 === 0){
        console.log("Buzz")
      }
      else{
        console.log(i)
      }
      
}

    