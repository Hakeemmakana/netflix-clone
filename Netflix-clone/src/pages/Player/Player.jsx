import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom';
import { useWishlist } from '../../components/Context/WishlistContext';


const Player = () => {

  const { addToWishlist } = useWishlist()

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMjA4YWQzNDM1MzY2MzRhODgzMmVkOWM2YTNhMGQ5NiIsIm5iZiI6MTc2Mzc0MjAwMy44NjA5OTk4LCJzdWIiOiI2OTIwOTEzMzgyMDI0M2FmYTgyMWFjYjAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.2MXSpl7nLSqHkQiAZJ6DZkgzEeczZszZ-a_8-sBnq-k'
    }
  };
  const { id } = useParams();
  const navigate = useNavigate()
  const [apiData, setApiData] = useState({
    name: '',
    key: '',
    published_at: '',
    typeof: ''
  })
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))
      .catch(err => console.error(err));
  }, [])
  function click(){
    addToWishlist({
            id,
            name: apiData.name,
            key: apiData.key,
            type: apiData.type,
            published_at: apiData.published_at
          })
  }

  return (
    <div className='player'>
      <img src={back_arrow_icon} onClick={() => { navigate(-2) }} alt="" />
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`}
        width='90%' height='90%'
        title='trailer' frameBorder='0' allowFullScreen ></iframe>
      <div className="player-info">
        <p>{apiData.published_at}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
        <p onClick={() =>
          
          click()
        } style={{ fontSize: "24px", color: "red", cursor: 'pointer' }}>♡</p>
      </div>
    </div>
  )
}

export default Player
