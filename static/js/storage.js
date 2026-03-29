function getWatched() {
  return JSON.parse(localStorage.getItem("watched")) || [];
}

function saveWatched(list) {
  localStorage.setItem("watched", JSON.stringify(list));
}

function addToWatched(item) {
  const list = getWatched();
  if (!list.find(i => i.id === item.id)) {
    item.watchedDate = new Date().toISOString();
    list.push(item);
    saveWatched(list);
  }
}

function removeFromWatched(id) {
  const list = getWatched().filter(i => i.id !== id);
  saveWatched(list);
}
