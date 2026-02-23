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

// get user input
function getHumanChoice(){
    return prompt("Enter 'rock', 'paper' or 'scissors'")
}

// keep track of the scores
let humanScore = 0;
let computerScore = 0;

console.log(getComputerChoice());
console.log(getHumanChoice());