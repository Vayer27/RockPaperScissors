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
function playRound() {

    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();

    if (humanChoice === computerChoice) {
        console.log("It's a Tie!");
        playRound(humanChoice, computerChoice);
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
        console.log("You Win! " + humanChoice + " beats " + computerChoice);
        humanScore++;
    } else if (win === false) {
        console.log("You Loose! " + computerChoice + " beats " + humanChoice);
        computerScore++;
    }
}

let computerScore = 0;
let humanScore = 0;

// play 5 rounds of the game
function playGame() {

    playRound();
    playRound();
    playRound();
    playRound();
    playRound();

    console.log("Scores: " + humanScore + " you. " + computerScore + " computer.")
}

// start the game
playGame();