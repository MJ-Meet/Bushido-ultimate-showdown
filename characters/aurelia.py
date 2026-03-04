"""Aurelia character - Divine Aegis."""
from .base import create_character

CHARACTER = create_character(
    name="AURELIA",
    hp=250,
    speed=4.2,
    char_type="aurelia",
    icon="🛡️",
    ult="DIVINE AEGIS",
    subtitle="Radiant Vanguard",
    border_color="#008080",
    name_color="text-teal-300",
    shield=100,
)
