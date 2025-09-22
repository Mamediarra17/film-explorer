const apiKey = 'TA_CLE_API_TMDB';
const container = document.getElementById('movieContainer');
const pagination = document.getElementById('pagination');
let currentPage = 1;

function searchMovie(page = 1) {
  const query = document.getElementById('searchInput').value;
  const year = document.getElementById('yearFilter').value;
  let url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}&page=${page}`;
  if (year) url += `&primary_release_year=${year}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      displayMovies(data.results);
      setupPagination(data.total_pages, page);
    });
}

function displayMovies(movies) {
  container.innerHTML = '';
  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>${movie.release_date}</p>
      <p>${movie.vote_average} ⭐</p>
    `;
    container.appendChild(card);
  });
}

function setupPagination(totalPages, current) {
  pagination.innerHTML = '';
  for (let i = 1; i <= Math.min(totalPages, 5); i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    btn.textContent = i;
    btn.onclick = () => {
      currentPage = i;
      searchMovie(i);
    };
    if (i === current) btn.style.backgroundColor = '#666';
    pagination.appendChild(btn);
  }
}