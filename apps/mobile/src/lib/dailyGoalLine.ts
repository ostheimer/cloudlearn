import i18n from "i18next";

// Rundenergebnis (#610): zeigt den Tagesziel-Fortschritt direkt nach der
// Runde, nicht nur auf Home/Statistik. `null` ohne gesetztes Ziel — dann gibt
// es nichts sinnvoll anzuzeigen.
export function dailyGoalLine(dailyGoal: number, reviewsToday: number, language = i18n.language): string | null {
  if (dailyGoal <= 0) return null;
  if (language === "en") {
    const status = reviewsToday >= dailyGoal ? "done!" : `${dailyGoal - reviewsToday} to go`;
    return `Daily goal: ${reviewsToday}/${dailyGoal} cards — ${status}`;
  }
  // Einheit mitnennen (#703): „28/30" allein sagt nicht, was gezählt wird.
  if (reviewsToday >= dailyGoal) {
    return `Tagesziel: ${reviewsToday}/${dailyGoal} Karten — geschafft!`;
  }
  return `Tagesziel: ${reviewsToday}/${dailyGoal} Karten — noch ${dailyGoal - reviewsToday}`;
}
