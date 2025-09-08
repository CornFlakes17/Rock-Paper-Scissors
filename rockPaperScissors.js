function getComputerChoice(){
    let computerChoice = Math.floor(3*Math.random());
    if (computerChoice === 1){
        return "rock";
    } else if (computerChoice === 2) {
        return "paper";
    } else {
        return "scissors"
    }
}

//console.log(getGocomputerChoice());

function getHumanChoice(){
return prompt("Type your move!");
}

//console.log(getHumanChoice());

function playGame(){

    let humanScore = 0;
    let computerScore = 0; 


    function playRound(humanChoice , computerChoice){

        let newhumanChoice = humanChoice.toLowerCase();

        if (newhumanChoice === "rock" && computerChoice === "paper") {
            console.log("You lose! paper beats rock");
            computerScore++;
        } else if (newhumanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! rock beats scissors");
            humanScore++;
        } else if (newhumanChoice === "paper" && computerChoice === "rock"){
            console.log("You win! paper beats rock");
            humanScore++;
        } else if (newhumanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! scissors beats paper");
            computerScore++;
        } else if (newhumanChoice === "scissors" && computerChoice === "rock"){
            console.log("You lose! rock beats scissors");
            computerScore++;
        }  else if (newhumanChoice === "scissors" && computerChoice === "paper") {
            console.log("You Win! scissors beats paper");
            humanScore++;
        } else {
            console.log("Its a TIE!");
        }
    }

    for (let round = 0; round < 5; round++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();    
        playRound(humanSelection, computerSelection);
    } 

    let message;

    if (humanScore < computerScore) {
        message = " You lost the game!";
    } else if (humanScore > computerScore) { 
        message = " You won the game!";
    } else {
        message = " Its a DRAW!";
    }
    return console.log("Human: " + humanScore + " Computer: " + computerScore + message);
    
}

playGame();



