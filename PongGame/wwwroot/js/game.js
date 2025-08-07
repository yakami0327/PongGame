const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameRunning = false;
let gamePaused = false;
let ballSpeed = 2;

const paddleHeight = 80;
const paddleWidth = 10;
const ballSize = 10;

const leftPaddle = {
    x: 0,
    y: canvas.height / 2 - paddleHeight / 2,
    dy: 0
};

const rightPaddle = {
    x: canvas.width - paddleWidth,
    y: canvas.height / 2 - paddleHeight / 2,
    dy: 0
};

let ball = {
    x: leftPaddle.x + paddleWidth + 5,
    y: Math.random() * (canvas.height - ballSize),
    dx: ballSpeed,
    dy: ballSpeed * (Math.random() > 0.5 ? 1 : -1)
};

function drawPaddle(p) {
    ctx.fillStyle = "white";
    ctx.fillRect(p.x, p.y, paddleWidth, paddleHeight);
}

function drawBall() {
    ctx.fillStyle = "red";
    ctx.fillRect(ball.x, ball.y, ballSize, ballSize);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPaddle(leftPaddle);
    drawPaddle(rightPaddle);
    drawBall();
}

function update() {
    if (!gameRunning || gamePaused) return;

    leftPaddle.y += leftPaddle.dy;
    rightPaddle.y += rightPaddle.dy;

    leftPaddle.y = Math.max(0, Math.min(canvas.height - paddleHeight, leftPaddle.y));
    rightPaddle.y = Math.max(0, Math.min(canvas.height - paddleHeight, rightPaddle.y));

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (ball.y <= 0 || ball.y + ballSize >= canvas.height) {
        ball.dy *= -1;
    }

    if (
        ball.x <= leftPaddle.x + paddleWidth &&
        ball.y + ballSize >= leftPaddle.y &&
        ball.y <= leftPaddle.y + paddleHeight
    ) {
        ball.dx *= -1;
        ball.x = leftPaddle.x + paddleWidth + 1;
    } else if (
        ball.x + ballSize >= rightPaddle.x &&
        ball.y + ballSize >= rightPaddle.y &&
        ball.y <= rightPaddle.y + paddleHeight
    ) {
        ball.dx *= -1;
        ball.x = rightPaddle.x - ballSize - 1;
    }

    if (ball.x < 0) {
        alert("右方勝利！");
        gameRunning = false;
    } else if (ball.x > canvas.width) {
        alert("左方勝利！");
        gameRunning = false;
    }

    draw();
    requestAnimationFrame(update);
}

document.addEventListener("keydown", (e) => {
    if (e.key === "w") leftPaddle.dy = -5;
    if (e.key === "s") leftPaddle.dy = 5;
    if (e.key === "ArrowUp") rightPaddle.dy = -5;
    if (e.key === "ArrowDown") rightPaddle.dy = 5;
});

document.addEventListener("keyup", (e) => {
    if (e.key === "w" || e.key === "s") leftPaddle.dy = 0;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") rightPaddle.dy = 0;
});

function startGame() {
    ball = {
        x: leftPaddle.x + paddleWidth + 5,
        y: Math.random() * (canvas.height - ballSize),
        dx: ballSpeed,
        dy: ballSpeed * (Math.random() > 0.5 ? 1 : -1)
    };
    gameRunning = true;
    gamePaused = false;
    update();
}

function pauseGame() {
    gamePaused = !gamePaused;
}

function changeSpeed() {
    const speedSelect = document.getElementById("speed");
    const selected = parseInt(speedSelect.value);
    ballSpeed = selected;
}