let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const genCompChoice = () =>{
    const options = ["Rock", "Paper", "Scissors"];
    const randInx = Math.floor(Math.random()*3);
    return options[randInx];
};
const drawGame = () =>{
    msg.innerText="Game was draw. Play again";
    msg.style.backgroundColor= "black";
};

const showWinner = (userWin, userChoice, compChoice) =>{
    if (userWin){
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerText=`You win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
    }else{
        compScore++;
        compScorepara.innerText=compScore;
        msg.innerText=`You lost! ${compChoice} beats your ${userChoice}`;
        // msg.remove.backgroundColor="green"
        msg.style.backgroundColor="red";
    }
}
const playGame = (userChoice) =>{
    // console.log("user choice = ", userChoice);
    const compChoice = genCompChoice();
    // console.log("Computer Choice =", compChoice);

    if (userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if (userChoice === "Rock"){
            userWin = compChoice === "Paper" ? false : true 
        }
        else if(userChoice === "Paper"){
            userWin=compChoice === "Scissors" ? false : true
        }else{
            userWin = compChoice === "Rock" ? false : true
        }

        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        // console.log("choice was clicked =",userChoice);
        playGame(userChoice);
    });
});