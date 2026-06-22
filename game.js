// Core game setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game state
const gameState = {
    player: {
        x: 400,
        y: 500,
        width: 40,
        height: 60,
        rotation: 0,
        speed: 0,
        maxSpeed: 5,
        angularVelocity: 0
    },
    bullets: [],
    enemies: [
        {x: 200, y: 100, width: 40, height: 60}
    ]
};

// Input handling
const keys = {};
window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);

// Game loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Player movement
    if (keys['ArrowUp']) gameState.player.speed += 0.1;
    if (keys['ArrowDown']) gameState.player.speed -= 0.1;
    if (keys['ArrowLeft']) gameState.player.angularVelocity = -0.05;
    if (keys['ArrowRight']) gameState.player.angularVelocity = 0.05;
    if (keys[' ']) fireBullet();

    // Apply physics
    gameState.player.speed *= 0.98; // Friction
    gameState.player.rotation += gameState.player.angularVelocity;
    gameState.player.x += Math.sin(gameState.player.rotation) * gameState.player.speed;
    gameState.player.y -= Math.cos(gameState.player.rotation) * gameState.player.speed;

    // Keep player on screen
    gameState.player.x = (gameState.player.x + canvas.width) % canvas.width;
    gameState.player.y = (gameState.player.y + canvas.height) % canvas.height;

    // Draw player tank
    ctx.save();
    ctx.translate(gameState.player.x, gameState.player.y);
    ctx.rotate(gameState.player.rotation);
    ctx.fillStyle = '#00F';
    ctx.fillRect(-gameState.player.width/2, -gameState.player.height/2, gameState.player.width, gameState.player.height);
    ctx.restore();

    // Draw enemies
    gameState.enemies.forEach(enemy => {
        ctx.fillStyle = '#F00';
        ctx.fillRect(enemy.x - enemy.width/2, enemy.y - enemy.height/2, enemy.width, enemy.height);
    });

    requestAnimationFrame(gameLoop);
}

function fireBullet() {
    const {x, y, rotation} = gameState.player;
    gameState.bullets.push({
        x,
        y,
        dx: Math.sin(rotation) * 7,
        dy: -Math.cos(rotation) * 7
    });
}

// Start game
gameLoop();