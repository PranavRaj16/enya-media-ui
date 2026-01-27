const KEY = "enya_watchlist";

export function getWatchlist() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function addToWatchlist(item) {
  const list = getWatchlist();
  if (!list.find((v) => v.id === item.id)) {
    localStorage.setItem(KEY, JSON.stringify([...list, item]));
  }
}

export function removeFromWatchlist(id) {
  const list = getWatchlist().filter((v) => v.id !== id);
  localStorage.setItem(KEY, JSON.stringify(list));
}
