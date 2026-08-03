"use client"
import React, { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import playBtn from '@/assets/images/PlayBtn.svg'
import play from '@/assets/images/play.svg'

const VideoProjector = ({
  videoClassName = 'w-full mx-auto rounded-[40px] border-2 border-[#1F95FF] shadow-[0px_17px_23px_0px_#0000000D]',
  videoSrc = "/videos/overview.mp4",
  videoType = "video/mp4"
}) => {
  const [isMuted, setIsMuted] = useState(true)
  const [showPlayButton, setShowPlayButton] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasUserPlayed, setHasUserPlayed] = useState(false)

  const videoRef = useRef(null)

  const resolvedVideoSrc =
    typeof videoSrc === 'string'
      ? videoSrc
      : videoSrc?.src || "/videos/overview.mp4"

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handlePlay = () => {
      setIsPlaying(true)

      // Hide only if user interacted
      if (hasUserPlayed) {
        setShowPlayButton(false)
      }
    }

    const handlePause = () => {
      setIsPlaying(false)
      setShowPlayButton(true)
    }

    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)

    return () => {
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
    }
  }, [hasUserPlayed])


  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.playsInline = true

    video.play().catch(() => {
      setShowPlayButton(true)
    })

    setShowPlayButton(true)
  }, [])


  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // ✅ Only autoplay if user has NOT interacted
          if (!hasUserPlayed) {
            video.play().catch(() => {})
            setShowPlayButton(true) // keep visible
          }
        } else {
          video.pause()
          setShowPlayButton(true)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [hasUserPlayed])


  const handlePlayWithSound = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = false
    video.play()

    setIsMuted(false)
    setHasUserPlayed(true)
    setShowPlayButton(false)
  }


  const handleVideoClick = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play()
      setHasUserPlayed(true)
    } else {
      video.pause()
    }
  }

  return (
    <div className="w-full mx-auto relative px-4 xl:px-0 max-w-[960px] py-8 lg:py-[80px] bg-[#FFFFFF0D] rounded-[38px] flex">
      <div className="w-full flex flex-col items-center justify-center relative">
        {showPlayButton && (
          <button onClick={handlePlayWithSound} type="button" className="bg-white/30 backdrop-blur-md rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
            <Image src={playBtn} alt="playBtn" className="h-20 w-auto animate-[spin_7s_linear_infinite]" />
            <Image src={play} alt="play" className="h-5 w-auto absolute" />
          </button>
        )}

        <video ref={videoRef} onClick={handleVideoClick} className={`${videoClassName} max-h-[80vh]`} muted autoPlay loop playsInline preload="auto">
          <source src={resolvedVideoSrc} type={videoType} />
        </video>

      </div>
    </div>
  )
}

export default VideoProjector