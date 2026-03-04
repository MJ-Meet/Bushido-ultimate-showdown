"""
game/config.py
==============
Master game configuration — all constants previously hardcoded in config.js
are now managed here and served to the frontend via /api/config.
"""

GAME_CONFIG = {
    # ── Physics ──────────────────────────────────────────────────────────────
    "gravity": 0.7,
    "ground_y": 140,            # pixels from bottom of canvas
    "jump_velocity": -18,       # initial Y velocity on jump
    "max_fall_speed": 20,       # terminal velocity

    # ── Fighter Dimensions ───────────────────────────────────────────────────
    "fighter_width": 70,
    "fighter_height": 190,

    # ── Timing ───────────────────────────────────────────────────────────────
    "round_timer": 99,          # seconds per round
    "cut_in_duration": 40,      # frames for special move cut-in overlay
    "attack_frames": 20,        # default attack animation frame count
    "special_frames": 40,       # special move animation frame count
    "stun_frames": 15,          # frames a hit target is stunned

    # ── Campaign ─────────────────────────────────────────────────────────────
    "boss_index": 9,            # Apurv is always the campaign final boss
    "boss_name": "APURV",

    # ── AI ───────────────────────────────────────────────────────────────────
    "bot_attack_range": 200,    # pixels: if closer than this, bot attacks
    "bot_attack_chance": 0.02,  # per-frame probability of bot attacking
    "bot_special_energy": 100,  # energy threshold for bot to use special

    # ── Canvas ───────────────────────────────────────────────────────────────
    "canvas_id": "game-canvas",
    "bg_canvas_id": "bg-canvas",

    # ── UI ────────────────────────────────────────────────────────────────────
    "particle_count": 80,       # ambient background particles
    "hit_flash_frames": 10,     # frames of red flash on hit

    # ── Energy / Special ─────────────────────────────────────────────────────
    "energy_per_hit": 15,       # energy gained when landing a hit
    "energy_per_block": 5,      # energy gained when blocking a hit
    "energy_decay_rate": 0,     # energy decay per frame (0 = no decay)

    # ── Version ───────────────────────────────────────────────────────────────
    "version": "2.0.0",
    "title": "Bushido: Ultimate Showdown",
}
