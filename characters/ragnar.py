"""Ragnar Ashcroft character - Cigar Rampage."""
from .base import create_character

CHARACTER = create_character(
    name="RAGNAR ASHCROFT",
    hp=200,
    speed=4.2,
    char_type="ragnar",
    icon="🚬",
    ult="CIGAR RAMPAGE",
    subtitle="Veteran Enforcer",
    border_color="#708090",
    name_color="text-slate-400",
)
