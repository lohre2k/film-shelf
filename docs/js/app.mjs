console.log("Film Shelf is awake - this is a javascript test.")
const subtitle = document.querySelector(".tagline");  /* This is referencing the subtitle from the film shelf. yes its obvious but i still want to note it. */

const movieTitle = "Love Streams";
const wouldRecomend = true;
const releaseYear = 1984;
const caption = `${movieTitle} (${releaseYear})`;

const category = "LOVE"

import { films } from "./films.mjs";
import { visibleFilms } from "./shelf.mjs";

console.table(visibleFilms(films, "horror", " HAU "));

console.log(films.length);
console.log(films[1].genres[0]);
console.log(films[0].genres.includes["love"]);

subtitle.textContent = caption;

console.log(typeof movieTitle, typeof releaseYear, typeof wouldRecomend, category.trim().toLowerCase() === "love");
console.log(caption);