"""Astra Voidblade character - Phantom Overdrive."""
from .base import create_character

CHARACTER = create_character(
    name="ASTRA VOIDBLADE",
    hp=199,
    speed=7.5,
    char_type="astra",
    icon="🌌",
    ult="PHANTOM OVERDRIVE",
    subtitle="Voidblade",
    border_color="#7df9ff",
    name_color="text-cyan-200",
)
