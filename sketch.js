let snake;
let food;
let gridSize = 20;
let cols, rows;
let dir;

function setup() {
  createCanvas(500, 500);
  frameRate(10);

  cols = width / gridSize;
  rows = height / gridSize;

  snake = [];
  snake[0] = createVector(floor(cols / 2), floor(rows / 2));
  dir = createVector(1, 0);

  spawnFood();
}

function draw() {
  background(30);

  moveSnake();
  checkSelfCollision();
  drawSnake();
  drawFood();
}

function moveSnake() {
  let head = snake[0].copy();
  head.add(dir);

  // 🌍 ทะลุขอบ (Wrap Around)
  if (head.x < 0) head.x = cols - 1;
  if (head.x >= cols) head.x = 0;
  if (head.y < 0) head.y = rows - 1;
  if (head.y >= rows) head.y = 0;

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    spawnFood(); // กินอาหาร → ยาวขึ้น
  } else {
    snake.pop(); // ไม่กิน → ตัดหาง
  }
}

function drawSnake() {
  fill(0, 255, 0);
  for (let part of snake) {
    rect(part.x * gridSize, part.y * gridSize, gridSize, gridSize);
  }
}

function spawnFood() {
  food = createVector(
    floor(random(cols)),
    floor(random(rows))
  );
}

function drawFood() {
  fill(255, 0, 0);
  rect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function keyPressed() {
  if (keyCode === UP_ARROW && dir.y !== 1) dir = createVector(0, -1);
  if (keyCode === DOWN_ARROW && dir.y !== -1) dir = createVector(0, 1);
  if (keyCode === LEFT_ARROW && dir.x !== 1) dir = createVector(-1, 0);
  if (keyCode === RIGHT_ARROW && dir.x !== -1) dir = createVector(1, 0);
}

function checkSelfCollision() {
  let head = snake[0];
  for (let i = 1; i < snake.length; i++) {
    if (head.equals(snake[i])) {
      gameOver();
    }
  }
}

function gameOver() {
  noLoop();
  alert("Game Over 🐍 ชนตัวเอง!");
}
