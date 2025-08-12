import React from 'react'
import './App.css'
import MovieCard from './components/MovieCard'


function App() {
  

  return (
      <>
        <MovieCard 
          title="Hunt Him Down"
          genre="Thriller"
          posterUrl="/image/image.png"
          rating={8.8}
        />
      </>
  )
}

export default App
