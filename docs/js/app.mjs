console.log("Film Shelf is awake - this is a javascript test.")
const subtitle = document.querySelector(".tagline");  /* This is referencing the subtitle from the film shelf. yes its obvious but i still want to note it. */

const movieTitle = "Love Streams";
const wouldRecomend = true;
const releaseYear = 1984;
const caption = `${movieTitle} (${releaseYear})`;

const results = document.querySelector(".movie-results");
const heading = document.createElement("h2");
heading.textContent = "Love Streams (1984)";
results.append(heading);

const category = "LOVE";

import { films } from "./films.mjs";
import { visibleFilms } from "./shelf.mjs";

const film = films.find(item => item.id === "haunt");


const genreSelect = document.querySelector("#genre");
const decadeSelect = document.querySelector("#decade");
const findButton = document.querySelector(".find-button");

function handleFind()
{
   const matches = visibleFilms(films, genreSelect.value, decadeSelect.value);
   console.table(matches);
}

findButton.addEventListener("click",handleFind);

function makeFilmCard(film)
{
    const card = document.createElement("article");
    card.className = "film-card";
    const heading = document.createElement("h2");
    heading.textContent = `${film.title} (${film.year})`;
    const note = document.createElement("p"); 
    note.textContent = film.note;
    card.append(heading,note);
    return card;
}

const card = makeFilmCard(film);
results.replaceChildren(card);