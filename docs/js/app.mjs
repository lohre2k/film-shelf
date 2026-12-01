console.log("Film Shelf is awake - this is a javascript test.")
const subtitle = document.querySelector(".tagline");  /* This is referencing the subtitle from the film shelf. yes its obvious but i still want to note it. */

const movieTitle = "Love Streams";
const wouldRecomend = true;
const releaseYear = 1984;
const caption = `${movieTitle} (${releaseYear})`;

const category = "LOVE"

subtitle.textContent = caption;

console.log(typeof movieTitle, typeof releaseYear, typeof wouldRecomend, category.trim().toLowerCase() === "love");
console.log(caption);