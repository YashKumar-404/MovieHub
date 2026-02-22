import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react"
import { getPopularMovies, searchMovies } from "../services/api";
import '../css/Home.css'
function Home() {
  const [searchQuery, setSearchQuery] = useState(""); 
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadPopularMovies = async () => {
      try{
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      }
      catch(err) {
        console.log(err);
        setError("Failed to load movies...")
      }
      finally{
        setLoading(false)
      }
    }
    loadPopularMovies();
  }, [])

  const handleSearch = async (e) => {
    e.preventDefault()
    if(!searchQuery.trim()) return
    if(loading) return

    setLoading(true)
    try{
      const searchResults = await searchMovies(searchQuery)
      setMovies(searchResults)
      setError(null)
    } catch(err) {
      console.log(err);
      setError("Failed to load movies...")
    }
    finally{
      setLoading(false)
    }
  }
  return <div className="home">
    <form action="submit" onSubmit={handleSearch} className="search-form">
      <input type="text" className="search-input" placeholder="Search for movies" value={searchQuery} onChange={(e) => {
        setSearchQuery(e.target.value)
      }} />
      <button className="search-button" type="submit">Search</button>
    </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? <div className="loading">Loading...</div> : movies.length > 0 ? (
        <div className="movies-grid">
          {movies.map(movie => <MovieCard movie={movie} key={movie.id}/>)}
        </div>
      ) : (
        <div className="no-movies">No movies found. Try a different search term.</div>
      )}
  </div>
}

export default Home