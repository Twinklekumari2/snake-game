let gameContainer = document.querySelector(".gameSection");
let scoreboard = document.querySelector(".score");

let foodX, foodY;
let headX = 12;
let headY = 12;
let velocityX = 0, velocityY = 0;
let snakeBody = [];
let score = 0;

/* ---------------------- TOAST FUNCTION ---------------------- */
function showToast(message){
    let toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

/* ---------------------- FOOD GENERATION ---------------------- */
function generateFood(){
    foodX = Math.floor(Math.random() * 25) + 1;
    foodY = Math.floor(Math.random() * 25) + 1;

    // Prevent food from spawning on the snake
    for(let i = 0; i < snakeBody.length; i++){
        if(snakeBody[i][0] == foodX && snakeBody[i][1] == foodY){
            generateFood(); 
            return;
        }
    }
}

/* ---------------------- GAME OVER ---------------------- */
function gameOver(){
    velocityX = 0;
    velocityY = 0;
    headX = 12;
    headY = 12;
    snakeBody = [];
    score = 0;
    generateFood();
    showToast("Game Over");
}

/* ---------------------- MAIN GAME LOOP ---------------------- */
function renderGame(){
    let updatedgame = `<div class="food" style="grid-area:${foodY}/${foodX};"></div>`;

    if(headX == foodX && headY == foodY){
        snakeBody.push([foodX, foodY]);
        score += 10;
        generateFood();
    }

    scoreboard.innerHTML = "Score " + score;

    snakeBody.pop();
    headX += velocityX;
    headY += velocityY;

    snakeBody.unshift([headX, headY]);

    // WALL COLLISION
    if(headX == 0 || headX == 26 || headY == 0 || headY == 26){
        gameOver();
    }

    // BODY COLLISION
    for(let i = 1; i < snakeBody.length; i++){
        if(snakeBody[0][0] == snakeBody[i][0] && snakeBody[0][1] == snakeBody[i][1]){
            gameOver();
        }
    }

    // RENDER SNAKE
    for(let i = 0; i < snakeBody.length; i++){
        updatedgame += `<div class="snake" style="grid-area:${snakeBody[i][1]}/${snakeBody[i][0]};"></div>`;
    }

    gameContainer.innerHTML = updatedgame;
}

generateFood();
setInterval(renderGame, 150);

/* ---------------------- KEYBOARD CONTROLS ---------------------- */
document.addEventListener('keydown', function(e){
    let key = e.key;

    if(key === "ArrowDown" && velocityY !== -1){
        velocityX = 0;
        velocityY = 1;
    }
    else if(key === "ArrowUp" && velocityY !== 1){
        velocityX = 0;
        velocityY = -1;
    }
    else if(key === "ArrowLeft" && velocityX !== 1){
        velocityX = -1;
        velocityY = 0;
    }
    else if(key === "ArrowRight" && velocityX !== -1){
        velocityX = 1;
        velocityY = 0;
    }
});

/* ---------------------- SWIPE CONTROLS FOR MOBILE ---------------------- */

let startX, startY, endX, endY;

document.addEventListener("touchstart", function(e){
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

document.addEventListener("touchend", function(e){
    endX = e.changedTouches[0].clientX;
    endY = e.changedTouches[0].clientY;
    handleSwipe();
});

function handleSwipe(){
    let diffX = endX - startX;
    let diffY = endY - startY;

    if(Math.abs(diffX) > Math.abs(diffY)){
        // Horizontal swipe
        if(diffX > 30 && velocityX !== -1){
            velocityX = 1;
            velocityY = 0;
        }
        else if(diffX < -30 && velocityX !== 1){
            velocityX = -1;
            velocityY = 0;
        }
    } else {
        // Vertical swipe
        if(diffY > 30 && velocityY !== -1){
            velocityX = 0;
            velocityY = 1;
        }
        else if(diffY < -30 && velocityY !== 1){
            velocityX = 0;
            velocityY = -1;
        }
    }
}
