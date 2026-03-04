"""Warlord character - Shogun Wrath."""
from .base import create_character

CHARACTER = create_character(
    name="WARLORD",
    hp=220,
    speed=3.5,
    char_type="shadow_samurai",
    icon="👹",
    ult="SHOGUN WRATH",
    subtitle="Titan Armor",
    border_color="#aa8800",
    name_color="text-yellow-500",
)
