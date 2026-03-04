"""Apurv - The God King."""
from .base import create_character

CHARACTER = create_character(
    name="APURV",
    hp=400,
    speed=9,
    char_type="god",
    icon="👑",
    ult="DIVINE WRATH",
    subtitle="The God King",
    name_color="text-yellow-300",
    shield=200,
)
