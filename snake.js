// === MATRIX SNAKE ===

//board
var blockSize = 25;
var rows = 20;
var cols = 20;
var board;
var context;

//snake head
var snakeX = blockSize * 5;
var snakeY = blockSize * 5;

var velocityX = 0;
var velocityY = 0;

var snakeBody = [];

//food
var foodX;
var foodY;

var gameOver = false;

window.onload = function() {
    board = document.getElementById("board");
    board.height = rows * blockSize;
    board.width = cols * blockSize;
    context = board.getContext("2d");

    placeFood();
    document.addEventListener("keyup", changeDirection);
    setInterval(update, 1000/10);
}

function update() {
    if (gameOver) return;

    // === MATRIX BACKGROUND ===
    let gradient = context.createLinearGradient(0, 0, 0, board.height);
    gradient.addColorStop(0, "#000000");
    gradient.addColorStop(1, "#001900");
    context.fillStyle = gradient;
    context.fillRect(0, 0, board.width, board.height);

    // faint grid (Matrix rain vibe)
    context.strokeStyle = "rgba(0,255,65,0.08)";
    for (let i = 0; i < cols; i++) {
        context.beginPath();
        context.moveTo(i * blockSize, 0);
        context.lineTo(i * blockSize, board.height);
        context.stroke();
    }
    for (let j = 0; j < rows; j++) {
        context.beginPath();
        context.moveTo(0, j * blockSize);
        context.lineTo(board.width, j * blockSize);
        context.stroke();
    }

    // === FOOD ===
    context.fillStyle = "#00ff41";
    context.shadowColor = "#00ff41";
    context.shadowBlur = 15;
    context.fillRect(foodX, foodY, blockSize, blockSize);

    // reset shadow for snake
    context.shadowBlur = 0;

    if (snakeX == foodX && snakeY == foodY) {
        snakeBody.push([foodX, foodY]);
        placeFood();
    }

    for (let i = snakeBody.length - 1; i > 0; i--) {
        snakeBody[i] = snakeBody[i - 1];
    }
    if (snakeBody.length) {
        snakeBody[0] = [snakeX, snakeY];
    }

    snakeX += velocityX * blockSize;
    snakeY += velocityY * blockSize;

    // === SNAKE HEAD ===
    context.fillStyle = "#00ff41";
    context.shadowColor = "#00ff41";
    context.shadowBlur = 20;
    context.fillRect(snakeX, snakeY, blockSize, blockSize);

    // === SNAKE BODY ===
    for (let i = 0; i < snakeBody.length; i++) {
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }

    // === GAME OVER ===
    if (
        snakeX < 0 || snakeX >= cols * blockSize ||
        snakeY < 0 || snakeY >= rows * blockSize
    ) {
        gameOver = true;
        alert("GAME OVER — Wake up, Neo.");
    }

    for (let i = 0; i < snakeBody.length; i++) {
        if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) {
            gameOver = true;
            alert("GAME OVER — The Matrix has you.");
        }
    }
}

function changeDirection(e) {
    if (e.code == "ArrowUp" && velocityY != 1) {
        velocityX = 0; velocityY = -1;
    }
    else if (e.code == "ArrowDown" && velocityY != -1) {
        velocityX = 0; velocityY = 1;
    }
    else if (e.code == "ArrowLeft" && velocityX != 1) {
        velocityX = -1; velocityY = 0;
    }
    else if (e.code == "ArrowRight" && velocityX != -1) {
        velocityX = 1; velocityY = 0;
    }
}

function placeFood() {
    foodX = Math.floor(Math.random() * cols) * blockSize;
    foodY = Math.floor(Math.random() * rows) * blockSize;
}
