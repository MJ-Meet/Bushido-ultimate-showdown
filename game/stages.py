"""
game/stages.py
==============
Arena / stage definitions. Each stage maps to a background theme and
provides platform layout, ground level, and any stage-specific hazards.
"""

STAGES = [
    {
        "id": "dojo",
        "name": "Shadow Dojo",
        "theme": "MIDNIGHT",
        "description": "A moonlit training hall where warriors are forged.",
        "ground_y": 140,
        "platform_count": 0,
        "hazards": [],
        "music_bpm": 140,
        "unlocked_default": True,
    },
    {
        "id": "volcano",
        "name": "Volcano's Edge",
        "theme": "CRIMSON",
        "description": "The scorched rim of an active caldera. One wrong step means doom.",
        "ground_y": 140,
        "platform_count": 2,
        "platforms": [
            {"x_percent": 0.25, "y_percent": 0.65, "width": 180, "height": 18},
            {"x_percent": 0.70, "y_percent": 0.60, "width": 160, "height": 18},
        ],
        "hazards": [
            {"type": "lava_geyser", "interval_frames": 300, "damage": 8},
        ],
        "music_bpm": 175,
        "unlocked_default": True,
    },
    {
        "id": "sunset_cliff",
        "name": "Sunset Cliff",
        "theme": "SUNSET",
        "description": "High above the desert, where the last light paints the sky in blood.",
        "ground_y": 140,
        "platform_count": 0,
        "hazards": [],
        "music_bpm": 130,
        "unlocked_default": True,
    },
    {
        "id": "frozen_tundra",
        "name": "Frozen Tundra",
        "theme": "MOUNTAIN",
        "description": "A glacial battlefield where even breath becomes ice.",
        "ground_y": 140,
        "platform_count": 3,
        "platforms": [
            {"x_percent": 0.15, "y_percent": 0.70, "width": 140, "height": 18},
            {"x_percent": 0.50, "y_percent": 0.55, "width": 200, "height": 18},
            {"x_percent": 0.82, "y_percent": 0.70, "width": 140, "height": 18},
        ],
        "hazards": [
            {"type": "blizzard", "speed_penalty": 0.15},
        ],
        "music_bpm": 120,
        "unlocked_default": True,
    },
    {
        "id": "ancient_forest",
        "name": "Ancient Forest",
        "theme": "FOREST",
        "description": "A primordial wood where spirit beasts watch from the shadows.",
        "ground_y": 140,
        "platform_count": 4,
        "platforms": [
            {"x_percent": 0.12, "y_percent": 0.75, "width": 120, "height": 18},
            {"x_percent": 0.35, "y_percent": 0.60, "width": 160, "height": 18},
            {"x_percent": 0.62, "y_percent": 0.65, "width": 150, "height": 18},
            {"x_percent": 0.87, "y_percent": 0.75, "width": 120, "height": 18},
        ],
        "hazards": [],
        "music_bpm": 100,
        "unlocked_default": True,
    },
    {
        "id": "void_realm",
        "name": "The Void",
        "theme": "VOID",
        "description": "The empty space between existence. Only the strongest survive here.",
        "ground_y": 140,
        "platform_count": 0,
        "hazards": [
            {"type": "void_pull", "x_percent": 0.5, "force": 0.4, "interval_frames": 180},
        ],
        "music_bpm": 160,
        "unlocked_default": False,
        "unlock_condition": "complete_campaign",
    },
    {
        "id": "storm_arena",
        "name": "Storm Arena",
        "theme": "STORM",
        "description": "A colosseum battered by an eternal thunderstorm.",
        "ground_y": 140,
        "platform_count": 2,
        "platforms": [
            {"x_percent": 0.30, "y_percent": 0.68, "width": 170, "height": 18},
            {"x_percent": 0.68, "y_percent": 0.68, "width": 170, "height": 18},
        ],
        "hazards": [
            {"type": "lightning_strike", "interval_frames": 200, "damage": 12},
            {"type": "rain", "speed_penalty": 0.1},
        ],
        "music_bpm": 185,
        "unlocked_default": False,
        "unlock_condition": "complete_campaign",
    },
]


def get_stage(stage_id: str) -> dict | None:
    """Return a stage definition by its ID."""
    return next((s for s in STAGES if s["id"] == stage_id), None)


def get_unlocked_stages() -> list:
    """Return all stages that are unlocked by default."""
    return [s for s in STAGES if s.get("unlocked_default", True)]
