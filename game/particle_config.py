"""
game/particle_config.py
=======================
Particle system configuration for ambient effects, hit effects, and
special move trails. Served via /api/particle-config so visual tuning
requires zero JS edits.
"""

PARTICLE_CONFIG = {

    # ── Ambient Background Particles (Menu / Battle) ──────────────────────
    "ambient": {
        "count": 80,
        "size_min": 1.0,
        "size_max": 4.0,
        "speed_x_range": [-0.75, 0.75],
        "speed_y_range": [-0.75, 0.75],
        "opacity_min": 0.3,
        "opacity_max": 1.0,
        "glow_blur": 10,
        "colors": ["#00eaff", "#ff0055", "#ffd700", "#ffffff", "#aa00ee"],
    },

    # ── Hit Spark (Normal Attack Impact) ──────────────────────────────────
    "hit_spark": {
        "count": 12,
        "size_min": 2.0,
        "size_max": 6.0,
        "speed_range": [2.0, 8.0],
        "lifetime_frames": 18,
        "gravity": 0.3,
        "glow_blur": 15,
        "colors": ["#ffffff", "#ffff00", "#ffaa00"],
    },

    # ── Block Spark (Blocked Hit) ─────────────────────────────────────────
    "block_spark": {
        "count": 8,
        "size_min": 2.0,
        "size_max": 5.0,
        "speed_range": [1.5, 6.0],
        "lifetime_frames": 14,
        "gravity": 0.25,
        "glow_blur": 10,
        "colors": ["#00aaff", "#00ffff", "#ffffff"],
    },

    # ── Special Move Trails ────────────────────────────────────────────────
    "special_trail": {
        "count": 20,
        "size_min": 3.0,
        "size_max": 8.0,
        "speed_range": [0.5, 2.5],
        "lifetime_frames": 25,
        "gravity": -0.1,
        "glow_blur": 25,
        "fade_per_frame": 0.04,
        "colors_by_element": {
            "fire":         ["#ff4400", "#ff8800", "#ffcc00"],
            "ice":          ["#00ccff", "#aaddff", "#ffffff"],
            "electric":     ["#ffff00", "#00ffff", "#ffffff"],
            "dark":         ["#660066", "#aa00aa", "#cc00cc"],
            "holy":         ["#ffffaa", "#ffff00", "#ffffff"],
            "void":         ["#220033", "#440066", "#8a2be2"],
            "cursed_energy":["#8a2be2", "#440066", "#ffffff"],
            "ki":           ["#00ffff", "#00aaff", "#ffffff"],
            "water":        ["#0044ff", "#00aaff", "#aaddff"],
            "poison":       ["#00ff44", "#44ff00", "#aaff00"],
            "divine":       ["#ffcc00", "#ffffff", "#ffaa00"],
            "lightning":    ["#ffff00", "#aaaaff", "#ffffff"],
            "physical":     ["#ffffff", "#ffccaa", "#ffaa88"],
            "energy":       ["#00ffff", "#aaaaff", "#ffffff"],
        },
    },

    # ── Death Explosion ───────────────────────────────────────────────────
    "death_explosion": {
        "count": 30,
        "size_min": 4.0,
        "size_max": 12.0,
        "speed_range": [3.0, 12.0],
        "lifetime_frames": 40,
        "gravity": 0.5,
        "glow_blur": 30,
        "colors": ["#ff4400", "#ff8800", "#ffcc00", "#ffffff"],
    },

    # ── Victory Fireworks ─────────────────────────────────────────────────
    "victory_firework": {
        "count": 50,
        "size_min": 2.0,
        "size_max": 7.0,
        "speed_range": [4.0, 14.0],
        "lifetime_frames": 60,
        "gravity": 0.35,
        "glow_blur": 20,
        "colors": ["#ff0055", "#ffd700", "#00eaff", "#ff8800", "#aa00ee", "#00ff88"],
    },

    # ── Rain (Storm Theme) ────────────────────────────────────────────────
    "rain": {
        "count": 150,
        "size_min": 1.0,
        "size_max": 2.0,
        "speed_x": 2.0,
        "speed_y_min": 8.0,
        "speed_y_max": 16.0,
        "opacity": 0.4,
        "color": "#aaddff",
    },
}
