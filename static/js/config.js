// config.js — Bushido: Ultimate Showdown
// All constants are now fetched from the Python backend at startup.
// Hardcoded magic numbers have been removed from this file.

const gameCanvas = document.getElementById('game-canvas');
const bgCanvas = document.getElementById('bg-canvas');
const gctx = gameCanvas.getContext('2d');
const bctx = bgCanvas.getContext('2d');

// ── Runtime state ────────────────────────────────────────────────────────────
let gameState = 'MENU';
let selectedCharIdx = -1;
let timer = 99;
let cutInTimer = 0;
let cutInName = '';
let particles = [];
let battleInterval;
let loopRunning = false;

// ── Arcade Mode State ─────────────────────────────────────────────────────────
let battleQueue = [];
let currentBattleIndex = 0;
let savedEnergy = 0;

// ── Config loaded from Python (populated by configReady promise) ──────────────
let GAME_CFG = {};   // /api/config
let THEME_DATA = {};   // /api/themes  → { themes: {...}, theme_order: [...] }
let CHARS = [];   // /api/characters
let BATTLE_AI = {};   // /api/ai-profiles
let PTCL_CFG = {};   // /api/particle-config
let MOVE_DATA = {};   // /api/move-sets

// ── Convenience aliases (populated after configReady resolves) ────────────────
let GRAVITY;
let GROUND_Y;
let THEMES_LIST;   // array of theme names

// ── Canvas resize ────────────────────────────────────────────────────────────
function resize() {
    gameCanvas.width = bgCanvas.width = window.innerWidth;
    gameCanvas.height = bgCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// ── Fetch all config from Python backend in parallel ─────────────────────────
const configReady = Promise.all([
    fetch('/api/config').then(r => r.json()),
    fetch('/api/themes').then(r => r.json()),
    fetch('/api/ai-profiles').then(r => r.json()),
    fetch('/api/particle-config').then(r => r.json()),
    fetch('/api/move-sets').then(r => r.json()),
]).then(([cfg, themes, aiProfiles, ptclCfg, moveSets]) => {
    GAME_CFG = cfg;
    THEME_DATA = themes;
    BATTLE_AI = aiProfiles;
    PTCL_CFG = ptclCfg;
    MOVE_DATA = moveSets;

    // Populate convenience aliases
    GRAVITY = cfg.gravity;
    GROUND_Y = cfg.ground_y;
    THEMES_LIST = themes.theme_order;

    console.log(`[Bushido] Config loaded — v${cfg.version}`);
    console.log(`[Bushido] Themes: ${THEMES_LIST.join(', ')}`);
}).catch(err => console.error('[Bushido] Failed to load game config:', err));

// ── Fetch characters ──────────────────────────────────────────────────────────
const charsReady = fetch('/api/characters')
    .then(r => r.json())
    .then(data => {
        CHARS = data;
        console.log(`[Bushido] Loaded ${CHARS.length} characters from Python backend`);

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
    .catch(err => console.error('[Bushido] Failed to load characters:', err));

// ── Procedural Background (data-driven via Python theme definitions) ──────────
function paintProceduralBackground() {
    const width = bgCanvas.width;
    const height = bgCanvas.height;

    // Pick a random theme from the Python-supplied list
    const themeId = THEMES_LIST && THEMES_LIST.length
        ? THEMES_LIST[Math.floor(Math.random() * THEMES_LIST.length)]
        : 'MIDNIGHT';

    const theme = THEME_DATA.themes ? THEME_DATA.themes[themeId] : null;

    // ── Sky gradient ──────────────────────────────────────────────────────────
    let skyGrad = bctx.createLinearGradient(0, 0, 0, height);
    if (theme && theme.sky_gradient) {
        theme.sky_gradient.forEach(stop => {
            skyGrad.addColorStop(stop.stop, stop.color);
        });
    } else {
        // Fallback
        skyGrad.addColorStop(0, '#000000');
        skyGrad.addColorStop(1, '#001133');
    }
    bctx.fillStyle = skyGrad;
    bctx.fillRect(0, 0, width, height);

    // ── Celestial body (sun / moon) ───────────────────────────────────────────
    const cb = theme && theme.celestial_body ? theme.celestial_body : null;
    if (cb && cb.type !== 'none') {
        const cx = Math.random() * width;
        const cy = Math.random() * (height / 3);
        const radius = 50 + Math.random() * 100;

        bctx.beginPath();
        bctx.arc(cx, cy, radius, 0, Math.PI * 2);
        bctx.fillStyle = cb.color || '#ffffff';
        bctx.fill();

        // Glow halo
        bctx.globalAlpha = 0.2;
        bctx.beginPath();
        bctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
        bctx.fill();
        bctx.globalAlpha = 1.0;
    }

    // ── Clouds ────────────────────────────────────────────────────────────────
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

    // ── Mountains ─────────────────────────────────────────────────────────────
    bctx.fillStyle = (theme && theme.mountain_fill) || '#111';
    bctx.beginPath();
    bctx.moveTo(0, height);
    let curX = 0;
    while (curX < width) {
        let nextX = curX + 50 + Math.random() * 150;
        let nextY = height - 200 - Math.random() * 300;
        bctx.lineTo(nextX, nextY);
        curX = nextX;
    }
    bctx.lineTo(width, height);
    bctx.fill();

    // ── Trees (forest / midnight themes) ──────────────────────────────────────
    if (theme && theme.has_trees) {
        bctx.fillStyle = theme.tree_fill || '#111';
        for (let i = 0; i < 5; i++) {
            let x = Math.random() * width;
            let w = 20 + Math.random() * 40;
            bctx.fillRect(x, height - GROUND_Y - 400, w, 400);
        }
    }

    // ── Ground ────────────────────────────────────────────────────────────────
    bctx.fillStyle = (theme && theme.ground_fill) || '#000';
    bctx.fillRect(0, height - GROUND_Y, width, GROUND_Y);
    bctx.fillStyle = (theme && theme.ground_line_fill) || '#111';
    bctx.fillRect(0, height - GROUND_Y + 10, width, 5);
}

// ── Ambient Particle class (colors from Python particle config) ───────────────
class Particle {
    constructor() {
        this.x = Math.random() * gameCanvas.width;
        this.y = Math.random() * gameCanvas.height;

        const pcfg = (PTCL_CFG && PTCL_CFG.ambient) ? PTCL_CFG.ambient : {
            size_min: 1, size_max: 4,
            speed_x_range: [-0.75, 0.75],
            speed_y_range: [-0.75, 0.75],
            opacity_min: 0.3, opacity_max: 1.0, glow_blur: 10,
            colors: ['#00eaff', '#ff0055', '#ffd700', '#ffffff', '#aa00ee'],
        };

        this.size = pcfg.size_min + Math.random() * (pcfg.size_max - pcfg.size_min);
        this.speedX = pcfg.speed_x_range[0] + Math.random() * (pcfg.speed_x_range[1] - pcfg.speed_x_range[0]);
        this.speedY = pcfg.speed_y_range[0] + Math.random() * (pcfg.speed_y_range[1] - pcfg.speed_y_range[0]);
        this.opacity = pcfg.opacity_min + Math.random() * (pcfg.opacity_max - pcfg.opacity_min);
        this.glow = pcfg.glow_blur || 10;
        this.color = pcfg.colors[Math.floor(Math.random() * pcfg.colors.length)];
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
        ctx.shadowBlur = this.glow;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Initialise particles using Python-driven count (falls back to 80)
Promise.all([configReady, charsReady]).then(() => {
    const count = (PTCL_CFG && PTCL_CFG.ambient) ? PTCL_CFG.ambient.count : 80;
    for (let i = 0; i < count; i++) particles.push(new Particle());
    console.log(`[Bushido] ${count} ambient particles spawned`);
});
