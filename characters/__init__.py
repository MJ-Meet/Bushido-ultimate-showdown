"""Bushido characters package.

Each character is defined in its own Python module.
Use get_all_characters() to retrieve the full roster.
"""
from .registry import get_all_characters, get_character, get_character_count

__all__ = ["get_all_characters", "get_character", "get_character_count"]
