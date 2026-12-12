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

export function recordPick(history,id)
{
    const updatedHistory = [id, ...history].slice(0,5);  
    return updatedHistory;
    
}

 /* This function is responsible for filtering the movies according to the user's genre and decades choices*/
export function visibleFilms(catalog, genre, decade) {
    const matches = [];

    for (const film of catalog) {
        const matchesGenre =
            genre === "all" || film.genres.includes(genre);

        const matchesDecade = /* It checks the movie's year, and if it is between the selected decade, it passes.  */
            decade === "all" || 
            (
                film.year >= Number(decade) &&
                film.year < Number(decade) + 10
            );

        if (matchesGenre && matchesDecade) {
            matches.push(film);
        }
    }

    return matches;
}

export function chooseOne(items, random = Math.random) {
    if (items.length === 0 ) return null;
    const index = Math.floor(random() * items.length);
    return items[index];
    
}
