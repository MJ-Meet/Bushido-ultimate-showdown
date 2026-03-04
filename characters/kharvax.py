"""Kharvax character - Reaver Ascension."""
from .base import create_character

CHARACTER = create_character(
    name="KHARVAX",
    hp=190,
    speed=5.5,
    char_type="kharvax",
    icon="🪓",
    ult="REAVER ASCENSION",
    subtitle="Chain Reaver",
    border_color="#b22222",
    name_color="text-red-500",
)
