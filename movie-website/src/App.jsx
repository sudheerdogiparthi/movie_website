import React,{useState,useEffect, use} from "react";
import "./App.css";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";
import mockMovies from "./data/mockMovies";
import Header from "./components/Header";


const MOVIE_INITIAL=20;
const MOVIE_PER_LOAD=10;

const App = () => {
const [movies, setMovies]=useState([]);
const [visibleCount, setVisibleCount]=useState(MOVIE_INITIAL);
const [modalMovie, setModalMovie]=useState(null);
const [searchTerm,setSearchTerm]=useState("");
const [sortYear,setSortYear]=useState(null);
const [darkMode,setDarkMode]=useState(false);
console.log(darkMode);

  useEffect(() => {
    setMovies(mockMovies);
  }, []);
  const handleMoreMovies=()=>{
    setVisibleCount((prev)=>prev + MOVIE_PER_LOAD);
  };

  const filteredMovies=movies.filter((movie)=>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  ); 

  if(sortYear==="asc"){
    filteredMovies.sort((a,b)=>a.year - b.year);
  }else if(sortYear==="dsc"){
    filteredMovies.sort((a,b)=>b.year - a.year);
  }

  const displayedMovies=filteredMovies.slice(0,visibleCount);
  
  return (
  <div className={darkMode ? "app dark":"app"}>
    
    <Header searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            sortYear={sortYear} 
            setSortYear={setSortYear} 
            darkMode={darkMode}
            setDarkMode={setDarkMode}/>

    <div className="movie-list">
      {
        displayedMovies.map((movie)=>(
        <MovieCard key={movie.id} movie={movie} openModal={setModalMovie}/>
      ))}
    </div>

    {
      visibleCount< movies.length && (
        <div className="load-more-container">
      <button onClick={handleMoreMovies} className="load-more-btn">Show More</button>
    </div>
      )
    }

    {
      modalMovie && (
        <MovieModal movie={modalMovie} closeModal={()=>setModalMovie(null)}/>
      )}
  </div>
  );
};
export default App;