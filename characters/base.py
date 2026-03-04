"""Base character definition for Bushido: Ultimate Showdown."""


def create_character(name, hp, speed, char_type, icon, ult, subtitle,
                     border_color="#444", name_color="text-white",
                     shield=None, wind=None, stealth=None, glow=None):
    """Create a character dictionary with stats and card styling."""
    char = {
        "name": name,
        "hp": hp,
        "speed": speed,
        "type": char_type,
        "icon": icon,
        "ult": ult,
        "card_style": {
            "border_color": border_color,
            "name_color": name_color,
            "subtitle": subtitle,
        },
    }
    if shield is not None:
        char["shield"] = shield
    if wind is not None:
        char["wind"] = wind
    if stealth is not None:
        char["stealth"] = stealth
    if glow is not None:
        char["glow"] = glow
    return char
