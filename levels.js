// --- 5-Stage Campaign Level Data ---
const stageData = {
    // STAGE 1: Cyber Rooftops
    1: {
        name: "CYBER ROOFTOPS",
        platforms: [
            { x: 0, y: 480, width: 960, height: 60, type: 'floor' },
            { x: 90, y: 390, width: 200, height: 20, type: 'platform' },
            { x: 650, y: 390, width: 200, height: 20, type: 'platform' },
            { x: 210, y: 295, width: 190, height: 20, type: 'platform' },
            { x: 490, y: 295, width: 190, height: 20, type: 'platform' },
            { x: 330, y: 200, width: 260, height: 20, type: 'platform' },
            { x: 0, y: 0, width: 15, height: 480, type: 'wall' },
            { x: 945, y: 0, width: 15, height: 480, type: 'wall' }
        ],
        movingPlatforms: [
            { x: 370, y: 390, width: 150, height: 18, vx: 1.0, minX: 330, maxX: 530 }
        ],
        springs: [
            { x: 740, y: 380, width: 32, height: 10 }
        ],
        crates: [
            { x: 260, y: 271, width: 24, height: 24, hp: 2 },
            { x: 540, y: 271, width: 24, height: 24, hp: 2 }
        ],
        switches: [
            { x: 130, y: 378, width: 24, height: 12, activated: false }
        ],
        gates: [
            { x: 440, y: 148, width: 38, height: 52, active: true }
        ],
        spikes: [
            { x: 420, y: 468, width: 60, height: 12 }
        ],
        enemies: [
            { x: 380, y: 360, width: 26, height: 30, vx: 0.9, minX: 370, maxX: 494, facing: 'right' },
            { x: 500, y: 265, width: 26, height: 30, vx: -1.0, minX: 490, maxX: 644, facing: 'left' },
            { x: 350, y: 170, width: 26, height: 30, vx: 1.1, minX: 330, maxX: 554, facing: 'right' }
        ],
        collectibles: [
            { x: 170, y: 350, size: 16, type: 'coin' },
            { x: 770, y: 350, size: 16, type: 'coin' },
            { x: 570, y: 255, size: 20, type: 'powerup' }
        ],
        portal: { x: 440, y: 148, width: 38, height: 52 }
    },

    // STAGE 2: Laser Facility
    2: {
        name: "LASER FACILITY",
        platforms: [
            { x: 0, y: 480, width: 300, height: 60, type: 'floor' },
            { x: 380, y: 480, width: 580, height: 60, type: 'floor' },
            { x: 80, y: 390, width: 160, height: 20, type: 'platform' },
            { x: 470, y: 390, width: 170, height: 20, type: 'platform' },
            { x: 700, y: 390, width: 180, height: 20, type: 'platform' },
            { x: 170, y: 295, width: 170, height: 20, type: 'platform' },
            { x: 620, y: 295, width: 180, height: 20, type: 'platform' },
            { x: 720, y: 200, width: 200, height: 20, type: 'platform' },
            { x: 0, y: 0, width: 15, height: 480, type: 'wall' },
            { x: 945, y: 0, width: 15, height: 480, type: 'wall' }
        ],
        movingPlatforms: [
            { x: 290, y: 390, width: 130, height: 18, vx: 1.2, minX: 260, maxX: 430 },
            { x: 400, y: 295, width: 140, height: 18, vy: 0.9, minY: 230, maxY: 340 }
        ],
        springs: [
            { x: 100, y: 380, width: 32, height: 10 },
            { x: 750, y: 380, width: 32, height: 10 }
        ],
        crates: [
            { x: 500, y: 366, width: 24, height: 24, hp: 2 },
            { x: 200, y: 271, width: 24, height: 24, hp: 2 }
        ],
        switches: [
            { x: 190, y: 283, width: 24, height: 12, activated: false },
            { x: 740, y: 378, width: 24, height: 12, activated: false }
        ],
        gates: [
            { x: 820, y: 148, width: 38, height: 52, active: true }
        ],
        spikes: [
            { x: 500, y: 468, width: 100, height: 12 }
        ],
        enemies: [
            { x: 400, y: 450, width: 26, height: 30, vx: 1.2, minX: 380, maxX: 919, facing: 'right' },
            { x: 90, y: 360, width: 26, height: 30, vx: 1.0, minX: 80, maxX: 204, facing: 'right' },
            { x: 480, y: 360, width: 26, height: 30, vx: -1.1, minX: 470, maxX: 604, facing: 'left' },
            { x: 630, y: 265, width: 26, height: 30, vx: -1.2, minX: 620, maxX: 764, facing: 'left' }
        ],
        collectibles: [
            { x: 140, y: 350, size: 16, type: 'coin' },
            { x: 540, y: 330, size: 16, type: 'coin' },
            { x: 730, y: 240, size: 16, type: 'coin' }
        ],
        portal: { x: 820, y: 148, width: 38, height: 52 }
    },

    // STAGE 3: Sky Ruins
    3: {
        name: "SKY RUINS",
        platforms: [
            { x: 0, y: 480, width: 220, height: 60, type: 'floor' },
            { x: 740, y: 480, width: 220, height: 60, type: 'floor' },
            { x: 140, y: 390, width: 150, height: 20, type: 'platform' },
            { x: 660, y: 390, width: 150, height: 20, type: 'platform' },
            { x: 260, y: 300, width: 160, height: 20, type: 'platform' },
            { x: 540, y: 300, width: 160, height: 20, type: 'platform' },
            { x: 380, y: 210, width: 200, height: 20, type: 'platform' },
            { x: 120, y: 160, width: 180, height: 20, type: 'platform' },
            { x: 0, y: 0, width: 15, height: 480, type: 'wall' },
            { x: 945, y: 0, width: 15, height: 480, type: 'wall' }
        ],
        movingPlatforms: [
            { x: 370, y: 390, width: 140, height: 18, vx: 1.4, minX: 300, maxX: 520 },
            { x: 320, y: 160, width: 130, height: 18, vx: -1.2, minX: 310, maxX: 490 }
        ],
        springs: [
            { x: 160, y: 380, width: 32, height: 10 },
            { x: 680, y: 380, width: 32, height: 10 }
        ],
        crates: [
            { x: 280, y: 276, width: 24, height: 24, hp: 2 },
            { x: 560, y: 276, width: 24, height: 24, hp: 2 }
        ],
        switches: [
            { x: 400, y: 198, width: 24, height: 12, activated: false }
        ],
        gates: [
            { x: 140, y: 108, width: 38, height: 52, active: true }
        ],
        spikes: [
            { x: 220, y: 468, width: 520, height: 12 }
        ],
        enemies: [
            { x: 150, y: 360, width: 26, height: 30, vx: 1.1, minX: 140, maxX: 264, facing: 'right' },
            { x: 670, y: 360, width: 26, height: 30, vx: -1.2, minX: 660, maxX: 784, facing: 'left' },
            { x: 270, y: 270, width: 26, height: 30, vx: 1.2, minX: 260, maxX: 394, facing: 'right' },
            { x: 550, y: 270, width: 26, height: 30, vx: -1.3, minX: 540, maxX: 674, facing: 'left' },
            { x: 390, y: 180, width: 26, height: 30, vx: 1.3, minX: 380, maxX: 554, facing: 'right' }
        ],
        collectibles: [
            { x: 280, y: 260, size: 16, type: 'coin' },
            { x: 440, y: 170, size: 18, type: 'health' },
            { x: 560, y: 260, size: 20, type: 'powerup' }
        ],
        portal: { x: 140, y: 108, width: 38, height: 52 }
    },

    // STAGE 4: Cyber Core
    4: {
        name: "CYBER CORE",
        platforms: [
            { x: 0, y: 480, width: 960, height: 60, type: 'floor' },
            { x: 70, y: 390, width: 160, height: 20, type: 'platform' },
            { x: 730, y: 390, width: 160, height: 20, type: 'platform' },
            { x: 180, y: 295, width: 170, height: 20, type: 'platform' },
            { x: 610, y: 295, width: 170, height: 20, type: 'platform' },
            { x: 360, y: 200, width: 240, height: 20, type: 'platform' },
            { x: 0, y: 0, width: 15, height: 480, type: 'wall' },
            { x: 945, y: 0, width: 15, height: 480, type: 'wall' }
        ],
        movingPlatforms: [
            { x: 300, y: 390, width: 140, height: 18, vx: 1.5, minX: 250, maxX: 420 },
            { x: 520, y: 390, width: 140, height: 18, vx: -1.5, minX: 500, maxX: 670 }
        ],
        springs: [
            { x: 80, y: 380, width: 32, height: 10 },
            { x: 750, y: 380, width: 32, height: 10 }
        ],
        crates: [
            { x: 200, y: 271, width: 24, height: 24, hp: 2 },
            { x: 630, y: 271, width: 24, height: 24, hp: 2 },
            { x: 420, y: 176, width: 24, height: 24, hp: 2 }
        ],
        switches: [
            { x: 200, y: 283, width: 24, height: 12, activated: false },
            { x: 630, y: 283, width: 24, height: 12, activated: false }
        ],
        gates: [
            { x: 460, y: 148, width: 38, height: 52, active: true }
        ],
        spikes: [
            { x: 260, y: 468, width: 440, height: 12 }
        ],
        enemies: [
            { x: 80, y: 360, width: 26, height: 30, vx: 1.2, minX: 70, maxX: 204, facing: 'right' },
            { x: 740, y: 360, width: 26, height: 30, vx: -1.2, minX: 730, maxX: 864, facing: 'left' },
            { x: 190, y: 265, width: 26, height: 30, vx: 1.3, minX: 180, maxX: 324, facing: 'right' },
            { x: 620, y: 265, width: 26, height: 30, vx: -1.3, minX: 610, maxX: 754, facing: 'left' },
            { x: 380, y: 170, width: 26, height: 30, vx: 1.4, minX: 360, maxX: 574, facing: 'right' }
        ],
        collectibles: [
            { x: 200, y: 260, size: 16, type: 'coin' },
            { x: 630, y: 260, size: 16, type: 'coin' },
            { x: 480, y: 160, size: 20, type: 'powerup' }
        ],
        portal: { x: 460, y: 148, width: 38, height: 52 }
    },

    // STAGE 5: Boss Arena (Final Battle)
    5: {
        name: "BOSS ARENA",
        platforms: [
            { x: 0, y: 480, width: 960, height: 60, type: 'floor' },
            { x: 100, y: 380, width: 200, height: 20, type: 'platform' },
            { x: 660, y: 380, width: 200, height: 20, type: 'platform' },
            { x: 330, y: 260, width: 300, height: 20, type: 'platform' },
            { x: 0, y: 0, width: 15, height: 480, type: 'wall' },
            { x: 945, y: 0, width: 15, height: 480, type: 'wall' }
        ],
        movingPlatforms: [
            { x: 380, y: 390, width: 200, height: 18, vx: 1.5, minX: 300, maxX: 460 }
        ],
        springs: [
            { x: 120, y: 370, width: 32, height: 10 },
            { x: 680, y: 370, width: 32, height: 10 }
        ],
        crates: [
            { x: 180, y: 356, width: 24, height: 24, hp: 2 },
            { x: 740, y: 356, width: 24, height: 24, hp: 2 },
            { x: 460, y: 236, width: 24, height: 24, hp: 2 }
        ],
        switches: [],
        gates: [],
        spikes: [],
        enemies: [], // Regular enemies cleared for boss!
        boss: {
            x: 430, y: 100, width: 64, height: 54,
            hp: 15, maxHp: 15, vx: 1.6, facing: 'right', shootTimer: 60
        },
        collectibles: [
            { x: 180, y: 340, size: 18, type: 'health' },
            { x: 740, y: 340, size: 20, type: 'powerup' }
        ],
        portal: { x: 460, y: 208, width: 38, height: 52 }
    }
};
