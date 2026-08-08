export function getDeckForHistoryDay(dayIndex, todayCards, historyDecks, weekHistory) {
  if (weekHistory[dayIndex]?.isToday) return todayCards;
  return historyDecks[dayIndex] || todayCards;
}

export function getProgressPercent(currentIndex, deckLength) {
  if (!deckLength) return 0;
  return (currentIndex / deckLength) * 100;
}

export function isSessionFinished(currentIndex, deckLength) {
  return currentIndex >= deckLength;
}
