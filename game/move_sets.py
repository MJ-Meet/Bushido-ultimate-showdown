"""
game/move_sets.py
=================
All character special move definitions, input sequences, and attack properties.
Centralizing this in Python means new characters or rebalanced moves only
require a Python edit — zero JS changes needed.
"""

MOVE_SETS = {
    "sorcerer": {
        "normal_attack": {
            "name": "Cursed Blast",
            "damage_multiplier": 1.0,
            "range": "long",
            "element": "cursed_energy",
            "vfx": "purple_projectile",
        },
        "special": {
            "name": "Domain Expansion: Unlimited Void",
            "damage_multiplier": 2.5,
            "energy_cost": 100,
            "range": "screen",
            "element": "void",
            "vfx": "domain_expansion",
            "stun_frames": 40,
        },
    },
    "saiyan": {
        "normal_attack": {
            "name": "Power Combo",
            "damage_multiplier": 1.1,
            "range": "close",
            "element": "ki",
            "vfx": "blue_aura_punch",
        },
        "special": {
            "name": "Kamehameha",
            "damage_multiplier": 3.0,
            "energy_cost": 100,
            "range": "screen",
            "element": "ki",
            "vfx": "kamehameha_beam",
            "stun_frames": 35,
        },
    },
    "pirate": {
        "normal_attack": {
            "name": "Rubber Bazooka",
            "damage_multiplier": 1.2,
            "range": "medium",
            "element": "physical",
            "vfx": "stretchy_fist",
        },
        "special": {
            "name": "Rubber Gatling",
            "damage_multiplier": 0.4,
            "hits": 10,
            "energy_cost": 100,
            "range": "medium",
            "element": "physical",
            "vfx": "rapid_fists",
            "stun_frames": 30,
        },
    },
    "ninja": {
        "normal_attack": {
            "name": "Truth-Seeking Orb",
            "damage_multiplier": 1.0,
            "range": "medium",
            "element": "senjutsu",
            "vfx": "dark_orb",
        },
        "special": {
            "name": "Six Paths: Ultra Staff",
            "damage_multiplier": 2.8,
            "energy_cost": 100,
            "range": "long",
            "element": "senjutsu",
            "vfx": "staff_beam",
            "stun_frames": 38,
        },
    },
    "kage": {
        "normal_attack": {
            "name": "Shadow Slash",
            "damage_multiplier": 1.0,
            "range": "close",
            "element": "shadow",
            "vfx": "dark_slash",
        },
        "special": {
            "name": "Shadow Clone Barrage",
            "damage_multiplier": 0.5,
            "hits": 6,
            "energy_cost": 100,
            "range": "close",
            "element": "shadow",
            "vfx": "clone_assault",
            "stun_frames": 28,
        },
    },
    "warlord": {
        "normal_attack": {
            "name": "War Cleave",
            "damage_multiplier": 1.3,
            "range": "close",
            "element": "physical",
            "vfx": "axe_swing",
        },
        "special": {
            "name": "Whitebeard Quake",
            "damage_multiplier": 3.5,
            "energy_cost": 100,
            "range": "screen",
            "element": "quake",
            "vfx": "seismic_shockwave",
            "stun_frames": 45,
        },
    },
    "kunoichi": {
        "normal_attack": {
            "name": "Kunai Storm",
            "damage_multiplier": 0.8,
            "hits": 3,
            "range": "long",
            "element": "physical",
            "vfx": "kunai_volley",
        },
        "special": {
            "name": "Ninja Art: Hidden Lotus",
            "damage_multiplier": 2.6,
            "energy_cost": 100,
            "range": "close",
            "element": "physical",
            "vfx": "lotus_slam",
            "stun_frames": 32,
        },
    },
    "cyber": {
        "normal_attack": {
            "name": "Plasma Blade",
            "damage_multiplier": 1.1,
            "range": "close",
            "element": "electric",
            "vfx": "plasma_slash",
        },
        "special": {
            "name": "EMP Overload",
            "damage_multiplier": 2.8,
            "energy_cost": 100,
            "range": "medium",
            "element": "electric",
            "vfx": "emp_burst",
            "stun_frames": 38,
        },
    },
    "neko": {
        "normal_attack": {
            "name": "Turret Burst",
            "damage_multiplier": 0.9,
            "hits": 4,
            "range": "long",
            "element": "ballistic",
            "vfx": "turret_fire",
        },
        "special": {
            "name": "Mecha Pounce",
            "damage_multiplier": 2.2,
            "energy_cost": 100,
            "range": "close",
            "element": "physical",
            "vfx": "mecha_pounce",
            "stun_frames": 30,
        },
    },
    "apurv": {
        "normal_attack": {
            "name": "God's Wrath",
            "damage_multiplier": 1.8,
            "range": "long",
            "element": "divine",
            "vfx": "divine_strike",
        },
        "special": {
            "name": "Omnipotence",
            "damage_multiplier": 5.0,
            "energy_cost": 100,
            "range": "screen",
            "element": "divine",
            "vfx": "omnipotence_blast",
            "stun_frames": 60,
            "notes": "The God King's absolute ability. Affects all on screen.",
        },
    },
    "viper": {
        "normal_attack": {
            "name": "Venom Fang",
            "damage_multiplier": 1.0,
            "range": "close",
            "element": "poison",
            "vfx": "poison_bite",
        },
        "special": {
            "name": "Serpent's Coil",
            "damage_multiplier": 2.4,
            "energy_cost": 100,
            "range": "medium",
            "element": "poison",
            "vfx": "serpent_constrict",
            "stun_frames": 35,
        },
    },
    "seraphina": {
        "normal_attack": {
            "name": "Holy Arrow",
            "damage_multiplier": 1.1,
            "range": "long",
            "element": "holy",
            "vfx": "holy_arrow",
        },
        "special": {
            "name": "Seraph's Judgement",
            "damage_multiplier": 3.2,
            "energy_cost": 100,
            "range": "screen",
            "element": "holy",
            "vfx": "divine_rain",
            "stun_frames": 42,
        },
    },
    "morgana": {
        "normal_attack": {
            "name": "Dark Bolt",
            "damage_multiplier": 1.0,
            "range": "long",
            "element": "dark",
            "vfx": "dark_bolt",
        },
        "special": {
            "name": "Soul Drain",
            "damage_multiplier": 2.0,
            "energy_cost": 100,
            "range": "medium",
            "element": "dark",
            "vfx": "soul_drain",
            "stun_frames": 30,
            "leech_percent": 0.5,
        },
    },
    "inferno": {
        "normal_attack": {
            "name": "Fireball",
            "damage_multiplier": 1.2,
            "range": "long",
            "element": "fire",
            "vfx": "fireball",
        },
        "special": {
            "name": "Inferno Nova",
            "damage_multiplier": 3.0,
            "energy_cost": 100,
            "range": "screen",
            "element": "fire",
            "vfx": "nova_explosion",
            "stun_frames": 40,
        },
    },
    "frost": {
        "normal_attack": {
            "name": "Ice Shard",
            "damage_multiplier": 1.0,
            "range": "long",
            "element": "ice",
            "vfx": "ice_shard",
        },
        "special": {
            "name": "Absolute Zero",
            "damage_multiplier": 2.8,
            "energy_cost": 100,
            "range": "medium",
            "element": "ice",
            "vfx": "freeze_blast",
            "stun_frames": 50,
        },
    },
    "aqualis": {
        "normal_attack": {
            "name": "Tidal Slash",
            "damage_multiplier": 1.0,
            "range": "close",
            "element": "water",
            "vfx": "water_slash",
        },
        "special": {
            "name": "Tsunami Wave",
            "damage_multiplier": 2.6,
            "energy_cost": 100,
            "range": "screen",
            "element": "water",
            "vfx": "tsunami",
            "stun_frames": 38,
        },
    },
    "ragnar": {
        "normal_attack": {
            "name": "Axe Slam",
            "damage_multiplier": 1.4,
            "range": "close",
            "element": "physical",
            "vfx": "axe_slam",
        },
        "special": {
            "name": "Berserker Fury",
            "damage_multiplier": 0.6,
            "hits": 8,
            "energy_cost": 100,
            "range": "close",
            "element": "berserk",
            "vfx": "berserk_frenzy",
            "stun_frames": 25,
        },
    },
    "aegis": {
        "normal_attack": {
            "name": "Shield Bash",
            "damage_multiplier": 1.2,
            "range": "close",
            "element": "physical",
            "vfx": "shield_bash",
        },
        "special": {
            "name": "Fortress Break",
            "damage_multiplier": 3.0,
            "energy_cost": 100,
            "range": "medium",
            "element": "physical",
            "vfx": "fortress_slam",
            "stun_frames": 45,
        },
    },
    "shakti": {
        "normal_attack": {
            "name": "Divine Trident",
            "damage_multiplier": 1.1,
            "range": "medium",
            "element": "divine",
            "vfx": "trident_strike",
        },
        "special": {
            "name": "Shakti Rasa",
            "damage_multiplier": 3.5,
            "energy_cost": 100,
            "range": "screen",
            "element": "divine",
            "vfx": "divine_wave",
            "stun_frames": 50,
        },
    },
    "shivam": {
        "normal_attack": {
            "name": "Thunder Kick",
            "damage_multiplier": 1.1,
            "range": "close",
            "element": "lightning",
            "vfx": "thunder_kick",
        },
        "special": {
            "name": "Lightning Descent",
            "damage_multiplier": 2.9,
            "energy_cost": 100,
            "range": "screen",
            "element": "lightning",
            "vfx": "lightning_drops",
            "stun_frames": 38,
        },
    },
}

# Default move set for any character not explicitly defined above
DEFAULT_MOVE_SET = {
    "normal_attack": {
        "name": "Strike",
        "damage_multiplier": 1.0,
        "range": "close",
        "element": "physical",
        "vfx": "basic_punch",
    },
    "special": {
        "name": "Power Surge",
        "damage_multiplier": 2.5,
        "energy_cost": 100,
        "range": "medium",
        "element": "energy",
        "vfx": "energy_burst",
        "stun_frames": 30,
    },
}


def get_move_set(character_type: str) -> dict:
    """Return the move set for a character type, falling back to defaults."""
    return MOVE_SETS.get(character_type, DEFAULT_MOVE_SET)
