function getComputerChoice(){
    let computerChoice = Math.floor(3*Math.random());
    if (computerChoice === 1){
        return "Rock";
    } else if (computerChoice === 2) {
        return "Paper";
    } else {
        return "Scissors"
    }
}

//console.log(getGocomputerChoice());

function getHumanChoice(){
return prompt("Type your move!");
}

//console.log(getHumanChoice());



const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playGame(){

    let humanScore = 0;
    let computerScore = 0; 

    function playRound(humanChoice , computerChoice){
        if (humanChoice === "Rock" && computerChoice === "Paper") {
            console.log("You lose! Paper beats Rock");
            computerScore++;
        } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
            console.log("You win! Rock beats Scissors");
            humanScore++;
        } else if (humanChoice === "Paper" && computerChoice === "Rock"){
            console.log("You win! Paper beats Rock");
            humanScore++;
        } else if (humanChoice === "Paper" && computerChoice === "Scissors") {
            console.log("You loose! Scissors beats Paper");
            computerScore++;
        } else if (humanChoice === "Scissors" && computerChoice === "Rock"){
            console.log("You loose! Rock beats Scissors");
            computerScore++;
        }  else if (humanChoice === "Scissors" && computerChoice === "Paper") {
            console.log("You Win! Scissors beats Paper");
            humanScore++;
        } else {
            console.log("Its a TIE!");
        }
    }

    for (let round = 0; round < 5; round++) {
    playRound(humanSelection, computerSelection);
    } 

    return console.log("Human: " + humanScore + "Computer:" + computerScore);
    if (humanScore < computerScore) {
        console.log("You lost the game!");
    } else if (humanScore > computerScore) { 
        console.log("You won the game!");
    } else {
        console.log("Its a TIE!");
    }
}

playGame();



