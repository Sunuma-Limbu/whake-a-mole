let score = 0;
const scoreDisplay = document.getElementById("score");

const holes = document.getElementsByClassName("hole");
const gameArea = document.getElementById("whack-a-mole");

// Function to show mole in random hole
function showRandomMole() {
  // remove mole from all holes
  for (let i = 0; i < holes.length; i++) {
    holes[i].classList.remove("mole");
  }

  // pick random hole
  const randomHoleIndex = Math.floor(Math.random() * holes.length);

  // add mole
  holes[randomHoleIndex].classList.add("mole");
}

// repeat mole every 300ms
setInterval(showRandomMole, 300);

// click event (whack logic)
gameArea.addEventListener("click", function (clickEvent) {
  if (clickEvent.target.matches(".mole")) {
    clickEvent.target.classList.remove("mole");
    score++;
    scoreDisplay.innerText = score;
  }
});