'use client';

import { useEffect, useRef, useState } from 'react';
import { publishedCampusVideos } from '@/lib/data/campus';

type VideoShowcaseProps = {
  /** Limit the playlist length (the featured video is always included). */
  limit?: number;
};

export default function VideoShowcase({ limit }: VideoShowcaseProps) {
  const videos = limit ? publishedCampusVideos.slice(0, limit) : publishedCampusVideos;
  const [activeId, setActiveId] = useState(videos[0]?.id);
  const autoplay = useRef(false);
  const playerRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (autoplay.current) {
      playerRef.current?.play().catch(() => {});
    }
  }, [activeId]);

  if (videos.length === 0) return null;

  const active = videos.find((video) => video.id === activeId) ?? videos[0];

  return (
    <div className="vs">
      <div className="vs-main">
        <div className="vs-player">
          <video
            key={active.id}
            ref={playerRef}
            src={active.src}
            poster={active.poster}
            controls
            playsInline
            preload="none"
          >
            Your browser does not support embedded video.
          </video>
        </div>
        <div className="vs-meta">
          <span className="vs-cat">{active.category}</span>
          <h3>{active.title}</h3>
          <p>{active.description}</p>
        </div>
      </div>

      <ul className="vs-list" aria-label="More campus videos">
        {videos.map((video) => {
          const isActive = video.id === active.id;
          return (
            <li key={video.id}>
              <button
                type="button"
                className={`vs-item${isActive ? ' on' : ''}`}
                aria-current={isActive}
                onClick={() => {
                  autoplay.current = true;
                  setActiveId(video.id);
                }}
              >
                <span className="vs-thumb">
                  {video.poster ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={video.poster} alt="" loading="lazy" />
                  ) : null}
                  <span className="vs-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  {video.duration ? <span className="vs-dur">{video.duration}</span> : null}
                </span>
                <span className="vs-item-t">
                  <span className="vs-item-cat">{video.category}</span>
                  <span className="vs-item-title">{video.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
