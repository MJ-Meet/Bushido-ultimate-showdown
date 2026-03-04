"""
game/battle_rules.py
====================
Combat formulas, damage tables, hitbox definitions, and all balance parameters.
Previously scattered as magic numbers throughout fighter.js; now Python-managed
and served via /api/battle-rules so rebalancing never requires touching JS.
"""

BATTLE_RULES = {

    # ── Base Damage Values ─────────────────────────────────────────────────
    "damage": {
        "normal_attack_base": 12,       # base HP lost per normal hit
        "special_attack_base": 28,      # base HP lost per special move hit
        "block_damage_multiplier": 0.3, # blocked hits deal 30% damage
        "critical_hit_chance": 0.07,    # 7% chance of a critical hit
        "critical_hit_multiplier": 2.0, # critical hits deal double damage
        "combo_bonus_per_hit": 2,       # extra damage per consecutive hit in a combo
        "max_combo_bonus": 20,          # cap on combo damage bonus
    },

    # ── Energy System ─────────────────────────────────────────────────────
    "energy": {
        "gain_on_hit_land": 15,         # energy gained when attacker lands a hit
        "gain_on_hit_receive": 8,       # energy gained when defender receives a hit
        "gain_on_block": 5,             # energy gained on successful block
        "special_cost": 100,            # energy required to use special move
        "max_energy": 100,
        "decay_per_frame": 0,           # no passive decay
    },

    # ── Shield System ─────────────────────────────────────────────────────
    "shield": {
        "block_regen_rate": 2,          # shield HP recovered per frame while blocking
        "passthrough_chance": 0.05,     # 5% chance attack breaks through shield
        "break_stun_frames": 25,        # stun frames when shield is fully broken
    },

    # ── Hitbox Definitions ────────────────────────────────────────────────
    "hitboxes": {
        "normal_attack": {
            "width": 80,
            "height": 60,
            "offset_x_forward": 60,    # pixels in front of fighter
            "offset_y": -80,           # relative to fighter feet
        },
        "special_attack": {
            "width": 160,
            "height": 80,
            "offset_x_forward": 80,
            "offset_y": -100,
        },
        "fighter_body": {
            "width": 70,
            "height": 190,
        },
    },

    # ── Knockback / Physics ───────────────────────────────────────────────
    "knockback": {
        "normal_hit_x": 12,            # horizontal push on normal hit
        "normal_hit_y": -5,            # vertical push on normal hit
        "special_hit_x": 22,
        "special_hit_y": -10,
        "block_push_x": 4,             # push even through block
    },

    # ── Stun / Frame Data ─────────────────────────────────────────────────
    "frame_data": {
        "normal_attack_startup": 4,    # frames before hitbox is active
        "normal_attack_active": 6,     # frames hitbox is active
        "normal_attack_recovery": 8,   # frames after hit (vulnerable)
        "special_startup": 8,
        "special_active": 12,
        "special_recovery": 18,
        "stun_on_hit": 15,
        "stun_on_special_hit": 25,
    },

    # ── Victory Conditions ────────────────────────────────────────────────
    "victory": {
        "hp_depletion_win": True,       # win by reducing enemy HP to 0
        "timeout_win": "higher_hp",    # on timeout, higher HP wins
        "draw_condition": "sudden_death",
        "round_count": 1,
    },

    # ── Time Bonus ────────────────────────────────────────────────────────
    "scoring": {
        "time_bonus_per_second": 10,   # score bonus for remaining time
        "perfect_bonus": 500,          # bonus for not taking damage
        "style_bonus_per_combo_hit": 25,
    },
}
