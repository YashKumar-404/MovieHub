import './css/App.css'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/home'
import Favourites from './pages/Favourites'
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
      <Routes>
        <Route path="/" element = {<Home />} />
        <Route path="/home" element = {<Home />} />
        <Route path="/favourites" element = {<Favourites />} />
      </Routes>
      </main>
    </MovieProvider>
  )
}

export default App

/*

  <MovieCard movie={{title : "Cars 4", releasedate : "October 14, 2025", url : "...src/images/cars4.jpeg"}} />
  <MovieCard movie={{title : "Kunfu-Panda 4", releasedate : "March 15, 2024", url : "...src/images/kungfupanda4.jpeg"}} />

*/