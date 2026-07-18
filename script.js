const game = document.getElementById("game");
const bird = document.getElementById("bird");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const restart = document.getElementById("restart");
const flapSound = new Audio("flap.mp3");
const pointSound = new Audio("point.mp3");
const hitSound = new Audio("hit.mp3");

// High Score
let highScore = localStorage.getItem("highScore") || 0;
highScoreText.innerHTML = "High Score: " + highScore;

let birdY = 250;
let velocity = 0;
let gravity = 0.5;
let flap = -6;

let score = 0;
let gameOver = false;

function jump(){

    if(gameOver) return;

    velocity = flap;

    flapSound.currentTime = 0;
    flapSound.play();

}

document.addEventListener("keydown", e => {
    if (e.code === "Space") {
        jump();
    }
});

document.addEventListener("click", jump);
document.addEventListener("touchstart", jump);

function createPipe() {

    let gap = 170;

    let topHeight = Math.floor(Math.random() * 250) + 50;

    let bottomHeight = 600 - topHeight - gap;

    let topPipe = document.createElement("div");
    topPipe.className = "pipe top";
    topPipe.style.height = topHeight + "px";
    topPipe.style.left = "400px";

    let bottomPipe = document.createElement("div");
    bottomPipe.className = "pipe bottom";
    bottomPipe.style.height = bottomHeight + "px";
    bottomPipe.style.left = "400px";

    game.appendChild(topPipe);
    game.appendChild(bottomPipe);

    let passed = false;

    let move = setInterval(() => {

        if (gameOver) {

            clearInterval(move);
            return;

        }

        let x = parseInt(topPipe.style.left);

        x -= 3;

        topPipe.style.left = x + "px";
        bottomPipe.style.left = x + "px";

        if (x < -70) {

            topPipe.remove();
            bottomPipe.remove();
            clearInterval(move);

        }

        // Score
        if (!passed && x < 80) {

            score++;
            scoreText.innerHTML = score;
 
            pointSound.currentTime=0;
            pointSound.play();

            // Save High Score
            if (score > highScore) {

                highScore = score;
                localStorage.setItem("highScore", highScore);
                highScoreText.innerHTML = "High Score: " + highScore;

            }

            passed = true;

        }

        let birdRect = bird.getBoundingClientRect();
        let topRect = topPipe.getBoundingClientRect();
        let bottomRect = bottomPipe.getBoundingClientRect();

        if (
            birdRect.left < topRect.right &&
            birdRect.right > topRect.left &&
            birdRect.top < topRect.bottom
        ) {

            endGame();

        }

        if (
            birdRect.left < bottomRect.right &&
            birdRect.right > bottomRect.left &&
            birdRect.bottom > bottomRect.top
        ) {

            endGame();

        }

    }, 20);

}

setInterval(() => {

    if (!gameOver)
        createPipe();

}, 1800);

function endGame(){

    if(gameOver) return;

    gameOver = true;

    hitSound.currentTime = 0;
    hitSound.play();

    restart.style.display = "block";

}

function update() {

    if (gameOver) return;

    velocity += gravity;

    birdY += velocity;

    bird.style.top = birdY + "px";

    if (birdY < 0) {

        birdY = 0;

    }

    if (birdY > 560) {

        endGame();

    }

    requestAnimationFrame(update);

}

update();