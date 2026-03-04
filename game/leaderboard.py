"""
game/leaderboard.py
===================
In-memory leaderboard that tracks wins, losses, and win-streaks per character.
Exposed via /api/leaderboard (GET + POST) so the JS frontend can update and
display campaign statistics without any browser storage.
"""

from __future__ import annotations
from dataclasses import dataclass, field, asdict
from typing import Optional
import time


@dataclass
class CharacterStats:
    character_name: str
    character_type: str
    wins: int = 0
    losses: int = 0
    win_streak: int = 0
    best_streak: int = 0
    total_damage_dealt: int = 0
    total_damage_taken: int = 0
    specials_used: int = 0
    last_played: Optional[float] = None  # Unix timestamp

    @property
    def win_rate(self) -> float:
        total = self.wins + self.losses
        return round(self.wins / total, 3) if total > 0 else 0.0

    def to_dict(self) -> dict:
        d = asdict(self)
        d["win_rate"] = self.win_rate
        return d


class Leaderboard:
    """
    In-memory leaderboard singleton.
    On game server restart the data resets (no persistence required for this version).
    """

    def __init__(self):
        self._records: dict[str, CharacterStats] = {}

    # ── Public API ─────────────────────────────────────────────────────────

    def record_result(
        self,
        character_name: str,
        character_type: str,
        won: bool,
        damage_dealt: int = 0,
        damage_taken: int = 0,
        specials_used: int = 0,
    ) -> CharacterStats:
        """Record a battle result for a character. Returns the updated stats."""
        key = character_type

        if key not in self._records:
            self._records[key] = CharacterStats(
                character_name=character_name,
                character_type=character_type,
            )

        stats = self._records[key]
        stats.last_played = time.time()
        stats.total_damage_dealt += damage_dealt
        stats.total_damage_taken += damage_taken
        stats.specials_used += specials_used

        if won:
            stats.wins += 1
            stats.win_streak += 1
            stats.best_streak = max(stats.best_streak, stats.win_streak)
        else:
            stats.losses += 1
            stats.win_streak = 0

        return stats

    def get_rankings(self, sort_by: str = "wins") -> list[dict]:
        """Return leaderboard sorted by the given field."""
        valid_sorts = {"wins", "win_rate", "best_streak", "total_damage_dealt"}
        sort_key = sort_by if sort_by in valid_sorts else "wins"

        records = [r.to_dict() for r in self._records.values()]
        records.sort(key=lambda r: r.get(sort_key, 0), reverse=True)
        return records

    def get_character_stats(self, character_type: str) -> Optional[dict]:
        """Return stats for a specific character type."""
        stats = self._records.get(character_type)
        return stats.to_dict() if stats else None

    def get_summary(self) -> dict:
        """Return aggregate summary stats across all characters."""
        all_records = list(self._records.values())
        return {
            "total_battles": sum(r.wins + r.losses for r in all_records),
            "total_wins": sum(r.wins for r in all_records),
            "total_losses": sum(r.losses for r in all_records),
            "total_damage_dealt": sum(r.total_damage_dealt for r in all_records),
            "characters_played": len(all_records),
            "top_character": (
                self.get_rankings()[0]["character_name"]
                if all_records else None
            ),
        }

    def reset(self) -> None:
        """Clear all leaderboard data."""
        self._records.clear()


# Module-level singleton
leaderboard = Leaderboard()
