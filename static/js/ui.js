function createCard(item, type) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img loading="lazy" src="${IMG_URL + item.poster_path}" alt="${item.title || item.name}">
    <div class="card-content">
      <h3>${item.title || item.name}</h3>
      <p>${(item.overview || "").slice(0, 100)}...</p>
      <button>Add to Watched</button>
    </div>
  `;

  card.querySelector("button").onclick = (e) => {
    e.stopPropagation();
    addToWatched({
      id: item.id,
      title: item.title || item.name,
      type
    });
    alert("Added to watched!");
  };

  card.onclick = () => loadDetail(type, item.id);

  return card;
}

function renderGrid(items, type) {
  const grid = document.createElement("div");
  grid.className = "grid";
  items.forEach(item => {
    if (item.poster_path) {
      grid.appendChild(createCard(item, type));
    }
  });
  return grid;
}
export function displayRecommendations(movies) {
    const resultsList = document.getElementById("results");
    resultsList.innerHTML = "";

    movies.forEach(movie => {
        const li = document.createElement("li");
        li.innerText = movie;
        resultsList.appendChild(li);
    });
}