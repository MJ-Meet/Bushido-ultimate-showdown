"""Aegis Valkor character - Aegis Overdrive."""
from .base import create_character

CHARACTER = create_character(
    name="AEGIS VALKOR",
    hp=250,
    speed=3.5,
    char_type="aegis",
    icon="🤖",
    ult="AEGIS OVERDRIVE",
    subtitle="Cyber Enforcer",
    border_color="#b0c4de",
    name_color="text-slate-300",
)
