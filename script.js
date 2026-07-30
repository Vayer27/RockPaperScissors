// generate random number from 0 to 2
function randomNumber() {
    return Math.floor(Math.random() * 3);
}

// generate string value depending on randomNumber
function getComputerChoice() {
    switch (randomNumber()) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

// choose the round winner
function playRound(humanChoice) {

    const computerChoice = getComputerChoice();
    // const humanChoice = getHumanChoice();

    if (humanChoice === computerChoice) {
        messageSelection.textContent = "It's a Tie!";
        // playRound(humanChoice, computerChoice);
    } else {
        switch (humanChoice) {
            case "rock":
                if (computerChoice === "paper") {
                    message(false, humanChoice, computerChoice);
                } else {
                    message(true, humanChoice, computerChoice);
                }
                break;
            case "paper":
                if (computerChoice === "scissors") {
                    message(false, humanChoice, computerChoice);
                } else {
                    message(true, humanChoice, computerChoice);
                }
                break;
            case "scissors":
                if (computerChoice === "rock") {
                    message(false, humanChoice, computerChoice);
                } else {
                    message(true, humanChoice, computerChoice);
                }
                break;
        }
    }
}

// win/loose message
function message(win, humanChoice, computerChoice) {
    if (win) {
        messageSelection.textContent = "You Win! " + humanChoice + " beats " + computerChoice;
        humanScore++;
    } else if (win === false) {
        messageSelection.textContent = "You Loose! " + computerChoice + " beats " + humanChoice;
        computerScore++;
    }

    if (computerScore == 5) {
        winnerMessage.textContent = "End of the Game. You Loose!";
    } else if (humanScore == 5) {
        winnerMessage.textContent = "End of the Game. You Win!";
    }
    messageSelection.appendChild(winnerMessage);
}

let computerScore = 0;
let humanScore = 0;

const playSelection = document.querySelector("#play");
const messageSelection = document.querySelector("#message");
const scoreSelection = document.querySelector("#score");

const winnerMessage = document.createElement('div');

playSelection.addEventListener('click', (event) => {
    if (computerScore < 5 && humanScore < 5) {
        playRound(event.target.id);
        scoreSelection.textContent = "Scores: " + humanScore + " you. " + computerScore + " computer.";
    }
}
);