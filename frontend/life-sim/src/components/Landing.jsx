import React,{useEffect, useRef} from 'react'
import '../App.css'
import bg_music from '../assets/bg_music.mp3'

function Landing() {
  const audioRef=useRef(null);

  const playAudio = () =>{
    audioRef.current.play();
  };

  useEffect(()=>{
    playAudio();
    console.log("Audio Works");
    audioRef.current.muted=false;
  },[]);

  return (
    <div className="relative bg-[#FEF3E2] w-full h-screen overflow-hidden">
      <div className="bg-blob bg-[#FAB12F] -top-25 -left-25"></div>
      <div className="bg-blob bg-[#FA812F] -bottom-30 -right-25 animation-delay-2000"></div>
      <div className="bg-blob bg-[#DD0303] top-[30%] left-[60%] animation-delay-4000"></div>

      <audio ref={audioRef} src={bg_music} loop autoPlay={true} muted></audio>

      <div className="relative z-10 flex flex-col w-full items-center justify-center h-[90vh] text-center px-4">
        
        <h1 className="happy-monkey-regular text-8xl mb-4 text-[#DD0303]">
          LifeSim
        </h1>

        <p className="happy-monkey-regular text-xl mb-8 text-[#f86300] max-w-2xl">
          A fast, anonymous life-choice simulator where every decision shapes who you become.
        </p>

        <button
          className="
            happy-monkey-regular text-lg
            text-[#FAB12F]
            px-6 py-3
            rounded-xl
            relative
            overflow-hidden
            bg-[#DD0303]
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-xl
            hover: cursor-pointer
          "
        >
          <span
            className="
              absolute inset-0
              bg-linear-to-r from-[#DD0303] to-[#FA812F]
              translate-x-full
              group-hover:translate-x-0
              transition-transform
              duration-500 
            "
          ></span>

          <span className="relative z-10">
            Start a New Life!
          </span>
        </button>

      </div>
    </div>
  )
}

export default Landing
