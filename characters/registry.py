"""Character registry - auto-discovers and loads all character modules."""
from . import (
    sorcerer, saiyan, pirate, ninja, kage, warlord, kunoichi, cyber, neko,
    apurv, viper, seraphina, morgana, mariposa, vayu_siddha, lily_hawk,
    vexkor, aeris_lumen, inferno, gorvath, hexbone, aurelia, kaira, yxes,
    frost, kharvax, aqualis, ragnar, aegis, veyron, nyra, raze, astra,
    shakti, shivam,
)

# Ordered list matching the original CHARS array indices
_CHARACTER_MODULES = [
    sorcerer,     # 0
    saiyan,       # 1
    pirate,       # 2
    ninja,        # 3
    kage,         # 4
    warlord,      # 5
    kunoichi,     # 6
    cyber,        # 7
    neko,         # 8
    apurv,        # 9
    viper,        # 10
    seraphina,    # 11
    morgana,      # 12
    mariposa,     # 13
    vayu_siddha,  # 14
    lily_hawk,    # 15
    vexkor,       # 16
    aeris_lumen,  # 17
    inferno,      # 18
    gorvath,      # 19
    hexbone,      # 20
    aurelia,      # 21
    kaira,        # 22
    yxes,         # 23
    frost,        # 24
    kharvax,      # 25
    aqualis,      # 26
    ragnar,       # 27
    aegis,        # 28
    veyron,       # 29
    nyra,         # 30
    raze,         # 31
    astra,        # 32
    shakti,       # 33
    shivam,       # 34
]


def get_all_characters():
    """Return ordered list of all character dicts."""
    return [mod.CHARACTER for mod in _CHARACTER_MODULES]


def get_character(index):
    """Return a single character dict by index."""
    return _CHARACTER_MODULES[index].CHARACTER


def get_character_count():
    """Return total number of characters."""
    return len(_CHARACTER_MODULES)
