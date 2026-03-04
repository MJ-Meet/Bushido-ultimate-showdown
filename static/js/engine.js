
         

        let player, bot;
        const keys = {};

        // ================= CUT-IN SYSTEM =================

        let cutInActive = false;
        let cutInCharacter = '';

        function drawCutIn(ctx) {
            if (!cutInActive) return;

            cutInTimer++;

            ctx.save();

            // Dark overlay
            ctx.globalAlpha = Math.min(cutInTimer / 10, 1);
            ctx.fillStyle = 'rgba(0,0,0,0.7)';
            ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

            // Text
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#7df9ff';
            ctx.font = 'bold 52px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(
                cutInCharacter + ' SPECIAL!',
                gameCanvas.width / 2,
                gameCanvas.height / 2
            );

            ctx.restore();

            // Auto end
            if (cutInTimer > 40) {
                cutInActive = false;
                cutInTimer = 0;
            }
        }


        function showCharacterGrid() {
            document.getElementById('home-layer').classList.add('hidden');
            document.getElementById('grid-layer').classList.remove('hidden');
            document.getElementById('grid-layer').classList.add('flex');
        }

        function showHome() {
            document.getElementById('grid-layer').classList.add('hidden');
            document.getElementById('grid-layer').classList.remove('flex');
            document.getElementById('home-layer').classList.remove('hidden');
        }

        function selectChar(idx) {
            selectedCharIdx = idx;
            const char = CHARS[idx];

            // Update selection UI in grid
            document.querySelectorAll('.char-card').forEach((c, i) => {
                if (i === idx) c.classList.add('selected');
                else c.classList.remove('selected');
            });

            // Update Home Screen Display
            document.getElementById('selected-icon').innerText = char.icon;
            document.getElementById('selected-name').innerText = char.name;
            document.getElementById('selection-display').classList.remove('hidden');
            document.getElementById('selection-display').classList.add('flex');

            // Update Buttons
            const btnFighter = document.getElementById('btn-fighter');
            btnFighter.innerText = "CHANGE FIGHTER";

            const btnBattle = document.getElementById('btn-battle');
            btnBattle.classList.remove('hidden');

            // Go back to home
            showHome();
        }


        function startCampaign() {
            if (selectedCharIdx === -1) { alert("Select a Fighter First!"); return; }

            // Setup Ladder
            battleQueue = CHARS.map((_, i) => i).filter(i => i !== selectedCharIdx);
            // Shuffle everything
            battleQueue.sort(() => Math.random() - 0.5);

            // Ensure APURV (ID 9) is last (The Boss)
            const bossIdx = 9;
            if (battleQueue.includes(bossIdx)) {
                battleQueue = battleQueue.filter(i => i !== bossIdx);
                battleQueue.push(bossIdx);
            }

            currentBattleIndex = 0;
            savedEnergy = 0; // Reset Energy at start of campaign
            startBattleRound();
        }

        function startBattleRound() {
            gameState = 'PLAYING';
            document.getElementById('menu').style.display = 'none';
            document.getElementById('game-ui').classList.remove('hidden');
            document.getElementById('overlay').classList.add('hidden'); // Ensure overlay is gone

            // Update Counter
            document.getElementById('campaign-counter').innerText = `BATTLE ${currentBattleIndex + 1} / ${battleQueue.length}`;

            // GENERATE UNIQUE ART
            paintProceduralBackground();

            // PLAYER
            player = new Fighter(200, true, selectedCharIdx);
            player.energy = savedEnergy; // RESTORE ENERGY FROM PREVIOUS MATCH
            document.getElementById('p1-avatar').innerText = player.stats.icon;
            document.getElementById('p1-display-name').innerText = player.stats.name;

            // BOT (From Ladder)
            let bIdx = battleQueue[currentBattleIndex];
            bot = new Fighter(gameCanvas.width - 300, false, bIdx);
            document.getElementById('p2-avatar').innerText = bot.stats.icon;
            document.getElementById('p2-display-name').innerText = bot.stats.name;

            // Reset Keys
            Object.keys(keys).forEach(key => delete keys[key]);

            updateUI();

            // Start Game Loop (ONLY IF NOT RUNNING)
            if (!loopRunning) {
                loopRunning = true;
                requestAnimationFrame(loop);
            }

            window.focus();
            startTimer();
        }

        function startTimer() {
            if (battleInterval) clearInterval(battleInterval);
            timer = 99;
            document.getElementById('timer').innerText = timer;
            battleInterval = setInterval(() => {
                if (gameState === 'PLAYING') {
                    timer--;
                    document.getElementById('timer').innerText = timer;
                    if (timer <= 0) endDuel();
                }
            }, 1000);
        }

        function endDuel() {
            gameState = 'OVER';
            clearInterval(battleInterval);
            document.getElementById('overlay').classList.remove('hidden');

            const win = !player.isDead;
            const btnAction = document.getElementById('btn-overlay-action');
            const txtResult = document.getElementById('result-text');
            const txtCritique = document.getElementById('ai-critique');

            // Reset button visibility for victory cases
            btnAction.style.display = '';

            if (win) {
                // Save Energy for next round
                savedEnergy = player.energy;

                if (currentBattleIndex >= battleQueue.length - 1) {
                    // Campaign Complete
                    txtResult.innerText = "CHAMPION";
                    txtCritique.innerText = "You have defeated the God King and conquered the arena!";
                    btnAction.innerText = "NEW GAME";
                    btnAction.onclick = goHome;
                } else {
                    // Next Level
                    txtResult.innerText = "VICTORY";
                    txtCritique.innerText = "Worthy of the next challenge.";
                    btnAction.innerText = "FIGHT"; // Proceed
                    btnAction.onclick = handleOverlayAction; // Next Level
                }
            } else {
                // Defeat - GAME OVER
                txtResult.innerText = "DEFEAT";
                txtCritique.innerText = "Your journey ends here.";
                // Only show HOME button as requested
                btnAction.style.display = 'none';
            }
        }

        function handleOverlayAction() {
            if (player.isDead) {
                // This path is technically unreachable now as button is hidden on death
                goHome();
            } else {
                // Next level
                if (currentBattleIndex < battleQueue.length - 1) {
                    currentBattleIndex++;
                    startBattleRound();
                }
            }
        }

        function goHome() {
            location.reload();
        }

        function updateUI() {
            document.getElementById('p1-health').style.width = (player.hp / player.maxHp * 100) + '%';
            document.getElementById('p2-health').style.width = (bot.hp / bot.maxHp * 100) + '%';
            document.getElementById('p1-energy').style.width = player.energy + '%';
            document.getElementById('p2-energy').style.width = bot.energy + '%';
            if (player.maxShield) document.getElementById('p1-shield').style.width = (player.shield / player.maxShield * 100) + '%';
            if (bot.maxShield) document.getElementById('p2-shield').style.width = (bot.shield / bot.maxShield * 100) + '%';
        }

        window.addEventListener('keydown', e => {
            keys[e.code] = true;
            if (gameState !== 'PLAYING') return;
            if (e.code === 'KeyF') player.attack();
            if (e.code === 'KeyB') player.triggerSpecial();
            if (e.code === 'Space' && !player.isJumping) { player.velY = -18; player.isJumping = true; }
        });
        window.addEventListener('keyup', e => keys[e.code] = false);

        function loop() {
            gctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

            if (gameState === 'PLAYING') {
                if (!player.isDead) {
                    player.velX = 0; player.isBlocking = keys['KeyH'];
                    if (!player.isBlocking && !player.isAttacking) {
                        if (keys['KeyA']) { player.velX = -player.stats.speed; player.facing = -1; }
                        if (keys['KeyD']) { player.velX = player.stats.speed; player.facing = 1; }
                    }
                }
                if (!bot.isDead) {
                    const d = player.x - bot.x;
                    if (Math.abs(d) > 200) { bot.velX = d > 0 ? bot.stats.speed : -bot.stats.speed; bot.facing = d > 0 ? 1 : -1; }
                    else { bot.velX = 0; if (Math.random() < 0.02) bot.attack(); if (bot.energy >= 100) bot.triggerSpecial(); }
                }
                player.update(); bot.update();
                player.draw(gctx); bot.draw(gctx);

                drawCutIn(gctx);
            }

            requestAnimationFrame(loop);
        }
