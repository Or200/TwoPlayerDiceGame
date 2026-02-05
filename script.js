const palyer0 = document.getElementById("palyer0");
const palyer1 = document.getElementById("palyer1");
const palyer0scores = document.getElementById("palyer0score");
const palyer1scores = document.getElementById("palyer1score");
const palyer0Currentscores = document.getElementById("palyer0tempCurrentScore");
const palyer1Currentscores = document.getElementById("palyer1tempCurrentScore");

// const buttons = document.getElementById(".newGame");
const roll = document.querySelector(".rollDice");
const newGame = document.querySelector(".newGame");
const hold = document.querySelector(".hold");

const cubeList = [1, 2, 3, 4, 5, 6];

let scores;
let currentScore;
let activePlayer;
let playing;
let maxScore;

function startGame() {
  maxScore = 30;
  currentScore = 0;
  activePlayer = 0;
  
  palyer0scores.textContent = 0;
  palyer1scores.textContent = 0;
  palyer0Currentscores.textContent = 0;
  palyer1Currentscores.textContent = 0;
   round.innerHTML = `
  <div id="cube2"><img class="imgCube" src="images/1.png" alt="cube"></div>
    <div id="cube1"><img class="imgCube" src="images/1.png" alt="cube"></div>`

}
startGame();

function switchPlayer() {
  document.getElementById(`palyer${activePlayer}tempCurrentScore`).textContent =
    0;
  currentScore = 0;
  if (activePlayer === 0) {
    activePlayer = 1;
  } else {
    activePlayer = 0;
  }
  let paly = `palyer${activePlayer}`

  palyer0.classList.toggle("gamePlay");
  palyer1.classList.toggle("gamePlay");
}

roll.addEventListener("click", () => {
  const cube1 = randomNum(cubeList);
  const cube2 = randomNum(cubeList);
  round.innerHTML = `
  <div id="cube2"><img class="imgCube" src="images/${cube1}.png" alt="cube"></div>
    <div id="cube1"><img class="imgCube" src="images/${cube2}.png" alt="cube"></div>`

  if (cube1 !== cube2) {
    currentScore += cube1 + cube2;
    document.getElementById(
      `palyer${activePlayer}tempCurrentScore`,
    ).textContent = currentScore;
  } else {
    document.getElementById(`palyer${activePlayer}score`).textContent = 0;
    switchPlayer();
  }
});

hold.addEventListener('click', () => {
   let allScore = Number(document.getElementById(`palyer${activePlayer}score`).textContent) + currentScore
   document.getElementById(`palyer${activePlayer}score`).textContent = allScore
    if (document.getElementById(
      `palyer${activePlayer}score`,
    ).textContent >= maxScore) {
        window.alert(`palyer${activePlayer+1} win!!!`)
    } else {
        switchPlayer()
    }
})

newGame.addEventListener("click", startGame);

function randomNum(arr) {
  let randomIdx = Math.floor(Math.random() * arr.length);
  return arr[randomIdx];
}
