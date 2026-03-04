"""Ninja character - Rasen-Shuriken."""
from .base import create_character

CHARACTER = create_character(
    name="NINJA",
    hp=175,
    speed=6.5,
    char_type="naruto",
    icon="🌀",
    ult="RASEN-SHURIKEN",
    subtitle="Hidden Leaf",
)
