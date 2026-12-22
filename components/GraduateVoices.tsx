import { graduateVideos } from '@/lib/data/campus';
import { testimonials } from '@/lib/data/home';

function initials(name: string) {
  return name
    .replace(/\./g, '')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function GraduateVoices() {
  if (graduateVideos.length > 0) {
    return (
      <div className="gv-g">
        {graduateVideos.map((video) => (
          <figure key={video.src} className="gv">
            <div className="gv-player">
              <video
                src={video.src}
                poster={video.poster}
                controls
                playsInline
                preload="none"
              />
            </div>
            <figcaption className="gv-cap">
              {video.quote ? <p className="gv-q">&ldquo;{video.quote}&rdquo;</p> : null}
              <div className="voice-n">{video.name}</div>
              <div className="voice-r">
                {video.programme}
                {video.year ? ` · ${video.year}` : ''}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div className="voices-g">
      {testimonials.map((voice) => (
        <div key={voice.name} className="voice">
          <p className="voice-x">{voice.quote}</p>
          <div className="voice-a">
            <div className="voice-av voice-av--initials" aria-hidden="true">
              {initials(voice.name)}
            </div>
            <div>
              <div className="voice-n">{voice.name}</div>
              <div className="voice-r">{voice.role}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
