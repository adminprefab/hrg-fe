import React, { useEffect, useRef, useState } from "react";

// 45-second hero film. Plays muted and looped while on screen; the button
// restarts it once with sound, then it returns to the quiet loop.
export default function HeroFilm() {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const soundRef = useRef(false);
  const [withSound, setWithSound] = useState(false);

  const calm = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const quiet = () => {
    const video = videoRef.current;
    soundRef.current = false;
    setWithSound(false);
    if (video) { video.muted = true; video.loop = true; }
  };

  useEffect(() => {
    const box = boxRef.current;
    const video = videoRef.current;
    if (!box || !video || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !calm() && video.paused && !soundRef.current) {
        video.play().catch(() => {});
      } else if (!entry.isIntersecting && !video.paused) {
        video.pause();
      }
    }, { threshold: 0.5 });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (soundRef.current) { quiet(); return; }
    soundRef.current = true;
    setWithSound(true);
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    video.play().catch(quiet);
  };

  const onEnded = () => {
    quiet();
    if (!calm()) videoRef.current?.play().catch(() => {});
  };

  return (
    <div className="hrg-film" ref={boxRef}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/hrg-hero-film-poster.jpg"
        width="1280"
        height="720"
        aria-label="HRG Prefab: how a backyard build comes together, 45 seconds"
        onEnded={onEnded}
      >
        <source src="/assets/hrg-hero-film.mp4" type="video/mp4" />
      </video>
      <button type="button" className="hrg-film-sound" aria-pressed={withSound} onClick={toggleSound}>
        {withSound ? "Mute" : "Play with sound"}
      </button>
    </div>
  );
}
