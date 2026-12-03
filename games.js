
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

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const platformStatus = document.getElementById("platformStatus");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

const gravity = 1500;
const moveSpeed = 300;
const jumpPower = -600;

const groundY = 620;

// Player
const player = {
    x: 150,
    y: groundY - 55,
    width: 38,
    height: 55,
    velocityX: 0,
    velocityY: 0,
    onGround: true,
    color: "#f5c45e",
    previousY: groundY - 55
};

// Platform settings
const initialPlatforms = [
    {
        x: 640,
        y: 450,
        length: 420,
        thickness: 18,
        angle: 0,
        color: "#d6a844",
        selected: true
    },
    {
        x: 1000,
        y: 300,
        length: 250,
        thickness: 18,
        angle: 0.15,
        color: "#36c6c0",
        selected: false
    }
];

let platforms = [];
let selectedPlatform = 0;

function createPlatforms() {
    platforms = initialPlatforms.map(platform => ({
        ...platform,
        angle: platform.angle
    }));

    selectedPlatform = 0;
    updatePlatformStatus();
}

createPlatforms();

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
    if (event.code === "Space" && player.onGround) {
        player.velocityY = jumpPower;
        player.onGround = false;
    }

    // Select platform 1
    if (event.code === "Digit1") {
        selectPlatform(0);
    }

    // Select platform 2
    if (event.code === "Digit2") {
        selectPlatform(1);
    }

    // Rotate counterclockwise
    if (event.code === "KeyQ") {
        rotatePlatform(-0.05);
    }

    // Rotate clockwise
    if (event.code === "KeyE") {
        rotatePlatform(0.05);
    }

    // Reset platforms
    if (event.code === "KeyR") {
        createPlatforms();
        resetPlayer();
    }
});

window.addEventListener("keyup", function(event) {
    keys[event.code] = false;
});

// Select platform
function selectPlatform(index) {
    if (!platforms[index]) return;

    selectedPlatform = index;

    platforms.forEach((platform, i) => {
        platform.selected = i === index;
    });

    updatePlatformStatus();
}

// Update status
function updatePlatformStatus() {
    platformStatus.textContent =
        "Selected: Platform " + (selectedPlatform + 1);
}

// Rotate selected platform
function rotatePlatform(amount) {
    const platform = platforms[selectedPlatform];

    platform.angle += amount;

    // Rotation limit
    platform.angle = Math.max(
        -0.45,
        Math.min(0.45, platform.angle)
    );
}

// Mouse platform selection
canvas.addEventListener("click", function(event) {
    const rect = canvas.getBoundingClientRect();

    const mouseX =
        (event.clientX - rect.left) * WIDTH / rect.width;

    const mouseY =
        (event.clientY - rect.top) * HEIGHT / rect.height;

    platforms.forEach((platform, index) => {
        const dx = mouseX - platform.x;
        const dy = mouseY - platform.y;

        const cos = Math.cos(platform.angle);
        const sin = Math.sin(platform.angle);

        // Convert mouse position to platform-local coordinates
        const localX = dx * cos + dy * sin;
        const localY = -dx * sin + dy * cos;

        if (
            Math.abs(localX) <= platform.length / 2 &&
            Math.abs(localY) <= platform.thickness / 2 + 10
        ) {
            selectPlatform(index);
        }
    });
});

// Reset player
function resetPlayer() {
    player.x = 150;
    player.y = groundY - player.height;
    player.velocityX = 0;
    player.velocityY = 0;
    player.onGround = true;
}

// Find platform surface height at a given x coordinate
function getPlatformSurface(platform, worldX) {
    const dx = worldX - platform.x;

    const halfLength = platform.length / 2;
    const localX = dx * Math.cos(platform.angle);

    if (Math.abs(localX) > halfLength) {
        return null;
    }

    return platform.y +
        (worldX - platform.x) * Math.tan(platform.angle) -
        (platform.thickness / 2) / Math.cos(platform.angle);
}

// Player movement and collision
function updatePlayer(deltaTime) {
    player.previousY = player.y;

    player.velocityX = 0;

    if (keys["KeyA"] || keys["ArrowLeft"]) {
        player.velocityX = -moveSpeed;
    }

    if (keys["KeyD"] || keys["ArrowRight"]) {
        player.velocityX = moveSpeed;
    }

    player.x += player.velocityX * deltaTime;

    player.x = Math.max(
        0,
        Math.min(WIDTH - player.width, player.x)
    );

    // Apply gravity
    player.velocityY += gravity * deltaTime;

    player.y += player.velocityY * deltaTime;

    player.onGround = false;

    const playerCenterX = player.x + player.width / 2;
    const previousBottom = player.previousY + player.height;
    const currentBottom = player.y + player.height;

    // Check platform collision
    for (const platform of platforms) {
        const surfaceY = getPlatformSurface(
            platform,
            playerCenterX
        );

        if (
            surfaceY !== null &&
            player.velocityY >= 0 &&
            previousBottom <= surfaceY + 5 &&
            currentBottom >= surfaceY
        ) {
            player.y = surfaceY - player.height;
            player.velocityY = 0;
            player.onGround = true;
        }
    }

    // Ground collision
    if (player.y + player.height >= groundY) {
        player.y = groundY - player.height;
        player.velocityY = 0;
        player.onGround = true;
    }
}

// Background
function drawBackground() {
    ctx.fillStyle = "#172744";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.strokeStyle = "rgba(255,255,255,0.07)";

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

// Ground
function drawGround() {
    ctx.fillStyle = "#35445c";
    ctx.fillRect(0, groundY, WIDTH, HEIGHT - groundY);

    ctx.fillStyle = "#d6a844";
    ctx.fillRect(0, groundY, WIDTH, 5);
}

// Draw pivot point
function drawPivot(platform) {
    ctx.beginPath();
    ctx.arc(platform.x, platform.y, 10, 0, Math.PI * 2);

    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.strokeStyle = "#d6a844";
    ctx.lineWidth = 3;
    ctx.stroke();
}

// Draw platforms
function drawPlatforms() {
    platforms.forEach((platform, index) => {
        ctx.save();

        ctx.translate(platform.x, platform.y);
        ctx.rotate(platform.angle);

        ctx.fillStyle = platform.selected
            ? "#f5c45e"
            : platform.color;

        ctx.fillRect(
            -platform.length / 2,
            -platform.thickness / 2,
            platform.length,
            platform.thickness
        );

        // Platform edge
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = platform.selected ? 3 : 1;

        ctx.strokeRect(
            -platform.length / 2,
            -platform.thickness / 2,
            platform.length,
            platform.thickness
        );

        ctx.restore();

        drawPivot(platform);

        // Platform label
        ctx.fillStyle = "#ffffff";
        ctx.font = "16px Arial";
        ctx.fillText(
            "Platform " + (index + 1),
            platform.x - 45,
            platform.y - 30
        );
    });
}

// Draw player
function drawPlayer() {
    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    // Head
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

    ctx.fillRect(player.x + 10, player.y - 13, 4, 4);
    ctx.fillRect(player.x + 24, player.y - 13, 4, 4);
}

// Game loop
let lastTime = 0;

function gameLoop(timestamp) {
    let deltaTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    deltaTime = Math.min(deltaTime, 0.033);

    updatePlayer(deltaTime);

    drawBackground();
    drawGround();
    drawPlatforms();
    drawPlayer();

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

// ======================================
// PHASE 5 - TORQUE PHYSICS ENGINE
// ======================================

// Torque Physics Variables
let appliedForce = 0;
let torque = 0;
let angularVelocity = 0;
let angularAcceleration = 0;

let momentOfInertia = 500;
let angularDamping = 0.985;

let torqueDirection = "None";

// Platform Physics
let platformAngle = 0;
let platformPivotX = 400;
let platformPivotY = 350;
let platformLength = 300;

// Force Application Point
let forcePointX = 0;
let forcePointY = 0;

// ======================================
// CALCULATE TORQUE
// ======================================

function calculateTorque(force, pivotX, pivotY, pointX, pointY, directionX, directionY) {

    // Distance from pivot to force point
    let distanceX = pointX - pivotX;
    let distanceY = pointY - pivotY;

    // Torque = r x F (2D cross product)
    let forceX = directionX * force;
    let forceY = directionY * force;

    torque = (distanceX * forceY) - (distanceY * forceX);

    // Determine rotation direction
    if (torque > 0) {
        torqueDirection = "Anticlockwise";
    } else if (torque < 0) {
        torqueDirection = "Clockwise";
    } else {
        torqueDirection = "None";
    }

    return torque;
}

// ======================================
// APPLY FORCE TO PLATFORM
// ======================================

function applyTorqueForce(force, pointX, pointY, directionX, directionY) {

    appliedForce = force;

    forcePointX = pointX;
    forcePointY = pointY;

    calculateTorque(
        force,
        platformPivotX,
        platformPivotY,
        pointX,
        pointY,
        directionX,
        directionY
    );

    // Angular acceleration = Torque / Inertia
    angularAcceleration = torque / momentOfInertia;

    angularVelocity += angularAcceleration;

    // Limit maximum angular velocity
    angularVelocity = Math.max(
        -0.08,
        Math.min(0.08, angularVelocity)
    );
}

// ======================================
// UPDATE PLATFORM ROTATION
// ======================================

function updateTorquePhysics() {

    angularVelocity *= angularDamping;

    platformAngle += angularVelocity;

    // Keep platform rotation within limits
    platformAngle = Math.max(
        -Math.PI / 3,
        Math.min(Math.PI / 3, platformAngle)
    );

    // Stop movement at rotation limits
    if (
        Math.abs(platformAngle) >= Math.PI / 3 &&
        Math.sign(angularVelocity) === Math.sign(platformAngle)
    ) {
        angularVelocity = 0;
    }
}

// ======================================
// DRAW ROTATING PLATFORM
// ======================================

function drawTorquePlatform(ctx) {

    ctx.save();

    ctx.translate(platformPivotX, platformPivotY);
    ctx.rotate(platformAngle);

    // Platform body
    ctx.fillStyle = "#3498db";
    ctx.fillRect(
        -platformLength / 2,
        -10,
        platformLength,
        20
    );

    // Platform border
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.strokeRect(
        -platformLength / 2,
        -10,
        platformLength,
        20
    );

    ctx.restore();

    // Draw pivot
    ctx.beginPath();
    ctx.arc(platformPivotX, platformPivotY, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#f1c40f";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// ======================================
// DISPLAY TORQUE INFORMATION
// ======================================

function drawTorqueHUD(ctx) {

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    ctx.fillText("Force: " + appliedForce.toFixed(2) + " N", 20, 30);

    ctx.fillText("Torque: " + torque.toFixed(2) + " Nm", 20, 55);

    ctx.fillText(
        "Direction: " + torqueDirection,
        20,
        80
    );

    ctx.fillText(
        "Angle: " + (platformAngle * 180 / Math.PI).toFixed(2) + "°",
        20,
        105
    );
}

// ======================================
// PHASE 5 UPDATE FUNCTION
// ======================================

function phase5Update(ctx) {

    updateTorquePhysics();

    drawTorquePlatform(ctx);

    drawTorqueHUD(ctx);
}
phase5Update(ctx);
applyTorqueForce(
    50,
    platformPivotX + 100,
    platformPivotY,
    0,
    -1
);

 // ==========================================
 // PHASE 6 - FORCE APPLICATION CONTROLS
 // ==========================================

// Force Control Variables
let selectedForcePoint = null;
let forceStrength = 50;
let forceDirection = "UP";
let showForceArrow = false;

let mouseX = 0;
let mouseY = 0;

let isForceSelected = false;

// ==========================================
// MOUSE POSITION TRACKING
// ==========================================

canvas.addEventListener("mousemove", function(event) {

    const rect = canvas.getBoundingClientRect();

    mouseX = (event.clientX - rect.left) * canvas.width / rect.width;
    mouseY = (event.clientY - rect.top) * canvas.height / rect.height;

});

// ==========================================
// SELECT FORCE APPLICATION POINT
// ==========================================

canvas.addEventListener("click", function(event) {

    const rect = canvas.getBoundingClientRect();

    const clickX = (event.clientX - rect.left) * canvas.width / rect.width;
    const clickY = (event.clientY - rect.top) * canvas.height / rect.height;

    // Convert click position into platform-local coordinates
    const dx = clickX - platformPivotX;
    const dy = clickY - platformPivotY;

    const cos = Math.cos(platformAngle);
    const sin = Math.sin(platformAngle);

    const localX = dx * cos + dy * sin;
    const localY = -dx * sin + dy * cos;

    // Check whether click is on the platform
    if (
        Math.abs(localX) <= platformLength / 2 &&
        Math.abs(localY) <= 20
    ) {

        selectedForcePoint = {
            x: clickX,
            y: clickY
        };

        isForceSelected = true;
        showForceArrow = true;

        // Apply force based on selected direction
        applySelectedForce();

    }

});

// ==========================================
// APPLY SELECTED FORCE
// ==========================================

function applySelectedForce() {

    if (!selectedForcePoint) return;

    let directionX = 0;
    let directionY = 0;

    switch (forceDirection) {

        case "UP":
            directionY = -1;
            break;

        case "DOWN":
            directionY = 1;
            break;

        case "LEFT":
            directionX = -1;
            break;

        case "RIGHT":
            directionX = 1;
            break;
    }

    // Apply force using Phase 5 physics
    applyTorqueForce(
        forceStrength,
        selectedForcePoint.x,
        selectedForcePoint.y,
        directionX,
        directionY
    );
}

// ==========================================
// CHANGE FORCE STRENGTH
// ==========================================

function changeForceStrength(value) {

    forceStrength = Math.max(
        0,
        Math.min(100, Number(value))
    );

}

// ==========================================
// CHANGE FORCE DIRECTION
// ==========================================

function changeForceDirection(direction) {

    forceDirection = direction;

    // Apply new force at selected point
    if (selectedForcePoint) {
        applySelectedForce();
    }

}

// ==========================================
// DRAW SELECTED FORCE POINT
// ==========================================

function drawForcePoint(ctx) {

    if (!selectedForcePoint || !isForceSelected) return;

    ctx.beginPath();

    ctx.arc(
        selectedForcePoint.x,
        selectedForcePoint.y,
        8,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#ff4757";
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

}

// ==========================================
// DRAW FORCE DIRECTION ARROW
// ==========================================

function drawForceArrow(ctx) {

    if (!showForceArrow || !selectedForcePoint) return;

    let dx = 0;
    let dy = 0;

    switch (forceDirection) {

        case "UP":
            dy = -45;
            break;

        case "DOWN":
            dy = 45;
            break;

        case "LEFT":
            dx = -45;
            break;

        case "RIGHT":
            dx = 45;
            break;
    }

    const startX = selectedForcePoint.x;
    const startY = selectedForcePoint.y;

    const endX = startX + dx;
    const endY = startY + dy;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);

    ctx.strokeStyle = "#2ecc71";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Arrow head
    const angle = Math.atan2(dy, dx);
    const headLength = 12;

    ctx.beginPath();
    ctx.moveTo(endX, endY);

    ctx.lineTo(
        endX - headLength * Math.cos(angle - Math.PI / 6),
        endY - headLength * Math.sin(angle - Math.PI / 6)
    );

    ctx.lineTo(
        endX - headLength * Math.cos(angle + Math.PI / 6),
        endY - headLength * Math.sin(angle + Math.PI / 6)
    );

    ctx.closePath();

    ctx.fillStyle = "#2ecc71";
    ctx.fill();

}

// ==========================================
// FORCE CONTROL HUD
// ==========================================

function drawForceControlHUD(ctx) {

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    ctx.fillText(
        "Force Strength: " + forceStrength + " N",
        20,
        140
    );

    ctx.fillText(
        "Force Direction: " + forceDirection,
        20,
        165
    );

    ctx.fillText(
        "Selected Point: " +
        (isForceSelected ? "Selected" : "Not Selected"),
        20,
        190
    );

}

// ==========================================
// PHASE 6 MAIN UPDATE
// ==========================================

function phase6Update(ctx) {

    drawForcePoint(ctx);

    drawForceArrow(ctx);

    drawForceControlHUD(ctx);

}
phase6Update(ctx);
updateTorquePhysics();

// Draw platform and HUD
drawTorquePlatform(ctx);
drawTorqueHUD(ctx);

// Phase 6 controls
phase6Update(ctx);

 // ==========================================
 // PHASE 7 - COLLISION DETECTION SYSTEM
 // ==========================================

// Player properties
let player = {
    x: 100,
    y: 200,
    width: 30,
    height: 40,
    velocityX: 0,
    velocityY: 0,
    gravity: 0.5,
    jumpPower: -10,
    speed: 4,
    onGround: false,
    isColliding: false,
    isAlive: true
};

// Ground properties
let ground = {
    x: 0,
    y: 550,
    width: 800,
    height: 50
};

// Obstacle collection
let obstacles = [
    {
        x: 550,
        y: 490,
        width: 35,
        height: 60
    },
    {
        x: 680,
        y: 470,
        width: 40,
        height: 80
    }
];

// Collision status
let collisionStatus = "No Collision";

// ==========================================
// RECTANGLE COLLISION DETECTION
// ==========================================

function checkRectangleCollision(a, b) {

    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );

}

// ==========================================
// PLAYER GRAVITY
// ==========================================

function applyPlayerGravity() {

    if (!player.isAlive) return;

    player.velocityY += player.gravity;

    // Maximum falling speed
    player.velocityY = Math.min(
        player.velocityY,
        12
    );

    player.y += player.velocityY;

    player.x += player.velocityX;

    // Friction
    player.velocityX *= 0.85;

}

// ==========================================
// GROUND COLLISION
// ==========================================

function checkGroundCollision() {

    player.onGround = false;

    if (checkRectangleCollision(player, ground)) {

        player.y = ground.y - player.height;

        player.velocityY = 0;

        player.onGround = true;

        collisionStatus = "Ground Collision";
    }

}

// ==========================================
// PLATFORM COLLISION
// ==========================================

function checkPlatformCollision() {

    // Find the player's previous bottom position
    let previousBottom =
        player.y - player.velocityY + player.height;

    // Convert player center to platform local coordinates
    let centerX = player.x + player.width / 2;
    let dx = centerX - platformPivotX;

    let cos = Math.cos(platformAngle);
    let sin = Math.sin(platformAngle);

    let localX = dx * cos;
    let localY = -dx * sin;

    // Approximate top surface of rotating platform
    let platformTopY =
        platformPivotY +
        localX * Math.sin(platformAngle) -
        10 * Math.cos(platformAngle);

    let platformLeftX =
        platformPivotX -
        (platformLength / 2) * Math.cos(platformAngle);

    let platformRightX =
        platformPivotX +
        (platformLength / 2) * Math.cos(platformAngle);

    let playerBottom = player.y + player.height;

    if (
        player.velocityY >= 0 &&
        previousBottom <= platformTopY + 5 &&
        playerBottom >= platformTopY &&
        centerX >= Math.min(platformLeftX, platformRightX) &&
        centerX <= Math.max(platformLeftX, platformRightX)
    ) {

        player.y = platformTopY - player.height;

        player.velocityY = 0;

        player.onGround = true;

        collisionStatus = "Platform Collision";

    }

}

// ==========================================
// OBSTACLE COLLISION
// ==========================================

function checkObstacleCollision() {

    player.isColliding = false;

    for (let obstacle of obstacles) {

        if (checkRectangleCollision(player, obstacle)) {

            player.isColliding = true;

            collisionStatus = "Obstacle Collision";

            // Stop horizontal movement
            player.velocityX = 0;

            // Reset player position
            player.x = 100;
            player.y = 200;

            player.velocityY = 0;

            return;

        }

    }

}

// ==========================================
// SCREEN BOUNDARY COLLISION
// ==========================================

function checkScreenBoundaries() {

    if (player.x < 0) {
        player.x = 0;
        player.velocityX = 0;
    }

    if (player.x + player.width > canvas.width) {

        player.x = canvas.width - player.width;

        player.velocityX = 0;

    }

}

// ==========================================
// PLAYER MOVEMENT CONTROLS
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
        player.velocityX = player.speed;
    }

    if (event.key === "ArrowLeft") {
        player.velocityX = -player.speed;
    }

    if (
        event.code === "Space" &&
        player.onGround &&
        player.isAlive
    ) {

        player.velocityY = player.jumpPower;

        player.onGround = false;

    }

});

// ==========================================
// DRAW PLAYER
// ==========================================

function drawCollisionPlayer(ctx) {

    ctx.fillStyle = player.isColliding
        ? "#ff0000"
        : "#f1c40f";

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.strokeRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

}

// ==========================================
// DRAW GROUND
// ==========================================

function drawCollisionGround(ctx) {

    ctx.fillStyle = "#64748b";

    ctx.fillRect(
        ground.x,
        ground.y,
        ground.width,
        ground.height
    );

}

// ==========================================
// DRAW OBSTACLES
// ==========================================

function drawCollisionObstacles(ctx) {

    ctx.fillStyle = "#e74c3c";

    for (let obstacle of obstacles) {

        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

    }

}

// ==========================================
// COLLISION HUD
// ==========================================

function drawCollisionHUD(ctx) {

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    ctx.fillText(
        "Collision Status: " + collisionStatus,
        20,
        220
    );

    ctx.fillText(
        "Player Grounded: " + (player.onGround ? "Yes" : "No"),
        20,
        245
    );

}

// ==========================================
// PHASE 7 UPDATE FUNCTION
// ==========================================

function phase7Update(ctx) {

    collisionStatus = "No Collision";

    applyPlayerGravity();

    checkGroundCollision();

    checkPlatformCollision();

    checkObstacleCollision();

    checkScreenBoundaries();

    drawCollisionGround(ctx);

    drawCollisionObstacles(ctx);

    drawCollisionPlayer(ctx);

    drawCollisionHUD(ctx);

}
phase7Update(ctx);
function gameLoop() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Phase 5 - Torque physics
    updateTorquePhysics();

    // Phase 4 - Rotating platform
    drawTorquePlatform(ctx);

    // Phase 6 - Force controls
    phase6Update(ctx);

    // Phase 7 - Collision detection
    phase7Update(ctx);

    requestAnimationFrame(gameLoop);
}

 // ==========================================
 // PHASE 8 - HUD AND GAME STATE TRACKING
 // ==========================================

// Game State Variables
let gameHUD = {
    currentLevel: 1,
    totalLevels: 4,

    remainingForce: 500,
    maximumForce: 500,

    timeLimit: 120,
    remainingTime: 120,

    playerStatus: "Playing",
    gameStatus: "Running",

    progress: 0,
    isCompleted: false
};

// ==========================================
// TIMER SYSTEM
// ==========================================

let lastTimerUpdate = 0;

function updateGameTimer(timestamp) {

    if (gameHUD.gameStatus !== "Running") return;

    if (!lastTimerUpdate) {
        lastTimerUpdate = timestamp;
    }

    let deltaTime = (timestamp - lastTimerUpdate) / 1000;

    lastTimerUpdate = timestamp;

    gameHUD.remainingTime -= deltaTime;

    if (gameHUD.remainingTime <= 0) {

        gameHUD.remainingTime = 0;

        gameHUD.gameStatus = "Time Over";

        gameHUD.playerStatus = "Failed";
    }
}

// ==========================================
// FORCE RESOURCE SYSTEM
// ==========================================

function updateForceResources() {

    if (gameHUD.gameStatus !== "Running") return;

    let usedForce = Math.abs(appliedForce);

    gameHUD.remainingForce = Math.max(
        0,
        gameHUD.remainingForce
    );

}

// Consume force when a new force is applied
function consumeForce(amount) {

    if (gameHUD.gameStatus !== "Running") {
        return false;
    }

    amount = Math.abs(Number(amount));

    if (
        !Number.isFinite(amount) ||
        amount <= 0 ||
        amount > gameHUD.remainingForce
    ) {
        return false;
    }

    gameHUD.remainingForce -= amount;

    return true;
}

// ==========================================
// PLAYER STATUS
// ==========================================

function updatePlayerStatus() {

    if (gameHUD.gameStatus === "Time Over") {
        gameHUD.playerStatus = "Failed";
    }

    else if (gameHUD.isCompleted) {
        gameHUD.playerStatus = "Completed";
    }

    else if (typeof player !== "undefined" && player.isAlive) {
        gameHUD.playerStatus = player.onGround
            ? "On Ground"
            : "In Air";
    }

    else {
        gameHUD.playerStatus = "Not Available";
    }
}

// ==========================================
// GAME PROGRESS
// ==========================================

function updateGameProgress(progressValue) {

    gameHUD.progress = Math.max(
        0,
        Math.min(100, Number(progressValue) || 0)
    );

}

// ==========================================
// LEVEL TRACKING
// ==========================================

function setCurrentLevel(level) {

    gameHUD.currentLevel = Math.max(
        1,
        Math.min(gameHUD.totalLevels, level)
    );

}

// ==========================================
// GAME COMPLETION
// ==========================================

function completeCurrentLevel() {

    gameHUD.isCompleted = true;

    gameHUD.gameStatus = "Level Completed";

    gameHUD.playerStatus = "Completed";

    gameHUD.progress = 100;

}

function failCurrentLevel() {

    gameHUD.gameStatus = "Failed";

    gameHUD.playerStatus = "Failed";

}

// ==========================================
// FORMAT TIMER
// ==========================================

function formatGameTime(seconds) {

    let minutes = Math.floor(seconds / 60);

    let remainingSeconds = Math.floor(seconds % 60);

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );

}

// ==========================================
// DRAW HUD PANEL
// ==========================================

function drawGameHUD(ctx) {

    ctx.save();

    // HUD background
    ctx.fillStyle = "rgba(15, 23, 42, 0.92)";

    ctx.fillRect(10, 10, 270, 225);

    ctx.strokeStyle = "#38bdf8";

    ctx.lineWidth = 2;

    ctx.strokeRect(10, 10, 270, 225);

    // HUD heading
    ctx.fillStyle = "#38bdf8";

    ctx.font = "bold 19px Arial";

    ctx.fillText("TORQUE TOWER", 25, 38);

    ctx.fillStyle = "#ffffff";

    ctx.font = "14px Arial";

    // Level
    ctx.fillText(
        "Level: " + gameHUD.currentLevel +
        " / " + gameHUD.totalLevels,
        25, 65
    );

    // Rotation angle
    ctx.fillText(
        "Rotation: " +
        (platformAngle * 180 / Math.PI).toFixed(1) + "°",
        25, 90
    );

    // Applied force
    ctx.fillText(
        "Applied Force: " +
        appliedForce.toFixed(1) + " N",
        25, 115
    );

    // Remaining force
    ctx.fillText(
        "Force Left: " +
        gameHUD.remainingForce.toFixed(1) +
        " N",
        25, 140
    );

    // Timer
    ctx.fillText(
        "Time: " +
        formatGameTime(gameHUD.remainingTime),
        25, 165
    );

    // Player status
    ctx.fillText(
        "Player: " + gameHUD.playerStatus,
        25, 190
    );

    // Game status
    ctx.fillStyle =
        gameHUD.gameStatus === "Running"
            ? "#2ecc71"
            : "#facc15";

    ctx.fillText(
        "Status: " + gameHUD.gameStatus,
        25, 215
    );

    ctx.restore();

}

// ==========================================
// DRAW PROGRESS BAR
// ==========================================

function drawGameProgress(ctx) {

    const x = 310;
    const y = 20;
    const width = 220;
    const height = 18;

    ctx.save();

    ctx.fillStyle = "#334155";

    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = "#22c55e";

    ctx.fillRect(
        x,
        y,
        width * (gameHUD.progress / 100),
        height
    );

    ctx.strokeStyle = "#ffffff";

    ctx.strokeRect(x, y, width, height);

    ctx.fillStyle = "#ffffff";

    ctx.font = "13px Arial";

    ctx.fillText(
        "Progress: " +
        gameHUD.progress.toFixed(0) + "%",
        x,
        y + 38
    );

    ctx.restore();

}

// ==========================================
// PHASE 8 MAIN UPDATE
// ==========================================

function phase8Update(ctx, timestamp) {

    updateGameTimer(timestamp);

    updateForceResources();

    updatePlayerStatus();

    drawGameHUD(ctx);

    drawGameProgress(ctx);

}
phase8Update(ctx, timestamp);
function gameLoop(timestamp) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Phase 5 - Torque Physics
    updateTorquePhysics();

    // Phase 4 - Platform
    drawTorquePlatform(ctx);

    // Phase 6 - Force Controls
    phase6Update(ctx);

    // Phase 7 - Collision Detection
    phase7Update(ctx);

    // Phase 8 - HUD
    phase8Update(ctx, timestamp);

    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
if (!consumeForce(forceStrength)) {
    return;
}

// ==========================================
// PHASE 9 - LEVEL SELECTION SYSTEM
// ==========================================

// Level configuration
const gameLevels = [
    {
        id: 1,
        name: "Level 1",
        difficulty: "Easy",
        description: "Learn basic torque mechanics",
        unlocked: true
    },
    {
        id: 2,
        name: "Level 2",
        difficulty: "Medium",
        description: "Master switches and force resources",
        unlocked: false
    },
    {
        id: 3,
        name: "Level 3",
        difficulty: "Hard",
        description: "Balance multiple rotating platforms",
        unlocked: false
    },
    {
        id: 4,
        name: "Level 4",
        difficulty: "Very Hard",
        description: "Complete the ultimate Torque Tower",
        unlocked: false
    }
];

// ==========================================
// LOAD SAVED PROGRESS
// ==========================================

let levelProgress = {
    unlockedLevel: 1,
    completedLevels: []
};

function loadLevelProgress() {

    try {
        const savedData = localStorage.getItem(
            "torqueTowerProgress"
        );

        if (savedData) {

            const parsedData = JSON.parse(savedData);

            const unlocked = Number(parsedData.unlockedLevel);

            if (
                Number.isInteger(unlocked) &&
                unlocked >= 1 &&
                unlocked <= 4 &&
                Array.isArray(parsedData.completedLevels)
            ) {

                levelProgress.unlockedLevel = unlocked;

                levelProgress.completedLevels =
                    parsedData.completedLevels.filter(level =>
                        Number.isInteger(level) &&
                        level >= 1 &&
                        level <= 4
                    );

            }

        }

    } catch (error) {
        console.error("Unable to load level progress:", error);
    }

    updateUnlockedLevels();
}

// ==========================================
// SAVE LEVEL PROGRESS
// ==========================================

function saveLevelProgress() {

    try {

        localStorage.setItem(
            "torqueTowerProgress",
            JSON.stringify(levelProgress)
        );

    } catch (error) {

        console.error("Unable to save progress:", error);

    }

}

// ==========================================
// UPDATE UNLOCKED LEVELS
// ==========================================

function updateUnlockedLevels() {

    gameLevels.forEach(level => {

        level.unlocked =
            level.id <= levelProgress.unlockedLevel;

    });

}

// ==========================================
// DISPLAY LEVEL SELECTION
// ==========================================

function displayLevelSelection() {

    const container = document.getElementById(
        "levelSelection"
    );

    if (!container) return;

    container.innerHTML = "";

    gameLevels.forEach(level => {

        const completed =
            levelProgress.completedLevels.includes(level.id);

        const button = document.createElement("button");

        button.className = level.unlocked
            ? "level-card unlocked"
            : "level-card locked";

        button.disabled = !level.unlocked;

        button.innerHTML = `
            <h3>${level.name}</h3>
            <p>${level.difficulty}</p>
            <p>${level.description}</p>
            <span>
                ${
                    completed
                    ? "Completed"
                    : level.unlocked
                    ? "Unlocked"
                    : "Locked 🔒"
                }
            </span>
        `;

        if (level.unlocked) {

            button.addEventListener("click", () => {

                selectGameLevel(level.id);

            });

        }

        container.appendChild(button);

    });

}

// ==========================================
// SELECT A LEVEL
// ==========================================

function selectGameLevel(levelID) {

    const selectedLevel = gameLevels.find(
        level => level.id === levelID
    );

    if (!selectedLevel || !selectedLevel.unlocked) {
        return;
    }

    gameHUD.currentLevel = levelID;

    gameHUD.gameStatus = "Running";

    gameHUD.playerStatus = "Playing";

    gameHUD.isCompleted = false;

    gameHUD.progress = 0;

    gameHUD.remainingTime = gameHUD.timeLimit;

    gameHUD.remainingForce = gameHUD.maximumForce;

    lastTimerUpdate = 0;

    // Reset player if Phase 7 exists
    if (typeof player !== "undefined") {

        player.x = 100;
        player.y = 200;

        player.velocityX = 0;
        player.velocityY = 0;

        player.onGround = false;
        player.isAlive = true;

    }

    // Reset platform physics
    platformAngle = 0;
    angularVelocity = 0;
    torque = 0;
    appliedForce = 0;

    selectedForcePoint = null;
    isForceSelected = false;
    showForceArrow = false;

    // Hide level selection
    document.getElementById(
        "levelSelection"
    ).style.display = "none";

    // Show game canvas
    canvas.style.display = "block";

    console.log("Starting Level " + levelID);

}

// ==========================================
// COMPLETE A LEVEL
// ==========================================

function completeSelectedLevel() {

    const currentLevel = gameHUD.currentLevel;

    if (
        levelProgress.completedLevels.includes(currentLevel)
    ) {
        // Keep existing completion record
    } else {

        levelProgress.completedLevels.push(currentLevel);

    }

    // Unlock the next level
    if (currentLevel < 4) {

        levelProgress.unlockedLevel = Math.max(
            levelProgress.unlockedLevel,
            currentLevel + 1
        );

    }

    updateUnlockedLevels();

    saveLevelProgress();

    gameHUD.isCompleted = true;

    gameHUD.gameStatus = "Level Completed";

    gameHUD.playerStatus = "Completed";

    gameHUD.progress = 100;

    // Display updated levels
    displayLevelSelection();

    document.getElementById(
        "levelSelection"
    ).style.display = "block";

    canvas.style.display = "none";

}

// ==========================================
// RETURN TO LEVEL SELECTION
// ==========================================

function returnToLevelSelection() {

    gameHUD.gameStatus = "Paused";

    canvas.style.display = "none";

    document.getElementById(
        "levelSelection"
    ).style.display = "block";

    displayLevelSelection();

}

// ==========================================
// RESET ALL LEVEL PROGRESS
// ==========================================

function resetLevelProgress() {

    const confirmReset = confirm(
        "Are you sure you want to reset all level progress?"
    );

    if (!confirmReset) return;

    levelProgress = {
        unlockedLevel: 1,
        completedLevels: []
    };

    updateUnlockedLevels();

    saveLevelProgress();

    displayLevelSelection();

}

// ==========================================
// INITIALIZE LEVEL SYSTEM
// ==========================================

function initializeLevelSystem() {

    loadLevelProgress();

    displayLevelSelection();

}

// Start level selection after page loads
window.addEventListener(
    "DOMContentLoaded",
    initializeLevelSystem
);
const container = document.getElementById(
    "levelSelection"
);
const container = document.getElementById(
    "levelCards"
);
completeSelectedLevel();

// ==========================================
// PHASE 10 - LEVEL 1 ENVIRONMENT
// ==========================================

// Level 1 Environment Settings

const level1Environment = {

    backgroundColor: "#0f172a",

    towerWidth: 700,
    towerHeight: 500,

    startPlatform: {
        x: 45,
        y: 450,
        width: 160,
        height: 20
    },

    rotatingPlatform: {
        pivotX: 400,
        pivotY: 350,
        length: 300,
        height: 20
    },

    destinationPlatform: {
        x: 600,
        y: 230,
        width: 150,
        height: 20
    },

    ground: {
        x: 0,
        y: 550,
        width: 800,
        height: 50
    }

};

// ==========================================
// INITIALIZE LEVEL 1
// ==========================================

function initializeLevel1() {

    // Set current level
    gameHUD.currentLevel = 1;

    gameHUD.gameStatus = "Running";

    gameHUD.playerStatus = "Playing";

    gameHUD.isCompleted = false;

    gameHUD.progress = 0;

    gameHUD.remainingTime = 120;

    gameHUD.remainingForce = 500;

    lastTimerUpdate = 0;

    // Reset rotating platform
    platformPivotX =
        level1Environment.rotatingPlatform.pivotX;

    platformPivotY =
        level1Environment.rotatingPlatform.pivotY;

    platformLength =
        level1Environment.rotatingPlatform.length;

    platformAngle = 0;

    angularVelocity = 0;

    angularAcceleration = 0;

    torque = 0;

    appliedForce = 0;

    // Reset player
    player.x = 80;
    player.y = 410;

    player.velocityX = 0;
    player.velocityY = 0;

    player.onGround = false;

    player.isAlive = true;

    player.isColliding = false;

    // Reset force controls
    selectedForcePoint = null;

    isForceSelected = false;

    showForceArrow = false;

    console.log("Level 1 Initialized");

}

// ==========================================
// DRAW TOWER BACKGROUND
// ==========================================

function drawLevel1Background(ctx) {

    const gradient = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    gradient.addColorStop(0, "#0f172a");

    gradient.addColorStop(1, "#1e3a8a");

    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Tower walls
    ctx.fillStyle = "#334155";

    ctx.fillRect(20, 80, 15, 470);

    ctx.fillRect(canvas.width - 35, 80, 15, 470);

    // Background decoration
    ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";

    ctx.lineWidth = 1;

    for (let y = 100; y < 500; y += 60) {

        ctx.beginPath();

        ctx.moveTo(35, y);

        ctx.lineTo(canvas.width - 35, y);

        ctx.stroke();

    }

    // Tower title
    ctx.fillStyle = "#38bdf8";

    ctx.font = "bold 22px Arial";

    ctx.fillText(
        "TORQUE TOWER - LEVEL 1",
        290,
        45
    );

}

// ==========================================
// DRAW START PLATFORM
// ==========================================

function drawLevel1StartPlatform(ctx) {

    const p = level1Environment.startPlatform;

    ctx.fillStyle = "#16a34a";

    ctx.fillRect(
        p.x,
        p.y,
        p.width,
        p.height
    );

    ctx.strokeStyle = "#ffffff";

    ctx.lineWidth = 2;

    ctx.strokeRect(
        p.x,
        p.y,
        p.width,
        p.height
    );

    ctx.fillStyle = "#ffffff";

    ctx.font = "12px Arial";

    ctx.fillText(
        "START",
        p.x + 55,
        p.y - 10
    );

}

// ==========================================
// DRAW DESTINATION PLATFORM
// ==========================================

function drawLevel1Destination(ctx) {

    const p = level1Environment.destinationPlatform;

    ctx.fillStyle = "#eab308";

    ctx.fillRect(
        p.x,
        p.y,
        p.width,
        p.height
    );

    ctx.strokeStyle = "#ffffff";

    ctx.lineWidth = 2;

    ctx.strokeRect(
        p.x,
        p.y,
        p.width,
        p.height
    );

    ctx.fillStyle = "#ffffff";

    ctx.font = "12px Arial";

    ctx.fillText(
        "FINISH",
        p.x + 50,
        p.y - 10
    );

}

// ==========================================
// DRAW FIXED PIVOT
// ==========================================

function drawLevel1Pivot(ctx) {

    ctx.beginPath();

    ctx.arc(
        platformPivotX,
        platformPivotY,
        12,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#facc15";

    ctx.fill();

    ctx.strokeStyle = "#ffffff";

    ctx.lineWidth = 3;

    ctx.stroke();

    // Pivot label
    ctx.fillStyle = "#ffffff";

    ctx.font = "13px Arial";

    ctx.fillText(
        "FIXED PIVOT",
        platformPivotX - 42,
        platformPivotY + 30
    );

}

// ==========================================
// DRAW LEVEL 1 GROUND
// ==========================================

function drawLevel1Ground(ctx) {

    const g = level1Environment.ground;

    ctx.fillStyle = "#475569";

    ctx.fillRect(
        g.x,
        g.y,
        g.width,
        g.height
    );

    ctx.fillStyle = "#94a3b8";

    ctx.fillRect(
        g.x,
        g.y,
        g.width,
        5
    );

}

// ==========================================
// DRAW LEVEL 1 ENVIRONMENT
// ==========================================

function drawLevel1Environment(ctx) {

    drawLevel1Background(ctx);

    drawLevel1Ground(ctx);

    drawLevel1StartPlatform(ctx);

    drawLevel1Destination(ctx);

    // Draw rotating platform using Phase 5
    drawTorquePlatform(ctx);

    drawLevel1Pivot(ctx);

}

// ==========================================
// CHECK LEVEL 1 DESTINATION
// ==========================================

function checkLevel1Destination() {

    const destination =
        level1Environment.destinationPlatform;

    if (
        player.x + player.width > destination.x &&
        player.x < destination.x + destination.width &&
        player.y + player.height >= destination.y &&
        player.y + player.height <= destination.y + 15 &&
        player.velocityY >= 0
    ) {

        player.y = destination.y - player.height;

        player.velocityY = 0;

        player.onGround = true;

        updateGameProgress(100);

        return true;

    }

    return false;

}

// ==========================================
// LEVEL 1 MAIN UPDATE
// ==========================================

function level1Update(ctx) {

    drawLevel1Environment(ctx);

    // Draw player and collision elements
    drawCollisionPlayer(ctx);

    // Check destination
    if (
        !gameHUD.isCompleted &&
        checkLevel1Destination()
    ) {

        completeSelectedLevel();

        console.log("LEVEL 1 COMPLETED!");

    }

}
if (levelID === 1) {
    initializeLevel1();
}
function gameLoop(timestamp) {

    if (gameHUD.gameStatus !== "Running") {
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameHUD.currentLevel === 1) {

        // Phase 10 - Level 1 Environment
        drawLevel1Environment(ctx);

        // Phase 7 - Player Physics
        applyPlayerGravity();

        checkGroundCollision();

        checkPlatformCollision();

        checkObstacleCollision();

        checkScreenBoundaries();

        // Draw player
        drawCollisionPlayer(ctx);

        // Phase 6 - Force Controls
        phase6Update(ctx);

        // Check finish
        if (checkLevel1Destination()) {
            completeSelectedLevel();
            return;
        }

        // Phase 8 - HUD
        phase8Update(ctx, timestamp);

    }

    requestAnimationFrame(gameLoop);
}

// ==========================================
// PHASE 11 - LEVEL 1 TORQUE TUTORIAL
// ==========================================

let tutorialStep = 0;

let tutorialCompleted = false;

const torqueTutorial = [

    {
        title: "Welcome to Torque Tower!",
        message: "Learn how force rotates a platform around a fixed pivot.",
        instruction: "Click Next to begin."
    },

    {
        title: "Understanding the Pivot",
        message: "The pivot is the fixed point around which the platform rotates.",
        instruction: "Look at the yellow point in the center."
    },

    {
        title: "Applying Force",
        message: "Force is a push or pull applied to an object.",
        instruction: "Select a point on the platform and choose a force direction."
    },

    {
        title: "Distance from Pivot",
        message: "The farther the force is applied from the pivot, the greater the torque for the same perpendicular force.",
        instruction: "Try applying force near and far from the pivot."
    },

    {
        title: "Clockwise Rotation",
        message: "A downward force on the right side of the pivot produces clockwise rotation.",
        instruction: "Select the RIGHT side and apply DOWN force."
    },

    {
        title: "Anticlockwise Rotation",
        message: "An upward force on the right side of the pivot produces anticlockwise rotation.",
        instruction: "Select the RIGHT side and apply UP force."
    },

    {
        title: "Tutorial Completed!",
        message: "You have learned the basic principles of torque.",
        instruction: "Continue to Level 1 challenges."
    }

];

// ==========================================
// START TUTORIAL
// ==========================================

function startTorqueTutorial() {

    tutorialStep = 0;

    tutorialCompleted = false;

    document.getElementById(
        "torqueTutorial"
    ).style.display = "block";

    updateTutorialContent();

}

// ==========================================
// UPDATE TUTORIAL CONTENT
// ==========================================

function updateTutorialContent() {

    const step = torqueTutorial[tutorialStep];

    document.getElementById("tutorialTitle").textContent =
        step.title;

    document.getElementById("tutorialMessage").textContent =
        step.message;

    document.getElementById("tutorialInstruction").textContent =
        step.instruction;

    document.getElementById("tutorialStep").textContent =
        "Step " + (tutorialStep + 1) +
        " / " + torqueTutorial.length;

    document.getElementById("previousTutorial").disabled =
        tutorialStep === 0;

    document.getElementById("nextTutorial").textContent =
        tutorialStep === torqueTutorial.length - 1
        ? "Complete Tutorial"
        : "Next";

}

// ==========================================
// NEXT TUTORIAL STEP
// ==========================================

function nextTutorialStep() {

    if (tutorialStep < torqueTutorial.length - 1) {

        tutorialStep++;

        updateTutorialContent();

    } else {

        finishTorqueTutorial();

    }

}

// ==========================================
// PREVIOUS TUTORIAL STEP
// ==========================================

function previousTutorialStep() {

    if (tutorialStep > 0) {

        tutorialStep--;

        updateTutorialContent();

    }

}

// ==========================================
// FINISH TUTORIAL
// ==========================================

function finishTorqueTutorial() {

    tutorialCompleted = true;

    document.getElementById(
        "torqueTutorial"
    ).style.display = "none";

    // Save tutorial completion
    try {
        localStorage.setItem(
            "torqueTowerTutorialCompleted",
            "true"
        );
    } catch (error) {
        console.error("Tutorial progress could not be saved.", error);
    }

    console.log("Torque Tutorial Completed!");

}

// ==========================================
// TORQUE DEMONSTRATION
// ==========================================

function drawTutorialLabels(ctx) {

    if (tutorialStep === 1) {

        ctx.fillStyle = "#facc15";

        ctx.font = "bold 16px Arial";

        ctx.fillText(
            "FIXED PIVOT",
            platformPivotX - 45,
            platformPivotY - 25
        );

    }

    if (tutorialStep === 4) {

        ctx.fillStyle = "#f87171";

        ctx.fillText(
            "CLOCKWISE FORCE",
            470,
            platformPivotY - 45
        );

    }

    if (tutorialStep === 5) {

        ctx.fillStyle = "#4ade80";

        ctx.fillText(
            "ANTICLOCKWISE FORCE",
            430,
            platformPivotY - 45
        );

    }

}

// ==========================================
// TUTORIAL INITIALIZATION
// ==========================================

function initializePhase11() {

    const savedTutorial = localStorage.getItem(
        "torqueTowerTutorialCompleted"
    );

    if (savedTutorial === "true") {
        tutorialCompleted = true;
    }

}
if (levelID === 1) {
    initializeLevel1();
    startTorqueTutorial();
}
drawTutorialLabels(ctx);
// PHASE 12: LEVEL 1 CHALLENGE SYSTEM

const level1Challenge = {
    targetAngle: -0.55,
    angleTolerance: 0.12,
    platformAligned: false,
    destinationReached: false,
    completed: false,
    failed: false,
    progress: 0
};

// Check whether the rotating platform is correctly positioned
function checkPlatformAlignment() {
    return Math.abs(platformAngle - level1Challenge.targetAngle)
        <= level1Challenge.angleTolerance;
}

// Update challenge progress
function updateLevel1Challenge() {

    level1Challenge.platformAligned = checkPlatformAlignment();

    // Rotation contributes 40% of the challenge
    let rotationProgress = level1Challenge.platformAligned ? 40 : 0;

    // Player movement contributes up to 60%
    let movementProgress = 0;

    if (player.x > 100) {
        movementProgress = Math.min(
            60,
            ((player.x - 100) / 500) * 60
        );
    }

    level1Challenge.progress =
        Math.min(100, rotationProgress + movementProgress);

    // Check whether the player reaches the destination
    if (
        level1Challenge.platformAligned &&
        checkLevel1Destination()
    ) {
        finishLevel1Challenge();
    }

    // Check whether the timer has expired
    if (gameHUD.gameStatus === "Failed") {
        level1Challenge.failed = true;
        showLevel1Result(false);
    }

    updateLevel1ChallengeText();
}

// Display challenge progress
function updateLevel1ChallengeText() {

    const objective = document.getElementById("level1Objective");
    const progress = document.getElementById("level1Progress");

    if (objective) {
        if (!level1Challenge.platformAligned) {
            objective.textContent =
                "Objective: Rotate the platform to the target angle.";
        } else {
            objective.textContent =
                "Great! Move your player to the destination platform.";
        }
    }

    if (progress) {
        progress.textContent =
            "Progress: " + Math.round(level1Challenge.progress) + "%";
    }
}

// Complete Level 1
function finishLevel1Challenge() {

    if (level1Challenge.completed) return;

    level1Challenge.completed = true;
    level1Challenge.progress = 100;

    completeCurrentLevel();

    // Unlock Level 2 and save progress
    if (typeof completeSelectedLevel === "function") {
        completeSelectedLevel();
    }

    showLevel1Result(true);
}

// Show success or failure message
function showLevel1Result(success) {

    const result = document.getElementById("level12Result");
    const title = document.getElementById("level12ResultTitle");
    const message = document.getElementById("level12ResultMessage");

    if (!result || !title || !message) return;

    result.style.display = "flex";

    if (success) {
        title.textContent = "LEVEL 1 COMPLETED!";
        message.textContent =
            "Excellent work! You mastered torque and reached the destination. Level 2 is unlocked.";
    } else {
        title.textContent = "TIME OVER!";
        message.textContent =
            "You ran out of time. Try Level 1 again!";
    }
}

// Restart Level 1
function restartLevel1Challenge() {

    level1Challenge.platformAligned = false;
    level1Challenge.destinationReached = false;
    level1Challenge.completed = false;
    level1Challenge.failed = false;
    level1Challenge.progress = 0;

    const result = document.getElementById("level12Result");

    if (result) {
        result.style.display = "none";
    }

    initializeLevel1();

    gameHUD.gameStatus = "Running";
    gameHUD.playerStatus = "Playing";
    gameHUD.remainingTime = gameHUD.timeLimit;
    gameHUD.remainingForce = gameHUD.maximumForce;

    const canvas = document.getElementById("gameCanvas");

    if (canvas) {
        canvas.style.display = "block";
    }

    updateLevel1ChallengeText();
}

// Updated Level 1 game update
function level1Update(ctx) {

    if (level1Challenge.completed || level1Challenge.failed) {
        return;
    }

    // Update physics and collisions
    updateTorquePhysics();

    applyPlayerGravity();
    checkGroundCollision();
    checkPlatformCollision();
    checkObstacleCollision();
    checkScreenBoundaries();

    // Draw Level 1 environment
    drawLevel1Environment(ctx);

    drawCollisionPlayer(ctx);

    // Draw tutorial labels if available
    if (typeof drawTutorialLabels === "function") {
        drawTutorialLabels(ctx);
    }

    // Update challenge
    updateLevel1Challenge();
}
function gameLoop(timestamp) {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameHUD.gameStatus === "Running") {

        phase8Update(ctx, timestamp);

        if (gameHUD.currentLevel === 1) {
            level1Update(ctx);
        }

        phase6Update(ctx);
    }

    requestAnimationFrame(gameLoop);
}
// ========================================
// PHASE 13: LEVEL 2 ENVIRONMENT
// ========================================

const level2Environment = {
    backgroundColor: "#10152e",

    startPlatform: {
        x: 40,
        y: 470,
        width: 140,
        height: 20
    },

    destinationPlatform: {
        x: 620,
        y: 180,
        width: 140,
        height: 20
    },

    ground: {
        x: 0,
        y: 550,
        width: 800,
        height: 50
    },

    platforms: [
        {
            pivotX: 260,
            pivotY: 390,
            length: 180,
            height: 18,
            angle: 0,
            speed: 0
        },
        {
            pivotX: 490,
            pivotY: 280,
            length: 180,
            height: 18,
            angle: 0,
            speed: 0
        }
    ],

    obstacles: [
        {
            x: 360,
            y: 465,
            width: 35,
            height: 85
        },
        {
            x: 550,
            y: 400,
            width: 35,
            height: 75
        }
    ]
};

// Initialize Level 2
function initializeLevel2() {

    gameHUD.currentLevel = 2;
    gameHUD.gameStatus = "Running";
    gameHUD.playerStatus = "Playing";

    gameHUD.remainingTime = 150;
    gameHUD.timeLimit = 150;

    gameHUD.remainingForce = 650;
    gameHUD.maximumForce = 650;
    gameHUD.progress = 0;

    player.x = 70;
    player.y = 430;
    player.velocityX = 0;
    player.velocityY = 0;
    player.onGround = false;
    player.isAlive = true;

    level2Environment.platforms.forEach(platform => {
        platform.angle = 0;
        platform.speed = 0;
    });

    // Reset primary torque platform
    platformAngle = 0;
    angularVelocity = 0;
    angularAcceleration = 0;
    torque = 0;
    appliedForce = 0;

    if (typeof selectedForcePoint !== "undefined") {
        selectedForcePoint = null;
    }

    if (typeof level2Update !== "undefined") {
        level2Environment.active = true;
    }

    console.log("Level 2 initialized!");
}

// Draw Level 2 background
function drawLevel2Background(ctx) {

    const gradient = ctx.createLinearGradient(
        0, 0, 800, 600
    );

    gradient.addColorStop(0, "#10152e");
    gradient.addColorStop(1, "#263b69");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);

    // Tower grid
    ctx.strokeStyle = "rgba(100, 180, 255, 0.15)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= 800; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 600);
        ctx.stroke();
    }

    for (let y = 0; y <= 600; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(800, y);
        ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 25px Arial";
    ctx.fillText("TORQUE TOWER - LEVEL 2", 230, 40);
}

// Draw a platform
function drawLevel2Platform(ctx, platform) {

    ctx.save();

    ctx.translate(platform.pivotX, platform.pivotY);
    ctx.rotate(platform.angle);

    ctx.fillStyle = "#38bdf8";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 12;

    ctx.fillRect(
        -platform.length / 2,
        -platform.height / 2,
        platform.length,
        platform.height
    );

    ctx.restore();

    // Pivot
    ctx.beginPath();
    ctx.arc(platform.pivotX, platform.pivotY, 9, 0, Math.PI * 2);

    ctx.fillStyle = "#facc15";
    ctx.fill();
}

// Draw starting platform
function drawLevel2StartPlatform(ctx) {

    const p = level2Environment.startPlatform;

    ctx.fillStyle = "#22c55e";
    ctx.fillRect(p.x, p.y, p.width, p.height);
}

// Draw destination
function drawLevel2Destination(ctx) {

    const p = level2Environment.destinationPlatform;

    ctx.fillStyle = "#facc15";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 15;

    ctx.fillRect(p.x, p.y, p.width, p.height);

    ctx.shadowBlur = 0;

    ctx.fillStyle = "#ffffff";
    ctx.font = "14px Arial";
    ctx.fillText("DESTINATION", p.x + 20, p.y - 10);
}

// Draw obstacles
function drawLevel2Obstacles(ctx) {

    level2Environment.obstacles.forEach(obstacle => {

        ctx.fillStyle = "#ef4444";
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.fillStyle = "#fca5a5";
        ctx.fillRect(
            obstacle.x + 5,
            obstacle.y + 5,
            obstacle.width - 10,
            8
        );
    });
}

// Draw ground
function drawLevel2Ground(ctx) {

    const g = level2Environment.ground;

    ctx.fillStyle = "#334155";
    ctx.fillRect(g.x, g.y, g.width, g.height);
}

// Draw complete Level 2 environment
function drawLevel2Environment(ctx) {

    drawLevel2Background(ctx);
    drawLevel2Ground(ctx);
    drawLevel2StartPlatform(ctx);

    level2Environment.platforms.forEach(platform => {
        drawLevel2Platform(ctx, platform);
    });

    drawLevel2Destination(ctx);
    drawLevel2Obstacles(ctx);
}
function checkLevel2ObstacleCollision() {

    for (const obstacle of level2Environment.obstacles) {

        if (checkRectangleCollision(player, obstacle)) {

            player.x = 70;
            player.y = 430;

            player.velocityX = 0;
            player.velocityY = 0;

            return true;
        }
    }

    return false;
}
function level2Update(ctx) {

    applyPlayerGravity();

    checkGroundCollision();

    checkLevel2ObstacleCollision();

    checkScreenBoundaries();

    drawLevel2Environment(ctx);

    drawCollisionPlayer(ctx);
}
if (levelID === 2) {
    initializeLevel2();
}
if (gameHUD.currentLevel === 1) {
    level1Update(ctx);
}

if (gameHUD.currentLevel === 2) {
    level2Update(ctx);
}
// ========================================
// PHASE 14: ENVIRONMENTAL SWITCHES
// ========================================

const level2Switches = [
    {
        id: 1,
        x: 190,
        y: 445,
        width: 30,
        height: 25,
        activated: false,
        platformIndex: 0,
        rotationDirection: -1
    },
    {
        id: 2,
        x: 420,
        y: 340,
        width: 30,
        height: 25,
        activated: false,
        platformIndex: 1,
        rotationDirection: 1
    }
];

// Reset switches whenever Level 2 starts
function resetLevel2Switches() {

    level2Switches.forEach(sw => {
        sw.activated = false;
    });
}

// Detect player touching switches
function checkLevel2SwitchCollisions() {

    level2Switches.forEach(sw => {

        if (!sw.activated &&
            checkRectangleCollision(player, sw)) {

            activateLevel2Switch(sw);
        }
    });
}

// Activate the switch
function activateLevel2Switch(sw) {

    if (sw.activated) return;

    sw.activated = true;

    const platform =
        level2Environment.platforms[sw.platformIndex];

    if (platform) {
        platform.speed = sw.rotationDirection * 0.025;
    }

    console.log("Switch " + sw.id + " activated!");

    updateLevel2SwitchStatus();
}

// Draw switches
function drawLevel2Switches(ctx) {

    level2Switches.forEach(sw => {

        ctx.save();

        ctx.fillStyle = sw.activated
            ? "#22c55e"
            : "#f97316";

        ctx.shadowColor = sw.activated
            ? "#22c55e"
            : "#f97316";

        ctx.shadowBlur = sw.activated ? 18 : 8;

        ctx.fillRect(
            sw.x,
            sw.y,
            sw.width,
            sw.height
        );

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 12px Arial";

        ctx.fillText(
            sw.activated ? "ON" : "OFF",
            sw.x + 5,
            sw.y + 17
        );

        ctx.restore();
    });
}

// Update platform rotation
function updateLevel2SwitchPlatforms() {

    level2Environment.platforms.forEach(platform => {

        if (platform.speed !== 0) {

            platform.angle += platform.speed;

            // Stop rotation at the safe angle
            platform.angle = Math.max(
                -0.6,
                Math.min(0.6, platform.angle)
            );

            if (
                Math.abs(platform.angle) >= 0.6
            ) {
                platform.speed = 0;
            }
        }
    });
}

// Display switch status
function updateLevel2SwitchStatus() {

    const status =
        document.getElementById("level2SwitchStatus");

    if (!status) return;

    const activatedCount =
        level2Switches.filter(sw => sw.activated).length;

    status.textContent =
        "Switches Activated: " +
        activatedCount + " / " + level2Switches.length;
}

// Updated Level 2 environment drawing
function drawLevel2EnvironmentWithSwitches(ctx) {

    drawLevel2Environment(ctx);
    drawLevel2Switches(ctx);
}

// Phase 14 update
function phase14Update(ctx) {

    updateLevel2SwitchPlatforms();

    checkLevel2SwitchCollisions();

    drawLevel2EnvironmentWithSwitches(ctx);

    drawCollisionPlayer(ctx);

    updateLevel2SwitchStatus();
}
resetLevel2Switches();
if (gameHUD.currentLevel === 2) {
    phase14Update(ctx);
}
// ========================================
// PHASE 15: LIMITED FORCE RESOURCE SYSTEM
// ========================================

const forceResource = {
    maximum: 650,
    remaining: 650,
    lowEnergyLimit: 150,
    warningShown: false
};

// Reset force energy
function resetForceResource(amount = 650) {

    forceResource.maximum = amount;
    forceResource.remaining = amount;
    forceResource.warningShown = false;

    // Keep the existing HUD synchronized
    if (typeof gameHUD !== "undefined") {
        gameHUD.maximumForce = amount;
        gameHUD.remainingForce = amount;
    }

    updateForceResourceDisplay();
}

// Consume force energy
function consumeLimitedForce(amount) {

    amount = Number(amount);

    if (!Number.isFinite(amount) || amount <= 0) {
        return false;
    }

    if (forceResource.remaining < amount) {
        showForceWarning("Not enough force energy!");
        return false;
    }

    forceResource.remaining -= amount;

    if (typeof gameHUD !== "undefined") {
        gameHUD.remainingForce = forceResource.remaining;
    }

    if (
        forceResource.remaining <= forceResource.lowEnergyLimit &&
        !forceResource.warningShown
    ) {
        forceResource.warningShown = true;
        showForceWarning("Warning: Force energy is low!");
    }

    updateForceResourceDisplay();

    return true;
}

// Display warning messages
function showForceWarning(message) {

    const warning = document.getElementById("forceWarning");

    if (warning) {
        warning.textContent = message;
        warning.style.display = "block";
    }

    console.log(message);
}

// Update force energy display
function updateForceResourceDisplay() {

    const value = document.getElementById("forceEnergyValue");
    const bar = document.getElementById("forceEnergyBar");

    const percentage =
        (forceResource.remaining / forceResource.maximum) * 100;

    if (value) {
        value.textContent =
            forceResource.remaining + " / " +
            forceResource.maximum;
    }

    if (bar) {
        bar.style.width = percentage + "%";

        if (percentage <= 20) {
            bar.style.background = "#ef4444";
        } else if (percentage <= 50) {
            bar.style.background = "#facc15";
        } else {
            bar.style.background = "#22c55e";
        }
    }
}

// Hide warning when the player applies a valid action
function hideForceWarning() {

    const warning = document.getElementById("forceWarning");

    if (warning) {
        warning.style.display = "none";
    }
}

// Phase 15 initialization
function initializePhase15() {
    resetForceResource(650);
    hideForceWarning();
}
// Consume energy only when a new force is applied
if (!consumeLimitedForce(forceStrength)) {
    return;
}

hideForceWarning();
function applySelectedForce() {

    if (!selectedForcePoint) return;

    let directionX = 0;
    let directionY = 0;

    if (forceDirection === "UP") directionY = -1;
    if (forceDirection === "DOWN") directionY = 1;
    if (forceDirection === "LEFT") directionX = -1;
    if (forceDirection === "RIGHT") directionX = 1;

    if (!consumeLimitedForce(forceStrength)) {
        return;
    }

    hideForceWarning();

    applyTorqueForce(
        forceStrength,
        selectedForcePoint.x,
        selectedForcePoint.y,
        directionX,
        directionY
    );
}
initializePhase15();
// ========================================
// PHASE 16: LEVEL 2 CHALLENGE SYSTEM
// ========================================

const level2Challenge = {
    completed: false,
    failed: false,
    progress: 0
};

// Check whether both switches are activated
function areBothSwitchesActivated() {

    return level2Switches.every(sw => sw.activated);
}

// Check whether both platforms have reached their target angles
function areLevel2PlatformsReady() {

    return level2Environment.platforms.every(platform => {

        return Math.abs(platform.angle) >= 0.45;
    });
}

// Check whether player reaches destination
function checkLevel2Destination() {

    const destination = level2Environment.destinationPlatform;

    return (
        player.x + player.width > destination.x &&
        player.x < destination.x + destination.width &&
        player.y + player.height >= destination.y &&
        player.y + player.height <= destination.y + 25 &&
        player.velocityY >= 0
    );
}

// Update challenge progress
function updateLevel2Challenge() {

    if (level2Challenge.completed || level2Challenge.failed) {
        return;
    }

    let progress = 0;

    // Switch activation: 40%
    const activatedSwitches =
        level2Switches.filter(sw => sw.activated).length;

    progress += (activatedSwitches / 2) * 40;

    // Platform rotation: 30%
    const readyPlatforms =
        level2Environment.platforms.filter(
            platform => Math.abs(platform.angle) >= 0.45
        ).length;

    progress += (readyPlatforms / 2) * 30;

    // Reaching destination: 30%
    if (checkLevel2Destination()) {
        progress += 30;
    }

    level2Challenge.progress = Math.round(progress);

    gameHUD.progress = level2Challenge.progress;

    updateLevel2ChallengeDisplay();

    if (
        areBothSwitchesActivated() &&
        areLevel2PlatformsReady() &&
        checkLevel2Destination()
    ) {
        completeLevel2Challenge();
    }

    if (gameHUD.gameStatus === "Failed") {
        failLevel2Challenge();
    }
}

// Update challenge information on screen
function updateLevel2ChallengeDisplay() {

    const progressText =
        document.getElementById("level2ChallengeProgress");

    const objective =
        document.getElementById("level2ChallengeObjective");

    if (progressText) {
        progressText.textContent =
            "Challenge Progress: " +
            level2Challenge.progress + "%";
    }

    if (objective) {

        if (!areBothSwitchesActivated()) {
            objective.textContent =
                "Objective: Activate both environmental switches.";
        } else if (!areLevel2PlatformsReady()) {
            objective.textContent =
                "Objective: Rotate both platforms.";
        } else {
            objective.textContent =
                "Final Objective: Reach the destination!";
        }
    }
}

// Complete Level 2
function completeLevel2Challenge() {

    if (level2Challenge.completed) return;

    level2Challenge.completed = true;
    level2Challenge.progress = 100;

    gameHUD.progress = 100;
    gameHUD.gameStatus = "Level Completed";
    gameHUD.playerStatus = "Completed";

    if (typeof completeSelectedLevel === "function") {
        completeSelectedLevel();
    }

    showLevel2Result(true);
}

// Fail Level 2
function failLevel2Challenge() {

    if (level2Challenge.completed || level2Challenge.failed) {
        return;
    }

    level2Challenge.failed = true;

    gameHUD.gameStatus = "Failed";
    gameHUD.playerStatus = "Failed";

    showLevel2Result(false);
}

// Display result panel
function showLevel2Result(success) {

    const panel = document.getElementById("level16Result");
    const title = document.getElementById("level16ResultTitle");
    const message = document.getElementById("level16ResultMessage");

    if (!panel || !title || !message) return;

    panel.style.display = "flex";

    if (success) {
        title.textContent = "LEVEL 2 COMPLETED!";
        message.textContent =
            "Excellent! You activated both switches, managed your force energy, and reached the destination. Level 3 is unlocked.";
    } else {
        title.textContent = "LEVEL 2 FAILED!";
        message.textContent =
            "You ran out of time or failed the challenge. Try again!";
    }
}

// Restart Level 2
function restartLevel2Challenge() {

    level2Challenge.completed = false;
    level2Challenge.failed = false;
    level2Challenge.progress = 0;

    const panel = document.getElementById("level16Result");

    if (panel) {
        panel.style.display = "none";
    }

    initializeLevel2();

    resetLevel2Switches();
    initializePhase15();

    gameHUD.gameStatus = "Running";
    gameHUD.playerStatus = "Playing";

    const canvas = document.getElementById("gameCanvas");

    if (canvas) {
        canvas.style.display = "block";
    }

    updateLevel2ChallengeDisplay();
}
function phase14Update(ctx) {

    if (
        level2Challenge.completed ||
        level2Challenge.failed
    ) {
        return;
    }

    updateLevel2SwitchPlatforms();

    checkLevel2SwitchCollisions();

    applyPlayerGravity();

    checkGroundCollision();

    checkLevel2ObstacleCollision();

    checkScreenBoundaries();

    drawLevel2EnvironmentWithSwitches(ctx);

    drawCollisionPlayer(ctx);

    updateLevel2SwitchStatus();

    updateLevel2Challenge();
}
resetLevel2Switches();
initializePhase15();

level2Challenge.completed = false;
level2Challenge.failed = false;
level2Challenge.progress = 0;
if (gameHUD.currentLevel === 2) {
    phase14Update(ctx);
}
// ========================================
// PHASE 17: LEVEL 3 ENVIRONMENT
// ========================================

const level3Environment = {

    backgroundColor: "#160d2b",

    startPlatform: {
        x: 35,
        y: 485,
        width: 130,
        height: 20
    },

    destinationPlatform: {
        x: 640,
        y: 155,
        width: 125,
        height: 20
    },

    ground: {
        x: 0,
        y: 550,
        width: 800,
        height: 50
    },

    platforms: [
        {
            pivotX: 235,
            pivotY: 405,
            length: 160,
            height: 18,
            angle: 0,
            speed: 0
        },
        {
            pivotX: 430,
            pivotY: 305,
            length: 160,
            height: 18,
            angle: 0,
            speed: 0
        },
        {
            pivotX: 610,
            pivotY: 215,
            length: 130,
            height: 18,
            angle: 0,
            speed: 0
        }
    ],

    obstacles: [
        {
            x: 330,
            y: 465,
            width: 35,
            height: 85
        },
        {
            x: 530,
            y: 390,
            width: 35,
            height: 80
        }
    ]
};

// Initialize Level 3
function initializeLevel3() {

    gameHUD.currentLevel = 3;
    gameHUD.gameStatus = "Running";
    gameHUD.playerStatus = "Playing";

    gameHUD.timeLimit = 180;
    gameHUD.remainingTime = 180;

    gameHUD.maximumForce = 800;
    gameHUD.remainingForce = 800;

    gameHUD.progress = 0;

    // Reset player
    player.x = 65;
    player.y = 445;
    player.velocityX = 0;
    player.velocityY = 0;
    player.onGround = false;
    player.isAlive = true;

    // Reset all Level 3 platforms
    level3Environment.platforms.forEach(platform => {
        platform.angle = 0;
        platform.speed = 0;
    });

    // Reset primary torque platform
    platformAngle = 0;
    angularVelocity = 0;
    angularAcceleration = 0;
    torque = 0;
    appliedForce = 0;

    if (typeof selectedForcePoint !== "undefined") {
        selectedForcePoint = null;
    }

    if (typeof forceResource !== "undefined") {
        resetForceResource(800);
    }

    console.log("Level 3 initialized successfully!");
}

// Draw Level 3 background
function drawLevel3Background(ctx) {

    const gradient = ctx.createLinearGradient(
        0, 0, 800, 600
    );

    gradient.addColorStop(0, "#160d2b");
    gradient.addColorStop(1, "#31245c");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);

    // Background grid
    ctx.strokeStyle = "rgba(192, 132, 252, 0.15)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= 800; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 600);
        ctx.stroke();
    }

    for (let y = 0; y <= 600; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(800, y);
        ctx.stroke();
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 25px Arial";
    ctx.fillText("TORQUE TOWER - LEVEL 3", 225, 40);

    ctx.font = "14px Arial";
    ctx.fillStyle = "#c4b5fd";
    ctx.fillText("ADVANCED ROTATION CHALLENGE", 270, 65);
}

// Draw Level 3 platform
function drawLevel3Platform(ctx, platform, index) {

    ctx.save();

    ctx.translate(platform.pivotX, platform.pivotY);
    ctx.rotate(platform.angle);

    ctx.fillStyle = "#a78bfa";
    ctx.shadowColor = "#c084fc";
    ctx.shadowBlur = 15;

    ctx.fillRect(
        -platform.length / 2,
        -platform.height / 2,
        platform.length,
        platform.height
    );

    ctx.restore();

    // Platform pivot
    ctx.beginPath();

    ctx.arc(
        platform.pivotX,
        platform.pivotY,
        9,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#facc15";
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";

    ctx.fillText(
        "P" + (index + 1),
        platform.pivotX - 8,
        platform.pivotY - 18
    );
}

// Draw starting platform
function drawLevel3StartPlatform(ctx) {

    const p = level3Environment.startPlatform;

    ctx.fillStyle = "#22c55e";

    ctx.fillRect(
        p.x,
        p.y,
        p.width,
        p.height
    );
}

// Draw destination platform
function drawLevel3Destination(ctx) {

    const p = level3Environment.destinationPlatform;

    ctx.save();

    ctx.fillStyle = "#facc15";
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 18;

    ctx.fillRect(
        p.x,
        p.y,
        p.width,
        p.height
    );

    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";

    ctx.fillText(
        "LEVEL 3 EXIT",
        p.x + 15,
        p.y - 10
    );
}

// Draw Level 3 obstacles
function drawLevel3Obstacles(ctx) {

    level3Environment.obstacles.forEach(obstacle => {

        ctx.fillStyle = "#ef4444";

        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.fillStyle = "#fca5a5";

        ctx.fillRect(
            obstacle.x + 5,
            obstacle.y + 5,
            obstacle.width - 10,
            8
        );
    });
}

// Draw ground
function drawLevel3Ground(ctx) {

    const g = level3Environment.ground;

    ctx.fillStyle = "#475569";

    ctx.fillRect(
        g.x,
        g.y,
        g.width,
        g.height
    );
}

// Draw complete Level 3 environment
function drawLevel3Environment(ctx) {

    drawLevel3Background(ctx);

    drawLevel3Ground(ctx);

    drawLevel3StartPlatform(ctx);

    level3Environment.platforms.forEach(
        (platform, index) => {
            drawLevel3Platform(ctx, platform, index);
        }
    );

    drawLevel3Destination(ctx);

    drawLevel3Obstacles(ctx);
}

// Level 3 obstacle collision
function checkLevel3ObstacleCollision() {

    for (const obstacle of level3Environment.obstacles) {

        if (checkRectangleCollision(player, obstacle)) {

            player.x = 65;
            player.y = 445;

            player.velocityX = 0;
            player.velocityY = 0;

            return true;
        }
    }

    return false;
}

// Level 3 update function
function level3Update(ctx) {

    applyPlayerGravity();

    checkGroundCollision();

    checkLevel3ObstacleCollision();

    checkScreenBoundaries();

    drawLevel3Environment(ctx);

    drawCollisionPlayer(ctx);
}
if (levelID === 3) {
    initializeLevel3();
}
if (gameHUD.currentLevel === 3) {
    level3Update(ctx);
}
// ========================================
// PHASE 18: WEIGHT DISTRIBUTION SYSTEM
// ========================================

const weightSystem = {
    activePlatform: 0,
    totalWeight: 0,
    totalTorque: 0,
    gravity: 9.8,
    objects: [
        {
            id: 1,
            x: 190,
            y: 370,
            weight: 10,
            radius: 13,
            color: "#f97316",
            platformIndex: 0
        },
        {
            id: 2,
            x: 280,
            y: 370,
            weight: 20,
            radius: 16,
            color: "#38bdf8",
            platformIndex: 0
        },
        {
            id: 3,
            x: 385,
            y: 270,
            weight: 15,
            radius: 14,
            color: "#a78bfa",
            platformIndex: 1
        }
    ]
};

// Reset weight objects for Level 3
function resetWeightSystem() {

    weightSystem.objects[0].x = 190;
    weightSystem.objects[0].y = 370;

    weightSystem.objects[1].x = 280;
    weightSystem.objects[1].y = 370;

    weightSystem.objects[2].x = 385;
    weightSystem.objects[2].y = 270;

    weightSystem.totalWeight = 0;
    weightSystem.totalTorque = 0;

    weightSystem.objects.forEach(object => {
        object.dragging = false;
    });
}

// Calculate torque produced by a weight
function calculateWeightTorque(object, platform) {

    const dx = object.x - platform.pivotX;

    // Weight acts vertically downward.
    // Clockwise/anticlockwise sign follows the Phase 5 convention.
    return -dx * object.weight * weightSystem.gravity;
}

// Calculate total weight and torque
function updateWeightDistribution() {

    let totalWeight = 0;
    let totalTorque = 0;

    weightSystem.objects.forEach(object => {

        const platform =
            level3Environment.platforms[object.platformIndex];

        if (!platform) return;

        totalWeight += object.weight;

        totalTorque += calculateWeightTorque(
            object,
            platform
        );
    });

    weightSystem.totalWeight = totalWeight;
    weightSystem.totalTorque = totalTorque;
}

// Apply weight torque to Level 3 platforms
function applyWeightTorque() {

    level3Environment.platforms.forEach((platform, index) => {

        let platformTorque = 0;
        let totalMass = 0;

        weightSystem.objects.forEach(object => {

            if (object.platformIndex === index) {

                platformTorque += calculateWeightTorque(
                    object,
                    platform
                );

                totalMass += object.weight;
            }
        });

        if (totalMass > 0) {

            const inertia = Math.max(
                500,
                totalMass * platform.length * platform.length / 12
            );

            const angularAcceleration =
                platformTorque / inertia;

            platform.speed += angularAcceleration * 0.0001;

            platform.speed = Math.max(
                -0.025,
                Math.min(0.025, platform.speed)
            );
        }

        platform.angle += platform.speed;

        platform.speed *= 0.98;

        platform.angle = Math.max(
            -0.6,
            Math.min(0.6, platform.angle)
        );

        if (Math.abs(platform.angle) >= 0.6) {
            platform.speed = 0;
        }
    });
}

// Draw weight objects
function drawWeightObjects(ctx) {

    weightSystem.objects.forEach(object => {

        ctx.save();

        ctx.beginPath();

        ctx.arc(
            object.x,
            object.y,
            object.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = object.color;
        ctx.shadowColor = object.color;
        ctx.shadowBlur = 12;

        ctx.fill();

        ctx.shadowBlur = 0;

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            object.weight + "kg",
            object.x,
            object.y + 4
        );

        ctx.restore();
    });
}

// Draw weight information
function drawWeightHUD(ctx) {

    ctx.save();

    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(15, 75, 220, 75);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 14px Arial";

    ctx.fillText(
        "WEIGHT DISTRIBUTION",
        25,
        98
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";

    ctx.fillText(
        "Total Weight: " +
        weightSystem.totalWeight + " kg",
        25,
        120
    );

    ctx.fillText(
        "Total Torque: " +
        Math.round(weightSystem.totalTorque),
        25,
        138
    );

    ctx.restore();
}

// Phase 18 update
function phase18Update(ctx) {

    updateWeightDistribution();

    applyWeightTorque();

    applyPlayerGravity();

    checkGroundCollision();

    checkLevel3ObstacleCollision();

    checkScreenBoundaries();

    drawLevel3Environment(ctx);

    drawWeightObjects(ctx);

    drawWeightHUD(ctx);

    drawCollisionPlayer(ctx);
}
// ========================================
// PHASE 18: DRAG AND DROP WEIGHTS
// ========================================

const weightCanvas = document.getElementById("gameCanvas");

if (weightCanvas) {

    weightCanvas.addEventListener("mousedown", function(event) {

        const rect = weightCanvas.getBoundingClientRect();

        const scaleX = weightCanvas.width / rect.width;
        const scaleY = weightCanvas.height / rect.height;

        const mouseX = (event.clientX - rect.left) * scaleX;
        const mouseY = (event.clientY - rect.top) * scaleY;

        for (const object of weightSystem.objects) {

            const distance = Math.hypot(
                mouseX - object.x,
                mouseY - object.y
            );

            if (distance <= object.radius + 8) {
                object.dragging = true;
                break;
            }
        }
    });

    weightCanvas.addEventListener("mousemove", function(event) {

        const rect = weightCanvas.getBoundingClientRect();

        const scaleX = weightCanvas.width / rect.width;
        const scaleY = weightCanvas.height / rect.height;

        const mouseX = (event.clientX - rect.left) * scaleX;
        const mouseY = (event.clientY - rect.top) * scaleY;

        weightSystem.objects.forEach(object => {

            if (object.dragging) {

                object.x = mouseX;
                object.y = mouseY;
            }
        });
    });

    window.addEventListener("mouseup", function() {

        weightSystem.objects.forEach(object => {
            object.dragging = false;
        });
    });
}
// ========================================
// PHASE 19: MOVING OBSTACLES
// ========================================

const level3MovingObstacles = [
    {
        x: 330,
        y: 350,
        width: 35,
        height: 35,
        minX: 300,
        maxX: 450,
        speed: 2.0,
        direction: 1,
        color: "#ef4444"
    },
    {
        x: 550,
        y: 250,
        width: 35,
        height: 35,
        minX: 500,
        maxX: 680,
        speed: 1.5,
        direction: -1,
        color: "#f97316"
    }
];

// Reset moving obstacles
function resetLevel3MovingObstacles() {

    level3MovingObstacles[0].x = 330;
    level3MovingObstacles[0].direction = 1;

    level3MovingObstacles[1].x = 550;
    level3MovingObstacles[1].direction = -1;
}

// Update obstacle movement
function updateLevel3MovingObstacles() {

    level3MovingObstacles.forEach(obstacle => {

        obstacle.x += obstacle.speed * obstacle.direction;

        if (obstacle.x >= obstacle.maxX) {
            obstacle.x = obstacle.maxX;
            obstacle.direction = -1;
        }

        if (obstacle.x <= obstacle.minX) {
            obstacle.x = obstacle.minX;
            obstacle.direction = 1;
        }
    });
}

// Draw moving obstacles
function drawLevel3MovingObstacles(ctx) {

    level3MovingObstacles.forEach(obstacle => {

        ctx.save();

        ctx.fillStyle = obstacle.color;
        ctx.shadowColor = obstacle.color;
        ctx.shadowBlur = 15;

        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.restore();

        // Warning symbol
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 16px Arial";

        ctx.fillText(
            "!",
            obstacle.x + 12,
            obstacle.y + 23
        );
    });
}

// Check collision with moving obstacles
function checkLevel3MovingObstacleCollision() {

    for (const obstacle of level3MovingObstacles) {

        if (checkRectangleCollision(player, obstacle)) {

            player.x = 65;
            player.y = 445;

            player.velocityX = 0;
            player.velocityY = 0;

            return true;
        }
    }

    return false;
}
// ========================================
// PHASE 19: ADVANCED TORQUE MECHANICS
// ========================================

const advancedTorqueSystem = {
    maximumTorque: 12000,
    currentTorque: 0,
    torqueMultiplier: 1.5,
    balanceMode: false
};

// Calculate advanced torque
function calculateAdvancedTorque(object, platform) {

    const distanceFromPivot = object.x - platform.pivotX;

    const force = object.weight * weightSystem.gravity;

    return -distanceFromPivot * force *
        advancedTorqueSystem.torqueMultiplier;
}

// Calculate torque for each Level 3 platform
function updateAdvancedTorque() {

    let totalTorque = 0;

    level3Environment.platforms.forEach((platform, index) => {

        let platformTorque = 0;

        weightSystem.objects.forEach(object => {

            if (object.platformIndex === index) {

                platformTorque += calculateAdvancedTorque(
                    object,
                    platform
                );
            }
        });

        totalTorque += platformTorque;

        // Apply the calculated torque to the platform
        const inertia = Math.max(
            500,
            platform.length * platform.length * 2
        );

        const acceleration = platformTorque / inertia * 0.0001;

        platform.speed += acceleration;

        platform.speed = Math.max(
            -0.03,
            Math.min(0.03, platform.speed)
        );
    });

    advancedTorqueSystem.currentTorque = totalTorque;
}

// Draw advanced torque information
function drawAdvancedTorqueHUD(ctx) {

    ctx.save();

    ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
    ctx.fillRect(15, 165, 220, 75);

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 14px Arial";

    ctx.fillText("ADVANCED TORQUE", 25, 188);

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";

    ctx.fillText(
        "Torque: " +
        Math.round(advancedTorqueSystem.currentTorque),
        25,
        212
    );

    ctx.fillText(
        "Mode: " +
        (advancedTorqueSystem.balanceMode ? "BALANCE" : "NORMAL"),
        25,
        230
    );

    ctx.restore();
}

// Toggle balance mode
function toggleAdvancedBalanceMode() {

    advancedTorqueSystem.balanceMode =
        !advancedTorqueSystem.balanceMode;

    if (advancedTorqueSystem.balanceMode) {
        advancedTorqueSystem.torqueMultiplier = 0.5;
    } else {
        advancedTorqueSystem.torqueMultiplier = 1.5;
    }
}
// ========================================
// PHASE 19: COMBINED LEVEL 3 UPDATE
// ========================================

function phase19Update(ctx) {

    if (gameHUD.gameStatus !== "Running") {
        return;
    }

    // Update moving hazards
    updateLevel3MovingObstacles();

    // Update weight distribution and torque
    updateWeightDistribution();

    updateAdvancedTorque();

    // Apply platform rotation
    level3Environment.platforms.forEach(platform => {

        platform.angle += platform.speed;

        platform.speed *= 0.985;

        platform.angle = Math.max(
            -0.6,
            Math.min(0.6, platform.angle)
        );
    });

    // Player physics
    applyPlayerGravity();

    checkGroundCollision();

    checkLevel3ObstacleCollision();

    checkLevel3MovingObstacleCollision();

    checkScreenBoundaries();

    // Draw environment
    drawLevel3Environment(ctx);

    drawLevel3MovingObstacles(ctx);

    drawWeightObjects(ctx);

    drawWeightHUD(ctx);

    drawAdvancedTorqueHUD(ctx);

    drawCollisionPlayer(ctx);
}
resetLevel3MovingObstacles();

advancedTorqueSystem.currentTorque = 0;
advancedTorqueSystem.balanceMode = false;
advancedTorqueSystem.torqueMultiplier = 1.5;if (gameHUD.currentLevel === 3) {
    phase19Update(ctx);
}
// ==========================================
// PHASE 20: LEVEL 3 CHALLENGES AND COMPLETION
// ==========================================

const level3Challenge = {
    completed: false,
    failed: false,
    progress: 0,
    torqueReady: false,
    destinationReached: false,
    hazardHits: 0
};

// Reset Level 3 challenge
function resetLevel3Challenge() {
    level3Challenge.completed = false;
    level3Challenge.failed = false;
    level3Challenge.progress = 0;
    level3Challenge.torqueReady = false;
    level3Challenge.destinationReached = false;
    level3Challenge.hazardHits = 0;

    const panel = document.getElementById("level3ResultPanel");
    if (panel) panel.style.display = "none";

    updateLevel3ChallengePanel();
}

// Check whether the first two platforms have rotated enough
function checkLevel3TorqueChallenge() {
    const firstPlatform = level3Environment.platforms[0];
    const secondPlatform = level3Environment.platforms[1];

    return (
        Math.abs(firstPlatform.angle) >= 0.12 &&
        Math.abs(secondPlatform.angle) >= 0.12
    );
}

// Check whether the player reaches the destination platform
function checkLevel3Destination() {
    const destination = level3Environment.destination;

    const playerLeft = player.x;
    const playerRight = player.x + player.width;
    const playerTop = player.y;
    const playerBottom = player.y + player.height;

    const destinationLeft = destination.x;
    const destinationRight = destination.x + destination.width;
    const destinationTop = destination.y;
    const destinationBottom = destination.y + 25;

    const touching =
        playerRight > destinationLeft &&
        playerLeft < destinationRight &&
        playerBottom >= destinationTop &&
        playerTop <= destinationBottom;

    if (touching && level3Challenge.torqueReady) {
        level3Challenge.destinationReached = true;
        completeLevel3Challenge();
    }
}

// Update Level 3 progress
function updateLevel3Challenge() {
    if (level3Challenge.completed || level3Challenge.failed) return;

    level3Challenge.torqueReady = checkLevel3TorqueChallenge();

    let progress = 0;

    // Stage 1: Rotate the first two platforms
    if (level3Challenge.torqueReady) {
        progress = 70;
    } else {
        const firstAngle = Math.abs(level3Environment.platforms[0].angle);
        const secondAngle = Math.abs(level3Environment.platforms[1].angle);

        const firstProgress = Math.min(firstAngle / 0.12, 1);
        const secondProgress = Math.min(secondAngle / 0.12, 1);

        progress = Math.round(
            ((firstProgress + secondProgress) / 2) * 70
        );
    }

    // Stage 2: Reach the destination
    if (level3Challenge.destinationReached) {
        progress = 100;
    }

    level3Challenge.progress = progress;

    if (typeof gameHUD !== "undefined") {
        gameHUD.progress = progress;
    }

    updateLevel3ChallengePanel();
}

// Update challenge information on the screen
function updateLevel3ChallengePanel() {
    const objective = document.getElementById("level3Objective");
    const progressBar = document.getElementById("level3ProgressBar");
    const progressText = document.getElementById("level3ProgressText");
    const hazardText = document.getElementById("level3HazardHits");

    if (objective) {
        if (level3Challenge.completed) {
            objective.textContent = "Level 3 completed!";
        } else if (level3Challenge.torqueReady) {
            objective.textContent = "Torque ready! Reach the destination platform.";
        } else {
            objective.textContent = "Rotate the first two platforms using weight distribution.";
        }
    }

    if (progressBar) {
        progressBar.style.width = level3Challenge.progress + "%";
    }

    if (progressText) {
        progressText.textContent = level3Challenge.progress + "%";
    }

    if (hazardText) {
        hazardText.textContent = "Hazard hits: " + level3Challenge.hazardHits;
    }
}

// Complete Level 3
function completeLevel3Challenge() {
    if (level3Challenge.completed) return;

    level3Challenge.completed = true;
    level3Challenge.progress = 100;

    if (typeof gameHUD !== "undefined") {
        gameHUD.progress = 100;
        gameHUD.isCompleted = true;
        gameHUD.gameStatus = "Completed";
        gameHUD.playerStatus = "Completed";
    }

    // Unlock the next level using the existing level system
    if (typeof completeSelectedLevel === "function") {
        completeSelectedLevel();
    }

    const panel = document.getElementById("level3ResultPanel");
    const message = document.getElementById("level3ResultMessage");

    if (panel) panel.style.display = "block";

    if (message) {
        message.textContent =
            "Excellent! You completed Level 3 and unlocked Level 4.";
    }

    updateLevel3ChallengePanel();
}

// Fail Level 3
function failLevel3Challenge() {
    if (level3Challenge.completed || level3Challenge.failed) return;

    level3Challenge.failed = true;

    if (typeof gameHUD !== "undefined") {
        gameHUD.gameStatus = "Failed";
        gameHUD.playerStatus = "Failed";
    }

    const panel = document.getElementById("level3ResultPanel");
    const message = document.getElementById("level3ResultMessage");

    if (panel) panel.style.display = "block";

    if (message) {
        message.textContent =
            "Time is over! Try Level 3 again and complete the torque challenge.";
    }
}

// Restart Level 3
function restartLevel3Challenge() {
    initializeLevel3();
    resetLevel3Challenge();

    if (typeof resetLevel3MovingObstacles === "function") {
        resetLevel3MovingObstacles();
    }

    if (typeof resetWeightSystem === "function") {
        resetWeightSystem();
    }

    if (typeof gameHUD !== "undefined") {
        gameHUD.gameStatus = "Running";
        gameHUD.playerStatus = "Playing";
    }
}

// Phase 20 update function
function phase20Update(ctx) {
    if (
        level3Challenge.completed ||
        level3Challenge.failed
    ) {
        return;
    }

    // Remember the player's position before the Phase 19 update
    const previousX = player.x;
    const previousY = player.y;

    // Run all Phase 19 mechanics
    phase19Update(ctx);

    // Detect a reset caused by an obstacle collision
    if (
        (player.x !== previousX || player.y !== previousY) &&
        player.x === 65 &&
        player.y === 445
    ) {
        level3Challenge.hazardHits++;
    }

    // Check the challenge and destination
    updateLevel3Challenge();
    checkLevel3Destination();

    // Check whether the timer has expired
    if (
        typeof gameHUD !== "undefined" &&
        gameHUD.gameStatus === "Failed"
    ) {
        failLevel3Challenge();
    }

    // Draw the Phase 20 challenge information
    drawLevel3ChallengeHUD(ctx);
}

// Draw challenge progress on the canvas
function drawLevel3ChallengeHUD(ctx) {
    ctx.save();

    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(15, 15, 245, 75);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px Arial";
    ctx.fillText("LEVEL 3 CHALLENGE", 28, 38);

    ctx.font = "13px Arial";
    ctx.fillText(
        "Progress: " + level3Challenge.progress + "%",
        28,
        60
    );

    ctx.fillText(
        "Hazard hits: " + level3Challenge.hazardHits,
        28,
        79
    );

    ctx.restore();
}
resetLevel3Challenge();
phase19Update(ctx);
phase20Update(ctx);

// ==========================================
// PHASE 21: LEVEL 4 ENVIRONMENT SETUP
// ==========================================

const level4Environment = {
    backgroundColor: "#080f24",

    start: {
        x: 35,
        y: 485,
        width: 125,
        height: 20
    },

    destination: {
        x: 650,
        y: 130,
        width: 120,
        height: 20
    },

    ground: {
        x: 0,
        y: 550,
        width: 800,
        height: 50
    },

    platforms: [
        {
            pivotX: 210,
            pivotY: 420,
            length: 150,
            height: 18,
            angle: 0,
            speed: 0
        },
        {
            pivotX: 390,
            pivotY: 330,
            length: 160,
            height: 18,
            angle: 0,
            speed: 0
        },
        {
            pivotX: 570,
            pivotY: 235,
            length: 150,
            height: 18,
            angle: 0,
            speed: 0
        }
    ],

    obstacles: [
        { x: 310, y: 465, width: 35, height: 85 },
        { x: 480, y: 390, width: 35, height: 75 },
        { x: 610, y: 320, width: 35, height: 70 }
    ]
};

// Initialize Level 4
function initializeLevel4() {
    gameHUD.currentLevel = 4;
    gameHUD.remainingTime = 210;
    gameHUD.timeLimit = 210;
    gameHUD.maximumForce = 1000;
    gameHUD.remainingForce = 1000;
    gameHUD.progress = 0;
    gameHUD.gameStatus = "Running";
    gameHUD.playerStatus = "Playing";
    gameHUD.isCompleted = false;

    // Reset player
    player.x = 65;
    player.y = 445;
    player.velocityX = 0;
    player.velocityY = 0;
    player.onGround = false;
    player.isAlive = true;

    // Reset Level 4 platforms
    level4Environment.platforms.forEach(platform => {
        platform.angle = 0;
        platform.speed = 0;
    });

    // Reset torque system
    platformAngle = 0;
    angularVelocity = 0;
    angularAcceleration = 0;
    torque = 0;
    appliedForce = 0;

    selectedForcePoint = null;

    // Reset force resource if available
    if (typeof resetForceResource === "function") {
        resetForceResource(1000);
    }

    if (typeof resetLevel4Challenge === "function") {
        resetLevel4Challenge();
    }

    console.log("Level 4 initialized successfully");
}

// Draw Level 4 background
function drawLevel4Background(ctx) {
    ctx.fillStyle = level4Environment.backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Background grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    ctx.lineWidth = 1;

    for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // Level title
    ctx.fillStyle = "#e0e7ff";
    ctx.font = "bold 20px Arial";
    ctx.fillText("TORQUE TOWER - LEVEL 4", 270, 30);
}

// Draw a Level 4 platform
function drawLevel4Platform(ctx, platform, index) {
    ctx.save();

    ctx.translate(platform.pivotX, platform.pivotY);
    ctx.rotate(platform.angle);

    ctx.fillStyle = "#64748b";
    ctx.fillRect(
        -platform.length / 2,
        -platform.height / 2,
        platform.length,
        platform.height
    );

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.strokeRect(
        -platform.length / 2,
        -platform.height / 2,
        platform.length,
        platform.height
    );

    ctx.restore();

    // Pivot point
    ctx.beginPath();
    ctx.arc(platform.pivotX, platform.pivotY, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";
    ctx.fillText("P" + (index + 1), platform.pivotX - 7, platform.pivotY - 18);
}

// Draw starting platform
function drawLevel4Start(ctx) {
    const start = level4Environment.start;

    ctx.fillStyle = "#22c55e";
    ctx.fillRect(start.x, start.y, start.width, start.height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText("START", start.x + 35, start.y - 8);
}

// Draw destination
function drawLevel4Destination(ctx) {
    const destination = level4Environment.destination;

    ctx.fillStyle = "#facc15";
    ctx.fillRect(
        destination.x,
        destination.y,
        destination.width,
        destination.height
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText(
        "FINISH",
        destination.x + 35,
        destination.y - 8
    );
}

// Draw obstacles
function drawLevel4Obstacles(ctx) {
    level4Environment.obstacles.forEach(obstacle => {
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.strokeStyle = "#fecaca";
        ctx.strokeRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );
    });
}

// Draw ground
function drawLevel4Ground(ctx) {
    const ground = level4Environment.ground;

    ctx.fillStyle = "#334155";
    ctx.fillRect(
        ground.x,
        ground.y,
        ground.width,
        ground.height
    );

    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(ground.x, ground.y, ground.width, 5);
}

// Draw complete Level 4 environment
function drawLevel4Environment(ctx) {
    drawLevel4Background(ctx);
    drawLevel4Ground(ctx);
    drawLevel4Start(ctx);

    level4Environment.platforms.forEach((platform, index) => {
        drawLevel4Platform(ctx, platform, index);
    });

    drawLevel4Obstacles(ctx);
    drawLevel4Destination(ctx);
}

// Check Level 4 obstacle collision
function checkLevel4ObstacleCollision() {
    for (const obstacle of level4Environment.obstacles) {
        if (checkRectangleCollision(player, obstacle)) {
            player.x = 65;
            player.y = 445;
            player.velocityX = 0;
            player.velocityY = 0;
            player.onGround = false;
            return true;
        }
    }

    return false;
}

// Update Level 4 environment
function level4Update(ctx) {
    if (gameHUD.gameStatus !== "Running") return;

    applyPlayerGravity();

    checkGroundCollision();
    checkLevel4ObstacleCollision();
    checkScreenBoundaries();

    drawLevel4Environment(ctx);

    if (typeof drawPlayer === "function") {
        drawPlayer(ctx);
    } else if (typeof drawPlayerSprite === "function") {
        drawPlayerSprite(ctx);
    }
}
if (levelID === 4) {
    initializeLevel4();
}
if (gameHUD.currentLevel === 4) {
    level4Update(ctx);
}

// ==========================================
// PHASE 22: LEVEL 4 ADVANCED TORQUE PHYSICS
// ==========================================

const level4TorqueSystem = {
    momentOfInertia: 650,
    angularDamping: 0.985,
    maximumSpeed: 0.045,
    maximumAngle: 0.65,
    currentTorque: 0,
    selectedPlatform: 0,
    platforms: []
};

// Initialize Level 4 torque physics
function initializeLevel4Torque() {
    level4TorqueSystem.platforms =
        level4Environment.platforms.map((platform, index) => ({
            index: index,
            momentOfInertia: 650 + index * 100,
            angularVelocity: 0,
            angularAcceleration: 0,
            torque: 0,
            maximumAngle: 0.65
        }));

    level4TorqueSystem.currentTorque = 0;
    level4TorqueSystem.selectedPlatform = 0;
}

// Calculate torque for a platform
function calculateLevel4Torque(
    platform,
    force,
    pointX,
    pointY,
    directionX,
    directionY
) {
    const distanceX = pointX - platform.pivotX;
    const distanceY = pointY - platform.pivotY;

    const forceX = directionX * force;
    const forceY = directionY * force;

    return (distanceX * forceY) - (distanceY * forceX);
}

// Apply force to the selected Level 4 platform
function applyLevel4TorqueForce(
    force,
    pointX,
    pointY,
    directionX,
    directionY
) {
    const index = level4TorqueSystem.selectedPlatform;
    const platform = level4Environment.platforms[index];
    const physics = level4TorqueSystem.platforms[index];

    if (!platform || !physics) return;

    const calculatedTorque = calculateLevel4Torque(
        platform,
        force,
        pointX,
        pointY,
        directionX,
        directionY
    );

    physics.torque = calculatedTorque;

    physics.angularAcceleration =
        calculatedTorque / physics.momentOfInertia;

    physics.angularVelocity += physics.angularAcceleration;

    physics.angularVelocity = Math.max(
        -level4TorqueSystem.maximumSpeed,
        Math.min(
            level4TorqueSystem.maximumSpeed,
            physics.angularVelocity
        )
    );

    level4TorqueSystem.currentTorque = calculatedTorque;
}

// Update all three rotating platforms
function updateLevel4TorquePhysics() {
    level4Environment.platforms.forEach((platform, index) => {
        const physics = level4TorqueSystem.platforms[index];

        if (!physics) return;

        physics.angularVelocity *=
            level4TorqueSystem.angularDamping;

        platform.angle += physics.angularVelocity;

        // Stop platform at its rotation limits
        if (platform.angle > physics.maximumAngle) {
            platform.angle = physics.maximumAngle;
            physics.angularVelocity = 0;
        }

        if (platform.angle < -physics.maximumAngle) {
            platform.angle = -physics.maximumAngle;
            physics.angularVelocity = 0;
        }
    });
}

// Select a platform for applying force
function selectLevel4Platform(index) {
    if (index < 0 || index >= level4Environment.platforms.length) {
        return;
    }

    level4TorqueSystem.selectedPlatform = index;

    const status = document.getElementById(
        "level4SelectedPlatform"
    );

    if (status) {
        status.textContent = "Selected Platform: " + (index + 1);
    }
}

// Apply force using the existing force direction controls
function applyLevel4SelectedForce() {
    if (gameHUD.currentLevel !== 4) return;

    const platform =
        level4Environment.platforms[
            level4TorqueSystem.selectedPlatform
        ];

    if (!platform) return;

    const force = Number(
        document.getElementById("forceStrength")?.value ||
        forceStrength ||
        50
    );

    let directionX = 0;
    let directionY = 0;

    switch (forceDirection) {
        case "UP":
            directionY = -1;
            break;

        case "DOWN":
            directionY = 1;
            break;

        case "LEFT":
            directionX = -1;
            break;

        case "RIGHT":
            directionX = 1;
            break;

        default:
            directionY = -1;
    }

    const pointX =
        selectedForcePoint?.x ??
        platform.pivotX + platform.length / 2;

    const pointY =
        selectedForcePoint?.y ??
        platform.pivotY;

    // Consume force only if the resource system is available
    if (
        typeof consumeLimitedForce === "function" &&
        !consumeLimitedForce(force)
    ) {
        return;
    }

    applyLevel4TorqueForce(
        force,
        pointX,
        pointY,
        directionX,
        directionY
    );
}

// Draw Level 4 torque information
function drawLevel4TorqueHUD(ctx) {
    const physics =
        level4TorqueSystem.platforms[
            level4TorqueSystem.selectedPlatform
        ];

    if (!physics) return;

    ctx.save();

    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(545, 15, 240, 105);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 15px Arial";
    ctx.fillText("ADVANCED TORQUE", 560, 38);

    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";

    ctx.fillText(
        "Platform: " +
        (level4TorqueSystem.selectedPlatform + 1),
        560,
        60
    );

    ctx.fillText(
        "Torque: " + physics.torque.toFixed(2),
        560,
        80
    );

    ctx.fillText(
        "Angular Speed: " +
        physics.angularVelocity.toFixed(4),
        560,
        100
    );

    ctx.restore();
}

// Phase 22 update
function phase22Update(ctx) {
    if (gameHUD.gameStatus !== "Running") return;

    updateLevel4TorquePhysics();

    applyPlayerGravity();
    checkGroundCollision();
    checkLevel4ObstacleCollision();
    checkScreenBoundaries();

    drawLevel4Environment(ctx);

    if (typeof drawPlayer === "function") {
        drawPlayer(ctx);
    } else if (typeof drawPlayerSprite === "function") {
        drawPlayerSprite(ctx);
    }

    drawLevel4TorqueHUD(ctx);
}
initializeLevel4Torque();
level4Update(ctx);
phase22Update(ctx);

// ==========================================
// PHASE 23: LEVEL 4 MOVING OBSTACLES
// ==========================================

const level4MovingObstacles = [
    {
        x: 300,
        y: 390,
        width: 35,
        height: 35,
        minX: 260,
        maxX: 430,
        speed: 2,
        direction: 1,
        movement: "horizontal"
    },
    {
        x: 510,
        y: 250,
        width: 35,
        height: 35,
        minX: 470,
        maxX: 650,
        speed: 1.8,
        direction: -1,
        movement: "horizontal"
    },
    {
        x: 570,
        y: 350,
        width: 35,
        height: 35,
        minY: 300,
        maxY: 450,
        speed: 1.5,
        direction: 1,
        movement: "vertical"
    }
];

const level4HazardSystem = {
    collisionCount: 0,
    warningVisible: false,
    lastCollisionTime: 0
};

// Reset moving obstacles
function resetLevel4MovingObstacles() {
    level4MovingObstacles[0].x = 300;
    level4MovingObstacles[0].direction = 1;

    level4MovingObstacles[1].x = 510;
    level4MovingObstacles[1].direction = -1;

    level4MovingObstacles[2].y = 350;
    level4MovingObstacles[2].direction = 1;

    level4HazardSystem.collisionCount = 0;
    level4HazardSystem.warningVisible = false;
    level4HazardSystem.lastCollisionTime = 0;

    updateLevel4HazardDisplay();
}

// Update moving obstacles
function updateLevel4MovingObstacles() {
    level4MovingObstacles.forEach(obstacle => {

        if (obstacle.movement === "horizontal") {
            obstacle.x += obstacle.speed * obstacle.direction;

            if (obstacle.x >= obstacle.maxX) {
                obstacle.x = obstacle.maxX;
                obstacle.direction = -1;
            }

            if (obstacle.x <= obstacle.minX) {
                obstacle.x = obstacle.minX;
                obstacle.direction = 1;
            }
        }

        if (obstacle.movement === "vertical") {
            obstacle.y += obstacle.speed * obstacle.direction;

            if (obstacle.y >= obstacle.maxY) {
                obstacle.y = obstacle.maxY;
                obstacle.direction = -1;
            }

            if (obstacle.y <= obstacle.minY) {
                obstacle.y = obstacle.minY;
                obstacle.direction = 1;
            }
        }
    });
}

// Draw moving obstacles
function drawLevel4MovingObstacles(ctx) {
    level4MovingObstacles.forEach((obstacle, index) => {
        ctx.save();

        ctx.fillStyle = "#ef4444";
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        ctx.strokeStyle = "#fecaca";
        ctx.lineWidth = 2;
        ctx.strokeRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        // Hazard symbol
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 18px Arial";
        ctx.fillText(
            "!",
            obstacle.x + 13,
            obstacle.y + 24
        );

        ctx.restore();
    });
}

// Check collisions with moving obstacles
function checkLevel4MovingObstacleCollision() {
    if (!player || !player.isAlive) return false;

    const now = Date.now();

    // Prevent repeated collision counting in consecutive frames
    if (now - level4HazardSystem.lastCollisionTime < 1000) {
        return false;
    }

    for (const obstacle of level4MovingObstacles) {
        if (checkRectangleCollision(player, obstacle)) {

            level4HazardSystem.collisionCount++;
            level4HazardSystem.warningVisible = true;
            level4HazardSystem.lastCollisionTime = now;

            // Reset player to starting position
            player.x = 65;
            player.y = 445;
            player.velocityX = 0;
            player.velocityY = 0;
            player.onGround = false;

            updateLevel4HazardDisplay();

            return true;
        }
    }

    return false;
}

// Update hazard information panel
function updateLevel4HazardDisplay() {
    const counter = document.getElementById(
        "level4HazardCounter"
    );

    const warning = document.getElementById(
        "level4HazardWarning"
    );

    if (counter) {
        counter.textContent =
            "Hazard Hits: " + level4HazardSystem.collisionCount;
    }

    if (warning) {
        warning.textContent =
            level4HazardSystem.warningVisible
                ? "Warning! Avoid moving obstacles."
                : "Avoid the moving hazards!";
    }
}

// Draw hazard HUD
function drawLevel4HazardHUD(ctx) {
    ctx.save();

    ctx.fillStyle = "rgba(127, 29, 29, 0.9)";
    ctx.fillRect(15, 105, 220, 48);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";

    ctx.fillText(
        "HAZARD HITS: " + level4HazardSystem.collisionCount,
        28,
        125
    );

    ctx.font = "12px Arial";
    ctx.fillText(
        "Avoid moving obstacles!",
        28,
        143
    );

    ctx.restore();
}

// Phase 23 update
function phase23Update(ctx) {
    if (gameHUD.gameStatus !== "Running") return;

    // Update Level 4 torque physics
    updateLevel4TorquePhysics();

    // Move hazards
    updateLevel4MovingObstacles();

    // Update player physics
    applyPlayerGravity();
    checkGroundCollision();
    checkLevel4ObstacleCollision();

    // Check moving obstacle collision
    checkLevel4MovingObstacleCollision();

    checkScreenBoundaries();

    // Draw environment
    drawLevel4Environment(ctx);
    drawLevel4MovingObstacles(ctx);

    if (typeof drawPlayer === "function") {
        drawPlayer(ctx);
    } else if (typeof drawPlayerSprite === "function") {
        drawPlayerSprite(ctx);
    }

    // Draw torque and hazard information
    drawLevel4TorqueHUD(ctx);
    drawLevel4HazardHUD(ctx);
}
initializeLevel4Torque();
resetLevel4MovingObstacles();
phase22Update(ctx);
phase23Update(ctx);

// ==========================================
// PHASE 24: LEVEL 4 FINAL CHALLENGE
// ==========================================

const level4Challenge = {
    completed: false,
    failed: false,
    progress: 0,
    platformsReady: false,
    hazardsCleared: false,
    destinationReached: false
};

// Reset Level 4 challenge
function resetLevel4Challenge() {
    level4Challenge.completed = false;
    level4Challenge.failed = false;
    level4Challenge.progress = 0;
    level4Challenge.platformsReady = false;
    level4Challenge.hazardsCleared = false;
    level4Challenge.destinationReached = false;

    const resultPanel = document.getElementById(
        "level4ResultPanel"
    );

    if (resultPanel) {
        resultPanel.style.display = "none";
    }

    updateLevel4ChallengeDisplay();
}

// Check whether all three platforms have rotated sufficiently
function checkLevel4Platforms() {
    return level4Environment.platforms.every(platform => {
        return Math.abs(platform.angle) >= 0.20;
    });
}

// Check whether the player has enough force energy
function checkLevel4Energy() {
    if (typeof forceResource !== "undefined") {
        return forceResource.remaining > 0;
    }

    return gameHUD.remainingForce > 0;
}

// Check destination collision
function checkLevel4Destination() {
    const destination = level4Environment.destination;

    const touching =
        player.x + player.width > destination.x &&
        player.x < destination.x + destination.width &&
        player.y + player.height >= destination.y &&
        player.y <= destination.y + 25;

    if (
        touching &&
        level4Challenge.platformsReady &&
        level4Challenge.hazardsCleared &&
        checkLevel4Energy()
    ) {
        level4Challenge.destinationReached = true;
        completeLevel4Challenge();
    }
}

// Update Level 4 challenge progress
function updateLevel4Challenge() {
    if (
        level4Challenge.completed ||
        level4Challenge.failed
    ) {
        return;
    }

    level4Challenge.platformsReady =
        checkLevel4Platforms();

    // Require all platforms to be rotated
    const platformProgress = level4Environment.platforms.reduce(
        (total, platform) => {
            return total +
                Math.min(Math.abs(platform.angle) / 0.20, 1);
        },
        0
    );

    const rotationPercentage =
        (platformProgress / 3) * 60;

    // Track hazards without allowing repeated hits to block progress
    level4Challenge.hazardsCleared =
        level4HazardSystem.collisionCount <= 3;

    const hazardPercentage =
        level4Challenge.hazardsCleared ? 20 : 0;

    // Check force energy
    const energyPercentage =
        checkLevel4Energy() ? 20 : 0;

    let progress = Math.round(
        rotationPercentage +
        hazardPercentage +
        energyPercentage
    );

    if (level4Challenge.destinationReached) {
        progress = 100;
    }

    level4Challenge.progress = progress;
    gameHUD.progress = progress;

    updateLevel4ChallengeDisplay();
}

// Update challenge panel
function updateLevel4ChallengeDisplay() {
    const objective = document.getElementById(
        "level4Objective"
    );

    const progressBar = document.getElementById(
        "level4ProgressBar"
    );

    const progressText = document.getElementById(
        "level4ProgressText"
    );

    if (objective) {
        if (level4Challenge.completed) {
            objective.textContent =
                "Congratulations! Final challenge completed.";
        } else if (!level4Challenge.platformsReady) {
            objective.textContent =
                "Rotate all three platforms by applying torque.";
        } else if (!level4Challenge.hazardsCleared) {
            objective.textContent =
                "Too many hazard hits! Restart and avoid the hazards.";
        } else if (!checkLevel4Energy()) {
            objective.textContent =
                "Force energy is empty. Restart the challenge.";
        } else {
            objective.textContent =
                "All platforms ready! Reach the final destination.";
        }
    }

    if (progressBar) {
        progressBar.style.width =
            level4Challenge.progress + "%";
    }

    if (progressText) {
        progressText.textContent =
            level4Challenge.progress + "%";
    }
}

// Complete Level 4
function completeLevel4Challenge() {
    if (level4Challenge.completed) return;

    level4Challenge.completed = true;
    level4Challenge.progress = 100;

    gameHUD.progress = 100;
    gameHUD.isCompleted = true;
    gameHUD.gameStatus = "Completed";
    gameHUD.playerStatus = "Completed";

    const resultPanel = document.getElementById(
        "level4ResultPanel"
    );

    const resultMessage = document.getElementById(
        "level4ResultMessage"
    );

    if (resultPanel) {
        resultPanel.style.display = "block";
    }

    if (resultMessage) {
        resultMessage.textContent =
            "Amazing! You completed Torque Tower. All four levels are finished!";
    }

    updateLevel4ChallengeDisplay();

    if (typeof completeSelectedLevel === "function") {
        completeSelectedLevel();
    }
}

// Fail Level 4
function failLevel4Challenge() {
    if (
        level4Challenge.completed ||
        level4Challenge.failed
    ) {
        return;
    }

    level4Challenge.failed = true;
    gameHUD.gameStatus = "Failed";
    gameHUD.playerStatus = "Failed";

    const resultPanel = document.getElementById(
        "level4ResultPanel"
    );

    const resultMessage = document.getElementById(
        "level4ResultMessage"
    );

    if (resultPanel) {
        resultPanel.style.display = "block";
    }

    if (resultMessage) {
        resultMessage.textContent =
            "Challenge failed! Restart Level 4 and try again.";
    }
}

// Restart Level 4
function restartLevel4Challenge() {
    initializeLevel4();

    if (typeof initializeLevel4Torque === "function") {
        initializeLevel4Torque();
    }

    resetLevel4MovingObstacles();
    resetLevel4Challenge();

    gameHUD.gameStatus = "Running";
    gameHUD.playerStatus = "Playing";
}

// Final Phase 24 update
function phase24Update(ctx) {
    if (
        level4Challenge.completed ||
        level4Challenge.failed
    ) {
        return;
    }

    if (gameHUD.gameStatus !== "Running") {
        return;
    }

    // Run Phase 23 environment, hazards and torque
    phase23Update(ctx);

    // Update challenge conditions
    updateLevel4Challenge();

    // Check final destination
    checkLevel4Destination();

    // Check timer failure
    if (gameHUD.gameStatus === "Failed") {
        failLevel4Challenge();
    }
}
resetLevel4
challenge();
phase23Update(ctx);
phase24Update(ctx);

// ==========================================
// PHASE 25: FINAL GAME COMPLETION
// ==========================================

// Overall game completion system
const torqueTowerFinal = {
    gameCompleted: false,
    soundEnabled: true,
    startTime: Date.now(),
    completionTime: 0,
    totalAttempts: 0
};

// Track level completion
function getTorqueTowerCompletedLevels() {
    if (
        typeof levelProgress !== "undefined" &&
        Array.isArray(levelProgress.completedLevels)
    ) {
        return levelProgress.completedLevels.length;
    }

    return 0;
}

// Calculate total game time
function getTorqueTowerGameTime() {
    const elapsed = torqueTowerFinal.gameCompleted
        ? torqueTowerFinal.completionTime
        : Math.floor((Date.now() - torqueTowerFinal.startTime) / 1000);

    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    return minutes + "m " + seconds + "s";
}

// Show final victory screen
function showTorqueTowerVictory() {
    if (torqueTowerFinal.gameCompleted) return;

    torqueTowerFinal.gameCompleted = true;

    torqueTowerFinal.completionTime = Math.floor(
        (Date.now() - torqueTowerFinal.startTime) / 1000
    );

    if (typeof gameHUD !== "undefined") {
        gameHUD.gameStatus = "Completed";
        gameHUD.playerStatus = "Completed";
        gameHUD.isCompleted = true;
        gameHUD.progress = 100;
    }

    const victoryScreen = document.getElementById(
        "torqueTowerVictory"
    );

    const timeElement = document.getElementById(
        "finalGameTime"
    );

    const levelElement = document.getElementById(
        "finalCompletedLevels"
    );

    if (timeElement) {
        timeElement.textContent = getTorqueTowerGameTime();
    }

    if (levelElement) {
        levelElement.textContent =
            getTorqueTowerCompletedLevels() + " / 4";
    }

    if (victoryScreen) {
        victoryScreen.style.display = "flex";
    }

    console.log("Congratulations! Torque Tower completed!");
}

// Start a new complete game
function startNewTorqueTowerGame() {
    torqueTowerFinal.gameCompleted = false;
    torqueTowerFinal.startTime = Date.now();
    torqueTowerFinal.completionTime = 0;
    torqueTowerFinal.totalAttempts = 0;

    if (typeof resetLevelProgress === "function") {
        resetLevelProgress();
    } else if (
        typeof levelProgress !== "undefined"
    ) {
        levelProgress.completedLevels = [];
        levelProgress.unlockedLevel = 1;

        if (typeof saveLevelProgress === "function") {
            saveLevelProgress();
        }
    }

    const victoryScreen = document.getElementById(
        "torqueTowerVictory"
    );

    if (victoryScreen) {
        victoryScreen.style.display = "none";
    }

    if (typeof returnToLevelSelection === "function") {
        returnToLevelSelection();
    }

    console.log("New Torque Tower game started.");
}

// Return to level selection
function returnFromVictory() {
    const victoryScreen = document.getElementById(
        "torqueTowerVictory"
    );

    if (victoryScreen) {
        victoryScreen.style.display = "none";
    }

    if (typeof returnToLevelSelection === "function") {
        returnToLevelSelection();
    }
}

// Sound control
function toggleTorqueTowerSound() {
    torqueTowerFinal.soundEnabled =
        !torqueTowerFinal.soundEnabled;

    const button = document.getElementById(
        "finalSoundButton"
    );

    if (button) {
        button.textContent = torqueTowerFinal.soundEnabled
            ? "Sound: ON"
            : "Sound: OFF";
    }
}

// Draw final game information on canvas
function drawTorqueTowerFinalHUD(ctx) {
    if (!ctx || torqueTowerFinal.gameCompleted) return;

    ctx.save();

    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(285, 555, 230, 30);

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "TORQUE TOWER",
        400,
        575
    );

    ctx.restore();
}

// Final game completion check
function checkTorqueTowerFinalCompletion() {
    if (torqueTowerFinal.gameCompleted) return;

    const allLevelsCompleted =
        typeof levelProgress !== "undefined" &&
        Array.isArray(levelProgress.completedLevels) &&
        levelProgress.completedLevels.length >= 4;

    if (allLevelsCompleted) {
        showTorqueTowerVictory();
    }
}

// Phase 25 final update
function phase25Update(ctx) {
    if (torqueTowerFinal.gameCompleted) return;

    // Run the existing Level 4 final challenge
    phase24Update(ctx);

    // Check overall game completion
    checkTorqueTowerFinalCompletion();

    // Draw final game HUD
    drawTorqueTowerFinalHUD(ctx);
}

// Initialize final game system
function initializeTorqueTowerFinal() {
    torqueTowerFinal.gameCompleted = false;
    torqueTowerFinal.startTime = Date.now();
    torqueTowerFinal.completionTime = 0;

    const victoryScreen = document.getElementById(
        "torqueTowerVictory"
    );

    if (victoryScreen) {
        victoryScreen.style.display = "none";
    }
}
initializeTorqueTowerFinal();
phase24Update(ctx);
phase25Update(ctx);
showTorqueTowerVictory();

