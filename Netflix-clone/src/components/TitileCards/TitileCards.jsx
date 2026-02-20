import React, { useEffect, useState } from 'react'
import './TitileCards.css'
import { useRef } from 'react'
import card_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'
const TitileCards = ({title,category}) => {

  const cardRef=useRef()
  const [apiData,setApiData]=useState([])

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMjA4YWQzNDM1MzY2MzRhODgzMmVkOWM2YTNhMGQ5NiIsIm5iZiI6MTc2Mzc0MjAwMy44NjA5OTk4LCJzdWIiOiI2OTIwOTEzMzgyMDI0M2FmYTgyMWFjYjAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.2MXSpl7nLSqHkQiAZJ6DZkgzEeczZszZ-a_8-sBnq-k'
  }
};


const handleWheel=(event)=>{
event.preventDefault()
  cardRef.current.scrollLeft+=event.deltaY 

}
  useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${category?category:'now_playing'}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

    cardRef.current.addEventListener('wheel',handleWheel)
  },[])
  return (
    <div className='title-cards '>
      <h2>{title?title:'Popular on Netflix'}</h2>
      <div className="card-list" ref={cardRef}>
        {apiData.map((card,index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path } alt="" />
            <p>{card.original_title}</p>

          </Link>
        })}
      </div>
    </div>
  )
}

export default TitileCards
