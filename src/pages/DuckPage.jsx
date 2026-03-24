import { useEffect, useState } from "react"

const BASE_URL = "https://random-d.uk/api/v2"

const giveMeRandom = (min,max) => {
  return Math.floor(Math.random() * max + min)
}

const DuckPage = () => {
  const [duckGifs, setDuckGifs] = useState()

  useEffect(()=>{
    fetch(BASE_URL + "/list")
    .then(res => res.json())
    .then(data => setDuckGifs(data.gifs))
  },[])

  return (
    <main className="duckPage">
      {
        duckGifs ?
        <img src={BASE_URL + "/" + duckGifs[giveMeRandom(0, duckGifs.length)]} />
        : 
        <span>Quack</span>
      }
    </main>
  )
}

export default DuckPage