"""Raze Viper character - Viper Grenade."""
from .base import create_character

CHARACTER = create_character(
    name="RAZE VIPER",
    hp=200,
    speed=6.0,
    char_type="raze",
    icon="🔫",
    ult="VIPER GRENADE",
    subtitle="Cyber Merc",
    border_color="#32cd32",
    name_color="text-green-400",
)
