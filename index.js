let score = 0;
const scoreDisplay = document.getElementById("score");

const holes = document.getElementsByClassName("hole");
const gameArea = document.getElementById("whack-a-mole");

function showRandomMole() {
  for (let i = 0; i < holes.length; i++) {
    holes[i].classList.remove("mole");
  }

  const randomHoleIndex = Math.floor(Math.random() * holes.length);

  holes[randomHoleIndex].classList.add("mole");
}

setInterval(showRandomMole, 300);

gameArea.addEventListener("click", function (clickEvent) {
  if (clickEvent.target.matches(".mole")) {
    clickEvent.target.classList.remove("mole");
    score++;
    scoreDisplay.innerText = score;
  }
});