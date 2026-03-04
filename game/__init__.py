"""
Bushido: Ultimate Showdown — Game Logic Package
Provides Python-driven configuration, AI, battle rules, and data for the game engine.
"""

from .config import GAME_CONFIG
from .themes import THEMES
from .battle_rules import BATTLE_RULES
from .ai_engine import AI_PROFILES
from .move_sets import MOVE_SETS
from .particle_config import PARTICLE_CONFIG
from .stages import STAGES
from .leaderboard import Leaderboard

__all__ = [
    'GAME_CONFIG',
    'THEMES',
    'BATTLE_RULES',
    'AI_PROFILES',
    'MOVE_SETS',
    'PARTICLE_CONFIG',
    'STAGES',
    'Leaderboard',
]
