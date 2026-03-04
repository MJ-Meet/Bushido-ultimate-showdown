"""
game/ai_engine.py
=================
AI difficulty profiles and behaviour-tree weights.
The JS engine reads these at startup from /api/ai-profiles and selects
the appropriate profile based on campaign progression (tougher enemies
later in the ladder).
"""

# Each profile defines weights for the bot's decision engine.
# The JS bot polls these values to determine its reaction logic.

AI_PROFILES = {

    "passive": {
        "label": "Passive",
        "description": "Early campaign enemies — slow reactions, low aggression.",
        "attack_chance_per_frame": 0.008,       # probability of attacking each frame
        "special_chance_when_available": 0.3,   # chance to use special when energy >= 100
        "pursue_threshold": 280,                # chase player if further than this (px)
        "retreat_hp_percent": 0.0,              # never retreats
        "block_chance": 0.05,                   # small chance to block incoming attacks
        "jump_attack_chance": 0.01,
        "reaction_delay_frames": 12,            # frames before reacting to player attack
        "combo_continuation_chance": 0.2,
    },

    "normal": {
        "label": "Normal",
        "description": "Mid-campaign — balanced aggression and defense.",
        "attack_chance_per_frame": 0.02,
        "special_chance_when_available": 0.55,
        "pursue_threshold": 220,
        "retreat_hp_percent": 0.2,              # retreats when below 20% HP
        "block_chance": 0.18,
        "jump_attack_chance": 0.03,
        "reaction_delay_frames": 7,
        "combo_continuation_chance": 0.45,
    },

    "aggressive": {
        "label": "Aggressive",
        "description": "Late campaign — high pressure, minimal defense.",
        "attack_chance_per_frame": 0.05,
        "special_chance_when_available": 0.75,
        "pursue_threshold": 160,
        "retreat_hp_percent": 0.0,
        "block_chance": 0.08,
        "jump_attack_chance": 0.07,
        "reaction_delay_frames": 4,
        "combo_continuation_chance": 0.65,
    },

    "god": {
        "label": "God Mode (Boss)",
        "description": "Final boss Apurv — near-perfect AI with all abilities maximized.",
        "attack_chance_per_frame": 0.09,
        "special_chance_when_available": 0.95,
        "pursue_threshold": 120,
        "retreat_hp_percent": 0.0,
        "block_chance": 0.55,
        "jump_attack_chance": 0.12,
        "reaction_delay_frames": 1,
        "combo_continuation_chance": 0.88,
        "special_notes": "Apurv reads player inputs and counters with 50% chance.",
        "counter_chance": 0.50,
    },
}

# Campaign ladder difficulty mapping
# Maps battle index (0-based) -> AI profile to assign the bot
CAMPAIGN_DIFFICULTY_MAP = {
    "0-4":   "passive",
    "5-9":   "passive",
    "10-19": "normal",
    "20-27": "aggressive",
    "28-33": "aggressive",
    "final": "god",          # Always used for the boss (Apurv)
}


def get_ai_profile_for_battle(battle_index: int, total_battles: int) -> dict:
    """
    Returns the AI profile dict appropriate for a given battle position
    in the campaign ladder. Difficulty scales with progress.
    """
    progress = battle_index / max(total_battles - 1, 1)  # 0.0 -> 1.0

    if battle_index == total_battles - 1:
        return {**AI_PROFILES["god"], "name": "god"}

    if progress < 0.25:
        return {**AI_PROFILES["passive"], "name": "passive"}
    elif progress < 0.65:
        return {**AI_PROFILES["normal"], "name": "normal"}
    else:
        return {**AI_PROFILES["aggressive"], "name": "aggressive"}
