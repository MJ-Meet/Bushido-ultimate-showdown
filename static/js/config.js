const gameCanvas = document.getElementById('game-canvas');
const bgCanvas = document.getElementById('bg-canvas');
const gctx = gameCanvas.getContext('2d');
const bctx = bgCanvas.getContext('2d');

const GRAVITY = 0.7;
const GROUND_Y = 140;

let gameState = 'MENU';
let selectedCharIdx = -1;
let timer = 99;
let cutInTimer = 0;
let cutInName = '';
let particles = [];
let battleInterval;
let loopRunning = false; // Flag to prevent multiple loops

// ARCADE MODE STATE
let battleQueue = [];
let currentBattleIndex = 0;
let savedEnergy = 0; // Persistent Energy Storage

const THEMES = ['SUNSET', 'MIDNIGHT', 'CRIMSON', 'FOREST', 'MOUNTAIN'];

function resize() {
    gameCanvas.width = bgCanvas.width = window.innerWidth;
    gameCanvas.height = bgCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// --- PROCEDURAL BACKGROUND GENERATOR ---
function paintProceduralBackground() {
    const width = bgCanvas.width;
    const height = bgCanvas.height;
    const theme = THEMES[Math.floor(Math.random() * THEMES.length)];

    let skyGrad = bctx.createLinearGradient(0, 0, 0, height);

    if (theme === 'SUNSET') {
        skyGrad.addColorStop(0, '#220033');
        skyGrad.addColorStop(0.6, '#aa4400');
        skyGrad.addColorStop(1, '#ffcc00');
    } else if (theme === 'MIDNIGHT') {
        skyGrad.addColorStop(0, '#000000');
        skyGrad.addColorStop(0.5, '#001133');
        skyGrad.addColorStop(1, '#002244');
    } else if (theme === 'CRIMSON') {
        skyGrad.addColorStop(0, '#110000');
        skyGrad.addColorStop(0.5, '#440000');
        skyGrad.addColorStop(1, '#990000');
    } else if (theme === 'FOREST') {
        skyGrad.addColorStop(0, '#001100');
        skyGrad.addColorStop(1, '#113311');
    } else if (theme === 'MOUNTAIN') {
        skyGrad.addColorStop(0, '#445566');
        skyGrad.addColorStop(1, '#8899aa');
    }

    bctx.fillStyle = skyGrad;
    bctx.fillRect(0, 0, width, height);

    const cx = Math.random() * width;
    const cy = Math.random() * (height / 3);
    const radius = 50 + Math.random() * 100;

    bctx.beginPath();
    bctx.arc(cx, cy, radius, 0, Math.PI * 2);
    if (theme === 'SUNSET') bctx.fillStyle = '#ffaa00';
    else if (theme === 'CRIMSON') bctx.fillStyle = '#ff0000';
    else bctx.fillStyle = '#ffffff';
    bctx.fill();

    bctx.globalAlpha = 0.2;
    bctx.beginPath();
    bctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
    bctx.fill();
    bctx.globalAlpha = 1.0;

    bctx.fillStyle = 'rgba(0,0,0,0.3)';
    for (let i = 0; i < 10; i++) {
        let x = Math.random() * width;
        let y = Math.random() * height * 0.5;
        let w = 200 + Math.random() * 300;
        let h = 50 + Math.random() * 50;
        bctx.beginPath();
        bctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
        bctx.fill();
    }

    bctx.fillStyle = '#111';

    bctx.beginPath();
    bctx.moveTo(0, height);
    let currentX = 0;
    let currentY = height - 200;
    while (currentX < width) {
        let nextX = currentX + 50 + Math.random() * 150;
        let nextY = height - 200 - Math.random() * 300;
        bctx.lineTo(nextX, nextY);
        currentX = nextX;
        currentY = nextY;
    }
    bctx.lineTo(width, height);
    bctx.fill();

    bctx.fillStyle = '#000';
    bctx.fillRect(0, height - GROUND_Y, width, GROUND_Y);

    bctx.fillStyle = '#111';
    bctx.fillRect(0, height - GROUND_Y + 10, width, 5);

    if (theme === 'FOREST' || theme === 'MIDNIGHT') {
        for (let i = 0; i < 5; i++) {
            let x = Math.random() * width;
            let w = 20 + Math.random() * 40;
            bctx.fillRect(x, height - GROUND_Y - 400, w, 400);
        }
    }
}

// Character data loaded from Python backend
let CHARS = [];

// Fetch character data from Python API — exposes a promise for dependent code
const charsReady = fetch('/api/characters')
    .then(res => res.json())
    .then(data => {
        CHARS = data;
        console.log(`Loaded ${CHARS.length} characters from Python backend`);

        // Build the character selection grid dynamically
        const grid = document.getElementById('char-grid');
        if (grid) {
            CHARS.forEach((char, i) => {
                const card = document.createElement('div');
                card.id = `card-${i}`;
                card.className = 'char-card';
                card.setAttribute('onclick', `selectChar(${i})`);

                const style = char.card_style || {};
                if (style.border_color && style.border_color !== '#444') {
                    card.style.borderColor = style.border_color;
                }

                const icon = document.createElement('div');
                icon.className = 'text-5xl mb-2 filter drop-shadow-lg';
                icon.textContent = char.icon;

                const name = document.createElement('h3');
                name.className = `text-lg font-bold ${style.name_color || 'text-white'}`;
                name.textContent = char.name;

                const sub = document.createElement('p');
                sub.className = 'text-[9px] text-zinc-400 uppercase';
                sub.textContent = style.subtitle || '';

                card.appendChild(icon);
                card.appendChild(name);
                card.appendChild(sub);
                grid.appendChild(card);
            });
        }
    })
    .catch(err => console.error('Failed to load characters:', err));

class Particle {
    constructor() {
        this.x = Math.random() * gameCanvas.width;
        this.y = Math.random() * gameCanvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 1.5 - 0.75;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.opacity = Math.random() * 0.7 + 0.3;
        const colors = ['#00eaff', '#ff0055', '#ffd700', '#ffffff', '#aa00ee'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
        this.y += this.speedY; this.x += this.speedX;
        if (this.x > gameCanvas.width) this.x = 0;
        if (this.x < 0) this.x = gameCanvas.width;
        if (this.y > gameCanvas.height) this.y = 0;
        if (this.y < 0) this.y = gameCanvas.height;
    }
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}
for (let i = 0; i < 80; i++) particles.push(new Particle());
