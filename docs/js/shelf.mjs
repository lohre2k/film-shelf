export function searchTitles(records, rawQuery)
{
    const query = rawQuery.trim().toLowerCase();    /* It takes the user's input and trims it to lowercase. " LOVE " becomes "love" */
    const horrorFilms = films.filter(film => film.genres.includes("horror"));
    const names = horrorFilms.map(film => film.title);
    const matches = [];
    
    for (const film of records) {
        if(film.title.toLowerCase().includes(query)) 
        {
            matches.push(film);
        }
    }
    console.log(names);
    return matches;
}


 /* This function is responsible for filtering the movies according to the user's query */
export function visibleFilms(catalog, genre, query)
{
    const searchText = query.trim().toLowerCase();
    const matches = [];
    
    for (const film of catalog) {
        const matchesGenre = genre === "all" || film.genres.includes(genre);
        const titleText = film.title.trim().toLowerCase();
        const matchesTitle = titleText.includes(searchText);
        
        if (matchesGenre && matchesTitle){
            matches.push(film);
        }
        
        
    }
    
    return matches;
    
}