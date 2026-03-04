"""
game/themes.py
==============
All procedural background theme definitions.
Previously hardcoded in config.js paintProceduralBackground(),
now served from Python via /api/themes so the JS renderer
reads dynamic data rather than hard-coded palette strings.
"""

THEMES = {
    "SUNSET": {
        "label": "Sunset",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#220033"},
            {"stop": 0.6,  "color": "#aa4400"},
            {"stop": 1.0,  "color": "#ffcc00"},
        ],
        "celestial_body": {
            "type": "sun",
            "color": "#ffaa00",
            "glow_color": "#ffaa00",
        },
        "mountain_fill": "#111",
        "ground_fill": "#000",
        "ground_line_fill": "#111",
        "has_trees": False,
        "fog_color": "rgba(200, 80, 0, 0.08)",
        "ambient_particles": ["#ffaa00", "#ff5500", "#fff"],
    },

    "MIDNIGHT": {
        "label": "Midnight",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#000000"},
            {"stop": 0.5,  "color": "#001133"},
            {"stop": 1.0,  "color": "#002244"},
        ],
        "celestial_body": {
            "type": "moon",
            "color": "#ffffff",
            "glow_color": "#aaaaff",
        },
        "mountain_fill": "#111",
        "ground_fill": "#000",
        "ground_line_fill": "#111",
        "has_trees": True,
        "tree_fill": "#111",
        "fog_color": "rgba(0, 0, 80, 0.1)",
        "ambient_particles": ["#00eaff", "#aaaaff", "#ffffff"],
    },

    "CRIMSON": {
        "label": "Crimson",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#110000"},
            {"stop": 0.5,  "color": "#440000"},
            {"stop": 1.0,  "color": "#990000"},
        ],
        "celestial_body": {
            "type": "sun",
            "color": "#ff0000",
            "glow_color": "#ff4400",
        },
        "mountain_fill": "#220000",
        "ground_fill": "#1a0000",
        "ground_line_fill": "#330000",
        "has_trees": False,
        "fog_color": "rgba(150, 0, 0, 0.12)",
        "ambient_particles": ["#ff0055", "#ff4400", "#ffd700"],
    },

    "FOREST": {
        "label": "Forest",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#001100"},
            {"stop": 1.0,  "color": "#113311"},
        ],
        "celestial_body": {
            "type": "moon",
            "color": "#ffffff",
            "glow_color": "#aaffaa",
        },
        "mountain_fill": "#001a00",
        "ground_fill": "#001100",
        "ground_line_fill": "#002200",
        "has_trees": True,
        "tree_fill": "#002200",
        "fog_color": "rgba(0, 80, 0, 0.1)",
        "ambient_particles": ["#00ff88", "#aaffaa", "#ffffff"],
    },

    "MOUNTAIN": {
        "label": "Mountain",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#445566"},
            {"stop": 1.0,  "color": "#8899aa"},
        ],
        "celestial_body": {
            "type": "sun",
            "color": "#ffffff",
            "glow_color": "#aaccff",
        },
        "mountain_fill": "#334455",
        "ground_fill": "#223344",
        "ground_line_fill": "#334455",
        "has_trees": False,
        "fog_color": "rgba(100, 150, 200, 0.08)",
        "ambient_particles": ["#aaccff", "#ffffff", "#88aacc"],
    },

    "VOID": {
        "label": "The Void",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#000000"},
            {"stop": 0.5,  "color": "#0a0010"},
            {"stop": 1.0,  "color": "#000000"},
        ],
        "celestial_body": {
            "type": "none",
            "color": "transparent",
            "glow_color": "transparent",
        },
        "mountain_fill": "#050005",
        "ground_fill": "#000000",
        "ground_line_fill": "#0f000f",
        "has_trees": False,
        "fog_color": "rgba(80, 0, 150, 0.15)",
        "ambient_particles": ["#8a2be2", "#aa00ee", "#ff00ff"],
    },

    "STORM": {
        "label": "Thunderstorm",
        "sky_gradient": [
            {"stop": 0.0,  "color": "#111122"},
            {"stop": 0.5,  "color": "#222233"},
            {"stop": 1.0,  "color": "#333344"},
        ],
        "celestial_body": {
            "type": "none",
            "color": "transparent",
            "glow_color": "transparent",
        },
        "lightning_chance": 0.005,
        "lightning_color": "#ffffff",
        "mountain_fill": "#1a1a2e",
        "ground_fill": "#111122",
        "ground_line_fill": "#1a1a2e",
        "has_trees": False,
        "fog_color": "rgba(30, 30, 60, 0.2)",
        "ambient_particles": ["#ffffff", "#aaaaff", "#00eaff"],
    },
}

# Ordered list of theme names for random selection during battle
THEME_ORDER = ["SUNSET", "MIDNIGHT", "CRIMSON", "FOREST", "MOUNTAIN", "VOID", "STORM"]
