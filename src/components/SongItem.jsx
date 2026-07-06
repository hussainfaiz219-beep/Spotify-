import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { PlayerContext } from './Context/PlayerContext'

const SongItem = ({ image, name, desc,id }) => {

const { playWithId }= useContext(PlayerContext);

  return (
    <div onClick={()=>playWithId(id)} className="group relative min-w-[195px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]">

      <img className="rounded w-full" src={image} alt="" />

      {/* Play Button */}
      <button
        className="absolute bottom-24 right-5 bg-green-500 p-3 rounded-full
        opacity-0 translate-y-3
        group-hover:opacity-100 group-hover:translate-y-0
        transition-all duration-300 shadow-lg"
      >
        <img
          className="w-5"
          src={assets.play_icon}
          alt="Play"
        />
      </button>

      <p className="font-bold mt-2">{name}</p>
      <p className="text-slate-200 text-sm">{desc}</p>
    </div>
  )
}

export default SongItem