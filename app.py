from flask import Flask, render_template, request, jsonify
import pickle
import requests


app = Flask(__name__)
movies = pickle.load(open('data.pkl', 'rb'))
similarity = pickle.load(open('similarity.pkl', 'rb'))

print(movies.columns)
TMDB_API_KEY = "eec37b60b2f2a60374e79f9f678d6c89"   # 🔴 Put your TMDB API key here


# 🔹 Function to fetch poster
def fetch_poster(movie_id):
    url = f"https://api.themoviedb.org/3/movie/{movie_id}?api_key={TMDB_API_KEY}"
    response = requests.get(url)
    data = response.json()

    if data.get('poster_path'):
        return "https://image.tmdb.org/t/p/w500/" + data['poster_path']
    else:
        return "https://via.placeholder.com/500x750?text=No+Image"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/recommend")
def recommend():
    movie = request.args.get("movie").lower()

    movies['title_lower'] = movies['title'].str.lower()

    if movie not in movies['title_lower'].values:
        return jsonify([])

    idx = movies[movies['title_lower'] == movie].index[0]
    distances = similarity[idx]

    movie_list = sorted(
        list(enumerate(distances)),
        reverse=True,
        key=lambda x: x[1]
    )[1:6]

    recommended = []

    for i in movie_list:
        movie_id = movies.iloc[i[0]]['id']   # ⚠️ Make sure your dataset has movie_id column
        poster = fetch_poster(movie_id)

        recommended.append({
            "title": movies.iloc[i[0]].title,
            "poster": poster
        })

    return jsonify(recommended)


if __name__ == "__main__":
    app.run(debug=True)
    
    