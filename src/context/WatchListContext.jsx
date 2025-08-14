import { createContext, useState, useEffect } from "react";
export const WatchListContext = createContext();

// const WatchListContext = createContext()

export const WatchListProvider = ({children}) => {
    const [watchlist, setWatchlist] = useState([])
    const [genreList, setGenreList] = useState([])
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    useEffect(() => {
        let url = `https://api.themoviedb.org/3/genre/movie/list?api_key=0bae9de54caa22c9e1e5671d074ca057`;
        
        fetch(url)
          .then((response) => response.json())
          .then((data) => setGenreList(data.genres || []));
      }, [page, search])

    const toggleWatchlist = (movie)=>{
        const index =  watchlist.findIndex((m)=>m.id === movie.id)

        if (index === -1){
            setWatchlist([...watchlist,movie]);
        }else {
            setWatchlist([...watchlist.slice(0, index),...watchlist.slice(index+1),])
        }
    }

    return (
        <WatchListContext.Provider value={{
            watchlist, toggleWatchlist, genreList
        }}>{children}</WatchListContext.Provider>
    )
}