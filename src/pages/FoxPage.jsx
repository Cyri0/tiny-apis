import { useEffect, useState } from "react"

const FoxPage = () => {
  const [foxImage, setFoxImage] = useState()

  const getFoxImage = () => {
    fetch("https://randomfox.ca/floof/")
    .then(res => res.json())
    .then(data => setFoxImage(data.image))
  }

  useEffect(()=>{

    setTimeout(()=>{
      if(!foxImage){
        getFoxImage()
      }
    }, 1000)

  },[])

  return (
    <main className="foxPage">
      { 
        foxImage ? 
        <img src={foxImage} alt="Rókás kép" /> : 
        <span className="spinner">🦊</span>
      }

      {foxImage && <button onClick={getFoxImage}>➕🦊</button>}
    </main>
  )
}

export default FoxPage