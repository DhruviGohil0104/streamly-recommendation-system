async function fetchData(endpoint) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}&api_key=${API_KEY}`);
    return await res.json();
  } catch (err) {
    console.error("API Error:", err);
    return null;
  }
}

async function getPopularMovies() {
  return fetchData(`/movie/popular?`);
}

async function getPopularSeries() {
  return fetchData(`/tv/popular?`);
}

async function searchMulti(query) {
  return fetchData(`/search/multi?query=${encodeURIComponent(query)}`);
}

async function getDetails(type, id) {
  return fetchData(`/${type}/${id}?append_to_response=videos,credits`);
}

async function getSimilar(type, id) {
  return fetchData(`/${type}/${id}/similar?`);
}
export async function getRecommendations(movie) {
    const response = await fetch(`http://127.0.0.1:5000/recommend?movie=${movie}`);
    return await response.json();
}
