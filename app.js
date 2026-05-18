const API_KEY = "d3ca301c395d68f54926b3e272e4c6ea";

const API_URL = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&language=tr-TR&page=1`;

const IMG_PATH = "https://image.tmdb.org/t/p/w1280";

const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=tr-TR&query=`;

const form = document.getElementById("form");
const search = document.getElementById("search");
const main = document.getElementById("main");

getMovies(API_URL);

async function getMovies(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();

    console.log(data);

    if (data.results) {
      showMovies(data.results);
    } else {
      main.innerHTML = "<h2>Film bulunamadı veya API hatası oluştu.</h2>";
    }
  } catch (error) {
    console.log("API Hatası:", error);
    main.innerHTML = "<h2>API bağlantı hatası oluştu.</h2>";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const searchTerm = search.value.trim();

  if (searchTerm) {
    getMovies(SEARCH_API + encodeURIComponent(searchTerm));
    search.value = "";
  } else {
    getMovies(API_URL);
  }
});

function showMovies(movies) {
  main.innerHTML = "";

  movies.forEach((movie) => {
    const { title, poster_path, vote_average, overview } = movie;

    const movieEl = document.createElement("div");
    movieEl.classList.add("movie");

    movieEl.innerHTML = `
      <img
        src="${
          poster_path
            ? IMG_PATH + poster_path
            : "https://via.placeholder.com/500x750?text=No+Image"
        }"
        alt="${title}"
      />

      <div class="movie-info">
        <h3>${title}</h3>
        <span class="${getClassByRate(vote_average)}">
          ${vote_average ? vote_average.toFixed(1) : "N/A"}
        </span>
      </div>

      <div class="overview">
        <h3>${title} <small>Overview</small></h3>
        <p>${overview || "Açıklama bulunamadı."}</p>
      </div>
    `;

    main.appendChild(movieEl);
  });
}

function getClassByRate(vote) {
  if (vote >= 8) {
    return "green";
  } else if (vote >= 5) {
    return "orange";
  } else {
    return "red";
  }
}