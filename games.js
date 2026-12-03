
// ===================================
// TORQUE TOWER - PHASE 1
// Project Setup and Game Resolution
// ===================================

// Get HTML Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game Resolution
const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;

// Game State
const game = {
    running: true,
    frame: 0,
    fps: 0
};

// Background
function drawBackground() {

    ctx.fillStyle = "#172338";

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    // Grid Lines
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;

    for (let x = 0; x < GAME_WIDTH; x += 50) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_HEIGHT);
        ctx.stroke();
    }

    for (let y = 0; y < GAME_HEIGHT; y += 50) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_WIDTH, y);
        ctx.stroke();
    }
}

// Draw Game Title
function drawTitle() {

    ctx.fillStyle = "#f5bd4f";
    ctx.font = "bold 32px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "TORQUE TOWER",
        GAME_WIDTH / 2,
        100
    );

    ctx.fillStyle = "#c4d0df";
    ctx.font = "18px Arial";

    ctx.fillText(
        "Master the Power of Rotation",
        GAME_WIDTH / 2,
        135
    );
}

// Draw Central Pivot
function drawPivot() {

    const pivotX = GAME_WIDTH / 2;
    const pivotY = 350;

    ctx.beginPath();

    ctx.arc(
        pivotX,
        pivotY,
        12,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#f5bd4f";
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Draw Initial Platform
function drawPlatform() {

    const platformX = 350;
    const platformY = 340;
    const platformWidth = 300;
    const platformHeight = 15;

    ctx.fillStyle = "#4b9be8";

    ctx.fillRect(
        platformX,
        platformY,
        platformWidth,
        platformHeight
    );

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.strokeRect(
        platformX,
        platformY,
        platformWidth,
        platformHeight
    );
}

// Draw HUD
function drawHUD() {

    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    ctx.fillText(
        "LEVEL: 1",
        25,
        35
    );

    ctx.fillText(
        "STATUS: PROJECT SETUP",
        25,
        60
    );
}

// Main Render Function
function render() {

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    drawBackground();
    drawTitle();
    drawPlatform();
    drawPivot();
    drawHUD();

    game.frame++;

    if (game.running) {
        requestAnimationFrame(render);
    }
}

// Start Game
function startGame() {

    console.log("Torque Tower Started!");

    render();
}

// Initialize
startGame();

// ======================================
// TORQUE TOWER - PHASE 2
// GAME INTERFACE AND MAIN MENU
// ======================================

// Screen Elements

const mainMenu = document.getElementById("mainMenu");
const levelScreen = document.getElementById("levelScreen");
const instructionScreen = document.getElementById("instructionScreen");
const gameScreen = document.getElementById("gameScreen");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game Settings

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;

let currentLevel = 1;
let gameStarted = false;

// Hide All Screens

function hideAllScreens() {

    mainMenu.classList.add("hidden");
    levelScreen.classList.add("hidden");
    instructionScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");

}

// Show Main Menu

function showMainMenu() {

    hideAllScreens();

    mainMenu.classList.remove("hidden");

    gameStarted = false;

}

// Start Game

function startGame() {

    currentLevel = 1;

    launchLevel(currentLevel);

}

// Show Level Selection

function showLevelSelection() {

    hideAllScreens();

    levelScreen.classList.remove("hidden");

}

// Select Level

function selectLevel(level) {

    if (level >= 1 && level <= 4) {

        currentLevel = level;

        launchLevel(currentLevel);

    }

}

// Show Instructions

function showInstructions() {

    hideAllScreens();

    instructionScreen.classList.remove("hidden");

}

// Exit Game

function exitGame() {

    const confirmExit = confirm(
        "Do you want to leave Torque Tower?"
    );

    if (confirmExit) {

        showMainMenu();

    }

}

// Launch Selected Level

function launchLevel(level) {

    hideAllScreens();

    gameScreen.classList.remove("hidden");

    document.getElementById("levelTitle").textContent =
        "LEVEL " + level;

    gameStarted = true;

    drawGame();

}

// Draw Background

function drawBackground() {

    ctx.fillStyle = "#172338";

    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.strokeStyle = "rgba(255,255,255,0.06)";

    for (let x = 0; x < GAME_WIDTH; x += 50) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_HEIGHT);
        ctx.stroke();

    }

    for (let y = 0; y < GAME_HEIGHT; y += 50) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_WIDTH, y);
        ctx.stroke();

    }

}

// Draw Platform

function drawPlatform() {

    ctx.fillStyle = "#4b9be8";

    ctx.fillRect(350, 340, 300, 15);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.strokeRect(350, 340, 300, 15);

}

// Draw Pivot

function drawPivot() {

    ctx.beginPath();

    ctx.arc(500, 347, 12, 0, Math.PI * 2);

    ctx.fillStyle = "#f5bd4f";

    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

}

// Draw HUD

function drawHUD() {

    ctx.fillStyle = "#ffffff";
    ctx.font = "18px Arial";
    ctx.textAlign = "left";

    ctx.fillText("LEVEL: " + currentLevel, 25, 35);

    ctx.fillText("STATUS: READY", 25, 65);

}

// Render Game

function drawGame() {

    if (!gameStarted) return;

    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    drawBackground();
    drawPlatform();
    drawPivot();
    drawHUD();

}

// Initialize Game

showMainMenu();

console.log("Torque Tower Phase 2 Loaded Successfully!");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const playerStatus = document.getElementById("playerStatus");

// Canvas settings
const WIDTH = canvas.width;
const HEIGHT = canvas.height;

// Physics settings
const gravity = 1500;
const moveSpeed = 300;
const jumpPower = -600;

// Ground settings
const groundY = 620;

// Player object
const player = {
    x: 150,
    y: groundY - 55,
    width: 38,
    height: 55,
    velocityX: 0,
    velocityY: 0,
    onGround: true,
    color: "#f5c45e"
};

// Keyboard controls
const keys = {};

window.addEventListener("keydown", function(event) {
    keys[event.code] = true;

    if (
        event.code === "Space" ||
        event.code === "ArrowLeft" ||
        event.code === "ArrowRight"
    ) {
        event.preventDefault();
    }

    // Jump
    if (
        event.code === "Space" &&
        player.onGround
    ) {
        player.velocityY = jumpPower;
        player.onGround = false;
    }

    // Reset player
    if (event.code === "KeyR") {
        resetPlayer();
    }
});

window.addEventListener("keyup", function(event) {
    keys[event.code] = false;
});

// Reset player position
function resetPlayer() {
    player.x = 150;
    player.y = groundY - player.height;
    player.velocityX = 0;
    player.velocityY = 0;
    player.onGround = true;
}

// Update player movement
function updatePlayer(deltaTime) {

    // Horizontal movement
    player.velocityX = 0;

    if (keys["KeyA"] || keys["ArrowLeft"]) {
        player.velocityX = -moveSpeed;
    }

    if (keys["KeyD"] || keys["ArrowRight"]) {
        player.velocityX = moveSpeed;
    }

    player.x += player.velocityX * deltaTime;

    // Keep player inside canvas
    player.x = Math.max(
        0,
        Math.min(WIDTH - player.width, player.x)
    );

    // Apply gravity
    player.velocityY += gravity * deltaTime;

    // Vertical movement
    player.y += player.velocityY * deltaTime;

    // Ground collision
    if (
        player.y + player.height >= groundY &&
        player.velocityY >= 0
    ) {
        player.y = groundY - player.height;
        player.velocityY = 0;
        player.onGround = true;
    } else {
        player.onGround = false;
    }

    // Update status
    playerStatus.textContent = player.onGround
        ? "Status: Grounded"
        : "Status: Jumping";
}

// Draw background
function drawBackground() {

    ctx.fillStyle = "#172744";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;

    for (let x = 0; x < WIDTH; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();
    }

    for (let y = 0; y < HEIGHT; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WIDTH, y);
        ctx.stroke();
    }
}

// Draw ground
function drawGround() {

    ctx.fillStyle = "#35445c";
    ctx.fillRect(0, groundY, WIDTH, HEIGHT - groundY);

    ctx.fillStyle = "#d6a844";
    ctx.fillRect(0, groundY, WIDTH, 5);
}

// Draw player
function drawPlayer() {

    // Player body
    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    // Player head
    ctx.fillStyle = "#ffe0a0";

    ctx.beginPath();

    ctx.arc(
        player.x + player.width / 2,
        player.y - 10,
        12,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Eyes
    ctx.fillStyle = "#101b35";

    ctx.fillRect(
        player.x + 10,
        player.y - 13,
        4,
        4
    );

    ctx.fillRect(
        player.x + 24,
        player.y - 13,
        4,
        4
    );
}

// Game loop
let lastTime = 0;

function gameLoop(timestamp) {

    let deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    // Prevent large time jumps
    deltaTime = Math.min(deltaTime, 0.033);

    updatePlayer(deltaTime);

    drawBackground();
    drawGround();
    drawPlayer();

    requestAnimationFrame(gameLoop);
}

// Start game
requestAnimationFrame(gameLoop);
