let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#yourScore");
const compScorePara = document.querySelector("#computerScore");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIndx = Math.floor(Math.random() * 3);
    return  options[randIndx];
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    console.log(`computer choice is ${compChoice}`);

    if (userChoice === compChoice) {
        drawGame();

    } else {
      let userWin = true;
      if(userChoice === "rock") {
        //Scissors, paper
        userWin = compChoice === "paper" ? false : true;
      } else if(userChoice === "paper") {
        //scissors, rock
        userWin = compChoice === "scissors" ? false : true;
      } else if(userChoice === "scissors") {
        //rock, paper
        userWin = compChoice === "rock" ? false : true;
      }
    showWinner(userWin, userChoice, compChoice);  
    }     
};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you win!");
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.color = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        console.log("you lose!");
        msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
        msg.style.color = "red";
    }
}

const drawGame = () => {
    console.log("game is draw!")
    msg.innerText = "Game is draw!!";
    msg.style.color = "coral";
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});