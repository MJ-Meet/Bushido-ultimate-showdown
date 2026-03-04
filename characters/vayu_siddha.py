"""Vayu-Siddha character - Prana Void."""
from .base import create_character

CHARACTER = create_character(
    name="VAYU-SIDDHA",
    hp=200,
    speed=6.5,
    char_type="vayu_siddha",
    icon="🕉️",
    ult="PRANA VOID",
    subtitle="Prana Void",
    border_color="#c0841d",
    name_color="text-yellow-300",
)
