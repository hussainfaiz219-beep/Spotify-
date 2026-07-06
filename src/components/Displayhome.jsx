import React,{useRef} from 'react'
import Navbar from './Navbar'
import { songsData } from '../assets/assets'
import { albumsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import SongItem from './SongItem'


const Displayhome = () => {

const albumRef = useRef(null);
const songRef = useRef(null);

const scrollLeft = (ref) => {
  ref.current.scrollBy({
    left: -300,
    behavior: "smooth",
  });
};

const scrollRight = (ref) => {
  ref.current.scrollBy({
    left: 300,
    behavior: "smooth",
  });
};
  
  return (
    <>
      

<Navbar />

<div className="mb-8">
  <div className="flex justify-between items-center mb-5 mt-6 ">
    <h1 className="font-bold text-2xl ">Featured Charts</h1>

    <div className="flex gap-2">
      <button
        onClick={() => scrollLeft(albumRef)}
        className="w-9 h-9 rounded-full bg-[#242424] hover:bg-[#3a3a3a] text-white"
      >
        ◀
      </button>

      <button
        onClick={() => scrollRight(albumRef)}
        className="w-9 h-9 rounded-full bg-[#242424] hover:bg-[#3a3a3a] text-white"
      >
        ▶
      </button>
    </div>
  </div>

  <div
    ref={albumRef}
    className="flex overflow-x-auto scroll-smooth gap-3 scrollbar-hide"
  >
    {albumsData.map((item, index) => (
      <AlbumItem
        key={index}
        name={item.name}
        desc={item.desc}
        id={item.id}
        image={item.image}
      />
    ))}
  </div>
</div>
<div className="mb-8">
  <div className="flex justify-between items-center mb-5 mt-6 ">
    <h1 className="font-bold text-2xl ">Featured Charts</h1>

    <div className="flex gap-2">
      <button
        onClick={() => scrollLeft(albumRef)}
        className="w-9 h-9 rounded-full bg-[#242424] hover:bg-[#3a3a3a] text-white"
      >
        ◀
      </button>

      <button
        onClick={() => scrollRight(albumRef)}
        className="w-9 h-9 rounded-full bg-[#242424] hover:bg-[#3a3a3a] text-white"
      >
        ▶
      </button>
    </div>
  </div>

  <div
    ref={albumRef}
    className="flex overflow-x-auto scroll-smooth gap-3 scrollbar-hide"
  >
   { songsData.map((item,index)=>(<SongItem key={index} name={item.name} desc={item.name} desc={item.desc} id={item.id} image={item.image} />))}

  </div>
</div>


    </>
  )
}

export default Displayhome
