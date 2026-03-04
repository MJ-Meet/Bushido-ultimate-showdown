
class Fighter {
    constructor(x, isPlayer, charIdx) {
        this.x = x;
        this.y = 0;
        this.isPlayer = isPlayer;
        this.stats = CHARS[charIdx];
        this.hp = this.stats.hp;
        this.maxHp = this.stats.hp;
        this.shield = this.stats.shield || 0;
        this.maxShield = this.stats.shield || 0;
        this.energy = 0;
        this.width = 70;
        this.height = 190;
        this.velX = 0;
        this.velY = 0;
        this.isJumping = false;
        this.isAttacking = false;
        this.isBlocking = false;
        this.isSpecial = false;
        this.attackFrame = 0;
        this.facing = isPlayer ? 1 : -1;
        this.tick = Math.random() * 100;
        this.isDead = false;
        this.hitFlash = 0; // NEW: Hit visual effect
    }

    draw(ctx) {
        this.tick += 0.15;
        if (this.hitFlash > 0) this.hitFlash--;

        ctx.save();

        // PERFORMANCE FIX: Removed expensive ctx.filter
        // If hitFlash is active, we'll draw an overlay inside the character drawing functions or 
        // use a simpler global overlay here if needed.
        // However, the best way to handle "hit flash" without filter lag is a simple color overlay.

        ctx.translate(this.x + this.width / 2, this.y + this.height);
        ctx.scale(this.facing, 1);

        const breathe = Math.sin(this.tick * 0.1) * 2;
        const walk = Math.abs(this.velX) > 0.1 ? Math.sin(this.tick * 1.5) * 15 : 0;

        // Draw character
        if (this.stats.type === 'god') {
            this.drawApurvGod(ctx, walk, breathe);
        } else if (this.stats.type === 'female_ninja') {
            this.drawKunoichi(ctx, walk, breathe);
        } else if (this.stats.type === 'shadow_ninja') {
            this.drawRealisticNinja(ctx, walk, breathe);
        } else if (this.stats.type === 'shadow_samurai') {
            this.drawRealisticSamurai(ctx, walk, breathe);
        } else if (this.stats.type === 'cyber_samurai') {
            this.drawCyberSamurai(ctx, walk, breathe);
        } else if (this.stats.type === 'neko_bot') {
            this.drawNekoBot(ctx, walk, breathe);
        } else if (this.stats.type === 'viper') {
            this.drawViper(ctx, walk, breathe);
        } else if (this.stats.type === 'seraphina') {
            this.drawSeraphina(ctx, walk, breathe);
        } else if (this.stats.type === 'morgana') {
            this.drawMorgana(ctx, walk, breathe);
        } else if (this.stats.type === 'mariposa') {
            this.drawMariposa(ctx, walk, breathe);
        } else if (this.stats.type === 'vayu_siddha') {
            this.drawVayuSiddha(ctx, walk, breathe);
        } else if (this.stats.type === 'lily_hawk') {
            this.drawLilyHawk(ctx, walk, breathe);
        } else if (this.stats.type === 'vexkor') {
            this.drawVexkor(ctx, walk, breathe);
        } else if (this.stats.type === 'aeris_lumen') {
            this.drawAerisLumen(ctx, walk, breathe);
        } else if (this.stats.type === 'inferno') {
            this.drawInferno(ctx, walk, breathe);
        } else if (this.stats.type === 'gorvath') {
            this.drawGorvath(ctx, walk, breathe);
        } else if (this.stats.type === 'hexbone') {
            this.drawHexbone(ctx, walk, breathe);
        } else if (this.stats.type === 'aurelia') {
            this.drawAurelia(ctx, walk, breathe);
        } else if (this.stats.type === 'kaira') {
            this.drawKaira(ctx, walk, breathe);
        } else if (this.stats.type === 'yxes') {
            this.drawYxes(ctx, walk, breathe);
        } else if (this.stats.type === 'frost') {
            this.drawFrost(ctx, walk, breathe);
        } else if (this.stats.type === 'kharvax') {
            this.drawKharvax(ctx, walk, breathe);
        } else if (this.stats.type === 'aqualis') {
            this.drawAqualis(ctx, walk, breathe);
        } else if (this.stats.type === 'ragnar') {
            this.drawRagnar(ctx, walk, breathe);
        } else if (this.stats.type === 'aegis') {
            this.drawAegis(ctx, walk, breathe);
        } else if (this.stats.type === 'veyron') {
            this.drawVeyron(ctx, walk, breathe);
        } else if (this.stats.type === 'nyra') {
            this.drawNyra(ctx, walk, breathe);
        } else if (this.stats.type === 'raze') {
            this.drawRaze(ctx, walk, breathe);
        } else if (this.stats.type === 'astra') {
            this.drawAstra(ctx, walk, breathe);
        } else if (this.stats.type === 'shakti') {
            this.drawShakti(ctx, walk, breathe);
        } else if (this.stats.type === 'shivam') {
            this.drawShivam(ctx, walk, breathe);
        } else {
            this.drawAnimeChar(ctx, walk, breathe);
        }

        // Apply hit flash overlay manually for performance
        if (this.hitFlash > 0) {
            ctx.globalCompositeOperation = 'source-atop';
            ctx.fillStyle = `rgba(255, 0, 0, ${this.hitFlash * 0.05})`;
            ctx.fillRect(-100, -250, 200, 300);
            ctx.globalCompositeOperation = 'source-over';
        }

        /* === VEX’KOR SPECIAL: SWARM PROTOCOL (AFTERIMAGE ASSAULT) === */
        if (this.stats.type === 'vexkor' && this.isSpecial) {
            ctx.save();
            const phase = Math.floor(this.attackFrame) % 6;
            for (let i = 0; i < 5; i++) {
                const offsetX = Math.cos(this.tick * 0.8 + i) * 60;
                const offsetY = Math.sin(this.tick * 0.9 + i) * 25;
                ctx.globalAlpha = 0.12;
                ctx.fillStyle = '#000';
                ctx.beginPath(); ctx.ellipse(offsetX, -60 + offsetY, 18, 40, 0, 0, Math.PI * 2); ctx.fill();
                if (i === phase) {
                    ctx.globalAlpha = 1; ctx.fillStyle = '#ff2222';
                    ctx.beginPath(); ctx.arc(offsetX - 4, -70 + offsetY, 3, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(offsetX + 4, -70 + offsetY, 3, 0, Math.PI * 2); ctx.fill();
                }
                ctx.strokeStyle = 'rgba(255,50,50,0.7)'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(offsetX - 15, -40 + offsetY); ctx.lineTo(offsetX + 15, -70 + offsetY); ctx.stroke();
            }
            ctx.restore();
        }

        ctx.restore();
    }

    // --- DRAWING FUNCTIONS ---

    // Helper: Draw limb segment
    drawLimb(ctx, x1, y1, x2, y2, width, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }

    drawSorcerer(ctx, walk, breathe) {
        // SORCERER: Domain Expansion & Cursed Energy

        // --- COLORS ---
        const skinColor = '#ffe0bd';
        const hairColor = '#f0f0f0'; // White Spiked
        const robeBlack = '#0a0a0c'; // Deep Black
        const robeAccent = '#2e003e'; // Dark Purple
        const magicGlow = '#8a2be2'; // Blue-Violet Neon
        const blindfoldColor = '#050505';

        // --- 1. LEGS (Slim Pants & Boots) ---
        const float = Math.sin(this.tick * 0.1) * 5;
        ctx.translate(0, -95 + breathe + float);

        // Legs
        ctx.fillStyle = robeAccent;
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-20 - walk * 0.5, 95); ctx.lineTo(-8, 95); ctx.lineTo(0, 10); ctx.fill();
        ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(20 + walk * 0.5, 95); ctx.lineTo(8, 95); ctx.lineTo(0, 10); ctx.fill();

        // Boots
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.moveTo(-20 - walk * 0.5, 90); ctx.lineTo(-28 - walk * 0.5, 95); ctx.lineTo(-8, 95); ctx.lineTo(-10, 85); ctx.fill();
        ctx.beginPath(); ctx.moveTo(20 + walk * 0.5, 90); ctx.lineTo(28 + walk * 0.5, 95); ctx.lineTo(8, 95); ctx.lineTo(10, 85); ctx.fill();

        // --- 2. TORSO (High Collar Robe) ---
        // Coat tails
        ctx.fillStyle = robeBlack;
        ctx.beginPath(); ctx.moveTo(-15, -60); ctx.lineTo(-25 - walk, 60); ctx.lineTo(25 + walk, 60); ctx.lineTo(15, -60); ctx.fill();

        // Body
        ctx.fillStyle = robeBlack;
        ctx.beginPath(); ctx.moveTo(-18, -65); ctx.lineTo(18, -65); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.fill();

        // Purple Accent
        ctx.fillStyle = robeAccent; ctx.fillRect(-4, -65, 8, 65);

        // High Collar
        ctx.fillStyle = robeBlack;
        ctx.beginPath(); ctx.moveTo(-18, -65); ctx.lineTo(-22, -85); ctx.lineTo(-15, -65); ctx.fill();
        ctx.beginPath(); ctx.moveTo(18, -65); ctx.lineTo(22, -85); ctx.lineTo(15, -65); ctx.fill();

        // Glowing Lines (Attack Only)
        if (this.isAttacking) {
            ctx.shadowBlur = 10; ctx.shadowColor = magicGlow;
            ctx.strokeStyle = magicGlow; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, 0); ctx.stroke();
            ctx.shadowBlur = 0;
        }

        // --- 3. HEAD ---
        ctx.translate(0, -65);
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(0, -8, 11, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = blindfoldColor; ctx.fillRect(-11, -12, 22, 6); // Blindfold

        // Hair (Spiked Crown)
        ctx.fillStyle = hairColor;
        ctx.beginPath(); ctx.moveTo(-12, -15); ctx.lineTo(-18, -30); ctx.lineTo(-8, -25); ctx.lineTo(0, -35); ctx.lineTo(8, -25); ctx.lineTo(18, -30); ctx.lineTo(12, -15); ctx.fill();

        // --- 4. ARMS & ACTIONS ---
        ctx.translate(0, 65);

        // Left Arm (Relaxed)
        ctx.save(); ctx.translate(-20, -55); ctx.rotate(0.1);
        ctx.fillStyle = robeBlack; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.lineTo(5, 30); ctx.fill();
        ctx.restore();

        // Right Arm (Magic)
        ctx.save(); ctx.translate(20, -55);

        let armRot = -0.5;

        // SPECIAL: DOMAIN EXPANSION - UNLIMITED VOID
        if (this.isAttacking && this.isSpecial) {
            // Animation: Hand Sign (Fingers crossed)
            armRot = -2.0;
            ctx.rotate(armRot);
            ctx.fillStyle = robeBlack; ctx.fillRect(-5, 0, 10, 30);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 30, 5, 0, Math.PI * 2); ctx.fill();

            // VFX: THE VOID
            ctx.translate(0, 35);
            ctx.restore(); // Exit arm
            ctx.save(); // Global VFX

            // Center effect on screen or player? Let's center on player for the domain origin
            ctx.translate(this.x + this.width / 2 + (this.facing * 50), this.y - 50);

            // Phase 1: Charge (0-20)
            if (this.attackFrame < 20) {
                ctx.strokeStyle = magicGlow; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(0, 0, this.attackFrame * 3, 0, Math.PI * 2); ctx.stroke();
            }
            // Phase 2: INFINITE VOID (20+)
            else {
                let size = (this.attackFrame - 20) * 60;

                // Domain Background (Void)
                const grad = ctx.createRadialGradient(0, 0, 10, 0, 0, size);
                grad.addColorStop(0, '#fff'); // Information Overload (White center)
                grad.addColorStop(0.2, '#2e003e'); // Purple Space
                grad.addColorStop(0.4, '#000'); // Deep Void
                grad.addColorStop(1, 'rgba(0,0,0,0)');

                ctx.fillStyle = grad;
                ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI * 2); ctx.fill();

                // "Star" particles / Information stream
                ctx.fillStyle = '#fff';
                for (let i = 0; i < 20; i++) {
                    let a = Math.random() * Math.PI * 2;
                    let r = Math.random() * size * 0.8;
                    ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 2, 0, Math.PI * 2); ctx.fill();
                }
            }

            ctx.restore();
            return;
        }

        // NORMAL: CURSED BLAST
        else if (this.isAttacking) {
            armRot = -1.5; // Snap forward
            ctx.rotate(armRot);
            ctx.fillStyle = robeBlack; ctx.fillRect(-5, 0, 10, 30);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 30, 6, 0, Math.PI * 2); ctx.fill();

            // VFX: Projectile
            if (this.attackFrame > 4) {
                ctx.restore(); ctx.save();

                // Move blast forward
                const speed = 45;
                const dist = (this.attackFrame - 4) * speed;
                ctx.translate(50 + dist, -45);

                // Blast Core
                ctx.shadowBlur = 20; ctx.shadowColor = magicGlow;
                ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();

                // Energy Swirls
                ctx.strokeStyle = magicGlow; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2); ctx.stroke();

                // Trail
                ctx.fillStyle = 'rgba(138, 43, 226, 0.6)';
                ctx.beginPath(); ctx.moveTo(-20, -10); ctx.lineTo(-60, 0); ctx.lineTo(-20, 10); ctx.fill();

                ctx.shadowBlur = 0;
                ctx.restore();
                return;
            }
        }
        // IDLE
        else {
            ctx.rotate(armRot);
            ctx.fillStyle = robeBlack; ctx.fillRect(-5, 0, 10, 30);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 30, 5, 0, Math.PI * 2); ctx.fill();
        }

        ctx.restore();
    }

    drawSaiyan(ctx, walk, breathe) {
        // SAIYAN: REFINED & CONNECTED

        // --- COLORS ---
        const skinColor = '#ffdbac';   // Light Tan
        const giOrange = '#ff4500';    // Vivid Orange
        const undershirtBlue = '#000080'; // Navy Blue
        const sashBlue = '#0000cd';    // Royal Blue
        const hairBlack = '#111';
        const energyBlue = '#00ffff';
        const bootYellow = '#ffd700';  // Tips
        const bootRed = '#b22222';     // Stripes

        // --- ANIMATION ---
        const idleSway = Math.sin(this.tick * 0.1) * 2;
        const runLean = (Math.abs(walk) > 1) ? 0.3 : 0;

        // --- PIVOT: WAIST/HIPS (Seamless Joint) ---
        // We draw everything relative to the belt line
        ctx.translate(0, -85 + breathe);
        ctx.rotate(runLean);

        // --- 1. LEGS (Extending Down from Waist) ---

        // Kick Logic
        let rightLegRot = 0;
        let kickExtend = 0;
        if (this.isAttacking && !this.isSpecial && this.attackFrame > 8) {
            rightLegRot = -1.5; kickExtend = 20;
        }

        // -- Left Leg (Back) --
        ctx.save();
        // Pant Leg (Baggy Gi)
        ctx.fillStyle = giOrange;
        ctx.beginPath();
        ctx.moveTo(-10, 0); // Connects to waist
        ctx.quadraticCurveTo(-25, 40, -22 - walk, 80); // Baggy knee
        ctx.lineTo(-8, 80); // Ankle
        ctx.lineTo(0, 10); // Crotch
        ctx.fill();
        // Boot
        ctx.fillStyle = undershirtBlue; ctx.fillRect(-24 - walk, 80, 18, 12);
        ctx.fillStyle = bootYellow; ctx.fillRect(-24 - walk, 90, 18, 4); // Sole
        ctx.fillStyle = bootRed; ctx.fillRect(-20 - walk, 80, 2, 12); // Lace
        ctx.restore();

        // -- Right Leg (Front/Action) --
        ctx.save();
        ctx.rotate(rightLegRot);
        ctx.translate(kickExtend, -kickExtend);
        // Pant Leg
        ctx.fillStyle = giOrange;
        ctx.beginPath();
        ctx.moveTo(10, 0); // Connects to waist
        ctx.quadraticCurveTo(28, 40, 24 + walk, 80);
        ctx.lineTo(12, 80);
        ctx.lineTo(0, 10);
        ctx.fill();
        // Boot
        ctx.fillStyle = undershirtBlue; ctx.fillRect(10 + walk, 80, 18, 12);
        ctx.fillStyle = bootYellow; ctx.fillRect(10 + walk, 90, 18, 4);
        ctx.fillStyle = bootRed; ctx.fillRect(14 + walk, 80, 2, 12);
        ctx.restore();


        // --- 2. TORSO (Extending Up from Waist) ---

        // SASH (The Connection Point)
        ctx.fillStyle = sashBlue;
        // Main Belt
        ctx.beginPath();
        ctx.moveTo(-14, 0); ctx.lineTo(14, 0);
        ctx.lineTo(16, -12); ctx.lineTo(-16, -12);
        ctx.fill();
        // Knot/Dangling Cloth
        ctx.save();
        ctx.rotate(Math.sin(this.tick * 0.2) * 0.1); // Sway
        ctx.beginPath(); ctx.moveTo(-10, -5); ctx.lineTo(-15, 15); ctx.lineTo(-5, 15); ctx.fill();
        ctx.restore();

        // UPPER GI (Tunic)
        ctx.save();
        ctx.translate(0, -12); // Start above belt

        // Blue Undershirt
        ctx.fillStyle = undershirtBlue;
        ctx.beginPath(); ctx.moveTo(-12, -30); ctx.lineTo(12, -30); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.fill();

        // Orange Vest
        ctx.fillStyle = giOrange;
        ctx.beginPath();
        ctx.moveTo(-14, 0); // Waist L
        ctx.lineTo(14, 0);  // Waist R
        ctx.lineTo(20, -35); // Shoulder R
        ctx.lineTo(10, -35); // Neck R
        ctx.lineTo(0, -10);  // V-Neck Point
        ctx.lineTo(-10, -35);// Neck L
        ctx.lineTo(-20, -35);// Shoulder L
        ctx.fill();

        // Chest Muscles (Subtle Detail)
        ctx.fillStyle = 'rgba(0,0,0,0.1)';
        ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, -25); ctx.stroke();
        ctx.restore();


        // --- 3. HEAD (Spiky Hair) ---
        ctx.save();
        ctx.translate(0, -50); // Neck Height

        // Neck
        ctx.fillStyle = skinColor;
        ctx.fillRect(-6, 0, 12, 8);

        // Face Shape
        ctx.beginPath();
        ctx.moveTo(-11, -15);
        ctx.quadraticCurveTo(-12, 5, 0, 12); // Chin
        ctx.quadraticCurveTo(12, 5, 11, -15);
        ctx.lineTo(0, -20);
        ctx.fill();

        // Expression
        // Eyes (Serious/Focused)
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(-9, -4); ctx.lineTo(-3, -4); ctx.lineTo(-5, 0); ctx.lineTo(-9, -2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(9, -4); ctx.lineTo(3, -4); ctx.lineTo(5, 0); ctx.lineTo(9, -2); ctx.fill();
        // Pupils
        ctx.fillStyle = '#000';
        ctx.fillRect(-7, -3, 2, 2); ctx.fillRect(5, -3, 2, 2);
        // Brows
        ctx.strokeStyle = '#000'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(-3, -3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, -6); ctx.lineTo(3, -3); ctx.stroke();

        // Mouth
        if (this.isAttacking) {
            ctx.fillStyle = '#fff'; ctx.fillRect(-3, 6, 6, 2); // Shout
        } else {
            ctx.beginPath(); ctx.moveTo(-3, 7); ctx.lineTo(3, 7); ctx.stroke(); // Serious
        }

        // HAIR (Super Spikes)
        ctx.fillStyle = hairBlack;
        ctx.save();
        ctx.translate(0, -15);
        // Bouncing hair in idle
        if (!this.isAttacking) ctx.translate(0, Math.sin(this.tick * 0.2));

        ctx.beginPath();
        ctx.moveTo(-14, -5);
        // Big Left Spikes
        ctx.lineTo(-25, -20); ctx.lineTo(-18, -30); ctx.lineTo(-35, -50);
        // Top Spikes
        ctx.lineTo(-10, -60); ctx.lineTo(0, -75); ctx.lineTo(10, -60);
        // Right Spikes
        ctx.lineTo(35, -50); ctx.lineTo(18, -30); ctx.lineTo(25, -20);
        // Base
        ctx.lineTo(14, -5);
        ctx.fill();
        // Bangs
        ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(-5, -5); ctx.lineTo(0, -10); ctx.lineTo(5, -5); ctx.fill();
        ctx.restore();
        ctx.restore();


        // --- 4. ARMS (Muscular) ---
        ctx.save();
        ctx.translate(0, -45); // Shoulder Pivot

        const drawArm = (ctx) => {
            // Deltoid/Shoulder
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
            // Bicep/Forearm
            ctx.fillRect(-5, 0, 10, 20);
            // Blue Wristband
            ctx.fillStyle = undershirtBlue; ctx.fillRect(-6, 20, 12, 8);
            // Fist
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 32, 6, 0, Math.PI * 2); ctx.fill();
        };

        // SPECIAL: KAMEHAMEHA
        if (this.isAttacking && this.isSpecial) {
            if (this.attackFrame < 10) {
                // Charge (Hands at hip)
                ctx.save(); ctx.translate(-20, 25); ctx.rotate(-1.2); drawArm(ctx); ctx.restore();
                ctx.save(); ctx.translate(15, 30); ctx.rotate(-2.2); drawArm(ctx); ctx.restore();
                // Glow
                ctx.save(); ctx.translate(-10, 25);
                ctx.shadowBlur = 20; ctx.shadowColor = energyBlue;
                ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, this.attackFrame * 2, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            } else {
                // Fire (Forward)
                ctx.save(); ctx.translate(25, -10); ctx.rotate(-1.5); drawArm(ctx); ctx.restore();
                ctx.save(); ctx.translate(25, -10); ctx.rotate(-1.5); drawArm(ctx); ctx.restore();
                // Beam
                ctx.save(); ctx.translate(50, -10);
                ctx.shadowBlur = 30; ctx.shadowColor = energyBlue;
                ctx.fillStyle = '#fff'; ctx.fillRect(0, -15, 800, 30);
                ctx.fillStyle = 'rgba(0,255,255,0.5)'; ctx.fillRect(0, -25, 800, 50);
                ctx.restore();
            }
        }
        // NORMAL ATTACK
        else if (this.isAttacking) {
            // Punch
            if (this.attackFrame < 5) {
                ctx.save(); ctx.translate(-20, -5); ctx.rotate(0.5); drawArm(ctx); ctx.restore();
                ctx.save(); ctx.translate(25, -10); ctx.rotate(-1.5); drawArm(ctx); ctx.restore();
            }
            // Hook
            else if (this.attackFrame < 9) {
                ctx.save(); ctx.translate(25, -10); ctx.rotate(-1.5); drawArm(ctx); ctx.restore();
                ctx.save(); ctx.translate(-20, -5); ctx.rotate(0.5); drawArm(ctx); ctx.restore();
            }
            // Guard (Kick)
            else {
                ctx.save(); ctx.translate(-15, -10); ctx.rotate(-0.5); drawArm(ctx); ctx.restore();
                ctx.save(); ctx.translate(15, -10); ctx.rotate(0.5); drawArm(ctx); ctx.restore();
            }
        }
        // IDLE
        else {
            ctx.save(); ctx.translate(-22, -5); ctx.rotate(0.2 + (Math.sin(this.tick * 0.1) * 0.1)); drawArm(ctx); ctx.restore();
            ctx.save(); ctx.translate(22, -5); ctx.rotate(-0.2 - (Math.sin(this.tick * 0.1) * 0.1)); drawArm(ctx); ctx.restore();
        }

        ctx.restore(); // End Arms
    }

    drawPirate(ctx, walk, breathe) {
        // PIRATE KING: Fixed Aim & New Bazooka Attack

        // Colors
        const skinColor = '#ffe0bd';
        const jacketRed = '#ff2222';
        const shortsBlue = '#0066cc';
        const sashYellow = '#ffcc00';
        const hatStraw = '#eec550';
        const hatBand = '#cc0000';
        const scarColor = '#8b4513';

        // --- 1. LEGS ---
        // Stance: Wide for stability
        let stance = 0;
        if (this.isAttacking) stance = 10;

        // Left Leg
        ctx.fillStyle = shortsBlue;
        ctx.beginPath(); ctx.moveTo(-10, -80); ctx.lineTo(-25 - walk - stance, -50); ctx.lineTo(-5, -50); ctx.lineTo(0, -70); ctx.fill();
        ctx.fillStyle = skinColor; ctx.fillRect(-22 - walk - stance, -50, 12, 45);
        ctx.fillStyle = '#8b4513'; ctx.fillRect(-24 - walk - stance, -5, 16, 5); // Sandal

        // Right Leg
        ctx.fillStyle = shortsBlue;
        ctx.beginPath(); ctx.moveTo(10, -80); ctx.lineTo(25 + walk + stance, -50); ctx.lineTo(5, -50); ctx.lineTo(0, -70); ctx.fill();
        ctx.fillStyle = skinColor; ctx.fillRect(8 + walk + stance, -50, 12, 45);
        ctx.fillStyle = '#8b4513'; ctx.fillRect(6 + walk + stance, -5, 16, 5); // Sandal

        // --- 2. TORSO ---
        // Aiming Logic: Lean back for Bazooka, Forward for Gatling
        let lean = 0;
        if (this.isAttacking && !this.isSpecial) lean = -5; // Lean back to charge
        if (this.isAttacking && this.isSpecial) lean = 5;   // Lean forward to spray

        ctx.translate(lean, -80 + breathe);

        // Sash
        ctx.fillStyle = sashYellow; ctx.fillRect(-18, -5, 36, 10);
        // Sash Tail
        ctx.save(); ctx.translate(-18, 0); ctx.rotate(Math.sin(this.tick * 0.2) * 0.3);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 20); ctx.lineTo(5, 20); ctx.fill(); ctx.restore();

        // Chest
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.moveTo(-18, -60); ctx.lineTo(18, -60); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.fill();

        // Scar
        ctx.strokeStyle = scarColor; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-10, -45); ctx.lineTo(10, -25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, -45); ctx.lineTo(-10, -25); ctx.stroke();

        // Jacket
        ctx.fillStyle = jacketRed;
        ctx.beginPath(); ctx.moveTo(-18, -60); ctx.lineTo(-26, -60); ctx.lineTo(-24, 0); ctx.lineTo(-18, 0); ctx.fill(); // L
        ctx.beginPath(); ctx.moveTo(18, -60); ctx.lineTo(26, -60); ctx.lineTo(24, 0); ctx.lineTo(18, 0); ctx.fill(); // R
        ctx.fillRect(-28, -55, 8, 15); ctx.fillRect(20, -55, 8, 15); // Sleeves

        // --- 3. HEAD (Aiming Up) ---
        ctx.translate(0, -60);

        // Look up slightly during special to aim at face
        if (this.isAttacking && this.isSpecial) ctx.rotate(-0.1);

        // Neck
        ctx.fillStyle = skinColor; ctx.fillRect(-5, 0, 10, 5);
        // Face
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(0, -10, 14, 16, 0, 0, Math.PI * 2); ctx.fill();
        // Grin
        ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -6, 8, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fill();
        // Eyes
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(-5, -14, 2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(5, -14, 2, 0, Math.PI * 2); ctx.fill();

        // Hat
        ctx.save(); ctx.translate(0, -20); ctx.rotate(Math.sin(this.tick * 0.1) * 0.05);
        ctx.fillStyle = hatStraw; ctx.beginPath(); ctx.ellipse(0, 0, 28, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -5, 14, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = hatBand; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -5, 14, Math.PI, 0); ctx.stroke();
        ctx.restore();

        // --- 4. ARMS & ATTACKS ---
        ctx.translate(0, 60);

        // ==========================================
        // SPECIAL ATTACK: RUBBER GATLING (FACE AIM)
        // ==========================================
        if (this.isAttacking && this.isSpecial) {
            // LEFT ARM (Rapid Fire)
            ctx.save(); ctx.translate(-24, -55);
            // Angle -1.8 points slightly UP towards face (Normal forward is -1.5)
            ctx.rotate(-1.8 + Math.random() * 0.2);

            ctx.fillStyle = skinColor;
            // Random stretch length
            let lenL = 100 + Math.random() * 200;
            ctx.fillRect(-4, 0, 8, lenL); // Arm stretch
            ctx.beginPath(); ctx.arc(0, lenL, 15, 0, Math.PI * 2); ctx.fill(); // Big Fist
            ctx.restore();

            // RIGHT ARM (Rapid Fire)
            ctx.save(); ctx.translate(24, -55);
            ctx.rotate(-1.8 + Math.random() * 0.2); // Aim UP

            let lenR = 100 + Math.random() * 200;
            ctx.fillStyle = skinColor;
            ctx.fillRect(-4, 0, 8, lenR);
            ctx.beginPath(); ctx.arc(0, lenR, 15, 0, Math.PI * 2); ctx.fill();

            // Impact Effects at Face Level
            ctx.restore(); // Back to chest
            ctx.save();
            ctx.translate(200 + Math.random() * 100, -120 + Math.random() * 40); // Target Face Area (-120y)
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); // Hit sparks
            ctx.restore();
            return; // Skip normal drawing
        }

        // ==========================================
        // NORMAL ATTACK: RUBBER BAZOOKA (Double Palm)
        // ==========================================
        else if (this.isAttacking) {

            // Phase 1: Charge Back (Frames 0-5)
            // Phase 2: Launch Forward (Frames 5-15)

            let armStretch = 0;
            let armAngle = 0;

            if (this.attackFrame < 5) {
                // Stretching BACK
                armAngle = 2.5; // Pointing backwards
                armStretch = this.attackFrame * 10;
            } else {
                // Snapping FORWARD
                armAngle = -1.6; // Pointing straight at chest/face
                armStretch = 50 + (this.attackFrame - 5) * 40; // Long stretch
            }

            // Draw BOTH arms doing the same thing
            [-24, 24].forEach(xOff => {
                ctx.save();
                ctx.translate(xOff, -55);
                ctx.rotate(armAngle);

                ctx.fillStyle = skinColor;
                ctx.fillRect(-5, 0, 10, 40 + armStretch); // Stretch

                // Palm/Fist
                ctx.translate(0, 40 + armStretch);
                ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();

                ctx.restore();
            });

            // Impact Shockwave
            if (this.attackFrame > 5) {
                ctx.save();
                ctx.translate(150, -60); // Front of player
                ctx.scale(0.5, 1); // Vertical wave
                ctx.strokeStyle = 'rgba(255,255,255,0.6)';
                ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(0, 0, (this.attackFrame - 5) * 10, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
            }
            return;
        }

        // IDLE ARMS
        // Left
        ctx.save(); ctx.translate(-24, -55);
        ctx.rotate(0.2 + Math.sin(this.tick * 0.1) * 0.1);
        ctx.fillStyle = skinColor; ctx.fillRect(-4, 0, 8, 25);
        ctx.beginPath(); ctx.arc(0, 28, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Right
        ctx.save(); ctx.translate(24, -55);
        ctx.rotate(-0.2 - Math.sin(this.tick * 0.1) * 0.1);
        ctx.fillStyle = skinColor; ctx.fillRect(-4, 0, 8, 25);
        ctx.beginPath(); ctx.arc(0, 28, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    drawNinja(ctx, walk, breathe) {
        // NINJA: SIX PATHS MODE (Powered Up)

        // --- COLORS ---
        const cloakGold = '#f1c40f';   // Glowing Yellow
        const suitBlack = '#1a1a1a';   // Matte Black
        const trimOrange = '#ff4500';  // Magma
        const skinColor = '#ffe0bd';
        const eyeCyan = '#00ffff';     // Glowing Eyes
        const hairYellow = '#fffacd';  // Light Yellow/White fire
        const staffBlack = '#000';

        // --- ANIMATION STATES ---
        // Floating Idle: Bob up and down
        const hover = Math.sin(this.tick * 0.1) * 3;

        // Jet Dash: Lean forward when moving
        let lean = 0;
        let legOffset = 0;
        if (Math.abs(walk) > 1) {
            lean = 0.5; // 45 degree lean roughly
            legOffset = -15; // Legs trail behind
        }

        // --- AURA (Pulsing Glow) ---
        ctx.save();
        ctx.translate(0, -95 + breathe + hover); // Float Base

        // Global Aura
        ctx.shadowBlur = 15 + Math.sin(this.tick * 0.2) * 5;
        ctx.shadowColor = 'rgba(255, 215, 0, 0.6)';

        // Rotation for Dash
        ctx.rotate(lean);

        // --- 1. FLOATING ORBS (Back) ---
        // Bobbing slowly behind back
        if (!this.isAttacking || this.isSpecial) {
            ctx.save();
            ctx.fillStyle = staffBlack;
            for (let i = 0; i < 3; i++) {
                let orbY = Math.sin((this.tick * 0.1) + i) * 10;
                ctx.beginPath(); ctx.arc(-25 - (i * 5), -30 + orbY, 6, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
        }

        // --- 2. CLOAK (Triangular Silhouette) ---
        // Main Cloak Body
        ctx.fillStyle = cloakGold;
        ctx.beginPath();
        ctx.moveTo(-15, -50); // Shoulder L
        ctx.lineTo(15, -50);  // Shoulder R
        // Flare out at bottom
        ctx.lineTo(25 - (walk * 2), 60);
        ctx.lineTo(-25 - (walk * 2), 60);
        ctx.fill();

        // Magma Trim (Pattern)
        ctx.fillStyle = trimOrange;
        ctx.beginPath();
        ctx.moveTo(-15, -50); ctx.lineTo(-10, -50); ctx.lineTo(-20, 60); ctx.lineTo(-25, 60); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(15, -50); ctx.lineTo(10, -50); ctx.lineTo(20, 60); ctx.lineTo(25, 60); ctx.fill();

        // Magatama / Tomoe Patterns on collar area
        ctx.fillStyle = trimOrange; // Black/Orange symbols
        ctx.beginPath(); ctx.arc(-8, -40, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(8, -40, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -35, 3, 0, Math.PI * 2); ctx.fill();


        // --- 3. BODY & LEGS ---
        // Undersuit (Black)
        ctx.fillStyle = suitBlack;
        ctx.fillRect(-10, -50, 20, 60); // Torso

        // Legs (Trailing or Hanging)
        ctx.save();
        ctx.translate(0, 10);
        if (Math.abs(walk) > 1) {
            // JET DASH LEGS (Trailing back)
            ctx.rotate(-0.3); // Angle back
            ctx.fillStyle = suitBlack;
            ctx.fillRect(-12, 0, 10, 30); // L
            ctx.fillRect(2, 0, 10, 30);   // R
            // Gold Sandals
            ctx.fillStyle = cloakGold;
            ctx.fillRect(-12, 25, 10, 5); ctx.fillRect(2, 25, 10, 5);
        } else {
            // IDLE HOVER LEGS (Hanging straight)
            ctx.fillStyle = suitBlack;
            ctx.fillRect(-12, 0, 10, 35); // L
            ctx.fillRect(2, 0, 10, 35);   // R
            // Gold Sandals
            ctx.fillStyle = cloakGold;
            ctx.fillRect(-12, 30, 10, 5); ctx.fillRect(2, 30, 10, 5);
        }
        ctx.restore();


        // --- 4. HEAD (Flame Hair & Whisker Face) ---
        ctx.translate(0, -55); // Neck Pivot

        // High Collar (Popped)
        ctx.fillStyle = cloakGold;
        ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(-18, -15); ctx.lineTo(-12, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(18, -15); ctx.lineTo(12, 0); ctx.fill();

        // Head Shape
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.arc(0, -8, 11, 0, Math.PI * 2); ctx.fill();

        // Whiskers (3 lines)
        ctx.fillStyle = '#000';
        ctx.fillRect(-9, -6, 4, 1); ctx.fillRect(-10, -4, 4, 1); ctx.fillRect(-9, -2, 4, 1);
        ctx.fillRect(5, -6, 4, 1); ctx.fillRect(6, -4, 4, 1); ctx.fillRect(5, -2, 4, 1);

        // Glowing Cyan Eyes
        ctx.shadowBlur = 10; ctx.shadowColor = eyeCyan;
        ctx.fillStyle = eyeCyan;
        ctx.beginPath(); ctx.arc(-4, -8, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(4, -8, 2, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0; // Reset

        // Headband
        ctx.fillStyle = '#111'; ctx.fillRect(-11, -16, 22, 5); // Strap
        ctx.fillStyle = cloakGold; ctx.fillRect(-4, -16, 8, 5); // Plate

        // FLAME HAIR
        ctx.fillStyle = hairYellow;
        ctx.shadowBlur = 10; ctx.shadowColor = 'orange';
        ctx.beginPath();
        ctx.moveTo(-12, -15);
        ctx.lineTo(-18, -25); ctx.lineTo(-12, -22); // Spike 1
        ctx.lineTo(-8, -35); ctx.lineTo(-4, -25);   // Spike 2
        ctx.lineTo(0, -38); ctx.lineTo(4, -25);    // Spike 3
        ctx.lineTo(8, -35); ctx.lineTo(12, -22);   // Spike 4
        ctx.lineTo(18, -25); ctx.lineTo(12, -15);   // Spike 5
        ctx.fill();
        ctx.shadowBlur = 0;


        // --- 5. ARMS & TRUTH-SEEKING STAFF ---
        ctx.translate(0, 65); // Reset to Shoulder

        const drawArm = (ctx) => {
            ctx.fillStyle = suitBlack; ctx.fillRect(-3, 0, 6, 20); // Arm
            ctx.fillStyle = cloakGold; ctx.fillRect(-4, 20, 8, 5); // Cuff
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 28, 4, 0, Math.PI * 2); ctx.fill(); // Hand
        };

        // SPECIAL: RASEN SHURIKEN
        if (this.isAttacking && this.isSpecial) {
            // Charge (Hand Up)
            if (this.attackFrame < 20) {
                ctx.save(); ctx.translate(-20, -50); ctx.rotate(-2.5); drawArm(ctx); ctx.restore(); // R Hand Up
                ctx.save(); ctx.translate(15, -40); ctx.rotate(0.5); drawArm(ctx); ctx.restore(); // L Hand Relaxed

                // Charging Sphere
                ctx.save(); ctx.translate(-25, -80);
                ctx.shadowBlur = 20; ctx.shadowColor = trimOrange;
                ctx.fillStyle = trimOrange;
                let s = this.attackFrame * 1.5;
                ctx.beginPath(); ctx.arc(0, 0, s, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            }
            // Throw
            else {
                ctx.save(); ctx.translate(20, -50); ctx.rotate(-1.5); drawArm(ctx); ctx.restore(); // Throw forward

                // THE PROJECTILE (Visual only, logic handled in triggerSpecial damage)
                let flyDist = (this.attackFrame - 20) * 30;
                ctx.save();
                ctx.translate(40 + flyDist, -50);
                ctx.rotate(this.tick * 0.5); // Spin

                // Shuriken Shape
                ctx.shadowBlur = 30; ctx.shadowColor = 'orange';
                ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); // Core
                ctx.fillStyle = 'rgba(255, 69, 0, 0.8)'; // Lava Blades
                for (let k = 0; k < 4; k++) {
                    ctx.rotate(Math.PI / 2);
                    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(20, -10, 40, 0); ctx.quadraticCurveTo(20, 10, 0, 0); ctx.fill();
                }

                // Explosion Dome (Frame 30+)
                if (this.attackFrame > 35) {
                    ctx.scale(1 + (this.attackFrame - 35) * 0.5, 1 + (this.attackFrame - 35) * 0.5);
                    ctx.fillStyle = 'rgba(255, 140, 0, 0.5)';
                    ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
                }
                ctx.restore();
            }
        }
        // NORMAL: SUN STAFF COMBO
        else if (this.isAttacking) {
            // Frame 0-5: Wind up
            if (this.attackFrame < 5) {
                ctx.save(); ctx.translate(-20, -50); ctx.rotate(0.5); drawArm(ctx); ctx.restore();
            }
            // Frame 5-10: Jab/Thrust
            else if (this.attackFrame < 10) {
                ctx.save(); ctx.translate(25, -50); ctx.rotate(-1.5);
                drawArm(ctx);
                // The Staff
                ctx.translate(0, 28); // Hand
                ctx.fillStyle = staffBlack; ctx.fillRect(-2, -10, 4, 80); // Staff
                ctx.fillStyle = cloakGold; ctx.fillRect(-3, 60, 6, 10); // Gold Tip
                // Visual Line
                ctx.strokeStyle = cloakGold; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, 100); ctx.stroke();
                ctx.restore();
            }
            // Frame 10+: Slam
            else {
                ctx.save(); ctx.translate(30, -30); ctx.rotate(0.5); // Slam down
                drawArm(ctx);
                // Staff
                ctx.translate(0, 28);
                ctx.rotate(2.0); // Angle down
                ctx.fillStyle = staffBlack; ctx.fillRect(-2, -40, 4, 100);
                // Shockwave
                ctx.translate(0, 60);
                ctx.fillStyle = 'white'; ctx.beginPath(); ctx.ellipse(0, 0, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            }
        }
        // IDLE / DASH
        else {
            // Arm holding staff
            ctx.save();
            ctx.translate(15, -45);
            if (Math.abs(walk) > 1) ctx.rotate(-1.0); // Trail arm in dash
            else ctx.rotate(0.1);

            drawArm(ctx);
            // Draw Staff in Hand
            ctx.translate(0, 28);
            ctx.rotate(-0.2); // Angle staff back slightly
            ctx.fillStyle = staffBlack; ctx.fillRect(-2, -40, 4, 100); // Staff Body
            ctx.fillStyle = cloakGold; ctx.fillRect(-3, -40, 6, 10); // Tip Top
            ctx.fillStyle = cloakGold; ctx.fillRect(-3, 50, 6, 10); // Tip Bot
            ctx.restore();

            // Left Arm (Relaxed)
            ctx.save(); ctx.translate(-15, -45); ctx.rotate(0.1); drawArm(ctx); ctx.restore();
        }

        ctx.restore(); // End Character
    }

    drawApurvGod(ctx, walk, breathe) {
        const float = Math.sin(this.tick * 0.1) * 10;
        ctx.translate(0, -30 + float);

        // Aura (Bigger on Special)
        if (this.isSpecial) {
            const p = 20 + Math.sin(this.tick * 0.5) * 10;
            const g = ctx.createRadialGradient(0, -90, 60, 0, -90, 200 + p);
            g.addColorStop(0, 'rgba(255, 215, 0, 0.8)'); g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -90, 150, 200, 0, 0, Math.PI * 2); ctx.fill();
        }

        const skin = ctx.createLinearGradient(-15, -95, 15, -95);
        skin.addColorStop(0, '#000'); skin.addColorStop(0.5, '#333'); skin.addColorStop(1, '#000');

        ctx.fillStyle = '#b8860b'; ctx.beginPath(); ctx.moveTo(-15, -95); ctx.lineTo(-20, -10); ctx.lineTo(0, -70); ctx.lineTo(20, -10); ctx.lineTo(15, -95); ctx.fill();

        ctx.translate(0, -95);
        ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-25, -70); ctx.lineTo(25, -70); ctx.lineTo(15, 20); ctx.lineTo(-15, 20); ctx.fill();
        ctx.fillStyle = '#b8860b'; ctx.fillRect(-22, 10, 44, 20);

        // Core Gem
        ctx.fillStyle = '#fff'; ctx.shadowBlur = 20; ctx.shadowColor = '#f00'; ctx.beginPath(); ctx.arc(0, 22, 8, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;

        ctx.strokeStyle = '#222'; ctx.lineWidth = 12;
        ctx.save(); ctx.translate(-25, -60); ctx.rotate(0.2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 40); ctx.stroke(); ctx.fillStyle = '#ffd700'; ctx.fillRect(-15, 20, 10, 20); ctx.restore();

        ctx.save(); ctx.translate(25, -60);
        let armRot = this.isAttacking ? -1.5 : 0.2;
        if (this.isSpecial) armRot = -0.5;
        ctx.rotate(armRot);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 40); ctx.stroke();
        ctx.fillStyle = '#ffd700'; ctx.fillRect(5, 20, 10, 20);

        // SPECIAL: DIVINE CORE BEAM
        if (this.isAttacking) {
            ctx.restore(); ctx.save();
            ctx.translate(0, 22);
            ctx.shadowBlur = 60; ctx.shadowColor = '#ff0'; ctx.fillStyle = '#fff';

            if (this.isSpecial) {
                ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(1000, -300); ctx.lineTo(1000, 300); ctx.lineTo(0, 20); ctx.fill();
            } else {
                ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(150, -20); ctx.lineTo(150, 20); ctx.lineTo(0, 5); ctx.fill();
            }
            ctx.shadowBlur = 0;
        }
        ctx.restore();

        ctx.translate(0, -75); ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.shadowBlur = 20; ctx.shadowColor = '#fff'; ctx.fillRect(-8, -2, 6, 3); ctx.fillRect(2, -2, 6, 3); ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
    }

    drawKunoichi(ctx, walk, breathe) {
        ctx.lineCap = 'round'; ctx.fillStyle = '#111';
        ctx.beginPath(); ctx.moveTo(-12, -95); ctx.lineTo(-20 - walk, -5); ctx.lineTo(0, -75); ctx.lineTo(20 + walk, -5); ctx.lineTo(12, -95); ctx.fill();
        ctx.strokeStyle = '#eec'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-14, -95); ctx.lineTo(-16, -60); ctx.stroke(); ctx.beginPath(); ctx.moveTo(14, -95); ctx.lineTo(16, -60); ctx.stroke();
        ctx.translate(0, -95 + breathe);
        ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-16, -60); ctx.lineTo(16, -60); ctx.lineTo(12, -10); ctx.lineTo(-12, -10); ctx.fill();
        ctx.fillStyle = '#e0f'; ctx.fillRect(-16, -10, 32, 8);
        ctx.strokeStyle = '#eec'; ctx.lineWidth = 8;
        ctx.save(); ctx.translate(-20, -50); ctx.rotate(this.isBlocking ? -0.5 : 0.2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 35); ctx.stroke(); ctx.restore();

        ctx.save(); ctx.translate(20, -50);
        let armRot = this.isAttacking ? -2 : 0.2;
        if (this.isSpecial) armRot = -Math.PI;
        ctx.rotate(armRot); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 35); ctx.stroke();

        if (this.isAttacking && this.isSpecial) {
            for (let i = 0; i < 15; i++) {
                ctx.fillStyle = '#f0f';
                let px = 50 + Math.random() * 300;
                let py = -100 + Math.random() * 200;
                ctx.beginPath(); ctx.arc(px, py, Math.random() * 8 + 4, 0, Math.PI * 2); ctx.fill();
            }
        } else if (this.isAttacking) {
            ctx.fillStyle = '#333'; ctx.fillRect(-2, 0, 4, 30);
        }
        ctx.restore();

        ctx.translate(0, -65); ctx.fillStyle = '#eec'; ctx.beginPath(); ctx.ellipse(0, -12, 14, 18, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(0, -20, 16, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(0, -25); ctx.quadraticCurveTo(-40, 0, -20, 40); ctx.fill();
    }

    drawCyberSamurai(ctx, walk, breathe) {
        ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-15, -95); ctx.lineTo(-25 - walk, -5); ctx.lineTo(-10, -5); ctx.lineTo(0, -75); ctx.fill(); ctx.beginPath(); ctx.moveTo(15, -95); ctx.lineTo(25 + walk, -5); ctx.lineTo(10, -5); ctx.lineTo(0, -75); ctx.fill();
        ctx.translate(0, -95 + breathe);
        ctx.fillStyle = '#a00'; ctx.fillRect(-18, -65, 36, 65);
        ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-18, -65); ctx.lineTo(18, -65); ctx.lineTo(0, -30); ctx.fill();
        ctx.fillStyle = '#246'; ctx.beginPath(); ctx.moveTo(-20, -70); ctx.lineTo(-5, -70); ctx.lineTo(-5, 0); ctx.lineTo(-20, 0); ctx.fill(); ctx.beginPath(); ctx.moveTo(20, -70); ctx.lineTo(5, -70); ctx.lineTo(5, 0); ctx.lineTo(20, 0); ctx.fill();
        ctx.strokeStyle = '#246'; ctx.lineWidth = 10;
        ctx.save(); ctx.translate(-25, -60); ctx.rotate(this.isBlocking ? -0.5 : 0.2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 40); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(25, -60); let armRot = this.isAttacking ? -1.5 : 0.5; ctx.rotate(armRot); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 40); ctx.stroke();
        ctx.translate(10, 40); ctx.rotate(1.5); ctx.fillStyle = '#222'; ctx.fillRect(-20, -3, 40, 6); ctx.fillStyle = '#f00'; ctx.beginPath(); ctx.moveTo(20, -3); ctx.lineTo(140, -5); ctx.lineTo(160, 0); ctx.lineTo(20, 3); ctx.fill(); ctx.restore();
        ctx.translate(0, -75); ctx.fillStyle = '#eec'; ctx.fillRect(-6, 0, 12, 10); ctx.beginPath(); ctx.ellipse(0, -12, 14, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(4, -12); ctx.lineTo(10, -14); ctx.lineTo(10, -11); ctx.fill(); ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(-10, -14); ctx.lineTo(-10, -11); ctx.fill(); ctx.fillStyle = '#eee'; ctx.beginPath(); ctx.moveTo(-20, -25); ctx.lineTo(-35, -15); ctx.lineTo(-25, -45); ctx.lineTo(-10, -35); ctx.lineTo(0, -55); ctx.lineTo(10, -35); ctx.lineTo(25, -45); ctx.lineTo(35, -15); ctx.lineTo(20, -25); ctx.fill();
    }

    drawNekoBot(ctx, walk, breathe) {
        const float = Math.sin(this.tick * 0.2) * 10; ctx.translate(0, -100 + float);
        ctx.fillStyle = '#111'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-20, -20); ctx.lineTo(-35, -45); ctx.lineTo(-5, -35); ctx.fill(); ctx.beginPath(); ctx.moveTo(20, -20); ctx.lineTo(35, -45); ctx.lineTo(5, -35); ctx.fill();
        ctx.fillStyle = '#f60'; ctx.beginPath(); ctx.ellipse(0, 5, 15, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff0'; ctx.beginPath(); ctx.ellipse(-8, 5, 5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(8, 5, 5, 7, 0, 0, Math.PI * 2); ctx.fill();
        if (this.isAttacking) { ctx.shadowBlur = 30; ctx.shadowColor = '#f00'; ctx.fillStyle = '#f44'; ctx.beginPath(); ctx.arc(0, 0, 40 + Math.sin(this.tick * 0.5) * 10, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; }
    }

    drawRealisticNinja(ctx, walk, breathe) {
        ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.moveTo(-15, -95); ctx.lineTo(-25 - walk, -5); ctx.lineTo(-10, -5); ctx.lineTo(0, -75); ctx.fill(); ctx.beginPath(); ctx.moveTo(15, -95); ctx.lineTo(25 + walk, -5); ctx.lineTo(10, -5); ctx.lineTo(0, -75); ctx.fill();
        ctx.translate(0, -95 + breathe); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-20, -70); ctx.lineTo(20, -70); ctx.lineTo(15, 5); ctx.lineTo(-15, 5); ctx.fill();
        ctx.strokeStyle = '#222'; ctx.lineWidth = 10; ctx.save(); ctx.translate(-25, -60); ctx.rotate(this.isBlocking ? -0.5 : 0.2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 40); ctx.stroke(); ctx.translate(-10, 40); ctx.rotate(Math.PI); ctx.fillStyle = '#888'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5, 30); ctx.lineTo(-5, 30); ctx.fill(); ctx.restore();
        ctx.save(); ctx.translate(25, -60); let armRot = this.isAttacking ? -2 : 0.2; ctx.rotate(armRot); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 40); ctx.stroke(); ctx.translate(10, 40); ctx.rotate(Math.PI + 0.5); ctx.fillStyle = '#ccc'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5, 40); ctx.lineTo(-5, 40); ctx.fill(); if (this.isAttacking) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 60); ctx.stroke(); } ctx.restore();
        ctx.translate(0, -75); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.shadowBlur = 10; ctx.shadowColor = '#fff'; ctx.fillRect(4, -2, 6, 2); ctx.fillRect(-10, -2, 6, 2); ctx.shadowBlur = 0; ctx.fillStyle = '#333'; ctx.beginPath(); ctx.moveTo(-15, 10); ctx.quadraticCurveTo(0, 20, 15, 10); ctx.lineTo(0, 30 + Math.sin(this.tick) * 5); ctx.fill();
    }

    drawRealisticSamurai(ctx, walk, breathe) {
        ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(-15, -95); ctx.lineTo(-25 - walk, -10); ctx.lineTo(-10, -10); ctx.lineTo(0, -75); ctx.fill(); ctx.beginPath(); ctx.moveTo(15, -95); ctx.lineTo(25 + walk, -10); ctx.lineTo(10, -10); ctx.lineTo(0, -75); ctx.fill(); ctx.fillStyle = '#444'; ctx.fillRect(-26 - walk, -40, 14, 30); ctx.fillRect(11 + walk, -40, 14, 30);
        ctx.translate(0, -95 + breathe); ctx.fillStyle = '#500'; for (let i = 0; i < 5; i++) ctx.fillRect(-22 + i * 9, 0, 8, 30);
        const grad = ctx.createLinearGradient(-20, -70, 20, 0); grad.addColorStop(0, '#600'); grad.addColorStop(1, '#300'); ctx.fillStyle = grad; ctx.beginPath(); ctx.moveTo(-25, -75); ctx.lineTo(25, -75); ctx.lineTo(20, 5); ctx.lineTo(-20, 5); ctx.fill(); ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 2; ctx.strokeRect(-20, -65, 40, 60);
        ctx.strokeStyle = '#222'; ctx.lineWidth = 14; ctx.save(); ctx.translate(-30, -65); ctx.rotate(0.3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 40); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(30, -65); let armRot = this.isAttacking ? -1.5 : 0.5; ctx.rotate(armRot); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 40); ctx.stroke(); ctx.translate(10, 40); ctx.rotate(1.5); ctx.fillStyle = '#421'; ctx.fillRect(-100, -3, 220, 6); ctx.fillStyle = '#ddd'; ctx.beginPath(); ctx.moveTo(120, -3); ctx.quadraticCurveTo(150, -10, 180, 0); ctx.lineTo(120, 3); ctx.fill(); ctx.restore();
        ctx.translate(0, -80); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(0, 0, 18, Math.PI, 0); ctx.lineTo(18, 15); ctx.lineTo(-18, 15); ctx.fill(); ctx.fillStyle = '#b8860b'; ctx.beginPath(); ctx.moveTo(-15, -5); ctx.quadraticCurveTo(-30, -40, -10, -50); ctx.lineTo(-10, -20); ctx.fill(); ctx.beginPath(); ctx.moveTo(15, -5); ctx.quadraticCurveTo(30, -40, 10, -50); ctx.lineTo(10, -20); ctx.fill();
    }

    drawDagger(ctx, x, y, dir) {
        ctx.save();
        ctx.translate(x, y);
        // Dagger orientation
        ctx.rotate(Math.PI / 2); // Point forward

        // Hilt
        ctx.fillStyle = '#111';
        ctx.fillRect(-4, -10, 8, 10);

        // Glowing Blue Eye
        ctx.shadowBlur = 10; ctx.shadowColor = '#00ccff';
        ctx.fillStyle = '#00ccff';
        ctx.beginPath(); ctx.arc(0, -5, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // Blade (Obsidian)
        ctx.fillStyle = '#050505'; // Dark obsidian
        ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(0, 35); ctx.fill();

        // Edge highlight
        ctx.fillStyle = '#333';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2, 0); ctx.lineTo(0, 35); ctx.fill();
        ctx.restore();
    }

    drawViper(ctx, walk, breathe) {
        // --- VIPER: CYBERPUNK MERCENARY ---

        // 1. LEGS (Baggy Camo Cargo & Chunky Sneakers)
        ctx.fillStyle = '#4b5320'; // Olive Drab base

        // Left Leg (Baggy)
        ctx.beginPath(); ctx.moveTo(-10, -90); ctx.lineTo(-25 - walk, -10); ctx.lineTo(-5, -10); ctx.lineTo(0, -75); ctx.fill();
        // Right Leg (Baggy)
        ctx.beginPath(); ctx.moveTo(10, -90); ctx.lineTo(25 + walk, -10); ctx.lineTo(5, -10); ctx.lineTo(0, -75); ctx.fill();

        // Camo Pattern (Procedural dots)
        ctx.fillStyle = '#2f3515'; // Darker blotches
        ctx.beginPath(); ctx.arc(-15 - walk, -60, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(20 + walk, -40, 8, 0, Math.PI * 2); ctx.fill();

        // Asymmetrical Pouch (Right Leg)
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(15 + walk, -65, 14, 20);
        ctx.fillStyle = '#555'; ctx.fillRect(18 + walk, -62, 8, 4); // Buckle

        // Chunky Sneakers
        ctx.fillStyle = '#ddd';
        ctx.fillRect(-28 - walk, -10, 20, 10); // Left
        ctx.fillRect(12 + walk, -10, 20, 10);  // Right
        ctx.fillStyle = '#111'; // Soles
        ctx.fillRect(-28 - walk, 0, 20, 3);
        ctx.fillRect(12 + walk, 0, 20, 3);

        // 2. TORSO (Bikini Top & Cropped Jacket)
        ctx.translate(0, -90 + breathe);

        // Skin (Midriff)
        ctx.fillStyle = '#eec'; // Pale skin
        ctx.fillRect(-12, -25, 24, 25);

        // Black Bikini Top
        ctx.fillStyle = '#050505';
        ctx.beginPath(); ctx.moveTo(-12, -25); ctx.lineTo(12, -25); ctx.lineTo(14, -42); ctx.lineTo(-14, -42); ctx.fill();

        // Cropped Tactical Jacket (Open)
        ctx.fillStyle = '#2a2a2a'; // Dark Grey Techwear
        ctx.fillRect(-18, -60, 36, 25); // Shoulders/Arms cover
        ctx.fillStyle = '#eec'; // Open Chest area
        ctx.beginPath(); ctx.moveTo(-6, -60); ctx.lineTo(6, -60); ctx.lineTo(0, -35); ctx.fill();

        // Techwear Straps/Details
        ctx.fillStyle = '#ffff00'; // Yellow accents
        ctx.fillRect(-18, -58, 4, 15);

        // 3. HEAD (Messy Green Hair & Shades)
        ctx.translate(0, -60);

        // Hair Back
        ctx.fillStyle = '#556b2f'; // Olive Green
        ctx.beginPath(); ctx.arc(0, -8, 20, 0, Math.PI * 2); ctx.fill();

        // Face
        ctx.fillStyle = '#eec';
        ctx.beginPath(); ctx.ellipse(0, 0, 13, 16, 0, 0, Math.PI * 2); ctx.fill();

        // Translucent Yellow Shades
        ctx.fillStyle = 'rgba(255, 220, 0, 0.6)';
        ctx.strokeStyle = '#111'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.rect(-11, -4, 9, 5); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.rect(2, -4, 9, 5); ctx.fill(); ctx.stroke();

        // Messy Hair Front
        ctx.fillStyle = '#556b2f';
        ctx.beginPath(); ctx.moveTo(-18, -15); ctx.lineTo(-5, 0); ctx.lineTo(5, -10); ctx.lineTo(15, 2); ctx.lineTo(18, -15); ctx.lineTo(0, -25); ctx.fill();

        // 4. ARMS & LEVITATING WEAPONS
        ctx.translate(0, 60); // Back to shoulder/chest pivot

        // Arms (Relaxed by side, controlling daggers)
        ctx.strokeStyle = '#eec'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(-14, -50); ctx.lineTo(-25, -20); ctx.stroke(); // Left
        ctx.beginPath(); ctx.moveTo(14, -50); ctx.lineTo(25, -20); ctx.stroke();  // Right

        // --- WEAPON LOGIC ---
        const float = Math.sin(this.tick * 0.1) * 8;

        // Dagger 1 (Left/Back)
        let d1x = -45;
        let d1y = -35 + float;

        if (this.isAttacking) {
            if (this.isSpecial) {
                // Spin around her
                const angle = this.tick * 0.5;
                d1x = Math.cos(angle) * 60;
                d1y = -40 + Math.sin(angle) * 20;
            }
            // Normal attack doesn't move back dagger, only front
        }
        this.drawDagger(ctx, d1x, d1y, -1);

        // Dagger 2 (Right/Front - The Projectile)
        let d2x = 45;
        let d2y = -45 - float;

        if (this.isAttacking) {
            if (this.isSpecial) {
                // Spin opposite
                const angle = this.tick * 0.5 + Math.PI;
                d2x = Math.cos(angle) * 60;
                d2y = -40 + Math.sin(angle) * 20;

                // BEAM (Blue Energy)
                if (this.attackFrame > 30) {
                    ctx.save();
                    ctx.translate(0, -40); // Center of spin
                    ctx.shadowBlur = 30; ctx.shadowColor = '#00ccff';
                    ctx.strokeStyle = '#00ccff'; ctx.lineWidth = 12;
                    ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(800, 0); ctx.stroke();
                    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
                    ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(800, 0); ctx.stroke();
                    ctx.restore();
                }
            } else {
                // Normal Attack: Telekinetic Throw
                d2x += this.attackFrame * 25; // Fly forward fast
            }
        }
        this.drawDagger(ctx, d2x, d2y, 1);
    }

    drawSeraphina(ctx, walk, breathe) {
        // High Fantasy Sorceress

        // 1. Skirt (Navy Blue Split Skirt) & Legs
        ctx.fillStyle = '#000050'; // Dark Navy
        // Back Skirt
        ctx.beginPath(); ctx.moveTo(-15, -60); ctx.lineTo(-35 - walk, -5); ctx.lineTo(10, -5); ctx.lineTo(15, -60); ctx.fill();

        // Legs (Fair Skin)
        ctx.fillStyle = '#ffe0bd';
        ctx.fillRect(-12 - walk, -5, 10, 80); // Left leg
        ctx.fillRect(8 + walk, -5, 10, 80);   // Right leg

        // 2. Torso
        ctx.translate(0, -95 + breathe);

        // Loincloth (White Silk)
        ctx.fillStyle = '#eee';
        ctx.fillRect(-10, -20, 20, 40);

        // Front Skirt Panels (Navy)
        ctx.fillStyle = '#000050';
        ctx.beginPath(); ctx.moveTo(-15, -25); ctx.quadraticCurveTo(-25 - walk, 40, -30 - walk, 70); ctx.lineTo(-10, 70); ctx.lineTo(-10, -25); ctx.fill();
        ctx.beginPath(); ctx.moveTo(15, -25); ctx.quadraticCurveTo(25 + walk, 40, 30 + walk, 70); ctx.lineTo(10, 70); ctx.lineTo(10, -25); ctx.fill();

        // Gold Belt
        ctx.fillStyle = '#d4af37';
        ctx.fillRect(-16, -25, 32, 10);
        ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 2; ctx.strokeRect(-16, -25, 32, 10);

        // Torso (White Crop Top)
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(-14, -60); ctx.lineTo(14, -60); ctx.lineTo(12, -25); ctx.lineTo(-12, -25); ctx.fill();

        // Gold Breastplate / Filigree
        ctx.fillStyle = '#ffd700';
        ctx.beginPath(); ctx.arc(-7, -45, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(7, -45, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(0, -55); ctx.stroke(); // Filigree line center

        // 3. Head (Fair Skin, Blonde Hair)
        ctx.translate(0, -65);

        // Hair (Back - Flowing)
        ctx.fillStyle = '#f0e68c'; // Khaki/Blonde
        ctx.beginPath(); ctx.moveTo(0, -15);
        ctx.quadraticCurveTo(-30, 10, -25, 60 + Math.sin(this.tick * 0.2) * 5);
        ctx.lineTo(25, 60 + Math.sin(this.tick * 0.2) * 5);
        ctx.quadraticCurveTo(30, 10, 0, -15);
        ctx.fill();

        // Face
        ctx.fillStyle = '#ffe0bd';
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 18, 0, 0, Math.PI * 2); ctx.fill();

        // Eyes
        ctx.fillStyle = '#6495ed'; // Blue eyes
        ctx.fillRect(-6, -2, 4, 2); ctx.fillRect(2, -2, 4, 2);

        // Hair (Front/Bangs)
        ctx.fillStyle = '#f0e68c';
        ctx.beginPath(); ctx.arc(0, -8, 15, Math.PI, 0); ctx.fill();

        // 4. Arms & Weapon (Staff)
        ctx.translate(0, 65); // Back to shoulder

        // Arms (Puff sleeves white, Skin arms, Gold bracers)
        // Left Arm (Back)
        ctx.save(); ctx.translate(-18, -50);
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); // Puff sleeve
        ctx.rotate(0.3);
        ctx.fillStyle = '#ffe0bd'; ctx.fillRect(-4, 0, 8, 25); // Arm
        ctx.fillStyle = '#ffd700'; ctx.fillRect(-5, 15, 10, 8); // Bracer
        ctx.restore();

        // Right Arm (Front - Holding Staff)
        ctx.save(); ctx.translate(18, -50);

        // Animation Rotation
        let armRot = this.isAttacking ? -1.2 : 0.5;
        if (this.isSpecial) armRot = -0.5;
        ctx.rotate(armRot);

        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); // Puff sleeve
        ctx.fillStyle = '#ffe0bd'; ctx.fillRect(-4, 0, 8, 25); // Arm
        ctx.fillStyle = '#ffd700'; ctx.fillRect(-5, 15, 10, 8); // Bracer

        // STAFF
        ctx.translate(0, 25); // Hand position
        ctx.rotate(-0.5); // Staff angle relative to hand

        // Pole
        ctx.fillStyle = '#3e2723'; // Dark Wood
        ctx.fillRect(-3, -100, 6, 200);

        // Ornate Head
        ctx.translate(0, -100);
        ctx.fillStyle = '#ffd700'; // Gold setting
        ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();

        // Curved ornate part (Crescent)
        ctx.beginPath(); ctx.arc(0, -10, 25, 0, Math.PI, true); ctx.lineWidth = 4; ctx.strokeStyle = '#ffd700'; ctx.stroke();

        // Gemstone
        ctx.fillStyle = '#00ffff'; ctx.shadowBlur = 15; ctx.shadowColor = '#00ffff';
        ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // ATTACK EFFECTS
        if (this.isAttacking) {
            if (this.isSpecial) {
                // Massive Beam
                ctx.shadowBlur = 40; ctx.shadowColor = '#00f';
                ctx.fillStyle = '#e0ffff';
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1000, -200); ctx.lineTo(1000, 200); ctx.fill();
                ctx.shadowBlur = 0;
            } else {
                // Swing trail
                ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.globalAlpha = 0.5;
                ctx.beginPath(); ctx.arc(0, 100, 100, 0, Math.PI); ctx.stroke();
                ctx.globalAlpha = 1.0;
            }
        }

        ctx.restore();
    }

    drawMorgana(ctx, walk, breathe) {
        // MORGANA VEX: The Pink Witch (Updated Design)

        // 1. LEGS & Floating Skirt
        // Legs (Long, shapely, black thigh-highs?)
        ctx.fillStyle = '#ffe0bd'; // Skin
        // Left Leg
        ctx.beginPath(); ctx.moveTo(-8, -85); ctx.lineTo(-15 - walk, -5); ctx.lineTo(-5, -5); ctx.lineTo(0, -75); ctx.fill();
        // Right Leg
        ctx.beginPath(); ctx.moveTo(8, -85); ctx.lineTo(15 + walk, -5); ctx.lineTo(5, -5); ctx.lineTo(0, -75); ctx.fill();

        // Thigh Highs (Black)
        ctx.fillStyle = '#111';
        ctx.fillRect(-14 - walk, -5, 8, 45); // Left boot/stocking
        ctx.fillRect(6 + walk, -5, 8, 45);   // Right boot/stocking

        // Floating Skirt (Dark Pink/Red) - Flowing/Floating effect
        ctx.translate(0, -90 + breathe); // Move to hips/waist

        ctx.fillStyle = '#800020'; // Burgundy/Dark Pink
        // Back part of skirt flowing
        ctx.beginPath();
        ctx.moveTo(-15, -5);
        ctx.quadraticCurveTo(-40 - walk * 2, 20, -35 - walk, 60); // Flowing left
        ctx.lineTo(35 + walk, 60); // Flowing right
        ctx.quadraticCurveTo(40 + walk * 2, 20, 15, -5);
        ctx.fill();

        // 2. TORSO (Perfect Figure)
        // Skin (Midriff exposed)
        ctx.fillStyle = '#ffe0bd';
        ctx.beginPath();
        ctx.moveTo(-12, -25); // Waist left
        ctx.lineTo(12, -25);  // Waist right
        ctx.lineTo(14, 5);    // Hips right
        ctx.lineTo(-14, 5);   // Hips left
        ctx.fill();

        // Top (Dark Pink, Chest only)
        ctx.fillStyle = '#C71585'; // Dark Pink (MediumVioletRed)
        // V-shape top
        ctx.beginPath();
        ctx.moveTo(-14, -55); // Shoulder L
        ctx.lineTo(14, -55);  // Shoulder R
        ctx.lineTo(10, -25);  // Underbust R
        ctx.lineTo(-10, -25); // Underbust L
        ctx.fill();

        // Cleavage/Detail line
        ctx.strokeStyle = '#000'; ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(0, -55); ctx.lineTo(0, -35); ctx.stroke();

        // 3. HEAD & HAIR
        ctx.translate(0, -55); // Neck level

        // Hair (Voluminous Pink) - Behind
        ctx.fillStyle = '#ff69b4'; // Hot Pink
        ctx.beginPath();
        ctx.moveTo(0, -25);
        ctx.bezierCurveTo(-50, -10, -60, 90, -25, 80 + Math.sin(this.tick * 0.2) * 5);
        ctx.lineTo(25, 80 + Math.sin(this.tick * 0.2) * 5);
        ctx.bezierCurveTo(60, 90, 50, -10, 0, -25);
        ctx.fill();

        // Face
        ctx.fillStyle = '#ffe0bd';
        ctx.beginPath(); ctx.ellipse(0, -5, 12, 15, 0, 0, Math.PI * 2); ctx.fill();

        // Eyes (Seductive/Sharp)
        ctx.fillStyle = '#8b008b'; // Dark Magenta
        ctx.beginPath(); ctx.moveTo(-7, -5); ctx.lineTo(-3, -3); ctx.lineTo(-7, -1); ctx.fill();
        ctx.beginPath(); ctx.moveTo(7, -5); ctx.lineTo(3, -3); ctx.lineTo(7, -1); ctx.fill();

        // Hair (Bangs/Front)
        ctx.fillStyle = '#ff69b4';
        ctx.beginPath(); ctx.moveTo(-14, -15); ctx.quadraticCurveTo(-5, 0, 0, -5); ctx.quadraticCurveTo(5, 0, 14, -15); ctx.lineTo(0, -25); ctx.fill();

        // 4. ARMS & BOOK
        ctx.translate(0, 55); // Back to shoulder

        // Bare Arms (Sexy)
        ctx.fillStyle = '#ffe0bd';
        // Left Arm (Relaxed/Posed)
        ctx.save(); ctx.translate(-14, -50); ctx.rotate(0.2);
        ctx.fillRect(-3, 0, 6, 35);
        ctx.restore();

        // Right Arm (Holding Book magic)
        ctx.save(); ctx.translate(14, -50);
        let armRot = this.isAttacking ? -0.5 : -0.2;
        ctx.rotate(armRot);
        ctx.fillRect(-3, 0, 6, 30); // Upper
        ctx.translate(0, 30); ctx.rotate(-0.5); ctx.fillRect(-3, 0, 6, 25); // Lower
        ctx.translate(0, 25); // Hand

        // 5. MAGIC BOOK (Floating near hand)
        const float = Math.sin(this.tick * 0.15) * 5;
        ctx.translate(20, -20 + float); // Floating slightly away

        // Glow
        ctx.shadowBlur = 20; ctx.shadowColor = '#ff1493';

        // Book
        ctx.fillStyle = '#ff1493'; // Deep Pink Cover
        ctx.rotate(0.3);
        ctx.fillRect(-12, -16, 24, 32);
        ctx.fillStyle = '#fff'; // Pages
        ctx.fillRect(-10, -14, 20, 28);

        ctx.shadowBlur = 0;

        // ATTACK LOGIC
        if (this.isAttacking) {
            // Local coordinate relative to book
            if (this.isSpecial) {
                // STRAIGHT BEAM (User Request)
                ctx.shadowBlur = 40; ctx.shadowColor = '#ff69b4';
                ctx.fillStyle = 'rgba(255, 105, 180, 0.9)'; // Hot Pink

                // Straight horizontal beam
                ctx.beginPath();
                ctx.rect(15, -15, 1000, 30); // x, y, w, h
                ctx.fill();

                // White Core
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.rect(15, -5, 1000, 10);
                ctx.fill();

                ctx.shadowBlur = 0;
            } else {
                // Normal Attack (Threads)
                ctx.strokeStyle = '#ff1493'; ctx.lineWidth = 2;
                ctx.shadowBlur = 10; ctx.shadowColor = '#ff69b4';
                for (let i = 0; i < 3; i++) {
                    ctx.beginPath();
                    ctx.moveTo(10, 0);
                    // Wavy thread
                    let t = this.attackFrame;
                    ctx.bezierCurveTo(50 + t * 10, -30 + i * 30, 150 + t * 10, 30 - i * 30, 300 + t * 20, 0);
                    ctx.stroke();
                }
                ctx.shadowBlur = 0;
            }
        }

        ctx.restore(); // Right Arm
    }

    drawMariposa(ctx, walk, breathe) {
        // MARIPOSA: Carnival Fighter (Capoeira)

        // --- 0. BACK HAIR (PONYTAIL) - Drawn FIRST to be behind body ---
        ctx.save();
        ctx.translate(0, -150 + breathe); // Approximate Head position relative to feet
        ctx.rotate(Math.sin(this.tick * 0.3) * 0.1);
        ctx.fillStyle = '#4a3728'; // Mahogany
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.quadraticCurveTo(-25, 20, -20, 80); // Long flowing tail behind back
        ctx.quadraticCurveTo(0, 90, 20, 80);
        ctx.quadraticCurveTo(25, 20, 0, -5);
        ctx.fill();
        ctx.restore();

        // 1. LEGS (Silver Bell-bottoms)
        ctx.fillStyle = '#c0c0c0'; // Silver

        // Left Leg (Back leg)
        ctx.beginPath();
        ctx.moveTo(-5, -85);
        ctx.lineTo(-15 - walk, -5); // Foot position
        ctx.lineTo(-30 - walk, 0);  // Flare left
        ctx.lineTo(-5 - walk, 0);   // Flare right
        ctx.lineTo(0, -70);         // Crotch join
        ctx.fill();

        // Right Leg (Front leg)
        ctx.beginPath();
        ctx.moveTo(5, -85);
        ctx.lineTo(15 + walk, -5);
        ctx.lineTo(35 + walk, 0);
        ctx.lineTo(5 + walk, 0);
        ctx.lineTo(0, -70);
        ctx.fill();

        // Butterfly Motif on Thighs (Purple)
        ctx.fillStyle = '#800080';
        ctx.beginPath(); ctx.ellipse(-10 - walk, -55, 6, 10, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(10 + walk, -55, 6, 10, -0.3, 0, Math.PI * 2); ctx.fill();

        // 2. TORSO
        ctx.translate(0, -85 + breathe); // Hips level

        // Hips/Cutouts (Skin)
        ctx.fillStyle = '#c58c85'; // Sun-kissed skin

        // Hip Cutouts (Chaps style)
        ctx.beginPath();
        ctx.moveTo(-12, -5); ctx.lineTo(-20, 15); ctx.lineTo(-10, 15); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(12, -5); ctx.lineTo(20, 15); ctx.lineTo(10, 15); ctx.fill();

        // Midriff Skin (Toned Core)
        ctx.fillRect(-11, -45, 22, 45);

        // Navel
        ctx.fillStyle = '#a66';
        ctx.beginPath(); ctx.arc(0, -15, 1, 0, Math.PI * 2); ctx.fill();
        // Abs definition
        ctx.fillStyle = 'rgba(0,0,0,0.1)';
        ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(0, -18); ctx.stroke();

        // --- BRA (Gold) ---
        ctx.fillStyle = '#daa520';

        // Left Cup
        ctx.beginPath();
        ctx.arc(-7, -48, 7, 0, Math.PI * 2);
        ctx.fill();

        // Right Cup
        ctx.beginPath();
        ctx.arc(7, -48, 7, 0, Math.PI * 2);
        ctx.fill();

        // Bra Details (Scales/Shine)
        ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(-7, -48, 5, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(7, -48, 5, 0, Math.PI * 2); ctx.stroke();

        // Purple Straps
        ctx.strokeStyle = '#800080'; ctx.lineWidth = 1.5;
        // Center connection
        ctx.beginPath(); ctx.moveTo(-2, -48); ctx.lineTo(2, -48); ctx.stroke();
        // Neck straps
        ctx.beginPath(); ctx.moveTo(-7, -55); ctx.lineTo(0, -65); ctx.lineTo(7, -55); ctx.stroke();
        // Back straps (visible on side)
        ctx.beginPath(); ctx.moveTo(-14, -48); ctx.lineTo(-11, -50); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(14, -48); ctx.lineTo(11, -50); ctx.stroke();

        // Belt
        ctx.fillStyle = '#800080';
        ctx.fillRect(-14, 0, 28, 5);
        // Tassels
        let swing = Math.sin(this.tick * 0.2) * 5;
        ctx.strokeStyle = '#800080'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-10, 5); ctx.quadraticCurveTo(-12 + swing, 15, -10 + swing, 25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, 5); ctx.quadraticCurveTo(12 + swing, 15, 10 + swing, 25); ctx.stroke();

        // 3. HEAD
        ctx.translate(0, -65); // Neck base

        // Neck
        ctx.fillStyle = '#c58c85';
        ctx.fillRect(-3, 0, 6, 10);

        // Face
        ctx.fillStyle = '#c58c85';
        ctx.beginPath(); ctx.ellipse(0, -5, 11, 14, 0, 0, Math.PI * 2); ctx.fill();

        // Eyes
        ctx.fillStyle = '#3e2723';
        ctx.fillRect(-5, -6, 3, 2); ctx.fillRect(2, -6, 3, 2);

        // Smirk
        ctx.strokeStyle = '#5a3a2a'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(0, 2, 3, 0, Math.PI); ctx.stroke();

        // Bangs (Front layer)
        ctx.fillStyle = '#4a3728';
        ctx.beginPath(); ctx.moveTo(-12, -12); ctx.quadraticCurveTo(-5, 0, 5, -12); ctx.quadraticCurveTo(12, -5, 12, -15); ctx.lineTo(0, -20); ctx.fill();

        // 4. ARMS
        ctx.translate(0, 65); // Back to shoulder

        // Left Arm
        ctx.save(); ctx.translate(-16, -55);
        let armAngleL = 0.2 + Math.sin(this.tick * 0.1) * 0.1;
        if (this.isAttacking) armAngleL = -0.5;
        ctx.rotate(armAngleL);

        ctx.fillStyle = '#c58c85';
        ctx.fillRect(-3, 0, 6, 30);
        // Green Band
        ctx.fillStyle = '#008000'; ctx.fillRect(-3, 8, 6, 3);
        // Glove
        ctx.fillStyle = '#333'; ctx.fillRect(-3, 22, 6, 6);
        // Feathers
        ctx.fillStyle = '#ff8c00';
        ctx.beginPath(); ctx.arc(0, 22, 5, 0, Math.PI, true); ctx.fill();
        ctx.restore();

        // Right Arm
        ctx.save(); ctx.translate(16, -55);
        let armAngleR = -0.2 - Math.sin(this.tick * 0.1) * 0.1;
        if (this.isAttacking) armAngleR = -1.5; // Punch/Strike
        ctx.rotate(armAngleR);

        ctx.fillStyle = '#c58c85';
        ctx.fillRect(-3, 0, 6, 30);
        // Green Band
        ctx.fillStyle = '#008000'; ctx.fillRect(-3, 8, 6, 3);
        // Glove
        ctx.fillStyle = '#333'; ctx.fillRect(-3, 22, 6, 6);
        // Feathers
        ctx.fillStyle = '#ff8c00';
        ctx.beginPath(); ctx.arc(0, 22, 5, 0, Math.PI, true); ctx.fill();
        ctx.restore();

        // ATTACK VISUALS
        if (this.isAttacking) {
            if (this.isSpecial) {
                // SOLAR DANCE (Butterfly Blast)
                ctx.shadowBlur = 40; ctx.shadowColor = '#800080';

                // Core
                ctx.fillStyle = '#ffd700'; // Gold core
                ctx.beginPath(); ctx.arc(40, -40, 20, 0, Math.PI * 2); ctx.fill();

                // Wings (Purple Energy)
                ctx.fillStyle = 'rgba(128, 0, 128, 0.7)';
                ctx.beginPath();
                ctx.ellipse(40, -60, 40, 80, 0.5, 0, Math.PI * 2); ctx.fill(); // Top Wing
                ctx.beginPath();
                ctx.ellipse(40, -20, 30, 60, -0.5, 0, Math.PI * 2); ctx.fill(); // Bottom Wing

                // Projectile Motion trail (Simulated)
                ctx.fillStyle = 'rgba(255, 215, 0, 0.5)';
                ctx.beginPath(); ctx.moveTo(40, -40); ctx.lineTo(800, -100); ctx.lineTo(800, 20); ctx.fill();

                ctx.shadowBlur = 0;
            } else {
                // UPDATED NORMAL ATTACK: Butterfly Kick Wave (Energy Crescent)
                // Visualizes a sharp air-slash in front of her, detached from body

                let phase = this.attackFrame; // Animation progress
                let alpha = 1 - (phase / 20); // Fade out

                ctx.save();
                ctx.translate(50 + phase * 8, -40); // Move forward rapidly (projectile slash)

                ctx.shadowBlur = 20; ctx.shadowColor = '#ffd700';

                // Gold Crescent Slash (Outer)
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 215, 0, ${alpha})`;
                ctx.lineWidth = 6;
                ctx.lineCap = 'round';
                // Draw a vertical curve
                ctx.arc(0, 0, 50, -Math.PI / 3, Math.PI / 3);
                ctx.stroke();

                // Purple Crescent Slash (Inner)
                ctx.beginPath();
                ctx.strokeStyle = `rgba(128, 0, 128, ${alpha})`;
                ctx.lineWidth = 4;
                ctx.arc(-10, 0, 40, -Math.PI / 3, Math.PI / 3);
                ctx.stroke();

                // Butterfly Sparkles (Visual FX)
                ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                for (let i = 0; i < 3; i++) {
                    let py = (i - 1) * 30; // Spread vertically
                    ctx.beginPath();
                    ctx.arc(-15 - phase * 2, py, 3, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.shadowBlur = 0;
                ctx.restore();
            }
        }
    }

    drawVayuSiddha(ctx, walk, breathe) {
        ctx.save();

        // ===============================
        // FLOATING / LEVITATION
        // ===============================
        const float = Math.sin(this.tick * 0.12) * 10;
        ctx.translate(0, -50 + float);

        // ===============================
        // VOID / PRANA AURA (SUBTLE)
        // ===============================
        if (this.isSpecial) {
            const aura = ctx.createRadialGradient(0, -120, 40, 0, -120, 200);
            aura.addColorStop(0, 'rgba(255,120,40,0.5)');
            aura.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.ellipse(0, -120, 130, 180, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // ===============================
        // LEGS (CROSS-LEGGED, HUMAN-LIKE)
        // ===============================
        ctx.fillStyle = '#6b4024';

        // Left thigh
        ctx.beginPath();
        ctx.ellipse(-30, -10, 40, 14, -0.4, 0, Math.PI * 2);
        ctx.fill();

        // Right thigh
        ctx.beginPath();
        ctx.ellipse(30, -10, 40, 14, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Shins (folded)
        ctx.beginPath();
        ctx.ellipse(-15, 15, 26, 10, 0.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(15, 15, 26, 10, -0.8, 0, Math.PI * 2);
        ctx.fill();

        // ===============================
        // TORSO (EMACIATED, RIB DETAIL)
        // ===============================
        ctx.translate(0, -80 + breathe);

        ctx.fillStyle = '#7a4a2a';
        ctx.beginPath();
        ctx.moveTo(-18, -70);
        ctx.lineTo(18, -70);
        ctx.lineTo(24, 30);
        ctx.lineTo(-24, 30);
        ctx.closePath();
        ctx.fill();

        // Ribs
        ctx.strokeStyle = '#3b1f12';
        ctx.lineWidth = 2;
        for (let y = -50; y <= 10; y += 10) {
            ctx.beginPath();
            ctx.moveTo(-18, y);
            ctx.lineTo(18, y);
            ctx.stroke();
        }

        // Central sternum
        ctx.beginPath();
        ctx.moveTo(0, -55);
        ctx.lineTo(0, 20);
        ctx.stroke();

        // ===============================
        // SKULL NECKLACE (CLEAR & REAL)
        // ===============================
        ctx.fillStyle = '#e0d6c8';
        [-22, 0, 22].forEach(x => {
            ctx.beginPath();
            ctx.arc(x, -65, 8, 0, Math.PI * 2);
            ctx.fill();

            // Eye holes
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(x - 3, -66, 2, 0, Math.PI * 2);
            ctx.arc(x + 3, -66, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#e0d6c8';
        });

        // ===============================
        // ARMS (RELAXED, THEN ELASTIC)
        // ===============================
        ctx.strokeStyle = '#7a4a2a';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';

        let reach = this.isAttacking ? this.attackFrame * 24 : 34;
        if (this.isSpecial) reach *= 1.6;

        // Left arm
        ctx.beginPath();
        ctx.moveTo(-24, -50);
        ctx.lineTo(-reach, -30);
        ctx.stroke();

        // Right arm
        ctx.beginPath();
        ctx.moveTo(24, -50);
        ctx.lineTo(reach, -30);
        ctx.stroke();

        // Hands (mudra)
        ctx.fillStyle = '#6b4024';
        ctx.beginPath();
        ctx.arc(-reach, -30, 6, 0, Math.PI * 2);
        ctx.arc(reach, -30, 6, 0, Math.PI * 2);
        ctx.fill();

        // Pressure-point glow
        if (this.isAttacking) {
            ctx.shadowBlur = 25;
            ctx.shadowColor = '#ff5500';
            ctx.fillStyle = '#ff5500';
            ctx.beginPath();
            ctx.arc(reach, -30, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // ===============================
        // HEAD (HUMAN PROPORTION)
        // ===============================
        ctx.translate(0, -90);

        ctx.fillStyle = '#7a4a2a';
        ctx.beginPath();
        ctx.ellipse(0, 0, 16, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        // Jaw shadow
        ctx.strokeStyle = '#3a1e12';
        ctx.beginPath();
        ctx.moveTo(-10, 6);
        ctx.lineTo(10, 6);
        ctx.stroke();

        // Eyes
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-5, -2, 2, 0, Math.PI * 2);
        ctx.arc(5, -2, 2, 0, Math.PI * 2);
        ctx.fill();

        // Tilaka (three vertical lines)
        ctx.strokeStyle = '#b00000';
        ctx.lineWidth = 3;
        [-6, 0, 6].forEach(x => {
            ctx.beginPath();
            ctx.moveTo(x, -14);
            ctx.lineTo(x, 6);
            ctx.stroke();
        });

        // Third eye (ultimate)
        if (this.isSpecial) {
            ctx.fillStyle = '#ff2200';
            ctx.shadowBlur = 30;
            ctx.beginPath();
            ctx.arc(0, -6, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        ctx.restore();
    }

    drawPogamoggan(ctx, x, y, sway) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(sway * 0.05);

        /* Handle */
        ctx.fillStyle = '#5a3b1e';
        ctx.fillRect(-3, 0, 6, 30);

        /* Stone head */
        ctx.fillStyle = '#444';
        ctx.beginPath();
        ctx.arc(0, 35, 10, 0, Math.PI * 2);
        ctx.fill();

        /* Floral pattern */
        ctx.fillStyle = '#6fd3ff';
        ctx.beginPath();
        ctx.arc(0, 35, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    drawLilyHawk(ctx, walk, breathe) {
        const float = Math.sin(this.tick * 0.25) * 8;
        ctx.translate(0, -95 + breathe + float);

        if (this.isAttacking) {
            ctx.rotate(Math.sin(this.attackFrame) * 0.05);
        }

        if (this.isSpecial) {
            ctx.rotate(Math.sin(this.attackFrame) * 0.12);
        }

        /* === WIND AURA (PASSIVE) === */
        if (this.energy > 30) {
            ctx.strokeStyle = 'rgba(180,220,255,0.4)';
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(0, -40, 40 + i * 10, this.tick * 0.2, this.tick * 0.2 + Math.PI);
                ctx.stroke();
            }
        }

        /* === TORSO / JACKET === */
        ctx.fillStyle = '#1fa4b8'; // turquoise denim
        ctx.beginPath();
        ctx.moveTo(-20, -10);
        ctx.lineTo(20, -10);
        ctx.lineTo(25, 40);
        ctx.lineTo(-25, 40);
        ctx.fill();

        /* Fringe */
        ctx.strokeStyle = '#eee';
        ctx.lineWidth = 2;
        for (let i = -20; i <= 20; i += 5) {
            ctx.beginPath();
            ctx.moveTo(i, 40);
            ctx.lineTo(i + Math.sin(this.tick + i) * 3, 55);
            ctx.stroke();
        }

        /* === NECKLACE === */
        ctx.fillStyle = '#ff69b4';
        for (let i = -8; i <= 8; i += 4) {
            ctx.beginPath();
            ctx.arc(i, -8, 2, 0, Math.PI * 2);
            ctx.fill();
        }

        /* === HEAD === */
        ctx.translate(0, -35);
        ctx.fillStyle = '#e6c1a1';
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        /* Headband */
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(-14, -6, 28, 4);

        /* Twin Pigtails */
        ctx.fillStyle = '#111';
        ctx.beginPath(); ctx.arc(-18, -6, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(18, -6, 8, 0, Math.PI * 2); ctx.fill();

        /* Earrings */
        ctx.fillStyle = '#ccc';
        ctx.beginPath(); ctx.arc(-10, 8, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(10, 8, 3, 0, Math.PI * 2); ctx.fill();

        ctx.translate(0, 35);

        const atk = Math.sin(this.attackFrame) * 25;

        let leftArmAngle = this.isAttacking ? -0.8 + atk * 0.02 : -0.4;
        let rightArmAngle = this.isAttacking ? 0.8 - atk * 0.02 : 0.4;

        /* SPECIAL = BIGGER SWING */
        if (this.isSpecial) {
            leftArmAngle -= 0.6;
            rightArmAngle += 0.6;
        }

        /* LEFT ARM */
        ctx.save();
        ctx.rotate(leftArmAngle);
        ctx.strokeStyle = '#e6c1a1';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-15, 0);
        ctx.lineTo(-45, 15);
        ctx.stroke();
        this.drawPogamoggan(ctx, -45, 15, atk);
        ctx.restore();

        /* RIGHT ARM */
        ctx.save();
        ctx.rotate(rightArmAngle);
        ctx.strokeStyle = '#e6c1a1';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(45, 15);
        ctx.stroke();
        this.drawPogamoggan(ctx, 45, 15, -atk);
        ctx.restore();


        /* === POGAMOGGANS === */
        this.drawPogamoggan(ctx, -45, 25, walk);
        this.drawPogamoggan(ctx, 45, 25, -walk);

        /* === LEGS === */
        ctx.translate(0, 40);
        ctx.fillStyle = '#e6c1a1';
        ctx.fillRect(-12, 0, 10, 40);
        ctx.fillRect(2, 0, 10, 40);

        /* Boots */
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(-14, 38, 14, 8);
        ctx.fillRect(2, 38, 14, 8);

        /* Boot fringe */
        ctx.strokeStyle = '#eee';
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(-14 + i * 3, 46);
            ctx.lineTo(-14 + i * 3, 54);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(2 + i * 3, 46);
            ctx.lineTo(2 + i * 3, 54);
            ctx.stroke();
        }
    }

    drawVexkor(ctx, walk, breathe) {
        const hover = Math.sin(this.tick * 0.3) * 6;
        ctx.translate(0, -100 + breathe + hover);

        /* === VOID CLOAK (STEALTH) === */
        if (this.stealth > 40) {
            ctx.globalAlpha = 0.25;
        }

        /* === WINGS (INNER GLOW) === */
        ctx.strokeStyle = 'rgba(180,220,255,0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-10, -10);
        ctx.lineTo(-60, 20);
        ctx.moveTo(10, -10);
        ctx.lineTo(60, 20);
        ctx.stroke();

        /* === TORSO === */
        ctx.fillStyle = '#0b0f14';
        ctx.beginPath();
        ctx.moveTo(-15, 0);
        ctx.lineTo(15, 0);
        ctx.lineTo(20, 45);
        ctx.lineTo(-20, 45);
        ctx.fill();

        /* === HEAD === */
        ctx.translate(0, -30);
        ctx.fillStyle = '#0a0a0a';
        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.lineTo(14, 10);
        ctx.lineTo(-14, 10);
        ctx.fill();

        /* Eyes */
        ctx.fillStyle = '#ff2222';
        ctx.beginPath(); ctx.arc(-6, 2, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(6, 2, 3, 0, Math.PI * 2); ctx.fill();

        /* Antennae */
        ctx.strokeStyle = '#222';
        ctx.beginPath();
        ctx.moveTo(-5, -15);
        ctx.lineTo(-18, -35);
        ctx.moveTo(5, -15);
        ctx.lineTo(18, -35);
        ctx.stroke();

        ctx.translate(0, 30);

        /* === ARMS & BLADES === */
        const atk = Math.sin(this.attackFrame) * 30;

        ctx.save();
        ctx.rotate(this.isAttacking ? -0.8 : -0.3);
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-15, 10);
        ctx.lineTo(-40, 30);
        ctx.stroke();

        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.moveTo(-40, 30);
        ctx.lineTo(-65, 10);
        ctx.lineTo(-35, 10);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.rotate(this.isAttacking ? 0.8 : 0.3);
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(15, 10);
        ctx.lineTo(40, 30);
        ctx.stroke();

        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.moveTo(40, 30);
        ctx.lineTo(65, 10);
        ctx.lineTo(35, 10);
        ctx.fill();
        ctx.restore();

        /* === LEGS (DIGITIGRADE) === */
        ctx.translate(0, 45);
        ctx.fillStyle = '#111';
        ctx.fillRect(-10, 0, 8, 35);
        ctx.fillRect(2, 0, 8, 35);

        ctx.restore();
    }

    drawAerisLumen(ctx, walk, breathe) {
        ctx.save();

        const float = Math.sin(this.tick * 0.25) * 6;
        ctx.translate(0, float);

        /* LEGS */
        ctx.fillStyle = '#cfd8ff';
        ctx.beginPath();
        ctx.ellipse(-10, 30, 10, 34, 0.1, 0, Math.PI * 2);
        ctx.ellipse(10, 30, 10, 34, -0.1, 0, Math.PI * 2);
        ctx.fill();

        /* ROBE */
        ctx.translate(0, -45 + breathe);
        ctx.fillStyle = '#9ecbff';
        ctx.beginPath();
        ctx.moveTo(-26, -40);
        ctx.lineTo(26, -40);
        ctx.lineTo(32, 40);
        ctx.lineTo(-32, 40);
        ctx.closePath();
        ctx.fill();

        /* CAPE */
        ctx.fillStyle = '#6a7cff';
        ctx.beginPath();
        ctx.moveTo(0, -40);
        ctx.quadraticCurveTo(-55, 40, -10, 90);
        ctx.quadraticCurveTo(10, 40, 0, -40);
        ctx.fill();

        /* HEAD */
        ctx.translate(0, -65);
        ctx.fillStyle = '#ffe6d6';
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        /* EYES */
        ctx.fillStyle = '#4fdfff';
        ctx.fillRect(-6, -2, 4, 2);
        ctx.fillRect(2, -2, 4, 2);

        /* HAIR (SILVER) */
        ctx.fillStyle = '#dfe6ff';
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.quadraticCurveTo(-40, 10, -25, 65);
        ctx.lineTo(25, 65);
        ctx.quadraticCurveTo(40, 10, 0, -18);
        ctx.fill();

        /* WEAPON – ENERGY BLADE */
        ctx.save();
        ctx.translate(28, -20);
        ctx.rotate(-0.6);

        ctx.strokeStyle = 'rgba(120,220,255,0.8)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -80);
        ctx.stroke();

        ctx.shadowBlur = 25;
        ctx.shadowColor = '#7fd6ff';
        ctx.fillStyle = '#9ff2ff';
        ctx.beginPath();
        ctx.ellipse(0, -85, 10, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        /* SPECIAL GLOW */
        if (this.isSpecial) {
            ctx.globalAlpha = 0.6;
            ctx.strokeStyle = '#aefcff';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 10, 60 + Math.sin(this.tick * 0.6) * 10, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.restore();
    }

    drawInferno(ctx, walk, breathe) {
        // Offset for breathing
        ctx.translate(0, -95 + breathe);

        // FLAME AURA (Procedural)
        if (this.energy > 50 || this.isSpecial) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            const flameHeight = this.isSpecial ? 60 : 30;
            const color = this.isSpecial ? '#ffaa00' : '#ff4400';
            ctx.fillStyle = color;
            ctx.shadowBlur = 20;
            ctx.shadowColor = 'red';

            // Draw some random flame shapes behind
            for (let i = 0; i < 5; i++) {
                let fx = (Math.random() - 0.5) * 50;
                let fy = (Math.random()) * -flameHeight;
                ctx.beginPath();
                ctx.arc(fx, fy - 40, 10 + Math.random() * 10, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        // BODY (Charred rock/magma look)
        const bodyColor = '#1a0500'; // Dark charred
        const magmaColor = '#ff3300'; // Glowing cracks

        // Legs
        ctx.translate(0, 95 - breathe); // Back to feet for legs
        ctx.fillStyle = bodyColor;

        // Left Leg
        ctx.beginPath(); ctx.moveTo(-10, -90); ctx.lineTo(-25 - walk, -5); ctx.lineTo(-5, -5); ctx.lineTo(0, -75); ctx.fill();
        // Right Leg
        ctx.beginPath(); ctx.moveTo(10, -90); ctx.lineTo(25 + walk, -5); ctx.lineTo(5, -5); ctx.lineTo(0, -75); ctx.fill();

        // Magma veins on legs
        ctx.strokeStyle = magmaColor; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-15, -60); ctx.lineTo(-20 - walk, -30); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(15, -60); ctx.lineTo(20 + walk, -30); ctx.stroke();

        // Torso
        ctx.translate(0, -90 + breathe);
        ctx.fillStyle = bodyColor;
        // Broad V-shape torso
        ctx.beginPath(); ctx.moveTo(-20, -70); ctx.lineTo(20, -70); ctx.lineTo(10, 0); ctx.lineTo(-10, 0); ctx.fill();

        // Magma Core (Chest)
        ctx.fillStyle = magmaColor;
        ctx.shadowBlur = 10; ctx.shadowColor = 'orange';
        ctx.beginPath(); ctx.moveTo(-10, -50); ctx.lineTo(10, -50); ctx.lineTo(0, -20); ctx.fill();
        ctx.shadowBlur = 0;

        // Head (Flaming Skull)
        ctx.translate(0, -70);

        // Flame hair
        ctx.fillStyle = '#ff5500';
        ctx.beginPath(); ctx.moveTo(-15, -5); ctx.quadraticCurveTo(0, -40 - Math.random() * 10, 15, -5); ctx.fill();

        // Skull
        ctx.fillStyle = '#331100'; // Darkened bone
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 18, 0, 0, Math.PI * 2); ctx.fill();

        // Eyes
        ctx.fillStyle = '#ffff00';
        ctx.beginPath(); ctx.arc(-6, -2, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(6, -2, 3, 0, Math.PI * 2); ctx.fill();

        // Arms
        ctx.translate(0, 70); // Shoulder level

        ctx.strokeStyle = bodyColor; ctx.lineWidth = 14;

        // Left Arm
        ctx.save(); ctx.translate(-25, -60); ctx.rotate(this.isBlocking ? -0.5 : 0.2);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 40); ctx.stroke();
        // Magma Fist
        ctx.fillStyle = magmaColor; ctx.beginPath(); ctx.arc(-5, 40, 8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Right Arm (Attack)
        ctx.save(); ctx.translate(25, -60);
        let armRot = this.isAttacking ? -1.5 : 0.2;
        if (this.isSpecial) armRot = -0.5;
        ctx.rotate(armRot);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5, 40); ctx.stroke();

        // Magma Fist
        ctx.fillStyle = magmaColor;
        if (this.isAttacking) {
            ctx.shadowBlur = 20; ctx.shadowColor = 'red';
            ctx.beginPath(); ctx.arc(5, 40, 12, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;

            // Fire trail
            if (this.isAttacking) {
                ctx.fillStyle = 'rgba(255, 100, 0, 0.5)';
                ctx.beginPath(); ctx.arc(5 - this.attackFrame * 2, 40, 15, 0, Math.PI * 2); ctx.fill();
            }
        } else {
            ctx.beginPath(); ctx.arc(5, 40, 8, 0, Math.PI * 2); ctx.fill();
        }

        // SPECIAL VISUAL: HELLFIRE ERUPTION
        if (this.isAttacking && this.isSpecial) {
            ctx.translate(5, 40);
            // Ground Eruption
            ctx.save();
            ctx.translate(0, 100); // Move to ground roughly
            ctx.scale(1, -1); // Grow up

            const g = ctx.createLinearGradient(0, 0, 0, 300);
            g.addColorStop(0, '#fff');
            g.addColorStop(0.2, '#ffaa00');
            g.addColorStop(1, 'rgba(255,0,0,0)');

            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.moveTo(-40, 0);
            ctx.lineTo(-20, 200);
            ctx.lineTo(20, 200);
            ctx.lineTo(40, 0);
            ctx.fill();

            ctx.restore();
        }

        ctx.restore();
    }

    drawGorvath(ctx, walk, breathe) {
        // Character: Gorvath Ironhide (Brute Warrior)

        // Positioning - Hunched Stance
        // We lower the center of gravity slightly
        ctx.translate(0, -90 + breathe + Math.sin(this.tick * 0.1) * 2);

        const skinColor = '#2e8b57'; // SeaGreen / Moss Green
        const armorColor = '#5a3a22'; // Leather Brown
        const metalColor = '#808080'; // Steel Grey

        // 1. LEGS (Thick, Sturdy, Fur Wrapped)
        // Left Leg
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.moveTo(-15, -60); ctx.lineTo(-30 - walk, 5); ctx.lineTo(-10, 5); ctx.lineTo(0, -60); ctx.fill();
        // Right Leg
        ctx.beginPath(); ctx.moveTo(15, -60); ctx.lineTo(30 + walk, 5); ctx.lineTo(10, 5); ctx.lineTo(0, -60); ctx.fill();

        // Fur Ankles
        ctx.fillStyle = '#8b4513'; // Fur Brown
        ctx.beginPath(); ctx.rect(-32 - walk, 0, 24, 10); ctx.fill();
        ctx.beginPath(); ctx.rect(8 + walk, 0, 24, 10); ctx.fill();

        // Loincloth / Waist Fur
        ctx.fillStyle = '#8b4513';
        ctx.beginPath(); ctx.moveTo(-20, -50); ctx.lineTo(20, -50); ctx.lineTo(10, -10); ctx.lineTo(-10, -10); ctx.fill();

        // Leather Belt
        ctx.fillStyle = armorColor;
        ctx.fillRect(-22, -55, 44, 10);
        // Belt Buckle (Iron Skull?)
        ctx.fillStyle = metalColor;
        ctx.beginPath(); ctx.arc(0, -50, 8, 0, Math.PI * 2); ctx.fill();

        // 2. TORSO (Broad, Hunched, Muscular)
        // Main Body Mass
        ctx.fillStyle = skinColor;
        // Draw a trapezoid for heavy chest
        ctx.beginPath();
        ctx.moveTo(-35, -90); // Left Shoulder
        ctx.lineTo(35, -90);  // Right Shoulder
        ctx.lineTo(25, -55);  // Right Hip
        ctx.lineTo(-25, -55); // Left Hip
        ctx.fill();

        // Muscle Definition (Abs/Pecs) - simple shading
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(0, -55); ctx.stroke(); // Center line
        ctx.beginPath(); ctx.moveTo(-20, -70); ctx.quadraticCurveTo(0, -60, 20, -70); ctx.stroke(); // Pec line

        // 3. ARMS (Massive, Oversized)
        // Left Arm
        ctx.save();
        ctx.translate(-35, -80);
        ctx.rotate(this.isBlocking ? 0.5 : 0.1 + Math.sin(this.tick * 0.1) * 0.05);

        // Upper Arm
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, 20, 15, 25, 0, 0, Math.PI * 2); ctx.fill();
        // Forearm (Thicker)
        ctx.translate(0, 40);
        ctx.rotate(0.2);
        ctx.beginPath(); ctx.ellipse(0, 15, 18, 20, 0, 0, Math.PI * 2); ctx.fill();
        // Metal Bracer
        ctx.fillStyle = metalColor;
        ctx.fillRect(-18, 5, 36, 15);
        // Fist
        ctx.translate(0, 35);
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
        ctx.restore();


        // Right Arm (Action Arm)
        ctx.save();
        ctx.translate(35, -80);
        let armRot = 0.1 - Math.sin(this.tick * 0.1) * 0.05;
        if (this.isAttacking) armRot = -2.0; // Raise high for smash
        if (this.isAttacking && this.attackFrame > 10) armRot = 0.5; // Smash down
        if (this.isSpecial) armRot = -2.5; // Raise VERY high for both hands (simulated)

        ctx.rotate(armRot);

        // Upper Arm
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, 20, 15, 25, 0, 0, Math.PI * 2); ctx.fill();
        // Forearm
        ctx.translate(0, 40);
        // Metal Bracer
        ctx.fillStyle = metalColor;
        ctx.fillRect(-18, 5, 36, 15);
        // Forearm Flesh
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, 15, 18, 20, 0, 0, Math.PI * 2); ctx.fill();

        // Fist
        ctx.translate(0, 35);
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();

        // ATTACK VFX
        if (this.isAttacking && this.attackFrame > 10) {
            // Impact
            ctx.shadowBlur = 0;
        }

        ctx.restore();

        // 4. HEAD (Hunched forward, low on torso)
        ctx.translate(0, -90); // Neck position

        // Neck (Thick)
        ctx.fillStyle = skinColor;
        ctx.fillRect(-15, 0, 30, 15);

        // Face Shape (Jaw heavy)
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.moveTo(-18, -25);
        ctx.lineTo(18, -25); // Brow
        ctx.lineTo(22, 10);  // Jaw Right
        ctx.quadraticCurveTo(0, 20, -22, 10); // Chin
        ctx.lineTo(-18, -25);
        ctx.fill();

        // Tusks
        ctx.fillStyle = '#fffff0'; // Ivory
        ctx.beginPath(); ctx.moveTo(-10, 5); ctx.lineTo(-12, -10); ctx.lineTo(-8, 5); ctx.fill();
        ctx.beginPath(); ctx.moveTo(10, 5); ctx.lineTo(12, -10); ctx.lineTo(8, 5); ctx.fill();

        // Eyes (Small, Aggressive)
        ctx.fillStyle = '#000'; // Sockets
        ctx.beginPath(); ctx.arc(-8, -10, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(8, -10, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff0000'; // Red Pupils
        ctx.beginPath(); ctx.arc(-8, -10, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(8, -10, 2, 0, Math.PI * 2); ctx.fill();

        // Braided Beard
        ctx.fillStyle = '#222'; // Black hair
        ctx.beginPath();
        ctx.moveTo(-5, 15);
        ctx.lineTo(-2, 35);
        ctx.lineTo(2, 35);
        ctx.lineTo(5, 15);
        ctx.fill();
        // Beard Tie
        ctx.fillStyle = '#d4af37';
        ctx.fillRect(-3, 25, 6, 3);

        // 5. SPECIAL EFFECTS (Earthbreaker)
        if (this.isAttacking && this.isSpecial && this.attackFrame > 10) {
            // Draw Shockwave on ground
            ctx.save();
            ctx.translate(0, 180); // Move to feet level relative to head
            ctx.scale(1, 0.3); // Flatten circle perspective

            ctx.strokeStyle = '#8b4513'; // Earth brown
            ctx.lineWidth = 4;
            let r = (this.attackFrame - 10) * 15;
            ctx.globalAlpha = 1 - ((this.attackFrame - 10) / 40);

            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2); ctx.stroke();

            // Debris
            ctx.fillStyle = '#555';
            for (let i = 0; i < 5; i++) {
                let ang = Math.random() * Math.PI * 2;
                let dist = r * Math.random();
                ctx.fillRect(Math.cos(ang) * dist, Math.sin(ang) * dist, 10, 10);
            }

            ctx.restore();
        }

    }

    drawHexbone(ctx, walk, breathe) {
        // HEXBONE REVENANT - The Undead Skeleton Rogue

        // Color Palette
        const boneColor = '#fffff0'; // Ivory
        const cloakColor = '#550055'; // Dark Purple
        const armorColor = '#5a3a22'; // Leather
        const metalColor = '#4a4a4a'; // Rusted metal grey
        const glowColor = '#ff0000'; // Red

        // 1. LEGS (Uneven Resurrection)
        // Left Leg: Skeletal
        ctx.fillStyle = boneColor;
        ctx.beginPath(); ctx.moveTo(-5, -85); ctx.lineTo(-10 - walk, -5); ctx.lineTo(0, -5); ctx.lineTo(5, -85); ctx.fill();

        // Right Leg: Armored
        ctx.fillStyle = metalColor;
        ctx.beginPath(); ctx.moveTo(5, -85); ctx.lineTo(20 + walk, -5); ctx.lineTo(5, -5); ctx.lineTo(0, -85); ctx.fill();
        // Rust patches
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(8 + walk, -50, 6, 10);

        // 2. TORSO & CLOAK
        ctx.translate(0, -90 + breathe);

        // Cloak (Behind everything) - Tattered & Smoky
        ctx.fillStyle = cloakColor;
        ctx.beginPath();
        ctx.moveTo(-15, -60);
        // Flowing shape
        let flow = Math.sin(this.tick * 0.2) * 5;
        ctx.lineTo(-30 + flow, 40);
        ctx.lineTo(30 + flow, 40);
        ctx.lineTo(15, -60);
        // Jagged bottom
        ctx.lineTo(10 + flow, 50);
        ctx.lineTo(0 + flow, 35);
        ctx.lineTo(-10 + flow, 55);
        ctx.fill();

        // Ribcage (Visible Bones)
        ctx.strokeStyle = boneColor; ctx.lineWidth = 3;
        for (let y = -50; y < -10; y += 8) {
            ctx.beginPath(); ctx.moveTo(-12, y); ctx.quadraticCurveTo(0, y - 5, 12, y); ctx.stroke();
        }
        // Spine
        ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, 0); ctx.stroke();

        // Mismatched Armor Plates (Shoulder/Chest)
        ctx.fillStyle = armorColor;
        ctx.fillRect(-15, -55, 12, 20); // Left leather pad
        ctx.fillStyle = metalColor;
        ctx.beginPath(); ctx.moveTo(5, -60); ctx.lineTo(20, -55); ctx.lineTo(15, -35); ctx.fill(); // Right metal pauldron

        // 3. HEAD (Skull)
        ctx.translate(0, -65);

        // Skull Shape
        ctx.fillStyle = boneColor;
        ctx.beginPath(); ctx.ellipse(0, -5, 12, 15, 0, 0, Math.PI * 2); ctx.fill();
        // Jaw
        ctx.beginPath(); ctx.rect(-8, 5, 16, 6); ctx.fill();

        // Cracks
        ctx.strokeStyle = '#aa9'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-5, -15); ctx.lineTo(0, -10); ctx.lineTo(2, -12); ctx.stroke();

        // Glowing Eyes
        ctx.fillStyle = glowColor;
        ctx.shadowBlur = 10; ctx.shadowColor = glowColor;
        ctx.beginPath(); ctx.arc(-4, -5, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(4, -5, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // 4. ARMS & WEAPON (Cursed Card)
        ctx.translate(0, 65);

        // Arms (Skeletal)
        ctx.strokeStyle = boneColor; ctx.lineWidth = 4;

        // Left Arm (Back/Relaxed)
        ctx.save(); ctx.translate(-15, -55);
        ctx.rotate(0.2);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.stroke();
        // Hand
        ctx.fillStyle = boneColor; ctx.beginPath(); ctx.arc(-5, 30, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Right Arm (Attack Arm)
        ctx.save(); ctx.translate(15, -55);
        let armRot = this.isAttacking ? -1.5 : 0.2;
        if (this.isSpecial) armRot = -2.0; // Raise hand for spell
        ctx.rotate(armRot);

        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5, 30); ctx.stroke();

        // Hand
        ctx.translate(5, 30);
        ctx.fillStyle = boneColor; ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();

        // THE CURSED CARD
        ctx.rotate(this.tick * 0.1); // Idle spin visual

        ctx.fillStyle = '#111'; // Card Back
        ctx.fillRect(-8, -12, 16, 24);
        ctx.strokeStyle = glowColor; ctx.lineWidth = 2; // Glowing edge
        ctx.strokeRect(-8, -12, 16, 24);

        // Symbol on card
        ctx.fillStyle = glowColor;
        ctx.font = "10px Arial";
        ctx.textAlign = "center";
        ctx.fillText("♠", 0, 4);

        // ATTACK VISUALS
        if (this.isAttacking) {
            if (this.isSpecial) {
                // CURSED ARCANA (Red Wave)
                ctx.shadowBlur = 30; ctx.shadowColor = glowColor;
                ctx.strokeStyle = glowColor; ctx.lineWidth = 4;

                // Expanding Ring
                let r = this.attackFrame * 20;
                ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();

                // Projectile Wave
                ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.arc(0, 0, 800, -0.5, 0.5);
                ctx.fill();

                ctx.shadowBlur = 0;
            } else {
                // BONE SLASH (Red Trail)
                ctx.shadowBlur = 15; ctx.shadowColor = glowColor;
                ctx.strokeStyle = 'rgba(255, 0, 0, 0.8)'; ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                // Draw a slash arc based on frame
                ctx.quadraticCurveTo(50, -50, 100, 50);
                ctx.stroke();
                ctx.shadowBlur = 0;
            }
        }

        ctx.restore();
    }

    drawAurelia(ctx, walk, breathe) {
        // AURELIA LUMINA: Holy Knight / Radiant Vanguard

        // -- GLOW AURA (Divine Protection) --
        // Subtle shimmer around the whole character
        const glow = Math.abs(Math.sin(this.tick * 0.1)) * 0.3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(255, 215, 0, ${0.4 + glow})`;

        // --- 1. LEGS & SKIRT ---
        // Colors
        const armorColor = '#006666'; // Teal Armor (Darker base)
        const skirtColor = '#008080'; // Teal Fabric (Lighter)
        const goldTrim = '#FFD700';   // Gold
        const whiteTrim = '#ffffff';  // Ribbons

        // Back Skirt Layer (Behind legs)
        ctx.fillStyle = skirtColor;
        ctx.beginPath();
        ctx.moveTo(-15, -60);
        // Flowing movement based on walk
        ctx.lineTo(-30 - walk * 1.5, -5);
        ctx.lineTo(30 + walk * 1.5, -5);
        ctx.lineTo(15, -60);
        ctx.fill();

        // Armored Legs
        ctx.fillStyle = armorColor;
        // Left Leg
        ctx.beginPath(); ctx.moveTo(-10, -60); ctx.lineTo(-20 - walk, -5); ctx.lineTo(-5, -5); ctx.lineTo(0, -60); ctx.fill();
        // Right Leg
        ctx.beginPath(); ctx.moveTo(10, -60); ctx.lineTo(20 + walk, -5); ctx.lineTo(5, -5); ctx.lineTo(0, -60); ctx.fill();

        // Gold Knee Guards
        ctx.fillStyle = goldTrim;
        ctx.beginPath(); ctx.arc(-13 - walk * 0.5, -30, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(13 + walk * 0.5, -30, 6, 0, Math.PI * 2); ctx.fill();

        // --- 2. TORSO & FRONT SKIRT ---
        ctx.translate(0, -95 + breathe);

        // Front Skirt/Tabard (Teal with Gold Border)
        ctx.fillStyle = skirtColor;
        ctx.fillRect(-12, 0, 24, 60); // Hanging cloth
        // Gold Border
        ctx.strokeStyle = goldTrim; ctx.lineWidth = 2;
        ctx.strokeRect(-12, 0, 24, 60);
        // Holy Symbol on Tabard (Simple Cross)
        ctx.fillStyle = goldTrim;
        ctx.fillRect(-4, 20, 8, 30);
        ctx.fillRect(-10, 30, 20, 8);

        // Chest Armor (Plate)
        ctx.fillStyle = armorColor;
        ctx.beginPath();
        ctx.moveTo(-18, -65); ctx.lineTo(18, -65); // Shoulders
        ctx.lineTo(12, 0); ctx.lineTo(-12, 0);     // Waist
        ctx.fill();

        // Gold Engraving / Trim on Chest
        ctx.strokeStyle = goldTrim; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-18, -65); ctx.lineTo(0, -30); ctx.lineTo(18, -65); ctx.stroke(); // V Shape
        ctx.beginPath(); ctx.arc(0, -45, 5, 0, Math.PI * 2); ctx.stroke(); // Center gem/ring

        // --- 3. HEAD ---
        ctx.translate(0, -65);

        // Back Hair (Long Blonde Flowing)
        ctx.fillStyle = '#F0E68C'; // Khaki / Blonde
        ctx.save();
        ctx.rotate(Math.sin(this.tick * 0.1) * 0.05); // Subtle sway
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.quadraticCurveTo(-35, 10, -30, 70); // Long hair left
        ctx.lineTo(30, 70);                     // Long hair right
        ctx.quadraticCurveTo(35, 10, 0, -20);
        ctx.fill();
        ctx.restore();

        // Face
        ctx.fillStyle = '#ffe0bd';
        ctx.beginPath(); ctx.ellipse(0, -5, 13, 16, 0, 0, Math.PI * 2); ctx.fill();

        // Eyes (Calm Blue)
        ctx.fillStyle = '#4682B4';
        ctx.fillRect(-6, -6, 4, 3);
        ctx.fillRect(2, -6, 4, 3);

        // Tiara / Crown
        ctx.fillStyle = goldTrim;
        ctx.beginPath();
        ctx.moveTo(-14, -15);
        ctx.lineTo(-7, -25); // Left point
        ctx.lineTo(0, -20);  // Center dip
        ctx.lineTo(7, -25);  // Right point
        ctx.lineTo(14, -15);
        ctx.lineTo(0, -10);
        ctx.fill();

        // Bangs/Front Hair
        ctx.fillStyle = '#F0E68C';
        ctx.beginPath(); ctx.arc(0, -10, 14, Math.PI, 0); ctx.fill();

        // White Ribbons (Hair Accessories)
        ctx.fillStyle = whiteTrim;
        ctx.beginPath(); ctx.arc(-14, -10, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(14, -10, 4, 0, Math.PI * 2); ctx.fill();


        // --- 4. ARMS & WEAPONS ---
        ctx.translate(0, 65); // Shoulder pivot

        // -- LEFT ARM (SHIELD) --
        // The shield is held in the left hand, usually blocking or at side
        ctx.save();
        ctx.translate(-25, -60);

        // Animation: If blocking or Special, raise shield
        let shieldRot = 0.2;
        if (this.isBlocking) shieldRot = 0.8; // Move in front
        if (this.isSpecial) shieldRot = -0.5; // Raise up for divine light
        ctx.rotate(shieldRot);

        // Arm
        ctx.fillStyle = armorColor;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, 30); ctx.stroke(); // Simple arm line covered by shield mostly

        // SHIELD DRAWING
        // Large Kite/Tower Shield
        ctx.translate(-15, 20); // Hand position
        ctx.rotate(-0.2); // Angle shield slightly

        // Shield Body
        ctx.fillStyle = armorColor; // Teal Base
        ctx.strokeStyle = goldTrim; // Gold Rim
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.moveTo(-15, -30); // Top Left
        ctx.lineTo(15, -30);  // Top Right
        ctx.lineTo(15, 10);   // Side Right
        ctx.lineTo(0, 40);    // Bottom Tip
        ctx.lineTo(-15, 10);  // Side Left
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Shield Cross Design
        ctx.fillStyle = goldTrim;
        ctx.fillRect(-5, -20, 10, 40);
        ctx.fillRect(-12, -10, 24, 10);

        // Shield Glow (During Special)
        if (this.isSpecial) {
            ctx.shadowBlur = 30; ctx.shadowColor = '#fff';
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
        }

        ctx.restore();


        // -- RIGHT ARM (HAMMER) --
        ctx.save();
        ctx.translate(25, -60);

        // Animation: Swing logic
        let hammerRot = 0.2;
        if (this.isAttacking) hammerRot = -2.0 + (this.attackFrame * 0.2); // Back swing then forward
        if (this.isSpecial && this.attackFrame > 10) hammerRot = 1.5; // Slam down phase

        ctx.rotate(hammerRot);

        // Arm
        ctx.fillStyle = armorColor;
        ctx.strokeStyle = armorColor; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 35); ctx.stroke();

        // Hand
        ctx.translate(10, 35);
        ctx.fillStyle = goldTrim; // Gold gauntlet
        ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();

        // HAMMER DRAWING
        ctx.rotate(-0.2); // Adjust grip

        // Handle
        ctx.fillStyle = '#5A3A22'; // Dark Wood
        ctx.fillRect(-3, -10, 6, 60);
        // Pommel
        ctx.fillStyle = goldTrim;
        ctx.beginPath(); ctx.arc(0, 50, 4, 0, Math.PI * 2); ctx.fill();

        // Hammer Head (Top)
        ctx.translate(0, -10);
        ctx.fillStyle = '#C0C0C0'; // Silver Steel
        ctx.fillRect(-20, -15, 40, 30); // Main block

        // Gold Engravings on Hammer
        ctx.fillStyle = goldTrim;
        ctx.fillRect(-15, -10, 30, 20); // Center band
        ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, -25); ctx.lineTo(-10, -25); ctx.fill(); // Spike top

        // Hammer Impact Flash (Normal Attack)
        if (this.isAttacking && !this.isSpecial && this.attackFrame > 10) {
            ctx.shadowBlur = 40; ctx.shadowColor = 'gold';
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;
        }

        ctx.restore();

        // --- 5. SPECIAL EFFECTS (DIVINE AEGIS CRUSH) ---
        if (this.isSpecial && this.isAttacking) {
            ctx.shadowBlur = 0; // Reset blur for sharp shapes

            // Light Gathering Phase (Early frames)
            if (this.attackFrame < 15) {
                ctx.globalAlpha = 0.5;
                ctx.fillStyle = goldTrim;
                ctx.beginPath();
                ctx.arc(0, -40, this.attackFrame * 5, 0, Math.PI * 2); // Expanding sphere
                ctx.fill();
                ctx.globalAlpha = 1.0;
            }
            // Slam Phase (Late frames)
            else {
                // Ground Shockwave
                ctx.save();
                ctx.translate(0, 95); // Ground level relative to chest
                ctx.scale(1, 0.3); // Flatten

                ctx.strokeStyle = '#00FFFF'; // Radiant Teal Light
                ctx.lineWidth = 5;
                let r = (this.attackFrame - 15) * 20;
                ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();

                // Inner Gold Ring
                ctx.strokeStyle = goldTrim;
                ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2); ctx.stroke();

                ctx.restore();
            }
        }
    }

    // KAIRA VEXBLADE DRAWING FUNCTION
    drawKaira(ctx, walk, breathe) {
        // KAIRA: The Shadow Assassin

        // Colors
        const magenta = '#d100d1'; // Deep Magenta for accents
        const darkSuit = '#1a1a1a'; // Dark combat suit
        const skin = '#ffe0bd';     // Skin
        const steel = '#e0e0e0';    // Blades

        // Function to draw body parts for reusability in afterimage
        const drawBody = (c) => {
            // 1. LEGS (Form fitting dark suit)
            c.fillStyle = darkSuit;
            // Left Leg
            c.beginPath(); c.moveTo(-8, -85); c.lineTo(-20 - walk, -5); c.lineTo(-5, -5); c.lineTo(0, -75); c.fill();
            // Right Leg
            c.beginPath(); c.moveTo(8, -85); c.lineTo(20 + walk, -5); c.lineTo(5, -5); c.lineTo(0, -75); c.fill();

            // Magenta Stripe on Thighs
            c.fillStyle = magenta;
            c.fillRect(-14 - walk, -50, 4, 20);
            c.fillRect(14 + walk, -50, 4, 20);

            // 2. TORSO
            c.translate(0, -90 + breathe);

            // Bodysuit
            c.fillStyle = darkSuit;
            c.beginPath(); c.moveTo(-12, -60); c.lineTo(12, -60); c.lineTo(10, 0); c.lineTo(-10, 0); c.fill();

            // Magenta accents on ribs/chest
            c.strokeStyle = magenta; c.lineWidth = 2;
            c.beginPath(); c.moveTo(-10, -50); c.lineTo(0, -30); c.lineTo(10, -50); c.stroke();
            c.beginPath(); c.moveTo(0, -30); c.lineTo(0, -10); c.stroke();

            // 3. HEAD
            c.translate(0, -60);

            // Head shape (Masked)
            c.fillStyle = darkSuit;
            c.beginPath(); c.ellipse(0, -5, 11, 14, 0, 0, Math.PI * 2); c.fill();

            // Hair (Short Dark)
            c.fillStyle = '#111';
            c.beginPath(); c.moveTo(-12, -10); c.lineTo(12, -10); c.lineTo(14, -20); c.lineTo(-14, -20); c.fill();

            // Mask Eyes (White/Magenta Glow)
            c.fillStyle = '#fff';
            c.shadowBlur = 5; c.shadowColor = magenta;
            c.beginPath(); c.moveTo(-8, -6); c.lineTo(-2, -4); c.lineTo(-7, -2); c.fill(); // Left Eye
            c.beginPath(); c.moveTo(8, -6); c.lineTo(2, -4); c.lineTo(7, -2); c.fill();  // Right Eye
            c.shadowBlur = 0;

            // 4. ARMS & BLADES
            c.translate(0, 60);

            c.strokeStyle = darkSuit; c.lineWidth = 8;

            // Left Arm
            c.save(); c.translate(-15, -55);
            let leftRot = 0.2;
            if (this.isAttacking) leftRot = -1.0; // Ready to strike
            c.rotate(leftRot);
            c.beginPath(); c.moveTo(0, 0); c.lineTo(-10, 30); c.stroke();

            // Blade
            c.translate(-10, 30);
            c.fillStyle = steel;
            c.beginPath(); c.moveTo(-2, 0); c.lineTo(-2, 40); c.lineTo(5, 30); c.fill(); // Reverse grip blade
            c.restore();

            // Right Arm
            c.save(); c.translate(15, -55);
            let rightRot = -0.2;
            if (this.isAttacking) rightRot = -2.0 + (this.attackFrame * 0.3); // Slash
            c.rotate(rightRot);
            c.beginPath(); c.moveTo(0, 0); c.lineTo(10, 30); c.stroke();

            // Blade
            c.translate(10, 30);
            c.fillStyle = steel;
            c.beginPath(); c.moveTo(2, 0); c.lineTo(2, 40); c.lineTo(-5, 30); c.fill(); // Reverse grip blade

            // Slash Trail (Normal Attack)
            if (this.isAttacking && !this.isSpecial) {
                c.shadowBlur = 10; c.shadowColor = magenta;
                c.strokeStyle = magenta; c.lineWidth = 3;
                c.beginPath(); c.arc(0, 0, 40, 0, Math.PI); c.stroke();
                c.shadowBlur = 0;
            }
            c.restore();
        };

        // --- SPECIAL: CRIMSON SHADOW DANCE (AFTERIMAGE BLUR) ---
        if (this.isSpecial && this.isAttacking) {
            // Draw 2 ghost images slightly offset
            ctx.save();
            ctx.globalAlpha = 0.3;
            ctx.translate(-30, 0); // Ghost left
            drawBody(ctx);
            ctx.translate(60, 0);  // Ghost right
            drawBody(ctx);
            ctx.restore();

            // Draw random slash lines around character
            ctx.save();
            ctx.translate(0, -90); // Center area
            ctx.strokeStyle = '#ff0055'; ctx.lineWidth = 4;
            for (let i = 0; i < 3; i++) {
                let rx = (Math.random() - 0.5) * 150;
                let ry = (Math.random() - 0.5) * 100;
                ctx.beginPath();
                ctx.moveTo(rx, ry);
                ctx.lineTo(rx + 40, ry + 40);
                ctx.stroke();
            }
            ctx.restore();
        }

        // Draw Real Body
        drawBody(ctx);
    }

    drawYxes(ctx, walk, breathe) {
        // ===========================================
        // YXES - THE SEDUCTIVE WIDOW (POSE & FACE REFINE)
        // ===========================================
        ctx.save();
        ctx.scale(1, 1.35);

        // COLORS
        const skin = '#f5cba7';
        const black = '#080808';
        const tacticalRed = '#b30000';
        const hairRed = '#cc0000';
        const eye = '#4fc3f7';
        const lip = '#8b0000';
        const silver = '#e0e0e0';
        const shimmer = '#ffffff';

        // MOTION
        const t = this.tick;
        const breath = Math.sin(t * 0.04) * 1.8;

        // =====================
        // BACK HAIR
        // =====================
        ctx.save();
        ctx.translate(0, -115 + breathe);
        ctx.fillStyle = hairRed;
        ctx.beginPath();
        ctx.moveTo(-20, -45);
        ctx.quadraticCurveTo(-35, 15, -25, 80);
        ctx.lineTo(25, 80);
        ctx.quadraticCurveTo(35, 15, 20, -45);
        ctx.fill();
        ctx.restore();

        // =====================
        // LEGS & HIPS (Very Curvy)
        // =====================
        ctx.save();
        ctx.translate(0, -100 + breathe);
        ctx.fillStyle = skin;

        // Hips / Ass
        ctx.beginPath();
        ctx.ellipse(-9, 8, 14, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(9, 8, 14, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Legs
        ctx.fillRect(-13, 8, 10, 110);
        ctx.fillRect(3, 8, 10, 110);

        ctx.restore();

        // =====================
        // TORSO
        // =====================
        ctx.save();
        ctx.translate(0, -65 + breathe + breath);

        // Curvy Waist
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.moveTo(-16, 12);
        ctx.bezierCurveTo(-22, -15, -10, -25, -14, -55);
        ctx.lineTo(14, -55);
        ctx.bezierCurveTo(10, -25, 22, -15, 16, 12);
        ctx.fill();

        // MULTI-STRAP PANTIES
        ctx.fillStyle = black;
        // Main bottom
        ctx.beginPath();
        ctx.moveTo(-12, 15);
        ctx.quadraticCurveTo(-15, 25, -10, 38);
        ctx.lineTo(0, 42);
        ctx.lineTo(10, 38);
        ctx.quadraticCurveTo(15, 25, 12, 15);
        ctx.fill();

        // Multi-straps
        ctx.lineWidth = 2;
        ctx.strokeStyle = black;
        ctx.beginPath(); ctx.moveTo(-18, 5); ctx.lineTo(18, 5); ctx.stroke(); // Top strap
        ctx.beginPath(); ctx.moveTo(-18, 12); ctx.lineTo(18, 12); ctx.stroke(); // Middle strap

        // Silver/Diamond Accents on panties
        ctx.fillStyle = silver;
        ctx.beginPath(); ctx.arc(0, 12, 2.5, 0, Math.PI * 2); ctx.fill(); // Center Ring
        ctx.fillStyle = shimmer;
        ctx.fillRect(-12, 11, 4, 1); ctx.fillRect(8, 11, 4, 1); // Diamond details

        // Red Hourglass (Inside center ring)
        ctx.fillStyle = tacticalRed;
        ctx.beginPath(); ctx.moveTo(-2, 11.5); ctx.lineTo(2, 11.5); ctx.lineTo(0, 13.5); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-2, 15.5); ctx.lineTo(2, 15.5); ctx.lineTo(0, 13.5); ctx.fill();

        // LARGE BREASTS
        ctx.translate(0, -40);

        // Cleavage area
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.ellipse(-10.5, -4, 13.5, 12.5, 0.25, 0, Math.PI * 2);
        ctx.ellipse(10.5, -4, 13.5, 12.5, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // Black Bra Cups
        ctx.fillStyle = black;
        ctx.beginPath();
        ctx.ellipse(-11, -2, 14.5, 13.5, 0.25, 0, Math.PI * 2);
        ctx.ellipse(11, -2, 14.5, 13.5, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // SILVER DIAMOND STRAPS
        ctx.strokeStyle = silver;
        ctx.setLineDash([2, 1]); // Diamond link look
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(-13, -25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(15, -12); ctx.lineTo(13, -25); ctx.stroke();
        ctx.setLineDash([]);

        ctx.restore();

        // =====================
        // NECK & HEAD
        // =====================
        ctx.save();
        ctx.translate(0, -118 + breathe);

        // NECK
        ctx.fillStyle = skin;
        ctx.fillRect(-5, -5, 10, 15);

        // DIAMOND CHOKER
        ctx.fillStyle = black;
        ctx.fillRect(-6, -2, 12, 3);
        ctx.fillStyle = silver;
        for (let i = -5; i <= 5; i += 2.5) {
            ctx.beginPath(); ctx.arc(i, -0.5, 1.2, 0, Math.PI * 2); ctx.fill();
        }

        ctx.translate(0, -14); // Slightly higher for neck room
        ctx.scale(0.9, 0.9);

        // Face Shape (More defined chin)
        ctx.fillStyle = skin;
        ctx.beginPath();
        ctx.moveTo(-11, -15);
        ctx.bezierCurveTo(-14, 10, -8, 22, 0, 24);
        ctx.bezierCurveTo(8, 22, 14, 10, 11, -15);
        ctx.lineTo(0, -28);
        ctx.fill();

        // Lips (Plumper)
        ctx.fillStyle = lip;
        ctx.beginPath(); ctx.ellipse(0, 15, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#500'; ctx.lineWidth = 0.5; ctx.stroke();

        // Eyes (Seductive / Detailed)
        const drawSeductiveEye = (x, flip) => {
            ctx.save();
            ctx.translate(x, 2);
            ctx.scale(flip, 1);

            // Eyeliner / Lashes
            ctx.strokeStyle = '#111';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-7, -1);
            ctx.quadraticCurveTo(0, -6, 8, -1); // Upper lash line
            ctx.stroke();

            // Eye lashes (small sweeps)
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(6, -2.5); ctx.lineTo(10, -6); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(4, -3.5); ctx.lineTo(7, -8); ctx.stroke();

            // Iris
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = eye;
            ctx.beginPath(); ctx.arc(1, 0, 3, 0, Math.PI * 2); ctx.fill();

            // Pupil
            ctx.fillStyle = '#000';
            ctx.beginPath(); ctx.arc(1.5, 0, 1.2, 0, Math.PI * 2); ctx.fill();

            ctx.restore();
        };
        drawSeductiveEye(-6.5, 1);
        drawSeductiveEye(6.5, -1);

        // Hair (Refined highlights)
        ctx.fillStyle = hairRed;
        ctx.beginPath(); ctx.arc(0, -20, 18, Math.PI, 0); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-18, -20);
        ctx.lineTo(18, -20);
        ctx.lineTo(22, 12);
        ctx.lineTo(14, 4);
        ctx.lineTo(-14, 4);
        ctx.lineTo(-22, 12);
        ctx.fill();

        ctx.strokeStyle = '#ff5252'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, -32); ctx.quadraticCurveTo(0, -38, 10, -32); ctx.stroke();
        ctx.restore();

        // =====================
        // ARMS (HAND ON SHOULDER POSE)
        // =====================
        ctx.save();
        ctx.translate(0, -62 + breathe + breath);

        const drawArm = (isPoseSide) => {
            ctx.fillStyle = skin;
            if (isPoseSide && !this.isAttacking) {
                // Hand to shoulder (More natural curve)
                ctx.save();
                ctx.translate(-2, 0);
                ctx.rotate(-2.6); // Sharp bend
                ctx.fillRect(-3.5, 0, 7, 25); // Upper arm
                ctx.translate(0, 25);
                ctx.rotate(0.5); // Forearm angle
                ctx.fillRect(-3, 0, 6, 20); // Forearm
                ctx.translate(0, 18);
                // Hand on shoulder
                ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            } else {
                ctx.fillRect(-3.5, 0, 7, 45);
                ctx.beginPath(); ctx.arc(0, 48, 6.5, 0, Math.PI * 2); ctx.fill();
            }
        };

        let leftRot = 0.15;
        let rightRot = -0.15;
        if (this.isAttacking) {
            leftRot = Math.sin(this.attackFrame * 0.4) * 0.7;
            rightRot = -1.8;
        }

        // Left arm (Pose Side)
        ctx.save(); ctx.translate(-26, 0); if (!this.isAttacking) ctx.rotate(0.2); drawArm(true); ctx.restore();
        // Right arm
        ctx.save(); ctx.translate(26, 0); ctx.rotate(rightRot); drawArm(false); ctx.restore();

        ctx.restore();

        // =====================
        // SPECIAL EFFECTS
        // =====================
        if (this.isSpecial && this.isAttacking) {
            ctx.save();
            ctx.translate(0, -50);
            const radius = this.attackFrame * 22;
            ctx.strokeStyle = tacticalRed;
            ctx.lineWidth = 6;
            ctx.setLineDash([15, 8]);
            ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.stroke();
            ctx.globalAlpha = 0.2;
            ctx.fillStyle = tacticalRed;
            ctx.beginPath(); ctx.arc(0, 0, radius * 0.9, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }

        ctx.restore();
    }

    drawFrost(ctx, walk, breathe) {
        // FROST: The Glacial Sovereign

        // Floating Levitation Effect
        const float = Math.sin(this.tick * 0.15) * 5;
        ctx.translate(0, -95 + breathe + float);

        // COLD AURA (Particles)
        if (Math.random() < 0.3) {
            ctx.fillStyle = 'rgba(200, 255, 255, 0.5)';
            ctx.beginPath();
            ctx.arc((Math.random() - 0.5) * 60, (Math.random() - 0.5) * 80, Math.random() * 3, 0, Math.PI * 2);
            ctx.fill();
        }

        // 1. LEGS (Ice Crystal Armor)
        // Left Leg
        ctx.fillStyle = '#008b8b'; // Dark Cyan Base
        ctx.beginPath(); ctx.moveTo(-10, -60); ctx.lineTo(-20 - walk, 5); ctx.lineTo(-5, 5); ctx.lineTo(0, -60); ctx.fill();
        // Ice Shin Guard
        ctx.fillStyle = '#e0ffff';
        ctx.beginPath(); ctx.moveTo(-22 - walk, -20); ctx.lineTo(-12 - walk, 5); ctx.lineTo(-8 - walk, -20); ctx.fill();

        // Right Leg
        ctx.fillStyle = '#008b8b';
        ctx.beginPath(); ctx.moveTo(10, -60); ctx.lineTo(20 + walk, 5); ctx.lineTo(5, 5); ctx.lineTo(0, -60); ctx.fill();
        // Ice Shin Guard
        ctx.fillStyle = '#e0ffff';
        ctx.beginPath(); ctx.moveTo(22 + walk, -20); ctx.lineTo(12 + walk, 5); ctx.lineTo(8 + walk, -20); ctx.fill();

        // 2. TORSO (Ice Plate)
        ctx.fillStyle = '#00ced1'; // Dark Turquoise
        ctx.beginPath();
        ctx.moveTo(-25, -70); ctx.lineTo(25, -70); // Shoulders
        ctx.lineTo(15, 0); ctx.lineTo(-15, 0);     // Waist
        ctx.fill();

        // Ice Spikes on Shoulders
        ctx.fillStyle = 'rgba(224, 255, 255, 0.9)';
        ctx.beginPath(); ctx.moveTo(-25, -70); ctx.lineTo(-35, -90); ctx.lineTo(-15, -75); ctx.fill();
        ctx.beginPath(); ctx.moveTo(25, -70); ctx.lineTo(35, -90); ctx.lineTo(15, -75); ctx.fill();

        // Core Gem
        ctx.shadowBlur = 15; ctx.shadowColor = '#00ffff';
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(8, -45); ctx.lineTo(0, -30); ctx.lineTo(-8, -45); ctx.fill();
        ctx.shadowBlur = 0;

        // 3. HEAD (Ice Crown)
        ctx.translate(0, -70);

        // Head
        ctx.fillStyle = '#b0e0e6'; // Powder Blue Skin
        ctx.beginPath(); ctx.ellipse(0, 0, 12, 16, 0, 0, Math.PI * 2); ctx.fill();

        // Eyes (Glowing White)
        ctx.fillStyle = '#fff';
        ctx.fillRect(-6, -2, 4, 2); ctx.fillRect(2, -2, 4, 2);

        // Ice Crown
        ctx.fillStyle = 'rgba(224, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.moveTo(-12, -10); ctx.lineTo(-15, -25);
        ctx.lineTo(-5, -15); ctx.lineTo(0, -30);
        ctx.lineTo(5, -15); ctx.lineTo(15, -25);
        ctx.lineTo(12, -10);
        ctx.fill();

        // 4. ARMS (Floating Ice Shards)
        ctx.translate(0, 70);

        // Left Arm (Casting)
        ctx.save(); ctx.translate(-30, -60);
        ctx.rotate(Math.sin(this.tick * 0.1) * 0.1);
        // Arm
        ctx.fillStyle = '#008b8b';
        ctx.fillRect(-5, 0, 10, 30);
        // Hand
        ctx.fillStyle = '#b0e0e6';
        ctx.beginPath(); ctx.arc(0, 35, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Right Arm (Attack)
        ctx.save(); ctx.translate(30, -60);
        let armRot = -0.2;
        if (this.isAttacking) armRot = -1.5;
        if (this.isSpecial) armRot = -Math.PI; // Raise both hands
        ctx.rotate(armRot);

        // Arm
        ctx.fillStyle = '#008b8b';
        ctx.fillRect(-5, 0, 10, 30);
        // Hand
        ctx.fillStyle = '#b0e0e6';
        ctx.beginPath(); ctx.arc(0, 35, 6, 0, Math.PI * 2); ctx.fill();

        // WEAPON: Floating Ice Shards around hand
        if (this.isAttacking) {
            ctx.translate(0, 40);

            if (this.isSpecial) {
                // BLIZZARD BURIAL (Giant Iceberg)
                ctx.shadowBlur = 20; ctx.shadowColor = '#00ffff';
                ctx.fillStyle = 'rgba(200, 255, 255, 0.8)';

                // Giant Spike rising
                let h = this.attackFrame * 10;
                ctx.beginPath();
                ctx.moveTo(-40, 0);
                ctx.lineTo(0, -h - 50);
                ctx.lineTo(40, 0);
                ctx.fill();

                ctx.shadowBlur = 0;
            } else {
                // Ice Spear Thrust
                ctx.fillStyle = 'rgba(224, 255, 255, 0.9)';
                ctx.beginPath();
                ctx.moveTo(-5, 0);
                ctx.lineTo(0, 100); // Long spike
                ctx.lineTo(5, 0);
                ctx.fill();

                // Frost Trail
                ctx.strokeStyle = 'rgba(0, 255, 255, 0.4)';
                ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.random() * 10, 80); ctx.stroke();
            }
        } else {
            // Idle Floating Shard
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.translate(0, 45);
            ctx.rotate(this.tick * 0.1);
            ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, 0); ctx.lineTo(0, 15); ctx.lineTo(-10, 0); ctx.fill();
        }

        ctx.restore();
    }

    drawKharvax(ctx, walk, breathe) {
        // KHARVAX: The Chain Reaver

        // Colors
        const skinColor = '#d2b48c'; // Tanned muscle
        const pantsColor = '#b22222'; // Deep Red
        const hairColor = '#191970';  // Midnight Blue
        const metalColor = '#708090'; // Axe steel
        const goldAccent = '#daa520';

        // 1. LEGS (Loose Red Combat Trousers)
        // Left Leg
        ctx.fillStyle = pantsColor;
        ctx.beginPath(); ctx.moveTo(-10, -60); ctx.lineTo(-25 - walk, -5); ctx.lineTo(-5, -5); ctx.lineTo(0, -50); ctx.fill();
        // Right Leg
        ctx.beginPath(); ctx.moveTo(10, -60); ctx.lineTo(25 + walk, -5); ctx.lineTo(5, -5); ctx.lineTo(0, -50); ctx.fill();

        // Gold/Blue Accents on pants
        ctx.fillStyle = goldAccent;
        ctx.fillRect(-26 - walk, -5, 22, 5); // Hem Left
        ctx.fillRect(4 + walk, -5, 22, 5);   // Hem Right

        // Blue Sandals
        ctx.fillStyle = '#191970';
        ctx.fillRect(-25 - walk, 0, 20, 5);
        ctx.fillRect(5 + walk, 0, 20, 5);

        // 2. TORSO (Bare, Muscular)
        ctx.translate(0, -90 + breathe);

        // Trousers Waist
        ctx.fillStyle = pantsColor;
        ctx.fillRect(-20, 0, 40, 30);
        // Sash/Belt
        ctx.fillStyle = '#191970'; // Blue sash
        ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(25, 10); ctx.lineTo(-25, 10); ctx.fill();

        // Bare Chest (V-taper)
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.moveTo(-28, -65); ctx.lineTo(28, -65); // Shoulders
        ctx.lineTo(20, 0); ctx.lineTo(-20, 0);     // Waist
        ctx.fill();

        // Muscle Definition (Abs/Pecs)
        ctx.fillStyle = 'rgba(0,0,0,0.1)';
        ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, -10); ctx.stroke(); // Center line
        ctx.beginPath(); ctx.moveTo(-25, -45); ctx.quadraticCurveTo(0, -35, 25, -45); ctx.stroke(); // Pecs

        // 3. HEAD (Wild Hair)
        ctx.translate(0, -65);

        // Hair Back (Flowing Wildly)
        ctx.fillStyle = hairColor;
        ctx.save();
        ctx.rotate(Math.sin(this.tick * 0.2) * 0.1); // Hair moving in wind
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.quadraticCurveTo(-40, 10, -35, 50); // Left lock
        ctx.lineTo(35, 50);                     // Right lock
        ctx.quadraticCurveTo(40, 10, 0, -20);
        ctx.fill();
        ctx.restore();

        // Face
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 18, 0, 0, Math.PI * 2); ctx.fill();

        // Hair Front (Bang covering eyes partially)
        ctx.fillStyle = hairColor;
        ctx.beginPath();
        ctx.moveTo(-14, -15);
        ctx.quadraticCurveTo(-5, 5, 14, -10); // Messy fringe
        ctx.lineTo(16, -25); ctx.lineTo(-16, -25);
        ctx.fill();

        // Visible Grin (Feral)
        ctx.strokeStyle = '#3e2723'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(0, 8, 5, 0, Math.PI); ctx.stroke();

        // 4. ARMS & CHAINED AXE
        ctx.translate(0, 65);

        // Wrist Bands
        const drawWrist = (c) => {
            c.fillStyle = '#191970';
            c.fillRect(-4, 25, 8, 8);
        };

        // Left Arm (Balance)
        ctx.save(); ctx.translate(-30, -60);
        ctx.rotate(0.3);
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.lineTo(5, 30); ctx.fill(); // Arm
        drawWrist(ctx);
        ctx.beginPath(); ctx.arc(0, 36, 6, 0, Math.PI * 2); ctx.fill(); // Fist
        ctx.restore();

        // Right Arm (Holding Weapon)
        ctx.save(); ctx.translate(30, -60);

        // Arm Rotation Logic
        let armRot = -0.2;
        let extension = 0; // How far axe goes
        let axeAngle = 0;

        if (this.isAttacking) {
            if (this.isSpecial) {
                // REAVER ASCENSION (Throw Upward)
                armRot = -2.5; // Arm goes way up
                extension = this.attackFrame * 12; // Chain extends up
                axeAngle = this.attackFrame * 0.8; // Spin fast
            } else {
                // CHAIN CLEAVE (Throw Forward)
                armRot = -1.5;
                extension = this.attackFrame * 10; // Chain extends forward
                axeAngle = -Math.PI / 2;
            }
        }

        ctx.rotate(armRot);

        // Draw Arm
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.lineTo(5, 30); ctx.fill();
        drawWrist(ctx);

        // Hand position
        ctx.translate(0, 35);
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();

        // --- WEAPON LOGIC ---

        // Calculate Axe Position relative to hand
        let axeX = 0;
        let axeY = 20; // Default holding pos

        if (this.isAttacking) {
            if (this.isSpecial) {
                // Up and forward
                axeX = extension * 0.5;
                axeY = -extension;
            } else {
                // Straight forward
                axeX = 10; // Offset from arm angle
                axeY = extension + 20;
            }
        }

        // 1. Draw Chain
        ctx.beginPath();
        ctx.moveTo(0, 0); // From Hand
        // Curve the chain slightly if idle
        if (!this.isAttacking) {
            ctx.quadraticCurveTo(10, 10, axeX, axeY);
        } else {
            ctx.lineTo(axeX, axeY); // Taut chain
        }
        ctx.strokeStyle = '#555';
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 2]); // Chain links look
        ctx.stroke();
        ctx.setLineDash([]); // Reset

        // 2. Draw Axe
        ctx.translate(axeX, axeY);
        ctx.rotate(axeAngle);

        // Axe Handle connection
        ctx.fillStyle = '#333';
        ctx.fillRect(-2, -5, 4, 20);
        ctx.beginPath(); ctx.arc(0, -5, 4, 0, Math.PI * 2); ctx.fill(); // Ring for chain

        // Twin Blades
        ctx.fillStyle = metalColor;
        // Left Blade
        ctx.beginPath();
        ctx.moveTo(-4, 0); ctx.quadraticCurveTo(-20, -10, -25, 10); ctx.quadraticCurveTo(-20, 30, -4, 20);
        ctx.fill();
        // Right Blade
        ctx.beginPath();
        ctx.moveTo(4, 0); ctx.quadraticCurveTo(20, -10, 25, 10); ctx.quadraticCurveTo(20, 30, 4, 20);
        ctx.fill();

        // Blade Edge Highlight
        ctx.strokeStyle = '#e0e0e0'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-25, 10); ctx.lineTo(-20, 30); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(25, 10); ctx.lineTo(20, 30); ctx.stroke();

        // SPECIAL VFX (Shockwave/Spin)
        if (this.isAttacking && this.isSpecial) {
            // Spin Blur
            ctx.globalAlpha = 0.3;
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(0, 10, 35, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1.0;

            // Ground Slam Effect (When chain returns/max extension)
            if (this.attackFrame > 15) {
                ctx.save();
                // Project shadow on ground relative to player, not axe
                ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform temporarily to draw global effect
                // This is complex in this setup, so we add a local "Impact" flash on the axe
                ctx.shadowBlur = 20; ctx.shadowColor = '#ff4500';
                ctx.fillStyle = '#ff4500';
                ctx.beginPath(); ctx.arc(0, 10, 10, 0, Math.PI * 2); ctx.fill();
                ctx.shadowBlur = 0;
                ctx.restore();
            }
        }

        ctx.restore();
    }

    drawAqualis(ctx, walk, breathe) {
        // AQUALIS VIREX: The Fluid Striker (REMASTERED)

        // Colors & Gradients
        const skinColor = '#ffe0bd';
        const hairColor = '#ff4500';
        const fluidGradient = ctx.createLinearGradient(0, -80, 0, 20);
        fluidGradient.addColorStop(0, 'rgba(0, 191, 255, 0.4)');
        fluidGradient.addColorStop(1, 'rgba(0, 0, 139, 0.1)'); // Darker fade at bottom

        const deepWater = 'rgba(30, 144, 255, 0.8)';
        const brightFoam = 'rgba(240, 255, 255, 0.9)';

        // Global Float (Levitation-like lightness)
        const hover = Math.sin(this.tick * 0.1) * 3;
        ctx.translate(0, -95 + breathe + hover);

        // --- 1. THE LIVING WATER MANTLE (Background Layer) ---
        // Multi-layered sine waves for depth
        ctx.save();
        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = (i === 0) ? 'rgba(0,191,255,0.3)' : 'rgba(30,144,255,0.2)';
            const phase = this.tick * 0.15 + (i * 2);
            const amp = 10 - (i * 2);

            ctx.beginPath();
            ctx.moveTo(-30 - (i * 5), -65);
            // Fluid wave logic
            ctx.bezierCurveTo(
                -50 + Math.sin(phase) * 20, -20,
                -20, 40 + Math.cos(phase) * 10,
                0, 30
            );
            ctx.bezierCurveTo(
                20, 40 + Math.cos(phase) * 10,
                50 + Math.sin(phase + 2) * 20, -20,
                30 + (i * 5), -65
            );
            ctx.fill();
        }

        // Rising Bubbles (Background)
        if (this.tick % 5 === 0) {
            ctx.fillStyle = brightFoam;
            const bx = (Math.random() - 0.5) * 60;
            const by = 20;
            // Logic usually handled in particle system, but drawing simple instant bubbles here
            ctx.beginPath(); ctx.arc(bx, by, Math.random() * 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // --- 2. LEGS (Casual Stance) ---
        ctx.save();
        ctx.translate(0, 95 - breathe - hover); // Feet on ground

        // Legs
        ctx.fillStyle = skinColor;
        // Left
        ctx.beginPath(); ctx.moveTo(-10, -60); ctx.lineTo(-22 - walk, -5); ctx.lineTo(-8, -5); ctx.lineTo(0, -50); ctx.fill();
        // Right
        ctx.beginPath(); ctx.moveTo(10, -60); ctx.lineTo(22 + walk, -5); ctx.lineTo(8, -5); ctx.lineTo(0, -50); ctx.fill();

        // Shorts (Gradient & Texture)
        const shortsGrad = ctx.createLinearGradient(-25, -60, 25, -30);
        shortsGrad.addColorStop(0, '#fff');
        shortsGrad.addColorStop(1, '#e0ffff');
        ctx.fillStyle = shortsGrad;
        ctx.fillRect(-22, -60, 44, 28);

        // Teal Wave Pattern on Shorts
        ctx.fillStyle = '#008b8b';
        ctx.beginPath();
        ctx.moveTo(-22, -35);
        ctx.quadraticCurveTo(0, -25, 22, -35);
        ctx.lineTo(22, -32);
        ctx.quadraticCurveTo(0, -22, -22, -32);
        ctx.fill();

        // Sandals
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(-24 - walk, 0, 18, 5);
        ctx.fillRect(6 + walk, 0, 18, 5);
        ctx.restore();

        // --- 3. TORSO (Defined & Decorated) ---
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.moveTo(-24, -65); ctx.lineTo(24, -65); // Shoulders
        ctx.lineTo(16, 0); ctx.lineTo(-16, 0);     // Waist
        ctx.fill();

        // Muscle Shading
        ctx.strokeStyle = 'rgba(200, 150, 100, 0.3)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, -10); ctx.stroke(); // Midline
        ctx.beginPath(); ctx.moveTo(-24, -45); ctx.quadraticCurveTo(-10, -35, 0, -45); ctx.stroke(); // Pecs

        // Crystal Necklace (Glows)
        ctx.strokeStyle = '#333'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, -65); ctx.quadraticCurveTo(0, -50, 10, -65); ctx.stroke();

        ctx.shadowBlur = 10; ctx.shadowColor = '#00ffff';
        ctx.fillStyle = '#00ffff';
        ctx.translate(0, -50);
        ctx.rotate(Math.sin(this.tick * 0.05) * 0.2); // Pendant sway
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 10); ctx.lineTo(0, 15); ctx.lineTo(5, 10); ctx.fill();
        ctx.rotate(-Math.sin(this.tick * 0.05) * 0.2); // Reset sway
        ctx.translate(0, 50);
        ctx.shadowBlur = 0;

        // --- 4. HEAD (Stylish) ---
        ctx.translate(0, -65);

        // Face
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, 0, 13, 16, 0, 0, Math.PI * 2); ctx.fill();

        // Hair (Spiky & Messy)
        ctx.fillStyle = hairColor;
        ctx.beginPath();
        ctx.moveTo(-15, -8);
        ctx.lineTo(-18, -25);
        ctx.lineTo(-8, -22); ctx.lineTo(-5, -32); // Spikes
        ctx.lineTo(0, -25);
        ctx.lineTo(5, -30); ctx.lineTo(10, -20);
        ctx.lineTo(18, -15); ctx.lineTo(15, -5);
        ctx.fill();
        // Bangs
        ctx.beginPath(); ctx.moveTo(-15, -10); ctx.quadraticCurveTo(0, -2, 15, -10); ctx.lineTo(0, -18); ctx.fill();

        // Tinted Glasses (Reflection Animation)
        ctx.fillStyle = 'rgba(0, 0, 80, 0.5)';
        ctx.strokeStyle = '#222'; ctx.lineWidth = 1.5;
        // Left
        ctx.beginPath(); ctx.arc(-7, -2, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Right
        ctx.beginPath(); ctx.arc(7, -2, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Bridge
        ctx.beginPath(); ctx.moveTo(-2.5, -2); ctx.lineTo(2.5, -2); ctx.stroke();

        // Glasses Glint
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        const glint = (this.tick % 60 < 10); // Intermittent glint
        if (glint) {
            ctx.beginPath(); ctx.arc(-8, -4, 1.5, 0, Math.PI * 2); ctx.fill();
        }

        // Smirk
        ctx.strokeStyle = '#8b4513'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-3, 6); ctx.quadraticCurveTo(2, 8, 5, 5); ctx.stroke();

        // --- 5. ARMS & COOL COMBAT ANIMATIONS ---
        ctx.translate(0, 65); // Back to shoulder pivot

        // -- Left Arm (Counter Balance / Chill) --
        ctx.save(); ctx.translate(-24, -60);
        ctx.rotate(0.2 + Math.sin(this.tick * 0.1) * 0.1);
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-8, 30); ctx.stroke();
        // Hand
        ctx.beginPath(); ctx.arc(-8, 32, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // -- Right Arm (The Weapon Arm) --
        ctx.save(); ctx.translate(24, -60);

        let armRot = -0.3; // Default idle

        // --- SPECIAL ATTACK: AQUA SPIRAL DOMINION ---
        if (this.isAttacking && this.isSpecial) {
            armRot = -Math.PI; // Raise hand high to channel

            ctx.rotate(armRot);

            // Draw Arm
            ctx.fillStyle = skinColor;
            ctx.fillRect(-4, 0, 8, 30);
            ctx.beginPath(); ctx.arc(0, 32, 5, 0, Math.PI * 2); ctx.fill();

            // VORTEX VISUALS (At hand position, now above head)
            ctx.translate(0, 35);

            // 1. Core Energy Ball
            ctx.shadowBlur = 30; ctx.shadowColor = '#00ffff';
            ctx.fillStyle = '#fff';
            const pulse = 15 + Math.sin(this.attackFrame * 0.5) * 5;
            ctx.beginPath(); ctx.arc(0, 0, pulse, 0, Math.PI * 2); ctx.fill();

            // 2. The Spiral Arms (Rotating)
            ctx.rotate(this.attackFrame * 0.4); // Fast Spin

            for (let i = 0; i < 4; i++) {
                ctx.rotate(Math.PI / 2);
                const r = this.attackFrame * 12; // Expanding radius

                // Water Streams
                const grad = ctx.createLinearGradient(0, 0, r, 0);
                grad.addColorStop(0, '#fff');
                grad.addColorStop(0.5, '#00bfff');
                grad.addColorStop(1, 'rgba(0,0,255,0)');

                ctx.strokeStyle = grad;
                ctx.lineWidth = 6;
                ctx.beginPath();
                ctx.moveTo(10, 0);
                ctx.bezierCurveTo(r / 2, r / 4, r, -r / 2, r, 0);
                ctx.stroke();

                // Particles in spiral
                ctx.fillStyle = '#e0ffff';
                ctx.beginPath(); ctx.arc(r * 0.8, 0, 4, 0, Math.PI * 2); ctx.fill();
            }
            ctx.shadowBlur = 0;
        }

        // --- NORMAL ATTACK: TIDAL FLICK (Whip Motion) ---
        else if (this.isAttacking && !this.isSpecial) {
            // "Whip" physics for arm
            // Frame 0-5: Cock back. Frame 5-15: Snap forward.
            if (this.attackFrame < 5) armRot = 0.5; // Back
            else armRot = -1.8; // Snap

            ctx.rotate(armRot);

            // Draw Arm
            ctx.fillStyle = skinColor;
            ctx.fillRect(-4, 0, 8, 30);
            ctx.beginPath(); ctx.arc(0, 32, 5, 0, Math.PI * 2); ctx.fill();

            // PROJECTILE: High Pressure Water Cutter
            if (this.attackFrame >= 5) {
                ctx.translate(0, 35); // Hand tip

                // Visual offset for projectile travel
                const travel = (this.attackFrame - 5) * 25;

                ctx.save();
                // Make projectile detached from arm rotation, fire straight
                ctx.rotate(-armRot - 0.2); // Counter-rotate to aim straightish
                ctx.translate(travel, 10 + (travel * 0.2)); // Move forward and slightly down

                // The Blade
                ctx.shadowBlur = 15; ctx.shadowColor = '#1e90ff';
                ctx.fillStyle = 'rgba(200, 240, 255, 0.9)';

                ctx.beginPath();
                // Crescent shape
                ctx.arc(0, 0, 30, Math.PI * 1.2, Math.PI * 1.8, false); // Front edge
                ctx.quadraticCurveTo(-10, 0, 0, -30); // Back edge close
                ctx.fill();

                // Speed Lines / Distortion
                ctx.strokeStyle = 'rgba(255,255,255,0.6)';
                ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(-20, -10); ctx.lineTo(-40, -15); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(-20, 10); ctx.lineTo(-40, 15); ctx.stroke();

                ctx.shadowBlur = 0;
                ctx.restore();
            }
        }

        // --- IDLE STATE ---
        else {
            ctx.rotate(armRot);
            ctx.fillStyle = skinColor;
            ctx.fillRect(-4, 0, 8, 30);
            ctx.beginPath(); ctx.arc(0, 32, 5, 0, Math.PI * 2); ctx.fill();

            // Idle Magic: Water droplets forming in hand
            if (this.tick % 40 < 20) {
                ctx.fillStyle = '#00ffff';
                ctx.globalAlpha = (this.tick % 20) / 20;
                ctx.beginPath(); ctx.arc(0, 40 + (this.tick % 10), 3, 0, Math.PI * 2); ctx.fill();
                ctx.globalAlpha = 1.0;
            }
        }

        ctx.restore();
    }

    drawRagnar(ctx, walk, breathe) {
        // RAGNAR ASHCROFT: The Veteran Enforcer

        // Colors
        const skinColor = '#c8a278'; // Weathered/Tanned
        const vestColor = '#2f4f4f'; // Dark Slate Grey
        const pantsColor = '#3e423b'; // Olive Drab / Dark Camo
        const hairColor = '#c0c0c0'; // Silver
        const scarColor = '#5a2a2a'; // Old healed scar (Dark Red/Brown)

        // 1. LEGS (Heavy Combat Trousers)
        // Left Leg
        ctx.fillStyle = pantsColor;
        ctx.beginPath(); ctx.moveTo(-12, -60); ctx.lineTo(-25 - walk, -5); ctx.lineTo(-8, -5); ctx.lineTo(0, -50); ctx.fill();
        // Boot L
        ctx.fillStyle = '#111'; ctx.fillRect(-27 - walk, -5, 20, 8);

        // Right Leg
        ctx.fillStyle = pantsColor;
        ctx.beginPath(); ctx.moveTo(12, -60); ctx.lineTo(25 + walk, -5); ctx.lineTo(8, -5); ctx.lineTo(0, -50); ctx.fill();
        // Boot R
        ctx.fillStyle = '#111'; ctx.fillRect(7 + walk, -5, 20, 8);

        // Knee Pads
        ctx.fillStyle = '#111';
        ctx.beginPath(); ctx.arc(-15 - walk / 2, -25, 7, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(15 + walk / 2, -25, 7, 0, Math.PI * 2); ctx.fill();

        // 2. TORSO (Muscle & Tactical Vest)
        ctx.translate(0, -90 + breathe);

        // Main Body (Broad)
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.moveTo(-28, -70); ctx.lineTo(28, -70); // Wide Shoulders
        ctx.lineTo(20, 0); ctx.lineTo(-20, 0);     // Waist
        ctx.fill();

        // Tactical Vest (Open/Tight)
        ctx.fillStyle = vestColor;
        ctx.fillRect(-28, -70, 56, 35); // Upper chest block

        // Muscle Definition (Abs exposed)
        ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(0, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-15, -20); ctx.quadraticCurveTo(0, -10, 15, -20); ctx.stroke();

        // Dog Tags
        ctx.fillStyle = '#ccc';
        ctx.beginPath(); ctx.arc(0, -45, 3, 0, Math.PI * 2); ctx.fill();

        // 3. HEAD (Scarred & Smoking)
        ctx.translate(0, -70);

        // Face Shape (Square Jaw)
        ctx.fillStyle = skinColor;
        ctx.beginPath();
        ctx.moveTo(-16, -20); ctx.lineTo(16, -20);
        ctx.lineTo(16, 5); ctx.quadraticCurveTo(0, 15, -16, 5);
        ctx.fill();

        // Hair (Swept Back Silver)
        ctx.fillStyle = hairColor;
        ctx.beginPath();
        ctx.moveTo(-18, -10);
        ctx.lineTo(-18, -25);
        ctx.lineTo(0, -35); // Peak
        ctx.lineTo(18, -25);
        ctx.lineTo(18, -10);
        ctx.lineTo(16, -20); ctx.lineTo(0, -28); ctx.lineTo(-16, -20);
        ctx.fill();

        // The SCAR (Forehead to Cheek)
        ctx.strokeStyle = scarColor; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(8, -18); ctx.lineTo(4, 5); ctx.stroke();
        // Stitches
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(9, -15); ctx.lineTo(6, -15); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(7, -5); ctx.lineTo(4, -5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(6, 2); ctx.lineTo(3, 2); ctx.stroke();

        // Eyes (Cold Focus)
        ctx.fillStyle = '#333';
        ctx.fillRect(-8, -5, 5, 2); ctx.fillRect(4, -5, 5, 2);

        // CIGAR (The Signature)
        ctx.fillStyle = '#4a3728'; // Tobacco Brown
        ctx.translate(6, 8); // Mouth corner
        ctx.rotate(0.2);
        ctx.fillRect(0, -2, 12, 4);

        // Cherry (Tip)
        ctx.fillStyle = (this.isAttacking || this.tick % 40 < 20) ? '#ff4500' : '#555'; // Glows when active
        ctx.fillRect(12, -2, 3, 4);

        // SMOKE EFFECT
        if (this.tick % 5 === 0 || this.isSpecial) {
            ctx.fillStyle = 'rgba(200, 200, 200, 0.4)';
            // Smoke puff logic simulated by drawing circles based on tick
            const puffOffset = (this.tick % 100) * 0.5;
            const puffY = -puffOffset;
            const puffX = Math.sin(puffOffset * 0.1) * 5;
            ctx.beginPath(); ctx.arc(15 + puffX, puffY, 3 + puffOffset * 0.2, 0, Math.PI * 2); ctx.fill();
        }

        ctx.rotate(-0.2);
        ctx.translate(-6, -8); // Reset

        // 4. ARMS & ATTACKS
        ctx.translate(0, 70); // Shoulder level

        // Arm Bands/Gloves
        const drawGloves = (c) => {
            c.fillStyle = '#111'; // Fingerless gloves/Wraps
            c.fillRect(-6, 25, 12, 10);
        };

        // Left Arm (Guard)
        ctx.save(); ctx.translate(-28, -60);
        ctx.rotate(0.5); // Guard up
        ctx.fillStyle = skinColor;
        ctx.fillRect(-6, 0, 12, 30);
        drawGloves(ctx);
        ctx.beginPath(); ctx.arc(0, 35, 7, 0, Math.PI * 2); ctx.fill(); // Fist
        ctx.restore();

        // Right Arm (Punching Arm)
        ctx.save(); ctx.translate(28, -60);

        let armRot = -0.2; // Idle

        // --- SPECIAL: CIGAR BURST RAMPAGE ---
        if (this.isAttacking && this.isSpecial) {
            armRot = -1.5; // Shoulder Check / Charge pose
            ctx.rotate(armRot);

            // Arm
            ctx.fillStyle = skinColor;
            ctx.fillRect(-6, 0, 12, 30);
            drawGloves(ctx);
            ctx.beginPath(); ctx.arc(0, 35, 7, 0, Math.PI * 2); ctx.fill();

            // VISUAL: MASSIVE SMOKE CLOUD DASH
            ctx.translate(0, 35);

            // Dash Blur Lines
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(-50, -20); ctx.lineTo(-100, -20); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-120, 0); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-50, 20); ctx.lineTo(-100, 20); ctx.stroke();

            // Smoke Cloud Explosion
            ctx.fillStyle = 'rgba(100, 100, 100, 0.8)';
            for (let i = 0; i < 5; i++) {
                let r = 20 + Math.random() * 20;
                ctx.beginPath(); ctx.arc(Math.random() * 40, Math.random() * 40 - 20, r, 0, Math.PI * 2); ctx.fill();
            }

            // Red Flash (Rage)
            if (this.attackFrame < 5) {
                ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
                ctx.beginPath(); ctx.arc(0, -50, 60, 0, Math.PI * 2); ctx.fill();
            }
        }
        // --- NORMAL: IRON KNUCKLE ---
        else if (this.isAttacking) {
            // Wind up then Snap
            if (this.attackFrame < 5) armRot = 0.5; // Cock back
            else armRot = -1.8; // Punch

            ctx.rotate(armRot);

            // Arm
            ctx.fillStyle = skinColor;
            ctx.fillRect(-6, 0, 12, 30);
            drawGloves(ctx);

            // Fist (Larger on impact frame)
            let fistSize = 7;
            if (this.attackFrame >= 5) fistSize = 10;
            ctx.beginPath(); ctx.arc(0, 35, fistSize, 0, Math.PI * 2); ctx.fill();

            // Impact Flash
            if (this.attackFrame >= 5 && this.attackFrame <= 8) {
                ctx.translate(0, 35);
                ctx.fillStyle = '#ffff00';
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(-10, -20); ctx.lineTo(10, -10); ctx.lineTo(20, -20);
                ctx.lineTo(10, 0); ctx.lineTo(20, 20); ctx.lineTo(0, 10);
                ctx.fill();
            }
        }
        // --- IDLE ---
        else {
            ctx.rotate(armRot);
            ctx.fillStyle = skinColor;
            ctx.fillRect(-6, 0, 12, 30);
            drawGloves(ctx);
            ctx.beginPath(); ctx.arc(0, 35, 7, 0, Math.PI * 2); ctx.fill();
        }

        ctx.restore();
    }

    drawAegis(ctx, walk, breathe) {
        // AEGIS VALKOR: Elite Cyber Enforcer (ROBOTIC UPGRADE)

        // Colors
        const armorWhite = '#f0f8ff';
        const armorBlack = '#1a1a1a';
        const energyBlue = '#00bfff';
        const alertRed = '#ff3333'; // For targeting/overheat
        const metalGrey = '#778899';

        // Core State Logic
        let coreColor = energyBlue;
        let isOverheating = (this.isAttacking && this.isSpecial && this.attackFrame > 10);
        if (isOverheating) coreColor = '#fff'; // White hot

        // 1. LEGS (Hydraulic Stabilizers)
        // Left Leg
        ctx.fillStyle = armorBlack;
        ctx.beginPath(); ctx.moveTo(-15, -60); ctx.lineTo(-28 - walk, -5); ctx.lineTo(-10, -5); ctx.lineTo(0, -60); ctx.fill();
        // Plating
        ctx.fillStyle = armorWhite;
        ctx.fillRect(-30 - walk, -45, 18, 30);
        ctx.fillRect(-32 - walk, -5, 24, 12);

        // Right Leg
        ctx.fillStyle = armorBlack;
        ctx.beginPath(); ctx.moveTo(15, -60); ctx.lineTo(28 + walk, -5); ctx.lineTo(10, -5); ctx.lineTo(0, -60); ctx.fill();
        // Plating
        ctx.fillStyle = armorWhite;
        ctx.fillRect(12 + walk, -45, 18, 30);
        ctx.fillRect(10 + walk, -5, 24, 12);

        // ROBOTIC VFX: STABILIZER ANCHORS (During Special)
        if (this.isAttacking && this.isSpecial) {
            ctx.fillStyle = metalGrey;
            // Draw hydraulic spikes digging into ground
            ctx.fillRect(-35 - walk, -5, 5, 15); // L Anchor
            ctx.fillRect(30 + walk, -5, 5, 15);  // R Anchor

            // Debris flying from anchors
            if (this.attackFrame < 10) {
                ctx.fillStyle = '#555';
                ctx.fillRect(-40 - walk, 5, 4, 4);
                ctx.fillRect(35 + walk, 5, 4, 4);
            }
        }

        // 2. TORSO (The Cannon Housing)
        // Recoil vibration
        let shakeX = 0;
        let shakeY = 0;
        if (isOverheating) {
            shakeX = (Math.random() - 0.5) * 4;
            shakeY = (Math.random() - 0.5) * 4;
            breathe = 0; // Stop breathing animation during firing
        }

        ctx.translate(shakeX, -90 + breathe + shakeY);

        // Main Armor Block
        ctx.fillStyle = armorWhite;
        ctx.beginPath();
        ctx.moveTo(-35, -75); ctx.lineTo(35, -75);
        ctx.lineTo(25, 5); ctx.lineTo(-25, 5);
        ctx.fill();

        // Inner Tech (Black)
        ctx.fillStyle = armorBlack;
        ctx.beginPath(); ctx.moveTo(-15, -75); ctx.lineTo(15, -75); ctx.lineTo(10, -20); ctx.lineTo(-10, -20); ctx.fill();

        // ARC REACTOR / BEAM EMITTER
        ctx.shadowBlur = isOverheating ? 50 : 15;
        ctx.shadowColor = coreColor;
        ctx.fillStyle = isOverheating ? '#fff' : coreColor;

        // During Special, Core Expands
        let coreSize = 6;
        if (this.isAttacking && this.isSpecial) coreSize = 10 + Math.random() * 2;

        ctx.beginPath(); ctx.arc(0, -50, coreSize, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // COOLING VENTS (Steam Jets)
        if (isOverheating) {
            ctx.fillStyle = 'rgba(200, 255, 255, 0.4)';
            // Steam shooting up from shoulders
            ctx.beginPath(); ctx.moveTo(-20, -70); ctx.lineTo(-30, -100 - Math.random() * 20); ctx.lineTo(-10, -100); ctx.fill();
            ctx.beginPath(); ctx.moveTo(20, -70); ctx.lineTo(30, -100 - Math.random() * 20); ctx.lineTo(10, -100); ctx.fill();
        }

        // 3. HEAD (Targeting System)
        ctx.translate(0, -75);

        // Helmet
        ctx.fillStyle = armorWhite;
        ctx.beginPath();
        ctx.moveTo(-15, -15);
        ctx.lineTo(-12, -35); ctx.lineTo(12, -35);
        ctx.lineTo(15, -15);
        ctx.lineTo(10, 5); ctx.lineTo(-10, 5);
        ctx.fill();

        // Visor
        ctx.fillStyle = '#000';
        ctx.fillRect(-12, -25, 24, 10);

        // Target Lock Eye
        ctx.fillStyle = (this.isAttacking && this.isSpecial) ? alertRed : energyBlue;
        // If special, eye glows angry red
        ctx.shadowBlur = (this.isAttacking && this.isSpecial) ? 20 : 0;
        ctx.shadowColor = alertRed;
        ctx.fillRect(-10, -23, 20, 4);
        ctx.shadowBlur = 0;

        // 4. ARMS & WEAPONRY
        ctx.translate(0, 75);

        // Shoulder Pads (Open up during special)
        let padOffset = (isOverheating) ? 10 : 0; // Slide outward

        ctx.fillStyle = armorWhite;
        ctx.fillRect(-42 - padOffset, -80, 20, 30); // L
        ctx.fillRect(22 + padOffset, -80, 20, 30);  // R
        // Caution Stripes
        ctx.fillStyle = '#ffcc00';
        ctx.fillRect(-40 - padOffset, -60, 16, 5);
        ctx.fillRect(24 + padOffset, -60, 16, 5);

        // -- Left Arm (Bracing) --
        ctx.save(); ctx.translate(-35, -60);
        ctx.rotate(0.3);
        ctx.fillStyle = armorBlack;
        ctx.fillRect(-10, 0, 20, 30);
        ctx.fillStyle = armorWhite;
        ctx.fillRect(-12, 15, 24, 25);
        ctx.restore();

        // -- Right Arm (Aiming) --
        ctx.save(); ctx.translate(35, -60);
        let armRot = -0.3;

        // --- SPECIAL: PROTOCOL OMEGA BEAM ---
        if (this.isAttacking && this.isSpecial) {
            // Animation: Point forward to guide beam
            armRot = -1.5;
            ctx.rotate(armRot);

            // Arm
            ctx.fillStyle = armorBlack;
            ctx.fillRect(-10, 0, 20, 30);
            ctx.fillStyle = armorWhite;
            ctx.fillRect(-12, 15, 24, 25);

            // VFX: THE BEAM (Drawn relative to chest, so we exit arm context)
            ctx.restore(); // Exit Right Arm

            // BEAM LOGIC
            if (this.attackFrame > 10) {
                ctx.save();
                ctx.translate(0, -50); // Move to Core Position

                // Targeting Line (Early frames)
                if (this.attackFrame < 15) {
                    ctx.strokeStyle = alertRed;
                    ctx.lineWidth = 2;
                    ctx.setLineDash([5, 5]);
                    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(800, 0); ctx.stroke();
                }
                // FIRE MAIN CANNON
                else {
                    // Screen shake handled by Torso vibration earlier

                    // The Beam Gradient
                    const beamGrad = ctx.createLinearGradient(0, -30, 0, 30);
                    beamGrad.addColorStop(0, 'rgba(0, 191, 255, 0)');
                    beamGrad.addColorStop(0.2, 'rgba(0, 191, 255, 0.8)'); // Blue Edge
                    beamGrad.addColorStop(0.5, '#fff');                   // White Core
                    beamGrad.addColorStop(0.8, 'rgba(0, 191, 255, 0.8)');
                    beamGrad.addColorStop(1, 'rgba(0, 191, 255, 0)');

                    ctx.fillStyle = beamGrad;

                    // Beam Shape (Pulsating width)
                    const beamWidth = 40 + Math.random() * 20;
                    ctx.fillRect(10, -beamWidth / 2, 1000, beamWidth);

                    // Lightning Arcs around beam
                    ctx.strokeStyle = '#fff';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(10, 0);
                    for (let i = 0; i < 10; i++) {
                        ctx.lineTo(50 + i * 100, (Math.random() - 0.5) * 60);
                    }
                    ctx.stroke();

                    // Muzzle Flare at Chest
                    ctx.shadowBlur = 40; ctx.shadowColor = energyBlue;
                    ctx.fillStyle = '#fff';
                    ctx.beginPath(); ctx.arc(0, 0, 30 + Math.random() * 10, 0, Math.PI * 2); ctx.fill();
                    ctx.shadowBlur = 0;
                }

                ctx.restore();
                return; // Skip drawing normal arm logic
            }

            // If we are here, we are charging up (frames 0-10)
            // Draw sparks gathering at chest
            if (this.attackFrame <= 10) {
                ctx.restore(); // Ensure we are back to Torso
                ctx.fillStyle = energyBlue;
                for (let i = 0; i < 5; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const dist = 30 - this.attackFrame * 2; // Shrinking radius
                    ctx.beginPath();
                    ctx.arc(Math.cos(angle) * dist, -50 + Math.sin(angle) * dist, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                return;
            }
        }

        // --- NORMAL: PULSE PISTON (Retained Robotic Punch) ---
        else if (this.isAttacking) {
            let pistonOffset = (this.attackFrame < 4) ? -10 : 15;
            armRot = (this.attackFrame < 4) ? 0.5 : -1.5;

            ctx.rotate(armRot);

            // Arm
            ctx.fillStyle = armorBlack;
            ctx.fillRect(-10, 0, 20, 30);

            // Gauntlet Piston
            ctx.translate(0, pistonOffset);
            ctx.fillStyle = armorWhite;
            ctx.fillRect(-12, 15, 24, 25);
            if (pistonOffset > 0) {
                ctx.fillStyle = '#555'; ctx.fillRect(-8, 5, 16, 10); // Rod
            }

            // MUZZLE FLASH
            if (this.attackFrame >= 4 && this.attackFrame <= 8) {
                ctx.translate(0, 40);
                ctx.shadowBlur = 30; ctx.shadowColor = energyBlue;

                // Blast Cone
                ctx.fillStyle = 'rgba(200, 255, 255, 0.9)';
                ctx.beginPath();
                ctx.moveTo(-15, 0); ctx.lineTo(-40, 80); ctx.lineTo(40, 80); ctx.lineTo(15, 0);
                ctx.fill();

                ctx.shadowBlur = 0;
            }
        }
        // --- IDLE ---
        else {
            ctx.rotate(armRot);
            ctx.fillStyle = armorBlack;
            ctx.fillRect(-10, 0, 20, 30);
            ctx.fillStyle = armorWhite;
            ctx.fillRect(-12, 15, 24, 25);
        }

        ctx.restore();
    }

    drawVeyron(ctx, walk, breathe) {
        // VEYRON SHADOWSTRING: Muscular Cyber Archer (REMASTERED)

        // Colors
        const suitGrey = '#1a1a1a';   // Tight tactical bodysuit
        const armorPurple = '#7b1fa2'; // Deep Violet Plating
        const neonPurple = '#e0b0ff';  // Energy Glow
        const skinColor = '#ffdbac';   // Muscular skin tone
        const hairColor = '#f0e68c';   // Blond

        // 1. LEGS (Visible, Muscular, & Planted)
        // We draw these relative to the ground (y=0) so they are always visible

        // Left Leg (Thick Quads)
        ctx.fillStyle = suitGrey;
        ctx.beginPath();
        ctx.moveTo(-10, -70); // Crotch
        ctx.lineTo(-30 - walk, -5); // Foot
        ctx.lineTo(-10, -5);
        ctx.lineTo(0, -70);
        ctx.fill();

        // Armor Plating (Shin/Knee)
        ctx.fillStyle = armorPurple;
        ctx.fillRect(-30 - walk, -40, 16, 25);
        // Neon Stripe
        ctx.strokeStyle = neonPurple; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-22 - walk, -40); ctx.lineTo(-22 - walk, -15); ctx.stroke();

        // Right Leg
        ctx.fillStyle = suitGrey;
        ctx.beginPath();
        ctx.moveTo(10, -70);
        ctx.lineTo(30 + walk, -5);
        ctx.lineTo(10, -5);
        ctx.lineTo(0, -70);
        ctx.fill();

        // Armor Plating
        ctx.fillStyle = armorPurple;
        ctx.fillRect(14 + walk, -40, 16, 25);
        ctx.strokeStyle = neonPurple;
        ctx.beginPath(); ctx.moveTo(22 + walk, -40); ctx.lineTo(22 + walk, -15); ctx.stroke();

        // 2. TORSO (Broad & Muscular)
        ctx.translate(0, -90 + breathe);

        // V-Taper Bodysuit (Wide Shoulders, Narrow Waist)
        ctx.fillStyle = suitGrey;
        ctx.beginPath();
        ctx.moveTo(-35, -75); ctx.lineTo(35, -75); // Broad Shoulders
        ctx.lineTo(20, 10); ctx.lineTo(-20, 10);   // Waist
        ctx.fill();

        // Muscle Definition (Pecs & Abs visible through suit)
        ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 2;
        // Pecs
        ctx.beginPath(); ctx.moveTo(-35, -55); ctx.quadraticCurveTo(0, -40, 35, -55); ctx.stroke();
        // Abs
        ctx.beginPath(); ctx.moveTo(-10, -30); ctx.lineTo(10, -30); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-8, -15); ctx.lineTo(8, -15); ctx.stroke();
        // Center Line
        ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(0, 0); ctx.stroke();

        // Cyber Armor (Upper Chest Plate)
        ctx.fillStyle = armorPurple;
        ctx.beginPath(); ctx.moveTo(-25, -75); ctx.lineTo(25, -75); ctx.lineTo(0, -40); ctx.fill();

        // Glowing Core
        ctx.shadowBlur = 10; ctx.shadowColor = neonPurple;
        ctx.fillStyle = neonPurple;
        ctx.beginPath(); ctx.arc(0, -60, 5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // Tactical Scarf (Flowing back, not blocking chest)
        ctx.fillStyle = '#111';
        ctx.beginPath(); ctx.moveTo(-20, -70); ctx.quadraticCurveTo(0, -55, 20, -70); ctx.lineTo(0, -50); ctx.fill();

        // 3. HEAD (Focused & Cool)
        ctx.translate(0, -70);

        // Head Shape
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, -5, 14, 18, 0, 0, Math.PI * 2); ctx.fill();

        // Hair (Sleek Blond Ponytail)
        ctx.fillStyle = hairColor;
        ctx.beginPath(); ctx.arc(0, -12, 14, Math.PI, 0); ctx.fill(); // Top
        // Ponytail flowing
        ctx.save();
        ctx.rotate(Math.sin(this.tick * 0.2) * 0.1);
        ctx.beginPath(); ctx.moveTo(10, -10); ctx.quadraticCurveTo(25, 10, 30, 30); ctx.lineTo(15, 30); ctx.fill();
        ctx.restore();

        // Cyber Mask (Lower Face)
        ctx.fillStyle = '#222';
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(8, 12); ctx.lineTo(-8, 12); ctx.fill();
        // Neon Breathing Vents
        ctx.fillStyle = neonPurple;
        ctx.fillRect(-5, 4, 2, 6); ctx.fillRect(3, 4, 2, 6);

        // Eyes (Glowing Optics)
        ctx.shadowBlur = 10; ctx.shadowColor = neonPurple;
        ctx.fillStyle = '#fff';
        ctx.fillRect(-9, -6, 6, 3); ctx.fillRect(3, -6, 6, 3);
        ctx.shadowBlur = 0;

        // 4. ARMS & WEAPON (Muscular Arms)
        ctx.translate(0, 70);

        // -- Left Arm (Holding Bow) --
        ctx.save(); ctx.translate(-30, -65);
        // Aim logic
        let aimRot = 0.3;
        if (this.isAttacking) aimRot = 0; // Level shot
        ctx.rotate(aimRot);

        // Shoulder Deltoid
        ctx.fillStyle = suitGrey;
        ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();

        // Muscular Arm
        ctx.fillStyle = suitGrey;
        ctx.fillRect(-8, 0, 16, 30); // Bicep

        // Gauntlet
        ctx.translate(0, 30);
        ctx.fillStyle = armorPurple;
        ctx.fillRect(-10, 0, 20, 15);

        // --- THE BOW ---
        ctx.rotate(Math.PI / 2); // Vertical
        ctx.translate(0, -5);

        // Bow Handle
        ctx.fillStyle = '#111'; ctx.fillRect(-5, -15, 10, 30);

        // Energy Limbs
        ctx.strokeStyle = '#444'; ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(0, -15); ctx.quadraticCurveTo(-30, -50, 0, -90); // Top
        ctx.moveTo(0, 15); ctx.quadraticCurveTo(-30, 50, 0, 90);  // Bottom
        ctx.stroke();

        // Neon Edges
        ctx.strokeStyle = neonPurple; ctx.lineWidth = 2;
        ctx.shadowBlur = 10; ctx.shadowColor = neonPurple;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // String
        let draw = 0;
        if (this.isAttacking && this.attackFrame < 10) draw = this.attackFrame * 4;

        ctx.strokeStyle = neonPurple; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -90); ctx.lineTo(draw, 0); ctx.lineTo(0, 90);
        ctx.stroke();

        ctx.restore();

        // -- Right Arm (Drawing Arrow) --
        ctx.save(); ctx.translate(30, -65);

        // Arm Animation
        let pullX = 0;
        if (this.isAttacking && this.attackFrame < 10) pullX = 15 + (this.attackFrame * 2.5);

        ctx.rotate(-0.3); // Angled slightly inward

        // Shoulder
        ctx.fillStyle = suitGrey;
        ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();

        // Arm pulling back
        ctx.strokeStyle = suitGrey; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(pullX, 35); ctx.stroke();

        // Hand
        ctx.translate(pullX, 35);
        ctx.fillStyle = armorPurple;
        ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();

        ctx.restore();

        // --- PROJECTILES ---
        if (this.isAttacking && this.attackFrame >= 10) {
            ctx.save();
            ctx.translate(-20, -30); // Origin point

            // SPECIAL: VOID PIERCE
            if (this.isSpecial) {
                // Big Beam Arrow
                ctx.shadowBlur = 20; ctx.shadowColor = neonPurple;
                const grad = ctx.createLinearGradient(0, 0, 800, 0);
                grad.addColorStop(0, '#fff');
                grad.addColorStop(0.3, '#9400d3');
                grad.addColorStop(1, 'rgba(0,0,0,0)');

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(0, -15); ctx.lineTo(1000, 0); ctx.lineTo(0, 15);
                ctx.fill();
                ctx.shadowBlur = 0;
            }
            // NORMAL: PULSE ARROW
            else {
                const speed = 45;
                const tx = (this.attackFrame - 10) * speed;
                ctx.translate(tx, 0);

                ctx.fillStyle = '#fff';
                ctx.shadowBlur = 10; ctx.shadowColor = neonPurple;
                ctx.beginPath();
                ctx.moveTo(0, -4); ctx.lineTo(50, 0); ctx.lineTo(0, 4);
                ctx.fill();
                ctx.shadowBlur = 0;
            }
            ctx.restore();
        }
    }

    drawNyra(ctx, walk, breathe) {
        // NYRA SHADOWSTRING: Detailed Face & Vertical Bow

        // Colors
        const skinColor = '#ffe0bd';
        const hairColor = '#800000'; // Deep Maroon
        const outfitPurple = '#4b0082'; // Indigo Corset
        const outfitBlack = '#1a1a1a';
        const magicGlow = '#bf00ff';
        const accentGold = '#ffd700';

        // --- 1. LEGS (Thigh Highs & Confident Stance) ---
        const hipSway = Math.sin(this.tick * 0.1) * 2;
        ctx.translate(0, hipSway);

        // Left Leg (Back)
        ctx.fillStyle = outfitBlack;
        ctx.beginPath(); ctx.moveTo(-8, -60); ctx.lineTo(-20 - walk, -5); ctx.lineTo(-5, -5); ctx.lineTo(0, -60); ctx.fill();
        // Skin Gap
        ctx.fillStyle = skinColor; ctx.fillRect(-8, -60, 10, 15);

        // Right Leg (Front)
        ctx.fillStyle = outfitBlack;
        ctx.beginPath(); ctx.moveTo(8, -60); ctx.lineTo(25 + walk, -5); ctx.lineTo(10, -5); ctx.lineTo(2, -60); ctx.fill();
        // Skin Gap
        ctx.fillStyle = skinColor; ctx.fillRect(4, -60, 10, 15);

        // Gold Cuffs
        ctx.fillStyle = accentGold;
        ctx.fillRect(-21 - walk, -45, 16, 4);
        ctx.fillRect(11 + walk, -45, 16, 4);

        // --- 2. TORSO (Corset) ---
        ctx.translate(0, -90 + breathe);

        // Corset Body
        ctx.fillStyle = outfitPurple;
        ctx.beginPath();
        ctx.moveTo(-16, -10); ctx.lineTo(16, -10); // Waist
        ctx.lineTo(18, -50); ctx.lineTo(-18, -50); // Bust line
        ctx.fill();

        // Exposed Chest/Neck
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.moveTo(-18, -50); ctx.lineTo(-15, -70); ctx.lineTo(15, -70); ctx.lineTo(18, -50); ctx.fill();

        // Cleavage Shadow (Subtle)
        ctx.fillStyle = 'rgba(0,0,0,0.1)';
        ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, -40); ctx.lineTo(1, -40); ctx.lineTo(1, -50); ctx.fill();

        // Gold Choker
        ctx.fillStyle = accentGold; ctx.fillRect(-6, -62, 12, 3);

        // --- 3. HEAD (Face & Features) ---
        ctx.translate(0, -70);

        // Face Shape
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, -2, 14, 17, 0, 0, Math.PI * 2); ctx.fill();

        // -- FACIAL FEATURES --
        // Eyes (Sharp Teal)
        ctx.fillStyle = '#00ced1';
        ctx.beginPath(); ctx.ellipse(-6, -4, 3.5, 2.5, 0, 0, Math.PI * 2); ctx.fill(); // L
        ctx.beginPath(); ctx.ellipse(6, -4, 3.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();  // R

        // Eyelashes/Liner
        ctx.strokeStyle = '#111'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, -5); ctx.lineTo(-3, -3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, -5); ctx.lineTo(3, -3); ctx.stroke();

        // Nose (Small & Cute)
        ctx.fillStyle = '#d2b48c'; // Slightly darker skin tone
        ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(-2, 4); ctx.lineTo(2, 4); ctx.fill();

        // Lips (Red & Defined)
        ctx.strokeStyle = '#c71585'; // Medium Violet Red
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-4, 9); ctx.quadraticCurveTo(0, 11, 4, 9); ctx.stroke();
        // Lower lip fill
        ctx.fillStyle = 'rgba(199, 21, 133, 0.5)';
        ctx.beginPath(); ctx.arc(0, 9, 2, 0, Math.PI); ctx.fill();

        // Hair (Ponytail - Pulled back to show face)
        ctx.fillStyle = hairColor;
        ctx.beginPath(); ctx.arc(0, -14, 13, Math.PI, 0); ctx.fill(); // Top
        // Side strands (Framing face but not covering)
        ctx.beginPath(); ctx.moveTo(-14, -10); ctx.quadraticCurveTo(-16, 0, -12, 10); ctx.lineTo(-10, 10); ctx.lineTo(-10, -10); ctx.fill();
        ctx.beginPath(); ctx.moveTo(14, -10); ctx.quadraticCurveTo(16, 0, 12, 10); ctx.lineTo(10, 10); ctx.lineTo(10, -10); ctx.fill();

        // Flowing Ponytail
        ctx.save();
        ctx.translate(0, -18);
        ctx.rotate(Math.sin(this.tick * 0.15) * 0.2);
        ctx.beginPath();
        ctx.moveTo(-5, 0); ctx.quadraticCurveTo(-30, 40, -10, 80); ctx.lineTo(10, 80); ctx.quadraticCurveTo(30, 40, 5, 0);
        ctx.fill();
        ctx.restore();


        // --- 4. ARMS & WEAPON ---
        ctx.translate(0, 70);

        // -- Left Arm (Holding Bow VERTICALLY) --
        ctx.save(); ctx.translate(-22, -60);

        // Keep arm mostly straight to hold the heavy bow
        let lArmRot = 0.2;
        if (this.isAttacking) lArmRot = 0;
        ctx.rotate(lArmRot);

        // Arm
        ctx.fillStyle = skinColor; ctx.fillRect(-5, 0, 10, 30);
        // Glove
        ctx.fillStyle = outfitBlack; ctx.fillRect(-6, 15, 12, 20);

        // THE VERTICAL BOW
        // We translate to the hand, then rotate -90 degrees (relative to arm) to make it vertical
        ctx.translate(0, 30);
        // Arm is pointing down (0 deg is down in canvas usually, or rotated). 
        // If we don't rotate, the bow draws horizontally across the hand.
        // We want it vertical.
        ctx.rotate(Math.PI / 2);

        // Handle
        ctx.fillStyle = '#222'; ctx.fillRect(-4, -15, 8, 30);

        // Limbs (Drawn Up and Down relative to handle)
        ctx.strokeStyle = '#444'; ctx.lineWidth = 4;
        ctx.beginPath();
        // Upper Limb
        ctx.moveTo(0, -15); ctx.quadraticCurveTo(-30, -60, 0, -110);
        // Lower Limb
        ctx.moveTo(0, 15); ctx.quadraticCurveTo(-30, 60, 0, 110);
        ctx.stroke();

        // Magic Glow
        ctx.strokeStyle = magicGlow; ctx.lineWidth = 2;
        ctx.shadowBlur = 10; ctx.shadowColor = magicGlow;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // String (Vertical)
        ctx.strokeStyle = magicGlow; ctx.lineWidth = 1;
        let draw = 0;
        // Since we are rotated, 'x' is the pull direction
        if (this.isAttacking && this.attackFrame < 10) draw = this.attackFrame * 4;
        ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(draw, 0); ctx.lineTo(0, 110); ctx.stroke();

        ctx.restore();


        // -- Right Arm (Action) --
        ctx.save(); ctx.translate(22, -60);

        let rArmRot = -0.2;

        // SPECIAL: PHANTOM RAIN
        if (this.isAttacking && this.isSpecial) {
            rArmRot = -Math.PI; // Raise hand
            ctx.rotate(rArmRot);
            ctx.fillStyle = skinColor; ctx.fillRect(-5, 0, 10, 30);
            ctx.fillStyle = outfitBlack; ctx.fillRect(-6, 15, 12, 20);

            // Orb
            ctx.translate(0, 35);
            ctx.shadowBlur = 20; ctx.shadowColor = magicGlow;
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;

            // RAIN EFFECT
            ctx.restore();
            ctx.save();
            ctx.translate(0, -400);
            const rainFrame = this.attackFrame - 10;
            if (rainFrame > 0) {
                ctx.shadowBlur = 10; ctx.shadowColor = magicGlow;
                ctx.fillStyle = 'rgba(191, 0, 255, 0.8)';
                for (let i = -2; i <= 2; i++) {
                    const xOff = i * 100;
                    const yOff = (i % 2) * 60;
                    const yPos = rainFrame * 40 - yOff;
                    if (yPos > 0 && yPos < 500) {
                        ctx.beginPath(); ctx.moveTo(xOff, yPos); ctx.lineTo(xOff - 5, yPos - 60); ctx.lineTo(xOff + 5, yPos - 60); ctx.fill();
                    }
                }
                ctx.shadowBlur = 0;
            }
            ctx.restore();
            return;
        }

        // NORMAL: CHAKRAM SPIN
        else if (this.isAttacking) {
            rArmRot = (this.attackFrame < 5) ? -Math.PI / 2 : -0.5;
            ctx.rotate(rArmRot);

            ctx.fillStyle = skinColor; ctx.fillRect(-5, 0, 10, 30);
            ctx.fillStyle = outfitBlack; ctx.fillRect(-6, 15, 12, 20);

            // PROJECTILE
            if (this.attackFrame >= 5) {
                ctx.restore(); ctx.save();
                const speed = 35;
                const dist = (this.attackFrame - 5) * speed;
                ctx.translate(dist, 0);
                ctx.rotate(this.attackFrame * 0.8);

                ctx.shadowBlur = 15; ctx.shadowColor = magicGlow;
                ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2); ctx.stroke();
                ctx.fillStyle = magicGlow;
                for (let k = 0; k < 4; k++) {
                    ctx.rotate(Math.PI / 2);
                    ctx.beginPath(); ctx.moveTo(25, 0); ctx.lineTo(40, 10); ctx.lineTo(25, 5); ctx.fill();
                }
                ctx.shadowBlur = 0;
                ctx.restore();
                return;
            }
        }
        else {
            ctx.rotate(rArmRot);
            ctx.fillStyle = skinColor; ctx.fillRect(-5, 0, 10, 30);
            ctx.fillStyle = outfitBlack; ctx.fillRect(-6, 15, 12, 20);
        }

        ctx.restore();
    }

    drawRaze(ctx, walk, breathe) {
        // RAZE VIPER: Waist Fixed & Long Range Precision

        // Colors
        const skinColor = '#d2b48c';
        const gearBlack = '#1a1a1a';
        const pantsCamo = '#2f4f4f';
        const neonGreen = '#39ff14';
        const gunMetal = '#505050';

        // --- 1. LEGS (Extended to meet waist) ---
        let stance = 0;
        if (this.isAttacking) stance = 6;

        // Left Leg
        ctx.fillStyle = pantsCamo;
        ctx.beginPath();
        ctx.moveTo(-12, -90); // Extended up to -90 (was -60)
        ctx.lineTo(-28 - walk - stance, -5);
        ctx.lineTo(-10, -5);
        ctx.lineTo(0, -80);   // Inner thigh
        ctx.fill();
        ctx.fillStyle = '#000'; ctx.fillRect(-30 - walk - stance, -5, 22, 8); // Boot

        // Right Leg
        ctx.fillStyle = pantsCamo;
        ctx.beginPath();
        ctx.moveTo(12, -90);  // Extended up to -90
        ctx.lineTo(28 + walk + stance, -5);
        ctx.lineTo(10, -5);
        ctx.lineTo(0, -80);
        ctx.fill();
        ctx.fillStyle = '#000'; ctx.fillRect(10 + walk + stance, -5, 22, 8); // Boot

        // Knee Pads
        ctx.fillStyle = '#111';
        ctx.fillRect(14 + walk + stance, -35, 12, 14);
        ctx.fillRect(-26 - walk - stance, -35, 12, 14);

        // --- WAIST / BELT (Connecting Piece) ---
        // Drawn at -90 relative to feet to bridge the gap
        ctx.fillStyle = gearBlack;
        ctx.fillRect(-18, -95, 36, 15); // The main belt

        // Belt Buckle (Neon)
        ctx.fillStyle = '#555';
        ctx.fillRect(-5, -95, 10, 15);
        ctx.fillStyle = neonGreen;
        ctx.fillRect(-2, -90, 4, 4);

        // --- 2. TORSO ---
        let lean = (this.isAttacking) ? 10 : 0;
        ctx.translate(lean, -90 + breathe);

        // Body Armor
        ctx.fillStyle = '#333';
        ctx.beginPath(); ctx.moveTo(-22, -70); ctx.lineTo(22, -70); ctx.lineTo(16, 5); ctx.lineTo(-16, 5); ctx.fill();

        // Tactical Plates
        ctx.fillStyle = gearBlack;
        ctx.fillRect(-24, -65, 22, 35); // L
        ctx.fillRect(2, -65, 22, 35);   // R

        // Heartbeat Monitor
        ctx.fillStyle = neonGreen; ctx.fillRect(-15, -45, 8, 5);
        if (Math.floor(Date.now() / 200) % 2 === 0) {
            ctx.fillStyle = '#fff'; ctx.fillRect(-13, -43, 2, 2);
        }

        // --- 3. HEAD ---
        ctx.translate(0, -70);
        if (this.isAttacking) { ctx.translate(5, 5); ctx.rotate(0.15); }

        // Head Base
        ctx.fillStyle = skinColor;
        ctx.beginPath(); ctx.ellipse(0, -2, 13, 16, 0, 0, Math.PI * 2); ctx.fill();

        // Bandana
        ctx.fillStyle = gearBlack;
        ctx.beginPath(); ctx.arc(0, -10, 14, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-12, -10); ctx.lineTo(-25, 5); ctx.lineTo(-25, -10); ctx.fill();

        // Mask
        ctx.fillStyle = '#222';
        ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, 5, 13, 0); ctx.lineTo(8, 14); ctx.lineTo(-8, 14); ctx.fill();
        ctx.fillStyle = neonGreen; ctx.fillRect(-4, 6, 8, 2);

        // Eyes
        ctx.fillStyle = '#fff'; ctx.fillRect(2, -4, 5, 2);
        ctx.fillStyle = neonGreen; ctx.beginPath(); ctx.arc(-5, -3, 3, 0, Math.PI * 2); ctx.fill();

        // --- 4. ARMS & WEAPON ---
        ctx.translate(0, 70);

        // -- Right Arm (Trigger) --
        ctx.save(); ctx.translate(25, -60);
        let rArmAngle = 0.5;
        if (this.isAttacking && this.isSpecial) rArmAngle = (this.attackFrame < 10) ? -2.5 : 0.5;
        else if (this.isAttacking) { rArmAngle = -1.5; if (this.attackFrame % 4 === 0) ctx.translate(-3, 0); }

        ctx.rotate(rArmAngle);
        ctx.fillStyle = gearBlack; ctx.fillRect(-6, -6, 14, 16);
        ctx.fillStyle = '#333'; ctx.fillRect(-5, 0, 10, 25);
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 25, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // -- Left Arm (Holding Gun) --
        ctx.save(); ctx.translate(-25, -60);
        let lArmAngle = 0.5;
        if (this.isAttacking && !this.isSpecial) { lArmAngle = -1.3; if (this.attackFrame % 4 === 0) ctx.translate(-3, 0); }

        ctx.rotate(lArmAngle);
        ctx.fillStyle = gearBlack; ctx.fillRect(-6, -6, 14, 16);
        ctx.fillStyle = '#333'; ctx.fillRect(-5, 0, 10, 25);

        // THE RIFLE
        if (this.isAttacking && !this.isSpecial) {
            ctx.translate(0, 25);
            ctx.rotate(-Math.PI / 2 - 0.2); // Horizontal

            // Gun Body
            ctx.fillStyle = gunMetal; ctx.fillRect(-15, -10, 50, 12);
            ctx.fillStyle = '#111'; ctx.fillRect(-35, -8, 20, 10);
            ctx.fillStyle = '#222'; ctx.fillRect(-5, 2, 10, 15);
            ctx.fillStyle = '#333'; ctx.fillRect(35, -8, 10, 8);
            ctx.fillStyle = neonGreen; ctx.fillRect(0, -10, 25, 2);
        } else {
            ctx.translate(0, 25);
            ctx.rotate(-Math.PI / 2 + 0.6);
            ctx.fillStyle = gunMetal; ctx.fillRect(-15, -10, 50, 12);
            ctx.fillStyle = '#111'; ctx.fillRect(-35, -8, 20, 10);
        }
        ctx.restore();

        // --- 5. VFX ---

        // SPECIAL: PLASMA GRENADE
        if (this.isAttacking && this.isSpecial) {
            ctx.save();
            const t = this.attackFrame - 10;
            if (t >= 0 && t < 25) {
                const gx = t * 15;
                const gy = -60 + (t * t * 0.8);
                ctx.translate(gx, gy); ctx.rotate(t * 0.5);
                ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = neonGreen; ctx.fillRect(-2, -2, 4, 4);
                ctx.strokeStyle = neonGreen; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-30, 0); ctx.stroke();
            } else if (t >= 25) {
                ctx.translate(375, 100);
                ctx.save(); ctx.scale(1, 0.3);
                ctx.strokeStyle = neonGreen; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, (t - 25) * 15, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
                ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -20, 40, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = neonGreen; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc((Math.random() - 0.5) * 50, -20 - Math.random() * 80, 10, 0, Math.PI * 2); ctx.fill(); }
            }
            ctx.restore();
        }

        // NORMAL: INFINITE TRACER (Visual Only)
        else if (this.isAttacking) {
            ctx.save();
            ctx.translate(50, -65);
            // Muzzle Flash
            if (this.attackFrame % 4 < 2) {
                ctx.shadowBlur = 15; ctx.shadowColor = '#ffff00'; ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
            }
            // Infinite Line
            ctx.strokeStyle = 'rgba(200, 255, 100, 0.8)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(1200, 0); ctx.stroke();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(1200, 0); ctx.stroke();
            ctx.restore();
        }
    }

    drawAstra(ctx, walk, breathe) {
        // ASTRA VOIDBLADE: The Femme Fatale (FIXED & STABLE)

        // --- COLORS & MATERIALS ---
        const suitBlack = '#080808';
        const suitHighlight = 'rgba(255, 255, 255, 0.3)';
        const energyCyan = '#00ffff';
        const skinColor = '#ffe0bd';
        const hairColor = '#f0f0f0';

        // --- ANIMATION TIMING ---
        const idleSpeed = this.tick * 0.08;
        const hipSway = Math.sin(idleSpeed) * 3;
        const chestHeave = Math.sin(idleSpeed) * 2;
        const hairLag = Math.sin(idleSpeed - 1) * 2;

        // --- SPECIAL: PHANTOM OVERDRIVE (Ghost Effect) ---
        if (this.isAttacking && this.isSpecial && this.attackFrame > 20 && this.attackFrame < 35) {
            ctx.save();
            ctx.globalAlpha = 0.4; // Ghost transparency
            ctx.translate(-40, 0); // Afterimage offset
            this.drawAstraBody(ctx, walk, chestHeave, hipSway, hairLag, suitBlack, suitHighlight, energyCyan, skinColor, hairColor, true);
            ctx.restore();
        }

        // Draw Real Body
        this.drawAstraBody(ctx, walk, chestHeave, hipSway, hairLag, suitBlack, suitHighlight, energyCyan, skinColor, hairColor, false);
    }

    // Helper to draw the full character
    drawAstraBody(ctx, walk, breathe, sway, hairMove, suitColor, gloss, glow, skin, hair, isGhost) {

        // 1. LEGS (Curvaceous & Glossy)
        ctx.save();
        ctx.translate(sway, 0);

        // -- Left Leg --
        ctx.fillStyle = suitColor;
        ctx.beginPath();
        ctx.moveTo(-5, -65);
        ctx.bezierCurveTo(-28, -55, -28 - walk, -5, -20 - walk, -5);
        ctx.lineTo(-5, -5);
        ctx.lineTo(0, -65);
        ctx.fill();
        // Highlight
        ctx.strokeStyle = gloss; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-20 - walk, -50); ctx.lineTo(-20 - walk, -25); ctx.stroke();

        // -- Right Leg --
        ctx.fillStyle = suitColor;
        ctx.beginPath();
        ctx.moveTo(5, -65);
        ctx.bezierCurveTo(32, -55, 28 + walk, -5, 22 + walk, -5);
        ctx.lineTo(10, -5);
        ctx.lineTo(0, -65);
        ctx.fill();
        // Highlight
        ctx.strokeStyle = gloss;
        ctx.beginPath(); ctx.moveTo(25 + walk, -50); ctx.lineTo(24 + walk, -20); ctx.stroke();

        // Boots/Details
        ctx.fillStyle = '#151515';
        ctx.fillRect(-24 - walk, -45, 14, 3);
        ctx.fillRect(14 + walk, -45, 14, 3);
        ctx.fillStyle = '#000';
        ctx.fillRect(-22 - walk, -5, 18, 8);
        ctx.fillRect(12 + walk, -5, 18, 8);
        ctx.restore();


        // 2. TORSO (Hourglass)
        ctx.translate(0, -95 + breathe);
        ctx.translate(sway * 0.5, 0);

        // -- BACK HAIR --
        ctx.save();
        ctx.translate(0, -50);
        ctx.rotate(hairMove * 0.05);
        ctx.fillStyle = hair;
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.bezierCurveTo(-40, 50, -20, 100, 5, 110);
        ctx.bezierCurveTo(30, 100, 40, 50, 10, 0);
        ctx.fill();
        ctx.restore();

        // -- BODY --
        ctx.fillStyle = suitColor;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.bezierCurveTo(-24, 15, -22, 35, -5, 35);
        ctx.lineTo(5, 35);
        ctx.bezierCurveTo(22, 35, 24, 15, 12, 0);
        ctx.lineTo(18, -40);
        ctx.lineTo(-18, -40);
        ctx.lineTo(-12, 0);
        ctx.fill();

        // Highlights
        ctx.strokeStyle = gloss; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(-7, -25, 6, Math.PI, 0); ctx.stroke();
        ctx.beginPath(); ctx.arc(7, -25, 6, Math.PI, 0); ctx.stroke();

        // Neon Lines
        ctx.strokeStyle = glow; ctx.lineWidth = 1;
        if (!isGhost) {
            ctx.shadowBlur = 5; ctx.shadowColor = glow;
            ctx.beginPath(); ctx.moveTo(-16, -40); ctx.lineTo(-10, -20); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(16, -40); ctx.lineTo(10, -20); ctx.stroke();
            ctx.shadowBlur = 0;
        }

        // 3. HEAD
        ctx.translate(0, -45);
        if (!this.isAttacking) ctx.rotate(0.05 + (sway * 0.01));

        // Face
        ctx.fillStyle = skin;
        ctx.beginPath(); ctx.moveTo(-11, -15); ctx.lineTo(-10, 0); ctx.lineTo(0, 9); ctx.lineTo(10, 0); ctx.lineTo(11, -15); ctx.fill();

        // Features
        ctx.fillStyle = '#d8bfd8'; ctx.beginPath(); ctx.arc(0, 4, 2, 0, Math.PI); ctx.fill(); // Lips
        ctx.fillStyle = '#fff'; ctx.fillRect(-8, -4, 5, 2); ctx.fillRect(3, -4, 5, 2); // Eyes
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(-5.5, -3, 1.5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(5.5, -3, 1.5, 0, Math.PI * 2); ctx.fill(); // Iris

        // Visor (See-through)
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath(); ctx.moveTo(-12, -10); ctx.lineTo(12, -10); ctx.lineTo(6, -2); ctx.lineTo(-6, -2); ctx.fill();

        // Hair (Bangs)
        ctx.fillStyle = hair;
        ctx.beginPath(); ctx.moveTo(-12, -15); ctx.quadraticCurveTo(-14, -5, -9, 5); ctx.lineTo(-6, -5); ctx.fill();
        ctx.beginPath(); ctx.moveTo(12, -15); ctx.quadraticCurveTo(14, -5, 9, 5); ctx.lineTo(6, -5); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -15, 12, Math.PI, 0); ctx.fill();


        // 4. ARMS & WEAPONS
        ctx.translate(0, 45); // Back to shoulders

        // -- LEFT ARM (Relaxed) --
        ctx.save();
        ctx.translate(-20, -35);
        let lRot = 0.2 + (breathe * 0.05);
        if (this.isAttacking) lRot = -1.2;
        ctx.rotate(lRot);
        ctx.fillStyle = suitColor;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.lineTo(5, 30); ctx.fill();
        ctx.fillStyle = '#151515'; ctx.fillRect(-5, 20, 10, 10); // Glove

        // Sword L
        ctx.translate(0, 30); ctx.rotate(0.5);
        this.drawAstraSword(ctx, glow, isGhost);
        ctx.restore();


        // -- RIGHT ARM (Action) --
        ctx.save();
        ctx.translate(20, -35);
        let rRot = -0.2 - (breathe * 0.05);

        // ATTACK ANIMATION
        if (this.isAttacking) {
            if (this.isSpecial) {
                // Charge Pose
                rRot = -2.5;
                // X-SLASH (The part that crashed before is now fixed)
                if (this.attackFrame > 25) {
                    ctx.restore(); // 1. Restore Right Arm context FIRST

                    // 2. Create NEW context for the visual effect
                    ctx.save();
                    ctx.translate(0, 0); // Center of body
                    ctx.shadowBlur = 30; ctx.shadowColor = glow;
                    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.moveTo(-50, -80); ctx.lineTo(50, 20); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(50, -80); ctx.lineTo(-50, 20); ctx.stroke();
                    ctx.shadowBlur = 0;
                    ctx.restore(); // 3. Restore visual context

                    return; // 4. Return cleanly (Stack is balanced)
                }
            } else {
                // NORMAL ATTACK: Flying Slash
                rRot = -1.5 + (this.attackFrame * 0.2);
                if (this.attackFrame > 5) {
                    // Projectile Trail
                    ctx.save();
                    // Move slash forward based on frame to simulate range
                    ctx.translate(20 + (this.attackFrame * 15), 40);

                    ctx.shadowBlur = 15; ctx.shadowColor = glow;
                    ctx.fillStyle = 'rgba(0, 255, 255, 0.6)';
                    // Draw crescent
                    ctx.beginPath();
                    ctx.arc(0, 0, 60, -0.5, 0.5);
                    ctx.fill();

                    ctx.shadowBlur = 0;
                    ctx.restore();
                }
            }
        }

        ctx.rotate(rRot);
        // Arm
        ctx.fillStyle = suitColor;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.lineTo(5, 30); ctx.fill();
        ctx.fillStyle = '#151515'; ctx.fillRect(-5, 20, 10, 10);

        // Sword R
        ctx.translate(0, 30);
        if (!this.isAttacking) ctx.rotate(0.3);
        this.drawAstraSword(ctx, glow, isGhost);

        ctx.restore();
    }

    drawAstraSword(ctx, glow, isGhost) {
        ctx.fillStyle = '#333'; ctx.fillRect(-3, -5, 6, 12); // Hilt
        if (!isGhost) ctx.shadowBlur = 15; ctx.shadowColor = glow;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(-3, 60); ctx.lineTo(0, 75); ctx.lineTo(3, 60); ctx.fill(); // Blade
        ctx.strokeStyle = glow; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(-3, 60); ctx.lineTo(0, 75); ctx.lineTo(3, 60); ctx.stroke(); // Edge
        ctx.shadowBlur = 0;
    }

    drawShakti(ctx, walk, breathe) {
        // SHAKTIMAAN: Solar Mandala & Pulse Combo

        // --- COLORS ---
        const suitRed = '#8b0000';
        const goldAccent = '#ffd700';
        const skinColor = '#ffe0bd';
        const hairColor = '#1a1a1a';
        const solarGlow = '#ffcc00';

        // --- AURA & VEINS ---
        // Energy Veins appear during attacks
        const showVeins = this.isAttacking;

        // Aura intensity
        if (this.isAttacking && this.isSpecial) {
            ctx.shadowBlur = 25; ctx.shadowColor = solarGlow;
        } else if (this.isAttacking) {
            ctx.shadowBlur = 10; ctx.shadowColor = 'orange';
        } else {
            ctx.shadowBlur = 0;
        }

        // --- 1. LEGS (Wider Combat Stance) ---
        let stance = 5;
        if (this.isAttacking) stance = 15; // Deep stance for combo

        ctx.translate(0, -90 + breathe);

        // Left Leg
        ctx.fillStyle = suitRed;
        ctx.beginPath(); ctx.moveTo(-10, -60); ctx.lineTo(-25 - walk - stance, 5); ctx.lineTo(-5, 5); ctx.lineTo(0, -60); ctx.fill();
        ctx.fillStyle = goldAccent; ctx.fillRect(-24 - walk - stance, -15, 18, 5);
        ctx.fillStyle = suitRed; // Boot
        ctx.beginPath(); ctx.moveTo(-24 - walk - stance, 0); ctx.lineTo(-28 - walk - stance, 5); ctx.lineTo(-6, 5); ctx.lineTo(-6, 0); ctx.fill();

        // Right Leg (Kicking Logic handled later, this is base)
        // If kicking (Frame 20-30 of normal), hide base leg
        if (!(this.isAttacking && !this.isSpecial && this.attackFrame > 18)) {
            ctx.fillStyle = suitRed;
            ctx.beginPath(); ctx.moveTo(10, -60); ctx.lineTo(25 + walk + stance, 5); ctx.lineTo(5, 5); ctx.lineTo(0, -60); ctx.fill();
            ctx.fillStyle = goldAccent; ctx.fillRect(6 + walk + stance, -15, 18, 5);
            ctx.fillStyle = suitRed; // Boot
            ctx.beginPath(); ctx.moveTo(6 + walk + stance, 0); ctx.lineTo(2 + walk + stance, 5); ctx.lineTo(24 + walk + stance, 5); ctx.lineTo(24 + walk + stance, 0); ctx.fill();
        }

        // --- 2. TORSO (Living Sun Emblem) ---
        // Golden Belt
        ctx.fillStyle = goldAccent;
        ctx.beginPath(); ctx.moveTo(-18, -60); ctx.lineTo(18, -60); ctx.lineTo(15, -50); ctx.lineTo(-15, -50); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -55, 5, 0, Math.PI * 2); ctx.fill(); // Buckle

        // Chest
        ctx.fillStyle = suitRed;
        ctx.beginPath(); ctx.moveTo(-24, -100); ctx.lineTo(24, -100); ctx.lineTo(18, -60); ctx.lineTo(-18, -60); ctx.fill();

        // Energy Veins (Chest)
        if (showVeins) {
            ctx.strokeStyle = goldAccent; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, -85); ctx.lineTo(-20, -95); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, -85); ctx.lineTo(20, -95); ctx.stroke();
        }

        // THE LIVING SUN EMBLEM
        // Detaches during Special
        let emblemX = 0;
        let emblemY = -85;
        let emblemScale = 1;

        if (this.isAttacking && this.isSpecial && this.attackFrame > 5) {
            emblemX = 40; // Moves forward
            emblemScale = 1 + (this.attackFrame * 0.05); // Grows into Mandala
        }

        ctx.save();
        ctx.translate(emblemX, emblemY);
        ctx.scale(emblemScale, emblemScale);

        // Rotation (Idle = Slow, Attack = Fast)
        let rotSpeed = (this.isAttacking) ? 0.5 : 0.05;
        ctx.rotate(this.tick * rotSpeed);

        // Sun Core
        ctx.fillStyle = goldAccent;
        ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();

        // Rays
        ctx.strokeStyle = solarGlow; ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            ctx.rotate(Math.PI / 4);
            ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, 14); ctx.stroke();
        }
        ctx.restore();


        // --- 3. HEAD ---
        ctx.translate(0, -100);

        // Head
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(0, -5, 14, 16, 0, 0, Math.PI * 2); ctx.fill();

        // Hair
        ctx.fillStyle = hairColor;
        ctx.beginPath(); ctx.arc(0, -10, 15, Math.PI, 0); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-15, -10); ctx.lineTo(15, -10); ctx.lineTo(15, 0); ctx.lineTo(0, -5); ctx.lineTo(-15, 0); ctx.fill();

        // Glowing Eyes (Divine)
        if (this.isAttacking) {
            ctx.fillStyle = '#fff';
            ctx.shadowBlur = 10; ctx.shadowColor = '#fff';
            ctx.fillRect(-6, -6, 4, 3); ctx.fillRect(2, -6, 4, 3);
            ctx.shadowBlur = 0;
        } else {
            ctx.fillStyle = '#000';
            ctx.fillRect(-6, -6, 4, 2); ctx.fillRect(2, -6, 4, 2);
        }


        // --- 4. ARMS & ATTACKS ---
        ctx.translate(0, 100); // Back to Chest/Shoulder level

        // ==========================================
        // SPECIAL: SURYA MANDALA AWAKENING
        // ==========================================
        if (this.isAttacking && this.isSpecial) {
            // Arms spread to summon Mandala
            [-1, 1].forEach(dir => {
                ctx.save(); ctx.translate(dir * 24, -90);
                ctx.rotate(dir * -0.5); // Open arms

                // Veins
                ctx.fillStyle = suitRed; ctx.fillRect(-5, 0, 10, 30);
                if (showVeins) {
                    ctx.strokeStyle = goldAccent; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.stroke();
                }
                ctx.fillStyle = goldAccent; ctx.fillRect(-5, 15, 10, 10);
                ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 35, 6, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            });

            // MANDALA VFX
            ctx.save();
            ctx.translate(50, -85); // Front of chest

            // Phase 2: Mandala Formation (Frame 10-30)
            if (this.attackFrame > 10) {
                let size = (this.attackFrame - 10) * 4;

                ctx.shadowBlur = 20; ctx.shadowColor = 'orange';
                ctx.strokeStyle = goldAccent; ctx.lineWidth = 2;

                // Rotating Geometric Circles
                ctx.save();
                ctx.rotate(this.attackFrame * 0.1);
                ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath(); ctx.rect(-size / 1.5, -size / 1.5, size * 1.3, size * 1.3); ctx.stroke();
                ctx.restore();

                ctx.save();
                ctx.rotate(-this.attackFrame * 0.1);
                ctx.beginPath(); ctx.arc(0, 0, size * 0.6, 0, Math.PI * 2); ctx.stroke();
                ctx.restore();
            }

            // Phase 3: Blast (Frame 30+)
            if (this.attackFrame > 30) {
                ctx.shadowBlur = 40; ctx.shadowColor = 'red';
                ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();

                // Beam
                const grad = ctx.createLinearGradient(0, 0, 600, 0);
                grad.addColorStop(0, '#fff');
                grad.addColorStop(0.2, goldAccent);
                grad.addColorStop(1, 'rgba(255,0,0,0)');
                ctx.fillStyle = grad;
                ctx.fillRect(0, -20, 800, 40);
            }
            ctx.restore();
            return;
        }

        // ==========================================
        // NORMAL: SURYA PULSE COMBO (3-Hit)
        // ==========================================
        else if (this.isAttacking) {

            // --- HIT 1: SOLAR JAB (Frame 0-8) ---
            if (this.attackFrame <= 8) {
                // Left Arm guard
                this.drawArm(ctx, -24, -90, 0.5, suitRed, goldAccent, skinColor, showVeins);

                // Right Arm JAB
                ctx.save(); ctx.translate(24, -90);
                ctx.rotate(-1.5); // Straight

                // Stretch
                let stretch = this.attackFrame * 5;
                ctx.fillStyle = suitRed; ctx.fillRect(-5, 0, 10, 30 + stretch);
                ctx.fillStyle = goldAccent; ctx.fillRect(-5, 15 + stretch, 10, 10);
                ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 35 + stretch, 7, 0, Math.PI * 2); ctx.fill();

                // Small Pulse
                if (this.attackFrame > 4) {
                    ctx.translate(0, 40 + stretch);
                    ctx.fillStyle = 'rgba(255, 215, 0, 0.8)';
                    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
                }
                ctx.restore();
            }

            // --- HIT 2: RADIANT ELBOW (Frame 9-18) ---
            else if (this.attackFrame <= 18) {
                // Left Arm guard
                this.drawArm(ctx, -24, -90, 0.5, suitRed, goldAccent, skinColor, showVeins);

                // Right Arm ELBOW
                ctx.save(); ctx.translate(24, -90);
                // Body Twist visual by moving shoulder forward
                ctx.translate(10, 0);
                ctx.rotate(-2.0); // Elbow up

                // Bent Arm shape
                ctx.fillStyle = suitRed;
                ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(15, 20); ctx.lineTo(0, 25); ctx.fill();
                // Gold Elbow Pad
                ctx.fillStyle = goldAccent;
                ctx.beginPath(); ctx.arc(10, 20, 10, 0, Math.PI * 2); ctx.fill();

                // Arc Pulse
                ctx.translate(10, 20);
                ctx.strokeStyle = 'orange'; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(0, 0, 30, -0.5, 1.5); ctx.stroke();
                ctx.restore();
            }

            // --- HIT 3: PULSE KICK (Frame 19+) ---
            else {
                // Arms Guarding
                this.drawArm(ctx, -24, -90, 0.5, suitRed, goldAccent, skinColor, showVeins);
                this.drawArm(ctx, 24, -90, -0.5, suitRed, goldAccent, skinColor, showVeins);

                // THE KICK LEG
                ctx.save(); ctx.translate(0, -90); // Hip level

                ctx.rotate(-1.5); // Leg straight out
                ctx.fillStyle = suitRed; ctx.fillRect(-10, 0, 20, 60); // Leg
                ctx.fillStyle = goldAccent; ctx.fillRect(-8, 40, 16, 5); // Band
                ctx.fillStyle = suitRed; ctx.fillRect(-10, 60, 24, 10); // Boot

                // Ground Wave Projectile
                ctx.restore();
                ctx.save();
                let dist = (this.attackFrame - 19) * 20;
                ctx.translate(40 + dist, 0); // Ground level

                ctx.shadowBlur = 10; ctx.shadowColor = solarGlow;
                ctx.fillStyle = goldAccent;
                // Crescent Wave
                ctx.beginPath(); ctx.arc(0, 0, 30, -0.5, 0.5); ctx.lineTo(0, 0); ctx.fill();
                ctx.shadowBlur = 0;
                ctx.restore();
            }
            return;
        }

        // IDLE ARMS
        this.drawArm(ctx, -24, -90, 0.2, suitRed, goldAccent, skinColor, false);
        // Right Hand Energy Ready (Half open)
        ctx.save(); ctx.translate(24, -90); ctx.rotate(-0.2);
        ctx.fillStyle = suitRed; ctx.fillRect(-5, 0, 10, 30);
        ctx.fillStyle = goldAccent; ctx.fillRect(-5, 15, 10, 10);
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 35, 6, 0, Math.PI * 2); ctx.fill();
        // Hand Glow
        ctx.shadowBlur = 5; ctx.shadowColor = 'orange';
        ctx.fillStyle = 'rgba(255, 255, 0, 0.3)';
        ctx.beginPath(); ctx.arc(0, 35, 10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.restore();
    }

    // Helper for arms
    drawArm(ctx, x, y, rot, color, gold, skin, veins) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-5, 30); ctx.lineTo(5, 30); ctx.fill();
        if (veins) { ctx.strokeStyle = gold; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.stroke(); }
        ctx.fillStyle = gold; ctx.fillRect(-5, 15, 10, 10);
        ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, 35, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    drawShivam(ctx, walk, breathe) {
        // SHIVAM & MULLI: Love Power (United Kiss Update)

        // --- COLORS ---
        const coatGrey = '#708090';
        const shirtWhite = '#f8f8ff';
        const pantsDark = '#2f4f4f';
        const heartGlow = '#ff1493'; // Deep Pink
        const robeGreen = '#8fbc8f';
        const hijabColor = '#e0eee0';
        const skinColor = '#ffe0bd';
        const goldLight = '#ffd700';

        // --- POSITIONS ---
        // Default: Side by side
        let shivamX = 12;
        let mulliX = -12;
        let headTiltS = 0; // Shivam Head Tilt
        let headTiltM = 0; // Mulli Head Tilt
        let bodyRotS = -0.1;
        let bodyRotM = 0;

        // SPECIAL ATTACK: CINEMATIC SEQUENCE
        if (this.isAttacking && this.isSpecial) {

            // PHASE 1: APPROACH (Frame 0-15)
            if (this.attackFrame < 15) {
                let t = this.attackFrame / 15;
                shivamX = 12 - (t * 7); // Move to 5
                mulliX = -12 + (t * 7); // Move to -5
                bodyRotS = -0.1 + (t * 0.2); // Turn to face her
                bodyRotM = 0 - (t * 0.2);    // Turn to face him

                // Darken Background Effect
                ctx.save();
                ctx.fillStyle = `rgba(0, 0, 0, ${t * 0.5})`;
                ctx.fillRect(-1000, -1000, 2000, 2000); // Screen dim
                ctx.restore();
            }
            // PHASE 2: THE KISS (Frame 15-40)
            else if (this.attackFrame < 40) {
                shivamX = 5;
                mulliX = -5;
                bodyRotS = 0.1;
                bodyRotM = -0.1;

                // Lean heads in
                headTiltS = 0.2;
                headTiltM = -0.2;

                // Dark Background
                ctx.save();
                ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
                ctx.fillRect(-1000, -1000, 2000, 2000);

                // Kiss Light Spark
                if (this.attackFrame > 15) {
                    ctx.shadowBlur = 20; ctx.shadowColor = 'white';
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                    let flick = Math.random() * 5;
                    ctx.beginPath(); ctx.arc(0, -68, 5 + flick, 0, Math.PI * 2); ctx.fill();
                }
                ctx.restore();
            }
            // PHASE 3: HEART ORB & EXPLOSION (Frame 40+)
            else {
                shivamX = 5; mulliX = -5; // Stay close

                // Explosion Flash
                if (this.attackFrame === 40) {
                    ctx.fillStyle = 'white';
                    ctx.fillRect(-1000, -1000, 2000, 2000);
                }
            }
        }

        // ==========================================
        // 1. DRAW MULLI (Left/Back)
        // ==========================================
        ctx.save();
        ctx.translate(mulliX, -85 + breathe);
        ctx.rotate(bodyRotM);

        // Robe
        ctx.fillStyle = robeGreen;
        ctx.beginPath(); ctx.moveTo(-12, -50);
        ctx.bezierCurveTo(-20, 0, -25, 80, -15, 80);
        ctx.lineTo(15, 80);
        ctx.bezierCurveTo(25, 80, 20, 0, 12, -50);
        ctx.fill();

        // Arms (Holding hands logic)
        ctx.fillStyle = robeGreen;
        if (this.isAttacking && this.isSpecial) {
            // Reaching out/Embracing
            ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(10, -35); ctx.lineTo(15, -25); ctx.lineTo(5, -40); ctx.fill();
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(15, -25, 4, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillRect(-8, -35, 16, 8);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, -31, 4, 0, Math.PI * 2); ctx.fill();
        }

        // Head
        ctx.translate(0, -55);
        ctx.rotate(headTiltM); // Tilt for kiss
        ctx.fillStyle = hijabColor; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-10, 20); ctx.lineTo(10, 20); ctx.lineTo(14, 0); ctx.fill();
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(0, 0, 9, 11, 0, 0, Math.PI * 2); ctx.fill();
        // Closed eyes if kissing
        ctx.fillStyle = '#555';
        if (this.isAttacking && this.isSpecial) {
            ctx.beginPath(); ctx.moveTo(-4, -1); ctx.lineTo(-2, 0); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(4, -1); ctx.stroke();
        } else {
            ctx.fillRect(-4, -2, 2, 2); ctx.fillRect(2, -2, 2, 2);
        }
        ctx.restore();


        // ==========================================
        // 2. DRAW SHIVAM (Right/Front)
        // ==========================================
        ctx.save();
        ctx.translate(shivamX, -90 + breathe);
        ctx.rotate(bodyRotS);

        // Legs
        ctx.fillStyle = pantsDark;
        let legW = (this.isAttacking && !this.isSpecial) ? 10 : walk;
        ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(-12 - legW, 90); ctx.lineTo(-2, 90); ctx.lineTo(0, 40); ctx.fill();
        ctx.beginPath(); ctx.moveTo(8, -10); ctx.lineTo(12 + legW, 90); ctx.lineTo(2, 90); ctx.lineTo(0, 40); ctx.fill();
        ctx.fillStyle = '#111'; ctx.fillRect(-13 - legW, 85, 10, 5); ctx.fillRect(1 + legW, 85, 10, 5);

        // Coat
        ctx.fillStyle = coatGrey;
        ctx.beginPath(); ctx.moveTo(-16, -60); ctx.lineTo(16, -60); ctx.lineTo(12, 20); ctx.lineTo(-12, 20); ctx.fill();
        ctx.fillStyle = shirtWhite; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(-8, -20); ctx.lineTo(8, -20); ctx.fill();

        // Glowing Heart Rune
        ctx.fillStyle = heartGlow;
        ctx.shadowBlur = 5; ctx.shadowColor = heartGlow;
        ctx.beginPath(); ctx.arc(0, -40, 3, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // Head
        ctx.translate(0, -65);
        ctx.rotate(headTiltS); // Tilt for kiss
        ctx.fillStyle = skinColor; ctx.beginPath(); ctx.ellipse(0, -5, 12, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(0, -8, 13, Math.PI, 0); ctx.fill(); // Hair

        // Glasses (Remove if kissing for cleaner look, or keep)
        if (!(this.isAttacking && this.isSpecial)) {
            ctx.strokeStyle = '#c0c0c0'; ctx.lineWidth = 1;
            ctx.strokeRect(-8, -8, 6, 4); ctx.strokeRect(2, -8, 6, 4); ctx.beginPath(); ctx.moveTo(-2, -6); ctx.lineTo(2, -6); ctx.stroke();
        }

        // Arms
        ctx.translate(0, 65);
        ctx.fillStyle = coatGrey;
        if (this.isAttacking && this.isSpecial) {
            // Embrace
            ctx.save(); ctx.translate(-16, -55); ctx.rotate(0.5);
            ctx.fillRect(-4, 0, 8, 25);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 30, 5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        } else if (this.isAttacking) {
            // Magic Palm
            ctx.save(); ctx.translate(16, -55); ctx.rotate(-1.5);
            ctx.fillRect(-4, 0, 8, 25);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 30, 5, 0, Math.PI * 2); ctx.fill();
            // Normal Attack VFX
            if (this.attackFrame > 4) {
                ctx.translate(0, 35); ctx.fillStyle = heartGlow; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
                ctx.restore(); ctx.save();
                ctx.translate(40 + (this.attackFrame * 10), -50);
                ctx.strokeStyle = heartGlow; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(0, 0, 15, -0.5, 0.5); ctx.stroke();
            }
            ctx.restore();
        } else {
            ctx.save(); ctx.translate(16, -55); ctx.rotate(-0.1);
            ctx.fillRect(-4, 0, 8, 25);
            ctx.fillStyle = skinColor; ctx.beginPath(); ctx.arc(0, 30, 5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }
        ctx.restore(); // End Shivam


        // ==========================================
        // 3. VFX: THE HEART ORB EXPLOSION
        // ==========================================
        if (this.isAttacking && this.isSpecial && this.attackFrame > 30) {
            ctx.save();
            ctx.translate(0, -120); // Above heads

            let phase = this.attackFrame - 30;
            let size = phase * 15;

            // The Orb (Beating before explosion)
            if (phase < 10) {
                let beat = 1 + Math.sin(phase * 0.8) * 0.2;
                ctx.scale(beat, beat);
                ctx.shadowBlur = 30; ctx.shadowColor = heartGlow;
                ctx.fillStyle = heartGlow;
                // Heart Shape
                ctx.beginPath();
                ctx.moveTo(0, 10);
                ctx.bezierCurveTo(-20, -10, -20, -30, 0, -30);
                ctx.bezierCurveTo(20, -30, 20, -10, 0, 10);
                ctx.fill();
            }
            // Explosion
            else {
                ctx.shadowBlur = 50; ctx.shadowColor = 'pink';

                // Wave
                ctx.strokeStyle = heartGlow; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.arc(0, 40, size, 0, Math.PI * 2); ctx.stroke();

                // Fill
                ctx.globalAlpha = 0.4;
                ctx.fillStyle = 'pink';
                ctx.beginPath(); ctx.arc(0, 40, size * 0.8, 0, Math.PI * 2); ctx.fill();

                // Particles
                ctx.globalAlpha = 1.0;
                ctx.fillStyle = goldLight;
                for (let i = 0; i < 8; i++) {
                    let a = (i * Math.PI / 4) + phase * 0.1;
                    let d = size;
                    ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 5, 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.restore();
        }
    }

    drawAnimeChar(ctx, walk, breathe) {
        if (this.stats.type === 'goku') {
            this.drawSaiyan(ctx, walk, breathe);
        } else if (this.stats.type === 'luffy') {
            this.drawPirate(ctx, walk, breathe);
        } else if (this.stats.type === 'naruto') {
            this.drawNinja(ctx, walk, breathe);
        } else {
            this.drawSorcerer(ctx, walk, breathe); // Default/Gojo
        }
    }

    update() {
        if (this.isDead) return;
        this.x += this.velX; this.y += this.velY;
        const floor = gameCanvas.height - GROUND_Y - this.height;
        if (this.y < floor) this.velY += GRAVITY; else { this.y = floor; this.velY = 0; this.isJumping = false; }
        if (this.x < 0) this.x = 0; if (this.x > gameCanvas.width - this.width) this.x = gameCanvas.width - this.width;
        if (this.stats.type === 'lily_hawk' && this.isSpecial) {
            this.velX += this.flip ? -0.6 : 0.6;
        }
        if (this.stats.type === 'vexkor') {

            /* Hover */
            if (!this.onGround) this.velY -= 0.08;

            /* Stealth build-up */
            if (!this.isAttacking && !this.isMoving) {
                this.stealth = Math.min(100, this.stealth + 0.3);
            } else {
                this.stealth = 0;
            }

            /* Burst dash */
            if (this.isSpecial) {
                this.velX += this.flip ? -1.2 : 1.2;
            }
        }

        // === SPECIAL CUT-IN TRIGGER ===
        if (this.stats.type === 'aeris_lumen' && this.isSpecial && cutInTimer === 0) {
            cutInTimer = 36; // frames (≈0.6s)
            cutInName = 'LUMEN RIFT';
        }
        if (this.isAttacking) {
            this.attackFrame++;
            const limit = this.isSpecial ? 60 : 15;
            if (this.attackFrame > limit) {
                this.isAttacking = false;
                this.isSpecial = false;
            }
        }
        if (this.energy < 100) this.energy += 0.05; // SLOWER ENERGY CHARGE
    }

    async triggerSpecial() {
        // 1. Check Energy & State
        if (this.energy < 100 || this.isAttacking) return;
        this.energy = 0;

        // 2. Show UI Preview
        const preview = document.getElementById('ultimate-preview');
        const text = document.getElementById('ultimate-name');
        const icon = document.getElementById('ultimate-icon');

        text.innerText = this.stats.ult;
        icon.innerText = this.stats.icon;

        preview.classList.add('active');

        // 3. Start Sequence
        setTimeout(() => {
            preview.classList.remove('active');
            this.isAttacking = true;
            this.isSpecial = true;
            this.attackFrame = 0;

            const target = this.isPlayer ? bot : player;

            // --- IMMEDIATE BUFFS ---
            if (this.stats.type === 'aurelia') {
                this.shield = Math.min((this.maxShield || 0) + 50, 100);
                if (this.maxShield === 0) this.maxShield = 100;
                updateUI();
            }

            if (this.stats.type === 'shivam') {
                this.hp = Math.min(this.stats.hp, this.hp + 30);
                updateUI();
            }

            // --- DETERMINE RANGE ---
            let range = 250; // Default Melee

            // Global/Full Screen Range Characters
            const globalRangeChars = [
                'god', 'viper', 'seraphina', 'morgana', 'mariposa', 'inferno', 'hexbone',
                'veyron', 'nyra', 'raze', 'astra',
                'gojo', 'shakti', 'shivam',
                'yxes' // Added Yxes here
            ];

            if (globalRangeChars.includes(this.stats.type)) {
                range = 9000;
            }

            // --- EXECUTE DAMAGE ---
            setTimeout(() => {
                this.isAttacking = false;
                this.isSpecial = false;

                // Check Distance
                if (Math.abs(this.x - target.x) < range) {
                    let dmg = 40; // Base Damage

                    // DAMAGE VALUES
                    switch (this.stats.type) {
                        // New Characters
                        case 'yxes': dmg = 95; break; // Dominant Pulse
                        case 'shakti': dmg = 110; break;
                        case 'gojo': dmg = 100; break;
                        case 'shivam': dmg = 90; break;
                        case 'raze': dmg = 85; break;
                        case 'astra': dmg = 85; break;

                        // Existing Characters
                        case 'god': dmg = 70; break;
                        case 'demon': dmg = 65; break;
                        case 'dragon': dmg = 80; break;
                        case 'viper': dmg = 60; break;
                        case 'seraphina': dmg = 65; break;
                        case 'morgana': dmg = 62; break;
                        case 'mariposa': dmg = 55; break;
                        case 'inferno': dmg = 65; break;
                        case 'gorvath': dmg = 55; break;
                        case 'hexbone': dmg = 50; break;
                        case 'aurelia': dmg = 50; break;
                        case 'goku': dmg = 50; break;
                    }

                    // Apply Damage
                    target.takeDamage(dmg);

                    // Optional Effects
                    if (this.stats.type === 'shivam') {
                        target.x += (this.facing * 50); // Knockback
                    }

                    // YXES STUN TEXT
                    if (this.stats.type === 'yxes') {
                        ctx.save();
                        ctx.font = "bold 20px Arial";
                        ctx.fillStyle = '#ff0055';
                        ctx.textAlign = "center";
                        ctx.shadowBlur = 10; ctx.shadowColor = '#ff0055';
                        ctx.fillText("DOMINATED!", target.x, target.y - 80);
                        ctx.restore();
                    }

                    if (this.stats.type === 'goku') {
                        // Screen Shake Effect logic would go here
                        ctx.save();
                        ctx.fillStyle = 'cyan';
                        ctx.fillText("KAMEHAMEHA!", target.x, target.y - 80);
                        ctx.restore();
                    }

                    if (this.stats.type === 'naruto') {
                        // Screen Shake (Simulated by offset context in update loop if supported, or just text)
                        ctx.save();
                        ctx.font = "bold 24px Arial";
                        ctx.fillStyle = 'orange';
                        ctx.textAlign = "center";
                        ctx.fillText("EXPLOSION!", target.x, target.y - 100);
                        ctx.restore();
                    }
                }
            }, 1000);
        }, 100);
    }

    attack() {
        if (this.isAttacking) return;
        this.isAttacking = true;
        this.isSpecial = false;
        this.attackFrame = 0;
        const target = this.isPlayer ? bot : player;

        // RANGE LOGIC
        let attackRange = 150; // Standard Melee
        if (['luffy', 'viper', 'morgana', 'veyron', 'nyra', 'raze', 'astra', 'gojo', 'shakti', 'shivam', 'yxes'].includes(this.stats.type)) {
            attackRange = 700; // Increased Range
        }

        if (Math.abs(this.x - target.x) < attackRange) {
            // Viper has delay (bullet travel time fake)
            if (this.stats.type === 'viper') {
                setTimeout(() => target.takeDamage(12), 150); // Slight delay for dagger travel
            } else if (this.stats.type === 'morgana') {
                target.takeDamage(8); // Lower dmg but long range
            } else if (this.stats.type === 'mariposa') {
                target.takeDamage(12); // Strong kicks
            } else if (this.stats.type === 'inferno') {
                target.takeDamage(14); // Heavy hit
            } else if (this.stats.type === 'gorvath') {
                target.takeDamage(15); // Very Heavy hit
            } else if (this.stats.type === 'hexbone') {
                target.takeDamage(12); // Quick slash
            } else if (this.stats.type === 'aurelia') {
                target.takeDamage(12); // Hammer Strike
                // Optional Pushback
                target.x += (target.x > this.x) ? 20 : -20;
            } else {
                target.takeDamage(10);
            }
        }
    }

    takeDamage(amt) {
        this.hitFlash = 15; // Trigger hit visual

        // Add some hit particles
        if (typeof particles !== 'undefined') {
            for (let i = 0; i < 5; i++) {
                let p = new Particle();
                p.x = this.x + this.width / 2;
                p.y = this.y + this.height / 2;
                p.size = Math.random() * 4 + 2;
                p.speedX = (Math.random() - 0.5) * 10;
                p.speedY = (Math.random() - 0.5) * 10;
                p.color = '#ff0033';
                particles.push(p);
            }
        }

        if (this.shield > 0) {
            this.shield -= amt;
            if (this.shield < 0) { this.hp += this.shield; this.shield = 0; }
        } else {
            if (this.isBlocking) amt *= 0.1;
            this.hp -= amt;
        }
        if (this.hp <= 0) { this.hp = 0; this.isDead = true; setTimeout(endDuel, 500); }
        updateUI();
    }
}
