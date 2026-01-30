/* ===============================
   VARIABLES GLOBALES (MARCADOR)
   =============================== */

let playerScore = 0;
let computerScore = 0;


/* ===============================
   SELECCIÓN DE ELEMENTOS DEL DOM
   =============================== */

// SOLO los botones del juego
const buttons = document.querySelectorAll("#game-buttons button");

const roundResult = document.querySelector("#round-result");
const scoreText = document.querySelector("#score");
const winnerText = document.querySelector("#winner");


/* ===============================
   ELECCIÓN ALEATORIA DE LA MÁQUINA
   =============================== */

function getComputerChoice() {
  const choices = ["piedra", "papel", "tijeras"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}


/* ===============================
   JUGAR UNA RONDA
   =============================== */

function playRound(playerSelection, computerSelection) {

  if (playerSelection === computerSelection) {
    return "Empate";
  }

  if (
    (playerSelection === "piedra" && computerSelection === "tijeras") ||
    (playerSelection === "papel" && computerSelection === "piedra") ||
    (playerSelection === "tijeras" && computerSelection === "papel")
  ) {
    playerScore++;
    return "¡Ganaste la ronda!";
  } else {
    computerScore++;
    return "Perdiste la ronda";
  }
}


/* ===============================
   ACTUALIZAR MARCADOR
   =============================== */

function updateScore() {
  scoreText.textContent =
    `Jugador: ${playerScore} | Máquina: ${computerScore}`;
}


/* ===============================
   COMPROBAR GANADOR FINAL
   =============================== */

function checkWinner() {
  if (playerScore === 5) {
    winnerText.textContent = "🎉 ¡Has ganado la partida!";
    disableButtons();
  }

  if (computerScore === 5) {
    winnerText.textContent = "💻 La máquina ganó la partida";
    disableButtons();
  }
}


/* ===============================
   DESACTIVAR BOTONES
   =============================== */

function disableButtons() {
  buttons.forEach(button => {
    button.disabled = true;
  });
}


/* ===============================
   EVENTOS DE LOS BOTONES
   =============================== */

buttons.forEach(button => {
  button.addEventListener("click", () => {

    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();

    const result = playRound(playerChoice, computerChoice);

    roundResult.className = ""; // limpiamos clases previas
    roundResult.textContent =
    `Tú: ${playerChoice} | Máquina: ${computerChoice} → ${result}`;

    if (result.includes("Ganaste")) {
    roundResult.classList.add("win");
    } else if (result.includes("Perdiste")) {
    roundResult.classList.add("lose");
    } else {
    roundResult.classList.add("draw");
    }

    const li = document.createElement("li");
    li.textContent =
    `Jugador: ${playerChoice} | Máquina: ${computerChoice} → ${result}`;

    historyList.prepend(li); // última ronda arriba

    updateScore();
    checkWinner();
  });
});

const resetButon = document.querySelector("#reset");

function resetGame (){
    playerScore = 0;
    computerScore = 0;

    roundResult.textContent = "Elige una opción para empezar";
    scoreText.textContent = "Jugador: 0 | Máquina: 0";
    winnerText.textContent = "";

    historyList.innerHTML = "";//reiniciamos historial

    buttons.forEach(button => {
        button.disabled = false;
    });

}

resetButon.addEventListener("click", resetGame);

const historyList = document.querySelector("#history-list");