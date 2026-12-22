'use client';

import { useEffect, useRef, useState } from 'react';
import { heroVideo } from '@/lib/data/hero-video';

export default function HeroVisual() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientRef = useRef<HTMLCanvasElement>(null);
  // True when the video was paused automatically because the hero scrolled out of view.
  const pausedByScrollRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [heardFromStart, setHeardFromStart] = useState(false);

  // Autoplay silently, unless the visitor prefers reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => setPlaying(false));
    }
  }, []);

  // Pause when the hero scrolls out of view; resume on return if it was playing.
  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!entry.isIntersecting) {
          if (!video.paused) {
            pausedByScrollRef.current = true;
            video.pause();
          }
        } else if (pausedByScrollRef.current) {
          pausedByScrollRef.current = false;
          video.play().catch(() => undefined);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Soft, blurred copy of the picture that fills the space around the full video.
  useEffect(() => {
    const video = videoRef.current;
    const canvas = ambientRef.current;
    const ctx = canvas?.getContext('2d');
    if (!video || !canvas || !ctx) return;
    let frameId = 0;
    const drawVideo = () => {
      if (video.readyState >= 2) ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    };
    const loop = () => {
      drawVideo();
      if (!video.paused && !video.ended) frameId = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(loop);
    };
    const poster = new Image();
    poster.onload = () => {
      if (video.readyState < 2) ctx.drawImage(poster, 0, 0, canvas.width, canvas.height);
    };
    poster.src = heroVideo.poster;
    video.addEventListener('play', start);
    video.addEventListener('seeked', drawVideo);
    video.addEventListener('loadeddata', drawVideo);
    if (!video.paused) start();
    return () => {
      cancelAnimationFrame(frameId);
      video.removeEventListener('play', start);
      video.removeEventListener('seeked', drawVideo);
      video.removeEventListener('loadeddata', drawVideo);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByScrollRef.current = false;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  const enableSound = (video: HTMLVideoElement) => {
    video.muted = false;
    setMuted(false);
    // The first time sound is turned on, start the message from the beginning.
    if (!heardFromStart) {
      video.currentTime = 0;
      setHeardFromStart(true);
    }
    if (video.paused) video.play().catch(() => undefined);
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted) {
      enableSound(video);
    } else {
      video.muted = true;
      setMuted(true);
    }
  };

  // Full screen shows the whole (uncropped) frame with the browser's own controls.
  const openFullscreen = () => {
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!video) return;
    enableSound(video);
    video.controls = true;
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {
        video.controls = false;
      });
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const hideControls = () => {
      if (!document.fullscreenElement) video.controls = false;
    };
    const syncMuted = () => setMuted(video.muted);
    document.addEventListener('fullscreenchange', hideControls);
    video.addEventListener('webkitendfullscreen', hideControls);
    video.addEventListener('volumechange', syncMuted);
    return () => {
      document.removeEventListener('fullscreenchange', hideControls);
      video.removeEventListener('webkitendfullscreen', hideControls);
      video.removeEventListener('volumechange', syncMuted);
    };
  }, []);

  return (
    <div className="hero-visual">
      <div className="hero-img hero-img--video" ref={frameRef}>
        <canvas ref={ambientRef} className="hero-ambient" width={32} height={18} aria-hidden="true" />
        <video
          ref={videoRef}
          className="hero-video"
          poster={heroVideo.poster}
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={heroVideo.title}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={heroVideo.src} type="video/mp4" />
        </video>
        <span className="hero-vid-tag">{heroVideo.label}</span>
        <div className="hero-vid-ctrls">
          <button
            type="button"
            className="hero-vid-btn"
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 001.5.86l11-6.5a1 1 0 000-1.72l-11-6.5A1 1 0 008 5.5z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="hero-vid-btn hero-vid-btn--sound"
            onClick={toggleSound}
            aria-pressed={!muted}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9h4l5-4v14l-5-4H4z" />
              {muted ? (
                <path d="M17 9l4 6M21 9l-4 6" className="hero-vid-stroke" />
              ) : (
                <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" className="hero-vid-stroke" />
              )}
            </svg>
            <span>{muted ? 'Sound on' : 'Mute'}</span>
          </button>
          <button
            type="button"
            className="hero-vid-btn"
            onClick={openFullscreen}
            aria-label="Watch full screen"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" className="hero-vid-stroke" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
