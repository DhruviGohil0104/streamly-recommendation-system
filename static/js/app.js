import { getPopularMovies, getPopularSeries, searchMulti } from "./api.js";
import { renderGrid } from "./ui.js";
import { getWatched, removeFromWatched } from "./storage.js";
const app = document.getElementById("app");
const searchInput = document.getElementById("searchInput");
async function getRecommendations(movie) {
  const response = await fetch(`http://127.0.0.1:5000/recommend?movie=${movie}`);
  return await response.json();
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <h1>Discover Your Next Binge-Watch on Streamly</h1>

      <div class="recommend-box">
        <input type="text" id="movieInput" placeholder="Enter a movie name">
        <button onclick="recommendMovie()">Get Recommendations</button>
      </div>

      <div id="results"></div>
    </section>
  `;

function recommendMovie() {
  const movie = document.getElementById("movieInput").value;

  fetch(`/recommend?movie=${movie}`)
    .then(response => response.json())
    .then(data => {
      const resultsDiv = document.getElementById("results");

      if (data.error) {
        resultsDiv.innerHTML = `<p>${data.error}</p>`;
        return;
      }

      resultsDiv.innerHTML = `
        <h2>Recommended Movies</h2>
        <ul>
          ${data.map(movie => `<li>${movie}</li>`).join("")}
        </ul>
      `;
    });
}
  getPopularMovies().then(data => {
    if (data) app.appendChild(renderGrid(data.results.slice(0,10), "movie"));
  });

  document.getElementById("recommendBtn").addEventListener("click", async () => {
    const movie = document.getElementById("recommendInput").value.trim();
    if (!movie) return;

    const recommendations = await getRecommendations(movie);

    const resultsDiv = document.getElementById("recommendResults");
    resultsDiv.innerHTML = "";

    recommendations.forEach(title => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-content">
          <h3>${title}</h3>
        </div>
      `;
      resultsDiv.appendChild(card);
    });
  });
}

function renderSeries() {
  getPopularSeries().then(data => {
    app.innerHTML = "";
    if (data) app.appendChild(renderGrid(data.results, "tv"));
  });
}

function renderMovies() {
  getPopularMovies().then(data => {
    app.innerHTML = "";
    if (data) app.appendChild(renderGrid(data.results, "movie"));
  });
}

function renderWatched() {
  const list = getWatched();
  app.innerHTML = `<h2 style="padding:20px">My Watched List (${list.length})</h2>`;
  const grid = document.createElement("div");
  grid.className = "grid";

  list.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-content">
        <h3>${item.title}</h3>
        <p>${item.type}</p>
        <button>Remove</button>
      </div>
    `;
    card.querySelector("button").onclick = () => {
      removeFromWatched(item.id);
      renderWatched();
    };
    grid.appendChild(card);
  });

  app.appendChild(grid);
}

function loadDetail(type, id) {
  getDetails(type, id).then(data => {
    app.innerHTML = `
      <div style="padding:20px">
        <h2>${data.title || data.name}</h2>
        <img src="${IMG_URL + data.poster_path}" width="300">
        <p>${data.overview}</p>
        <button class="primary" onclick="addToWatched({id:${id}, title:'${data.title || data.name}', type:'${type}'})">Add to Watched</button>
      </div>
    `;
  });
}

window.addEventListener("hashchange", router);

function router() {
  const hash = location.hash || "#home";
  if (hash === "#home") renderHome();
  if (hash === "#series") renderSeries();
  if (hash === "#movies") renderMovies();
  if (hash === "#watched") renderWatched();
}

let debounceTimer;
searchInput.addEventListener("input", e => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const query = e.target.value.trim();
    if (!query) return router();
    searchMulti(query).then(data => {
      app.innerHTML = "";
      if (data) app.appendChild(renderGrid(data.results, "movie"));
    });
  }, 300);
});
function recommendMovie() {
    const movie = document.getElementById("movieInput").value;

    fetch(`/recommend?movie=${movie}`)
        .then(res => res.json())
        .then(data => {
            const results = document.getElementById("results");
            results.innerHTML = "";

            if (data.length === 0) {
                results.innerHTML = "<li>No recommendations found</li>";
                return;
            }

            data.forEach(title => {
                const li = document.createElement("li");
                li.textContent = title;
                results.appendChild(li);
            });
        });
}

router();
