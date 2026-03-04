"""Pirate character - Gum Gatling."""
from .base import create_character

CHARACTER = create_character(
    name="PIRATE",
    hp=200,
    speed=5.5,
    char_type="luffy",
    icon="👒",
    ult="GUM GATLING",
    subtitle="Rubber King",
)
