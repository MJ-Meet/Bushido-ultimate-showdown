"""Lily Hawk character - Condor Tornado."""
from .base import create_character

CHARACTER = create_character(
    name="LILY HAWK",
    hp=195,
    speed=7.8,
    char_type="lily_hawk",
    icon="🌪️",
    ult="CONDOR TORNADO",
    subtitle="Condor Tornado",
    border_color="#6fd3ff",
    name_color="text-sky-300",
    wind=0,
)
