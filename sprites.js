// --- Render Visuals & Custom Sprites ---

// Draw Player Character Sprite (2px Dark Outline + Distinct Visor)
function drawPlayerSprite() {
    ctx.save();
    let pCenterX = player.x + player.width / 2;
    let pCenterY = player.y + player.height;

    ctx.translate(pCenterX, pCenterY);
    ctx.scale(player.scaleX, player.scaleY);

    let mainColor = player.powerupTimer > 0 ? PALETTE.playerHyper : PALETTE.player;

    // Drop shadow
    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(-player.width / 2 + 2, -player.height + 2, player.width, player.height);

    // Body Fill
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.roundRect(-player.width / 2, -player.height, player.width, player.height, 4);
    ctx.fill();

    // 2px Dark Outline
    ctx.strokeStyle = PALETTE.outline;
    ctx.lineWidth = 2;
    ctx.strokeRect(-player.width / 2, -player.height, player.width, player.height);

    // Visor Cutout & Eye Dot
    let visorX = player.facing === 'right' ? 2 : -10;
    ctx.fillStyle = PALETTE.enemyVisor;
    ctx.fillRect(visorX, -player.height + 8, 10, 6);
    ctx.fillStyle = PALETTE.playerVisor;
    ctx.fillRect(visorX + (player.facing === 'right' ? 6 : 2), -player.height + 10, 3, 3);

    // Belt line detail
    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(-player.width / 2, -player.height + 26, player.width, 3);

    ctx.restore();
}

// Draw Enemy Robot Sprite
function drawEnemySprite(enemy) {
    ctx.save();

    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(enemy.x + 2, enemy.y + 2, enemy.width, enemy.height);

    ctx.fillStyle = PALETTE.enemy;
    ctx.beginPath();
    ctx.roundRect(enemy.x, enemy.y, enemy.width, enemy.height, 4);
    ctx.fill();

    ctx.strokeStyle = PALETTE.outline;
    ctx.lineWidth = 2;
    ctx.strokeRect(enemy.x, enemy.y, enemy.width, enemy.height);

    let eyeX = enemy.facing === 'right' ? enemy.x + 14 : enemy.x + 2;
    ctx.fillStyle = PALETTE.enemyVisor;
    ctx.fillRect(eyeX, enemy.y + 6, 10, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(eyeX + (enemy.facing === 'right' ? 6 : 2), enemy.y + 8, 3, 3);

    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(enemy.x, enemy.y + 18, enemy.width, 2);

    ctx.restore();
}

// Draw Stage 5 Mech Boss Sprite
function drawBossSprite(b) {
    ctx.save();

    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(b.x + 3, b.y + 3, b.width, b.height);

    ctx.fillStyle = PALETTE.enemy;
    ctx.fillRect(b.x, b.y, b.width, b.height);
    ctx.strokeStyle = PALETTE.outline;
    ctx.lineWidth = 3;
    ctx.strokeRect(b.x, b.y, b.width, b.height);

    ctx.fillStyle = PALETTE.enemyVisor;
    let bVisorX = b.facing === 'right' ? b.x + 30 : b.x + 6;
    ctx.fillRect(bVisorX, b.y + 12, 28, 14);

    ctx.fillStyle = PALETTE.powerup;
    ctx.fillRect(bVisorX + (b.facing === 'right' ? 18 : 4), b.y + 16, 6, 6);

    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(b.x, b.y + 32, b.width, 4);

    ctx.restore();
}

// Draw Top HUD Bar
function drawHUD() {
    ctx.save();

    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(0, 0, CANVAS_WIDTH, 36);

    ctx.font = '9px "Press Start 2P", monospace';
    ctx.textAlign = 'left';

    ctx.fillStyle = PALETTE.textLabel;
    ctx.fillText('HP:', 12, 23);
    ctx.fillStyle = PALETTE.textVal;
    ctx.fillText(`${player.hp}/${player.maxHp}`, 42, 23);

    ctx.fillStyle = PALETTE.textLabel;
    ctx.fillText('SCORE:', 100, 23);
    ctx.fillStyle = PALETTE.textVal;
    ctx.fillText(`${score}`, 165, 23);

    ctx.fillStyle = PALETTE.textLabel;
    ctx.fillText('STAGE:', 245, 23);
    ctx.fillStyle = PALETTE.textVal;
    ctx.fillText(`${currentStage}/${TOTAL_STAGES}`, 310, 23);

    if (player.powerupTimer > 0) {
        ctx.fillStyle = PALETTE.powerup;
        ctx.fillText(`TRIPLE:${Math.ceil(player.powerupTimer / 60)}s`, 380, 23);
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.player;
    ctx.fillText(`${STUDENT_NAME} (${REG_NO})`, CANVAS_WIDTH - 12, 23);

    // Stage 5 Boss Health Bar
    if (boss && boss.hp > 0) {
        let barW = 220;
        let barX = CANVAS_WIDTH / 2 - barW / 2;
        let barY = 44;

        ctx.fillStyle = PALETTE.outline;
        ctx.fillRect(barX - 2, barY - 2, barW + 4, 16);

        ctx.fillStyle = '#45475a';
        ctx.fillRect(barX, barY, barW, 12);

        let currentHpW = (boss.hp / boss.maxHp) * barW;
        ctx.fillStyle = PALETTE.enemy;
        ctx.fillRect(barX, barY, currentHpW, 12);

        ctx.fillStyle = PALETTE.textVal;
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`MECH BOSS HP: ${boss.hp}/${boss.maxHp}`, CANVAS_WIDTH / 2, barY + 9);
    }

    ctx.restore();
}

// Draw Title Screen
function drawTitleScreen() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.save();
    ctx.textAlign = 'center';

    ctx.font = '22px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.player;
    ctx.fillText(GAME_TITLE, CANVAS_WIDTH / 2, 120);

    ctx.font = '11px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.enemy;
    ctx.fillText(`STUDENT: ${STUDENT_NAME}`, CANVAS_WIDTH / 2, 175);
    ctx.fillStyle = PALETTE.playerVisor;
    ctx.fillText(`REG NO: ${REG_NO}`, CANVAS_WIDTH / 2, 205);

    let blink = Math.floor(Date.now() / 500) % 2 === 0;
    if (blink) {
        ctx.font = '13px "Press Start 2P", monospace';
        ctx.fillStyle = PALETTE.portal;
        ctx.fillText("PRESS SPACE FOR INSTRUCTIONS", CANVAS_WIDTH / 2, 290);
    }

    ctx.font = '9px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.textLabel;
    ctx.fillText("PRESS [I] AT ANY TIME TO OPEN GAME MANUAL", CANVAS_WIDTH / 2, 380);

    ctx.restore();
}

// Draw First-Time Instructions Screen
function drawInstructionsScreen() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.save();
    ctx.textAlign = 'center';

    ctx.font = '16px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.portal;
    ctx.fillText("MISSION INSTRUCTIONS", CANVAS_WIDTH / 2, 60);

    ctx.font = '9px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.player;
    ctx.fillText(`DEVELOPER: ${STUDENT_NAME} (${REG_NO})`, CANVAS_WIDTH / 2, 90);

    ctx.textAlign = 'left';
    let startX = 80;

    ctx.fillStyle = PALETTE.coin;
    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillText("1. MAIN OBJECTIVE:", startX, 130);
    ctx.fillStyle = PALETTE.textVal;
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.fillText("- Complete 5 stages & defeat the Stage 5 Mech Boss!", startX + 20, 150);

    ctx.fillStyle = PALETTE.enemy;
    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillText("2. COMBAT & SHOOTING:", startX, 190);
    ctx.fillStyle = PALETTE.textVal;
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.fillText("- Press [F], [J] or [SHIFT] to shoot energy bolts.", startX + 20, 210);
    ctx.fillText("- Destroy enemy bots & breakable crates for rewards (+150 Score).", startX + 20, 228);

    ctx.fillStyle = PALETTE.portal;
    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillText("3. UNLOCKING GATES & PORTALS:", startX, 268);
    ctx.fillStyle = PALETTE.textVal;
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.fillText("- Step on glowing SWITCHES to deactivate LASER GATES.", startX + 20, 288);
    ctx.fillText("- Enter the Quantum Portal to advance to the next stage!", startX + 20, 306);

    ctx.fillStyle = PALETTE.powerup;
    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillText("4. CONTROLS:", startX, 346);
    ctx.fillStyle = PALETTE.textVal;
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.fillText("- [A/D] or [ARROWS] Move  |  [SPACE/W] Jump", startX + 20, 366);
    ctx.fillText("- [F/J/SHIFT] Fire Laser  |  [M] Mute Sound", startX + 20, 384);

    let blink = Math.floor(Date.now() / 500) % 2 === 0;
    if (blink) {
        ctx.textAlign = 'center';
        ctx.font = '12px "Press Start 2P", monospace';
        ctx.fillStyle = PALETTE.portal;
        ctx.fillText("PRESS SPACE OR ENTER TO START GAME", CANVAS_WIDTH / 2, 450);
    }

    ctx.restore();
}

// Generic Stage Clear / GameOver / Victory Screen
function drawMenuScreen(title, subtitle, prompt, titleColor = PALETTE.player) {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.save();
    ctx.textAlign = 'center';

    ctx.font = '20px "Press Start 2P", monospace';
    ctx.fillStyle = titleColor;
    ctx.fillText(title, CANVAS_WIDTH / 2, 140);

    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.enemy;
    ctx.fillText(subtitle, CANVAS_WIDTH / 2, 200);

    let blink = Math.floor(Date.now() / 500) % 2 === 0;
    if (blink) {
        ctx.font = '12px "Press Start 2P", monospace';
        ctx.fillStyle = PALETTE.portal;
        ctx.fillText(prompt, CANVAS_WIDTH / 2, 300);
    }

    ctx.font = '9px "Press Start 2P", monospace';
    ctx.fillStyle = PALETTE.textLabel;
    ctx.fillText(`DEVELOPER: ${STUDENT_NAME} (${REG_NO})`, CANVAS_WIDTH / 2, 420);

    ctx.restore();
}
