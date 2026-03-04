"""
Bushido: Ultimate Showdown — Flask Application
==============================================
Python-driven backend that serves all game data, configuration,
and AI/battle logic to the JavaScript canvas engine via REST APIs.
"""

from flask import Flask, render_template, jsonify, request
from characters import get_all_characters
from game.config import GAME_CONFIG
from game.themes import THEMES, THEME_ORDER
from game.battle_rules import BATTLE_RULES
from game.ai_engine import AI_PROFILES, get_ai_profile_for_battle
from game.move_sets import MOVE_SETS, DEFAULT_MOVE_SET
from game.particle_config import PARTICLE_CONFIG
from game.stages import STAGES, get_unlocked_stages
from game.leaderboard import leaderboard

app = Flask(__name__)


# ─── Core Game Page ──────────────────────────────────────────────────────────

@app.route('/')
def index():
    return render_template('index.html')


# ─── Characters ───────────────────────────────────────────────────────────────

@app.route('/api/characters')
def api_characters():
    """Return all character data as JSON for the game engine."""
    return jsonify(get_all_characters())


# ─── Game Configuration ───────────────────────────────────────────────────────

@app.route('/api/config')
def api_config():
    """Return master game constants (physics, timing, canvas, UI)."""
    return jsonify(GAME_CONFIG)


# ─── Theme / Background System ────────────────────────────────────────────────

@app.route('/api/themes')
def api_themes():
    """Return all background theme definitions and theme order."""
    return jsonify({
        "themes": THEMES,
        "theme_order": THEME_ORDER,
    })


@app.route('/api/themes/<theme_id>')
def api_theme(theme_id: str):
    """Return a specific theme by ID."""
    theme = THEMES.get(theme_id.upper())
    if theme is None:
        return jsonify({"error": f"Theme '{theme_id}' not found"}), 404
    return jsonify(theme)


# ─── Battle Rules & Balance ───────────────────────────────────────────────────

@app.route('/api/battle-rules')
def api_battle_rules():
    """Return all combat balance parameters, hitboxes, and frame data."""
    return jsonify(BATTLE_RULES)


# ─── AI System ────────────────────────────────────────────────────────────────

@app.route('/api/ai-profiles')
def api_ai_profiles():
    """Return all AI difficulty profiles."""
    return jsonify(AI_PROFILES)


@app.route('/api/ai-profiles/<profile_name>')
def api_ai_profile(profile_name: str):
    """Return a single AI difficulty profile by name."""
    profile = AI_PROFILES.get(profile_name.lower())
    if profile is None:
        return jsonify({"error": f"AI profile '{profile_name}' not found"}), 404
    return jsonify(profile)


@app.route('/api/ai-for-battle')
def api_ai_for_battle():
    """
    Return the AI profile appropriate for a given campaign battle position.
    Query params: battle_index (int), total_battles (int)
    """
    try:
        battle_index = int(request.args.get('battle_index', 0))
        total_battles = int(request.args.get('total_battles', 35))
    except ValueError:
        return jsonify({"error": "Invalid query parameters"}), 400

    profile = get_ai_profile_for_battle(battle_index, total_battles)
    return jsonify(profile)


# ─── Move Sets ────────────────────────────────────────────────────────────────

@app.route('/api/move-sets')
def api_move_sets():
    """Return all character move set definitions."""
    return jsonify({
        "move_sets": MOVE_SETS,
        "default": DEFAULT_MOVE_SET,
    })


@app.route('/api/move-sets/<character_type>')
def api_move_set(character_type: str):
    """Return move set for a specific character type."""
    move_set = MOVE_SETS.get(character_type.lower(), DEFAULT_MOVE_SET)
    return jsonify(move_set)


# ─── Particle System ─────────────────────────────────────────────────────────

@app.route('/api/particle-config')
def api_particle_config():
    """Return all particle system configurations."""
    return jsonify(PARTICLE_CONFIG)


# ─── Stages ──────────────────────────────────────────────────────────────────

@app.route('/api/stages')
def api_stages():
    """Return all stage definitions."""
    return jsonify(STAGES)


@app.route('/api/stages/unlocked')
def api_stages_unlocked():
    """Return only stages unlocked by default."""
    return jsonify(get_unlocked_stages())


@app.route('/api/stages/<stage_id>')
def api_stage(stage_id: str):
    """Return a specific stage by ID."""
    from game.stages import get_stage
    stage = get_stage(stage_id)
    if stage is None:
        return jsonify({"error": f"Stage '{stage_id}' not found"}), 404
    return jsonify(stage)


# ─── Leaderboard ─────────────────────────────────────────────────────────────

@app.route('/api/leaderboard', methods=['GET'])
def api_leaderboard_get():
    """
    Return leaderboard rankings.
    Query param: sort_by = wins | win_rate | best_streak | total_damage_dealt
    """
    sort_by = request.args.get('sort_by', 'wins')
    return jsonify({
        "rankings": leaderboard.get_rankings(sort_by=sort_by),
        "summary": leaderboard.get_summary(),
    })


@app.route('/api/leaderboard', methods=['POST'])
def api_leaderboard_post():
    """
    Record a battle result for a character.
    Body JSON: {
        "character_name": str,
        "character_type": str,
        "won": bool,
        "damage_dealt": int,
        "damage_taken": int,
        "specials_used": int
    }
    """
    data = request.get_json(silent=True) or {}

    character_name = data.get('character_name', 'Unknown')
    character_type = data.get('character_type', 'unknown')
    won = bool(data.get('won', False))
    damage_dealt = int(data.get('damage_dealt', 0))
    damage_taken = int(data.get('damage_taken', 0))
    specials_used = int(data.get('specials_used', 0))

    stats = leaderboard.record_result(
        character_name=character_name,
        character_type=character_type,
        won=won,
        damage_dealt=damage_dealt,
        damage_taken=damage_taken,
        specials_used=specials_used,
    )

    return jsonify(stats.to_dict()), 201


@app.route('/api/leaderboard/<character_type>', methods=['GET'])
def api_leaderboard_character(character_type: str):
    """Return stats for a specific character."""
    stats = leaderboard.get_character_stats(character_type)
    if stats is None:
        return jsonify({"error": f"No stats for character type '{character_type}'"}), 404
    return jsonify(stats)


@app.route('/api/leaderboard/reset', methods=['POST'])
def api_leaderboard_reset():
    """Reset all leaderboard data (admin use)."""
    leaderboard.reset()
    return jsonify({"message": "Leaderboard reset successfully"}), 200


# ─── Health Check ─────────────────────────────────────────────────────────────

@app.route('/api/health')
def api_health():
    """Simple health check endpoint."""
    return jsonify({
        "status": "ok",
        "game": GAME_CONFIG["title"],
        "version": GAME_CONFIG["version"],
        "characters": len(get_all_characters()),
        "stages": len(STAGES),
        "themes": len(THEMES),
    })


# ─── Entry Point ─────────────────────────────────────────────────────────────

if __name__ == '__main__':
    app.run(debug=True, port=5000)
