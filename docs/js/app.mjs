console.log("Film Shelf is awake - this is a javascript test.")

import { films } from "./films.mjs";
import { chooseOne, visibleFilms, recordPick } from "./shelf.mjs";

let recentIds =  loadHistory();



const subtitle = document.querySelector(".tagline");  
/* This is referencing the subtitle from the film shelf. yes its obvious but i still want to note it. */



const results = document.querySelector(".movie-results");
const heading = document.createElement("h2");





const genreSelect = document.querySelector("#genre");
const decadeSelect = document.querySelector("#decade");
const findButton = document.querySelector(".find-button");

function loadHistory()
{
    try {
        const data = JSON.parse(localStorage.getItem("film-shelf-history") || "[]");
        
        if (!Arrayl.isArray(data)){
            return [];
        }
        return data.filter(id => typeof id === "string" && 
                           films.some(film => film.id === id)).slice(0, 5);
    } 
    
    catch 
    {
        return[];
    }
}

function saveHistory() 
{
    try {
        localStorage.setItem("film-shelf-history", JSON.stringify(recentIds));
        
    }

    catch {
        console.warn("History was not saved.");
    }
}


function renderHistory()
{
    const nodes = [];
    for (const id of recentIds) {
        const film = films.find(item => item.id === id);
        if(!film){
          continue;  
        } 
        const li = document.createElement("li");
        li.textContent = `${film.title} (${film.year})`;
        nodes.push(li);
        saveHistory();
        
        
    }
    
    document.querySelector(".recent-picks").replaceChildren(...nodes);
    
}

function handleFind()
{
   const matches = visibleFilms(films, genreSelect.value, decadeSelect.value);

   const film = chooseOne(matches);
    if(film === null){
        results.textContent = "No matching films. Try a different genre or decade.";
        return;
    }
    
    results.replaceChildren(makeFilmCard(film));
    recentIds = recordPick(recentIds, film.id);
   
    
}

findButton.addEventListener("click",handleFind);

function makeFilmCard(film)
{
    renderHistory();
    const card = document.createElement("article");
    card.className = "film-card";
    const heading = document.createElement("h2");
    heading.textContent = `${film.title} (${film.year})`;
    const note = document.createElement("p"); 
    note.textContent = film.note;
    card.append(heading,note);
    
    return card;
    
}

