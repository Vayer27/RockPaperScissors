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

// get user input, case-insensitive
function getHumanChoice() {
    return prompt("Enter 'rock', 'paper' or 'scissors'").toLocaleLowerCase();
}

// choose the round winner
function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        message();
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
    console.log(humanChoice + computerChoice);
}

// win/loose message
function message(win, first, second) {
    if (win) {
        console.log("You Win! " + first + " beats " + second);
        humanScore++;
    } else if (win === false) {
        console.log("You Loose! " + second + " beats " + first);
        computerScore++;
    } else {
        console.log("It's a Tie!");
    }
}

// keep track of the scores
let computerScore = 0;
let humanScore = 0;

// save the choices made
const computerChoice = getComputerChoice();
const humanChoice = getHumanChoice();

// play a round
playRound(humanChoice, computerChoice);