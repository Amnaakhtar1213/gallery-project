import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Gallery = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

const clickMe = async () => {
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
  setUserData(response.data);
  }
 
  useEffect(function(){
      clickMe()
  }, [index])


  let printData = "Loading..."

  if(userData.length > 0){
    printData = userData.map(function(elem, idx){

      return <div key={idx}>
        <a href={elem.url} target="_blank">
          <div className="h-60 w-64 overflow-hidden rounded-xl">
        <img className="h-full w-full object-cover " src={elem.download_url} alt=""/>
      </div>
      <h2 className="text-white text-lg">{elem.author}</h2>
        </a>
      </div>;
      
    })
  }

  return (
    <div className="bg-black overflow-auto px-20 py-10 h-screen">
      <h1 className="text-white font-bold text-4xl flex items-center justify-center mb-8">UNSPLASH PHOTO GALLERY</h1>
      <div className="flex flex-wrap gap-5 font-bold">{printData}</div>

      <div className="flex justify-center items-center border-t-1 border-gray-900 gap-5 p-4 mt-5">
        <button onClick={() => {
          if(index > 1){
            setIndex(index - 1)
          }
        }} className="bg-white text-black px-6 py-1 rounded-2xl font-bold text-xl active:scale-95">Prev</button>

        <h2 className="text-white">Page {index}</h2>

         <button onClick={() => {
          setIndex(index + 1)
         }} className="bg-white text-black px-6 py-1 rounded-2xl font-bold active:scale-95 text-xl">Next</button>
      </div>
    </div>

   
  )
}

export default Gallery
