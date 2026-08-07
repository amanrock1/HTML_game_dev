// --- Canvas & Setup ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;

const STUDENT_NAME = "Aman Kumar Prabhat";
const REG_NO = "24BCG10092";
const GAME_TITLE = "CYBER RUNNER 2D";

// --- Color Palette (Clean 5-Color System) ---
const PALETTE = {
    bg: '#1e1e2e',
    outline: '#11111b',
    platform: '#313244',
    platformTop: '#45475a',
    player: '#89b4fa',
    playerVisor: '#cba6f7',
    playerHyper: '#f9e2af',
    enemy: '#f38ba8',
    enemyVisor: '#181825',
    portal: '#a6e3a1',
    coin: '#f9e2af',
    health: '#f38ba8',
    powerup: '#cba6f7',
    crate: '#fab387',
    textLabel: '#a6adc8',
    textVal: '#cdd6f4'
};

// --- Game State ---
let gameState = 'TITLE'; // 'TITLE', 'INSTRUCTIONS', 'PLAYING', 'STAGE_CLEAR', 'GAMEOVER', 'VICTORY'
let currentStage = 1;
const TOTAL_STAGES = 5;
let score = 0;

let screenShakeTimer = 0;
let screenShakeIntensity = 0;

function triggerScreenShake(intensity = 4, duration = 8) {
    screenShakeIntensity = intensity;
    screenShakeTimer = duration;
}

// --- Player Character Object ---
const player = {
    x: 60,
    y: 400,
    width: 28,
    height: 42,
    vx: 0,
    vy: 0,
    speed: 3.4,
    jumpForce: 10.8,
    gravity: 0.48,
    isGrounded: false,
    coyoteTimer: 0,
    jumpBuffer: 0,
    facing: 'right',
    scaleX: 1,
    scaleY: 1,
    animTimer: 0,
    hp: 3,
    maxHp: 3,
    invincibleTimer: 0,
    powerupTimer: 0
};

// Level & Interactive Elements
let platforms = [];
let movingPlatforms = [];
let springs = [];
let crates = [];
let switches = [];
let gates = [];
let spikes = [];
let enemies = [];
let boss = null;
let collectibles = [];
let projectiles = [];
let enemyProjectiles = [];
let particles = [];
let floatingTexts = [];
let portal = { x: 0, y: 0, width: 36, height: 48 };

// --- Input Handling ---
const keys = { left: false, right: false, jump: false, shoot: false };

window.addEventListener('keydown', (e) => {
    initAudio();

    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        player.jumpBuffer = 6;
        keys.jump = true;
    }
    if (e.code === 'KeyF' || e.code === 'KeyJ' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        if (!keys.shoot && gameState === 'PLAYING') fireProjectile();
        keys.shoot = true;
    }
    if (e.code === 'KeyM') {
        isMuted = !isMuted;
        addFloatingText(CANVAS_WIDTH / 2, 80, isMuted ? 'MUTED' : 'UNMUTED', '#cdd6f4');
    }
    if (e.code === 'Space' || e.code === 'Enter') {
        if (gameState === 'TITLE') {
            gameState = 'INSTRUCTIONS';
        } else if (gameState === 'INSTRUCTIONS') {
            resetGame(1);
            gameState = 'PLAYING';
        } else if (gameState === 'GAMEOVER' || gameState === 'VICTORY') {
            gameState = 'TITLE';
        } else if (gameState === 'STAGE_CLEAR') {
            if (currentStage < TOTAL_STAGES) {
                loadStage(currentStage + 1);
                gameState = 'PLAYING';
            } else {
                gameState = 'VICTORY';
            }
        }
    }
    if (e.code === 'KeyI') {
        if (gameState === 'TITLE' || gameState === 'PLAYING') {
            gameState = gameState === 'INSTRUCTIONS' ? 'PLAYING' : 'INSTRUCTIONS';
        }
    }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') keys.jump = false;
    if (e.code === 'KeyF' || e.code === 'KeyJ' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.shoot = false;
});

// --- Helper Functions ---
function addFloatingText(x, y, text, color = PALETTE.textVal) {
    floatingTexts.push({ x, y, text, color, alpha: 1, life: 40 });
}

function spawnParticles(x, y, color, count = 6, size = 3) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.5) * 5,
            color, size, alpha: 1, life: 22
        });
    }
}

function loadStage(stageNum) {
    currentStage = stageNum;
    const data = stageData[stageNum];

    platforms = JSON.parse(JSON.stringify(data.platforms || []));
    movingPlatforms = JSON.parse(JSON.stringify(data.movingPlatforms || []));
    springs = JSON.parse(JSON.stringify(data.springs || []));
    crates = JSON.parse(JSON.stringify(data.crates || []));
    switches = JSON.parse(JSON.stringify(data.switches || []));
    gates = JSON.parse(JSON.stringify(data.gates || []));
    spikes = JSON.parse(JSON.stringify(data.spikes || []));
    enemies = JSON.parse(JSON.stringify(data.enemies || []));
    boss = data.boss ? JSON.parse(JSON.stringify(data.boss)) : null;
    collectibles = JSON.parse(JSON.stringify(data.collectibles || []));
    portal = { ...data.portal };

    enemies.forEach(e => {
        e.vx = e.vx > 0 ? 0.9 : -0.9;
        e.shootTimer = 90 + Math.floor(Math.random() * 90);
    });

    projectiles = [];
    enemyProjectiles = [];
    particles = [];
    floatingTexts = [];

    player.x = 60; player.y = 400;
    player.vx = 0; player.vy = 0;
    player.invincibleTimer = 60;
    player.powerupTimer = 0;
    player.coyoteTimer = 0;
    player.jumpBuffer = 0;
}

function resetGame(stage = 1) {
    score = 0;
    player.hp = 3;
    loadStage(stage);
}

function fireProjectile() {
    playShootSound();
    let pX = player.facing === 'right' ? player.x + player.width + 2 : player.x - 12;
    let pY = player.y + 18;
    let vx = player.facing === 'right' ? 9 : -9;

    let pColor = player.powerupTimer > 0 ? PALETTE.powerup : PALETTE.player;

    if (player.powerupTimer > 0) {
        projectiles.push({ x: pX, y: pY, width: 10, height: 6, vx: vx, vy: 0, life: 60, color: pColor });
        projectiles.push({ x: pX, y: pY - 4, width: 10, height: 6, vx: vx, vy: -1.6, life: 60, color: pColor });
        projectiles.push({ x: pX, y: pY + 4, width: 10, height: 6, vx: vx, vy: 1.6, life: 60, color: pColor });
    } else {
        projectiles.push({ x: pX, y: pY, width: 10, height: 6, vx: vx, vy: 0, life: 60, color: pColor });
    }
}

// --- Physics & Game Loop Logic ---
function update() {
    if (gameState !== 'PLAYING') return;

    player.animTimer += 0.12;
    if (player.powerupTimer > 0) player.powerupTimer--;
    if (player.invincibleTimer > 0) player.invincibleTimer--;

    if (player.isGrounded) {
        player.coyoteTimer = 6;
    } else if (player.coyoteTimer > 0) {
        player.coyoteTimer--;
    }

    if (player.jumpBuffer > 0) player.jumpBuffer--;

    if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
        player.vy = -player.jumpForce;
        player.isGrounded = false;
        player.coyoteTimer = 0;
        player.jumpBuffer = 0;
        player.scaleX = 0.8; player.scaleY = 1.2;
        playJumpSound();
    }

    movingPlatforms.forEach(mPlat => {
        if (mPlat.vx) {
            mPlat.x += mPlat.vx;
            if (mPlat.x <= mPlat.minX || mPlat.x >= mPlat.maxX) mPlat.vx = -mPlat.vx;
        }
        if (mPlat.vy) {
            mPlat.y += mPlat.vy;
            if (mPlat.y <= mPlat.minY || mPlat.y >= mPlat.maxY) mPlat.vy = -mPlat.vy;
        }
    });

    let targetSpeed = player.powerupTimer > 0 ? player.speed * 1.15 : player.speed;
    let targetVx = 0;
    if (keys.left) { targetVx = -targetSpeed; player.facing = 'left'; }
    if (keys.right) { targetVx = targetSpeed; player.facing = 'right'; }

    player.vx += (targetVx - player.vx) * 0.20;
    player.x += player.vx;
    checkHorizontalCollisions();

    player.vy += player.gravity;
    let wasGrounded = player.isGrounded;
    player.isGrounded = false;
    player.y += player.vy;

    checkVerticalCollisions();
    checkMovingPlatformCollisions();

    springs.forEach(s => {
        if (isOverlapping(player, s)) {
            player.vy = -14.0;
            player.isGrounded = false;
            player.scaleX = 0.7; player.scaleY = 1.3;
            playSpringSound();
            spawnParticles(s.x + s.width / 2, s.y, PALETTE.coin, 8, 3);
            addFloatingText(s.x + s.width / 2, s.y - 10, 'BOING!', PALETTE.coin);
        }
    });

    switches.forEach(sw => {
        if (!sw.activated && isOverlapping(player, sw)) {
            sw.activated = true;
            playSwitchSound();
            addFloatingText(sw.x, sw.y - 15, 'GATE UNLOCKED!', PALETTE.portal);
            spawnParticles(sw.x + sw.width / 2, sw.y, PALETTE.portal, 10, 3);
            
            let allSwitches = switches.every(s => s.activated);
            if (allSwitches) gates.forEach(g => g.active = false);
        }
    });

    if (player.invincibleTimer <= 0) {
        spikes.forEach(sp => {
            if (isOverlapping(player, sp)) {
                takeDamage();
            }
        });
    }

    if (!wasGrounded && player.isGrounded) {
        player.scaleX = 1.2; player.scaleY = 0.8;
        spawnParticles(player.x + 14, player.y + 42, PALETTE.platformTop, 4, 2);
    }
    player.scaleX += (1 - player.scaleX) * 0.15;
    player.scaleY += (1 - player.scaleY) * 0.15;

    enemies.forEach(enemy => {
        enemy.x += enemy.vx;
        if (enemy.x <= enemy.minX || enemy.x >= enemy.maxX) {
            enemy.vx = -enemy.vx;
            enemy.facing = enemy.vx > 0 ? 'right' : 'left';
        }

        enemy.shootTimer--;
        if (enemy.shootTimer <= 0) {
            enemy.shootTimer = 140 + Math.floor(Math.random() * 80);
            let eVx = enemy.facing === 'right' ? 5.5 : -5.5;
            enemyProjectiles.push({
                x: enemy.facing === 'right' ? enemy.x + enemy.width : enemy.x - 10,
                y: enemy.y + 14,
                width: 10,
                height: 6,
                vx: eVx,
                life: 90
            });
        }

        if (player.invincibleTimer <= 0 && isOverlapping(player, enemy)) {
            takeDamage();
        }
    });

    if (boss && boss.hp > 0) {
        boss.x += boss.vx;
        if (boss.x <= 200 || boss.x >= 700) {
            boss.vx = -boss.vx;
            boss.facing = boss.vx > 0 ? 'right' : 'left';
        }

        boss.shootTimer--;
        if (boss.shootTimer <= 0) {
            boss.shootTimer = 100;
            let bVx = boss.facing === 'right' ? 6 : -6;
            enemyProjectiles.push({ x: boss.x + (boss.facing === 'right' ? boss.width : -10), y: boss.y + 20, width: 12, height: 6, vx: bVx, life: 90 });
            enemyProjectiles.push({ x: boss.x + (boss.facing === 'right' ? boss.width : -10), y: boss.y + 36, width: 12, height: 6, vx: bVx, life: 90 });
        }

        if (player.invincibleTimer <= 0 && isOverlapping(player, boss)) {
            takeDamage();
        }
    }

    for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
        let ep = enemyProjectiles[i];
        ep.x += ep.vx;
        ep.life--;

        if (ep.x < 0 || ep.x > CANVAS_WIDTH || ep.life <= 0) {
            enemyProjectiles.splice(i, 1);
            continue;
        }

        if (player.invincibleTimer <= 0 && isOverlapping(player, ep)) {
            spawnParticles(ep.x, ep.y, PALETTE.enemy, 8);
            takeDamage();
            enemyProjectiles.splice(i, 1);
        }
    }

    for (let i = projectiles.length - 1; i >= 0; i--) {
        let p = projectiles[i];
        p.x += p.vx; p.y += (p.vy || 0); p.life--;

        if (p.x < 0 || p.x > CANVAS_WIDTH || p.life <= 0) {
            projectiles.splice(i, 1);
            continue;
        }

        let hitCrate = false;
        for (let k = crates.length - 1; k >= 0; k--) {
            let crate = crates[k];
            if (isOverlapping(p, crate)) {
                hitCrate = true;
                crate.hp--;
                playExplosionSound();
                spawnParticles(crate.x + 12, crate.y + 12, PALETTE.crate, 6, 3);

                if (crate.hp <= 0) {
                    addFloatingText(crate.x, crate.y, 'BROKEN', PALETTE.crate);
                    let types = ['coin', 'health', 'powerup'];
                    let droppedType = types[Math.floor(Math.random() * types.length)];
                    collectibles.push({ x: crate.x + 12, y: crate.y + 12, size: 16, type: droppedType });
                    crates.splice(k, 1);
                }
                projectiles.splice(i, 1);
                break;
            }
        }
        if (hitCrate) continue;

        if (boss && boss.hp > 0 && isOverlapping(p, boss)) {
            boss.hp--;
            playExplosionSound();
            triggerScreenShake(5, 10);
            addFloatingText(boss.x + boss.width / 2, boss.y, '-1 HP', PALETTE.enemy);
            spawnParticles(boss.x + boss.width / 2, boss.y + boss.height / 2, PALETTE.enemy, 10, 3);
            projectiles.splice(i, 1);

            if (boss.hp <= 0) {
                playVictorySound();
                triggerScreenShake(8, 15);
                addFloatingText(boss.x + boss.width / 2, boss.y, 'BOSS DEFEATED! +1000', PALETTE.portal);
                spawnParticles(boss.x + boss.width / 2, boss.y + boss.height / 2, PALETTE.portal, 25, 4);
                score += 1000;
            }
            continue;
        }

        for (let j = enemies.length - 1; j >= 0; j--) {
            let enemy = enemies[j];
            if (isOverlapping(p, enemy)) {
                playExplosionSound();
                triggerScreenShake(4, 8);
                addFloatingText(enemy.x, enemy.y, '+150', PALETTE.enemy);
                spawnParticles(enemy.x + 13, enemy.y + 15, PALETTE.enemy, 10, 3);
                enemies.splice(j, 1);
                projectiles.splice(i, 1);
                score += 150;
                break;
            }
        }
    }

    for (let i = collectibles.length - 1; i >= 0; i--) {
        let c = collectibles[i];
        if (isOverlapping(player, { x: c.x - c.size / 2, y: c.y - c.size / 2, width: c.size, height: c.size })) {
            if (c.type === 'coin') {
                playCoinSound(); score += 50;
                addFloatingText(c.x, c.y, '+50 GOLD', PALETTE.coin);
            } else if (c.type === 'health') {
                playPowerupSound(); if (player.hp < player.maxHp) player.hp++;
                addFloatingText(c.x, c.y, '+1 HP', PALETTE.health);
            } else if (c.type === 'powerup') {
                playPowerupSound(); player.powerupTimer = 450;
                addFloatingText(c.x, c.y, 'TRIPLE SHOT!', PALETTE.powerup);
            }
            spawnParticles(c.x, c.y, PALETTE.textVal, 6);
            collectibles.splice(i, 1);
        }
    }

    if (player.y > CANVAS_HEIGHT + 40) takeDamage();

    let gateActive = gates.some(g => g.active);
    let bossAlive = boss && boss.hp > 0;
    if (!gateActive && !bossAlive && isOverlapping(player, portal)) {
        playVictorySound();
        if (currentStage < TOTAL_STAGES) {
            gameState = 'STAGE_CLEAR';
        } else {
            gameState = 'VICTORY';
        }
    }

    particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.life--; });
    particles = particles.filter(p => p.life > 0);

    floatingTexts.forEach(ft => { ft.y -= 0.8; ft.life--; });
    floatingTexts = floatingTexts.filter(ft => ft.life > 0);
}

function takeDamage() {
    playHurtSound();
    player.hp--;
    player.invincibleTimer = 90;
    triggerScreenShake(6, 10);
    addFloatingText(player.x, player.y, '-1 HP', PALETTE.enemy);
    spawnParticles(player.x + 14, player.y + 20, PALETTE.enemy, 10);
    player.vy = -4.5;

    if (player.hp <= 0) {
        gameState = 'GAMEOVER';
    } else if (player.y > CANVAS_HEIGHT) {
        player.x = 60; player.y = 400; player.vx = 0; player.vy = 0;
    }
}

function isOverlapping(rect1, rect2) {
    let w1 = rect1.width || 10;
    let h1 = rect1.height || 6;
    let w2 = rect2.width || 26;
    let h2 = rect2.height || 30;

    return rect1.x < rect2.x + w2 &&
           rect1.x + w1 > rect2.x &&
           rect1.y < rect2.y + h2 &&
           rect1.y + h1 > rect2.y;
}

function checkHorizontalCollisions() {
    platforms.concat(crates).forEach(plat => {
        if (isOverlapping(player, plat)) {
            if (player.vx > 0) player.x = plat.x - player.width;
            else if (player.vx < 0) player.x = plat.x + plat.width;
            player.vx = 0;
        }
    });
}

function checkVerticalCollisions() {
    platforms.concat(crates).forEach(plat => {
        if (isOverlapping(player, plat)) {
            if (player.vy > 0) {
                player.y = plat.y - player.height;
                player.vy = 0;
                player.isGrounded = true;
            } else if (player.vy < 0) {
                player.y = plat.y + plat.height;
                player.vy = 0;
            }
        }
    });
}

function checkMovingPlatformCollisions() {
    movingPlatforms.forEach(mPlat => {
        if (isOverlapping(player, mPlat)) {
            if (player.vy > 0) {
                player.y = mPlat.y - player.height;
                player.vy = 0;
                player.isGrounded = true;
                if (mPlat.vx) player.x += mPlat.vx;
            }
        }
    });
}

// Main Render Loop
function render() {
    ctx.save();
    if (screenShakeTimer > 0) {
        screenShakeTimer--;
        ctx.translate((Math.random() - 0.5) * screenShakeIntensity, (Math.random() - 0.5) * screenShakeIntensity);
    }

    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    platforms.forEach(plat => {
        ctx.fillStyle = PALETTE.outline;
        ctx.fillRect(plat.x + 2, plat.y + 2, plat.width, plat.height);

        ctx.fillStyle = PALETTE.platform;
        ctx.fillRect(plat.x, plat.y, plat.width, plat.height);

        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        ctx.strokeRect(plat.x, plat.y, plat.width, plat.height);

        ctx.fillStyle = PALETTE.platformTop;
        ctx.fillRect(plat.x + 2, plat.y + 2, plat.width - 4, 3);
    });

    movingPlatforms.forEach(mPlat => {
        ctx.fillStyle = PALETTE.outline;
        ctx.fillRect(mPlat.x + 2, mPlat.y + 2, mPlat.width, mPlat.height);

        ctx.fillStyle = PALETTE.portal;
        ctx.fillRect(mPlat.x, mPlat.y, mPlat.width, mPlat.height);

        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        ctx.strokeRect(mPlat.x, mPlat.y, mPlat.width, mPlat.height);
    });

    springs.forEach(s => {
        ctx.fillStyle = PALETTE.coin;
        ctx.fillRect(s.x, s.y, s.width, s.height);
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        ctx.strokeRect(s.x, s.y, s.width, s.height);
    });

    crates.forEach(c => {
        ctx.fillStyle = PALETTE.crate;
        ctx.fillRect(c.x, c.y, c.width, c.height);
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        ctx.strokeRect(c.x, c.y, c.width, c.height);

        ctx.beginPath();
        ctx.moveTo(c.x + 4, c.y + 4); ctx.lineTo(c.x + c.width - 4, c.y + c.height - 4);
        ctx.moveTo(c.x + c.width - 4, c.y + 4); ctx.lineTo(c.x + 4, c.y + c.height - 4);
        ctx.stroke();
    });

    switches.forEach(sw => {
        ctx.fillStyle = sw.activated ? PALETTE.portal : PALETTE.enemy;
        ctx.fillRect(sw.x, sw.y, sw.width, sw.height);
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        ctx.strokeRect(sw.x, sw.y, sw.width, sw.height);
    });

    gates.forEach(g => {
        if (g.active) {
            ctx.fillStyle = PALETTE.enemy;
            ctx.fillRect(g.x, g.y, g.width, g.height);
            ctx.strokeStyle = PALETTE.outline;
            ctx.lineWidth = 2;
            ctx.strokeRect(g.x, g.y, g.width, g.height);

            ctx.fillStyle = PALETTE.outline;
            ctx.font = '9px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.fillText('LOCKED', g.x + g.width / 2, g.y + g.height / 2 + 3);
        }
    });

    spikes.forEach(sp => {
        ctx.fillStyle = PALETTE.enemy;
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        for (let i = 0; i < sp.width; i += 12) {
            ctx.beginPath();
            ctx.moveTo(sp.x + i, sp.y + sp.height);
            ctx.lineTo(sp.x + i + 6, sp.y);
            ctx.lineTo(sp.x + i + 12, sp.y + sp.height);
            ctx.closePath();
            ctx.fill(); ctx.stroke();
        }
    });

    let bossAlive = boss && boss.hp > 0;
    if (!bossAlive) {
        ctx.fillStyle = PALETTE.portal;
        ctx.fillRect(portal.x, portal.y, portal.width, portal.height);
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2;
        ctx.strokeRect(portal.x, portal.y, portal.width, portal.height);
        ctx.fillStyle = PALETTE.outline;
        ctx.fillRect(portal.x + 8, portal.y + 8, portal.width - 16, portal.height - 16);
    }

    collectibles.forEach(c => {
        let cColor = c.type === 'coin' ? PALETTE.coin : c.type === 'health' ? PALETTE.health : PALETTE.powerup;
        ctx.fillStyle = cColor;
        ctx.beginPath(); ctx.arc(c.x, c.y, c.size / 2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2; ctx.stroke();
    });

    projectiles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.width, p.height);
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2; ctx.strokeRect(p.x, p.y, p.width, p.height);
    });

    enemyProjectiles.forEach(ep => {
        ctx.fillStyle = PALETTE.enemy;
        ctx.fillRect(ep.x, ep.y, ep.width, ep.height);
        ctx.strokeStyle = PALETTE.outline;
        ctx.lineWidth = 2; ctx.strokeRect(ep.x, ep.y, ep.width, ep.height);
    });

    particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    enemies.forEach(enemy => {
        drawEnemySprite(enemy);
    });

    if (boss && boss.hp > 0) {
        drawBossSprite(boss);
    }

    if (player.invincibleTimer % 6 < 3) {
        drawPlayerSprite();
    }

    floatingTexts.forEach(ft => {
        ctx.save();
        ctx.font = '9px "Press Start 2P", monospace';
        ctx.fillStyle = ft.color;
        ctx.textAlign = 'center';
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
    });

    drawHUD();
    ctx.restore();
}

function gameLoop() {
    if (gameState === 'TITLE') {
        drawTitleScreen();
    } else if (gameState === 'INSTRUCTIONS') {
        drawInstructionsScreen();
    } else if (gameState === 'PLAYING') {
        update();
        render();
    } else if (gameState === 'STAGE_CLEAR') {
        let nextText = currentStage < TOTAL_STAGES ? `PRESS SPACE FOR STAGE ${currentStage + 1}` : "PRESS SPACE TO COMPLETE MISSION";
        let stageName = stageData[currentStage] ? stageData[currentStage].name : `STAGE ${currentStage}`;
        drawMenuScreen(`${stageName} CLEARED!`, `SCORE: ${score}`, nextText, PALETTE.portal);
    } else if (gameState === 'GAMEOVER') {
        drawMenuScreen("GAME OVER", `FINAL SCORE: ${score}`, "PRESS SPACE TO RESTART", PALETTE.enemy);
    } else if (gameState === 'VICTORY') {
        drawMenuScreen("MISSION ACCOMPLISHED!", `FINAL SCORE: ${score}`, "PRESS SPACE TO PLAY AGAIN", PALETTE.portal);
    }
    requestAnimationFrame(gameLoop);
}

loadStage(1);
gameLoop();
