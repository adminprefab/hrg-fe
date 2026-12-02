import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const FILM_SRC = "/assets/hrg-hero-film-v3.mp4";
const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)";

function ensureManualSource(video) {
  // Reduced-motion users get the poster until they choose to play.
  if (!video.currentSrc) video.src = FILM_SRC;
}

export default function HeroFilm() {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const inViewRef = useRef(false);
  const pausedByUser = useRef(false);
  const reducedMotion = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [withSound, setWithSound] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    const video = videoRef.current;
    if (!box || !video) return undefined;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotion.current = motion;
    const playQuietly = () => {
      if (!inViewRef.current || motion.matches || pausedByUser.current || !video.paused) return;
      video.autoplay = true;
      if (!video.currentSrc && video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) video.load();
      video.defaultMuted = true;
      video.muted = true;
      video.play().catch(() => {});
    };
    const syncMotion = () => {
      if (motion.matches) {
        video.autoplay = false;
        video.pause();
      } else playQuietly();
    };
    motion.addEventListener("change", syncMotion);
    if (motion.matches) syncMotion();
    setPlaying(!video.paused && video.readyState >= 3);
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        inViewRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.2;
        if (inViewRef.current) playQuietly();
        else {
          video.autoplay = false;
          video.pause();
          video.muted = true;
          video.loop = true;
          setWithSound(false);
        }
      }, { threshold: 0.2 });
      observer.observe(box);
    } else {
      inViewRef.current = true;
      playQuietly();
    }
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (withSound) {
      video.muted = true;
      video.loop = true;
      setWithSound(false);
      return;
    }
    pausedByUser.current = false;
    video.autoplay = false;
    ensureManualSource(video);
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    setWithSound(true);
    video.play().catch(() => {
      video.muted = true;
      video.loop = true;
      setWithSound(false);
    });
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    video.autoplay = false;
    if (video.paused) {
      ensureManualSource(video);
      video.play().catch(() => {});
    } else video.pause();
  };

  const onEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.loop = true;
    setWithSound(false);
    setPlaying(false);
    if (inViewRef.current && !pausedByUser.current && !reducedMotion.current?.matches) {
      video.play().catch(() => {});
    }
  };

  return (
    <>
      <div className="hrg-film" ref={boxRef}>
        <video
          ref={videoRef}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          poster="/assets/hrg-hero-film-v3-poster.jpg"
          width="1280"
          height="720"
          aria-label="HRG Prefab: how a backyard build comes together, 36 seconds"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={onEnded}
        >
          <source src={FILM_SRC} type="video/mp4" media={MOTION_ALLOWED} />
        </video>
      </div>
      <figcaption className="hrg-film-bar">
        <span>36-SECOND FILM</span>
        <div className="hrg-film-controls" role="group" aria-label="Film controls">
          <button type="button" className="hrg-film-control" onClick={togglePlayback} aria-label={playing ? "Pause film" : "Play film"}>
            {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <button type="button" className="hrg-film-control" onClick={toggleSound} aria-label={withSound ? "Turn sound off" : "Turn sound on"}>
            {withSound ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
            <span>{withSound ? "Sound off" : "Sound on"}</span>
          </button>
        </div>
      </figcaption>
    </>
  );
}
