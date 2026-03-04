"""Kage character - Shadow Arts."""
from .base import create_character

CHARACTER = create_character(
    name="KAGE",
    hp=140,
    speed=8.5,
    char_type="shadow_ninja",
    icon="👤",
    ult="SHADOW ARTS",
    subtitle="Shadow Arts",
    border_color="#aa8800",
    name_color="text-yellow-500",
)
