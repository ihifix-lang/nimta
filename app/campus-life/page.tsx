import type { Metadata } from 'next';
import Image from 'next/image';
import CampusGallery from '@/components/CampusGallery';
import CtaBand from '@/components/CtaBand';
import GraduateVoices from '@/components/GraduateVoices';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import VideoShowcase from '@/components/VideoShowcase';
import { campusSpaces, graduateVideos } from '@/lib/data/campus';
import { images } from '@/lib/data/images';

export const metadata: Metadata = {
  title: 'Campus Life',
  description:
    'Take a look around the NIMTA campus in Asokoro, Abuja: computer laboratories, the NAOWA Stitches & Design fashion studio, our students, and campus videos.',
};

export default function CampusLifePage() {
  return (
    <>
      <PageHero
        breadcrumb="Campus Life"
        kicker="See where you will learn."
        title="Campus Life at NIMTA"
        description="Real photographs and footage from our campus on Mambilla Barracks Road, Asokoro, Abuja. Walk through the labs, the studios and the courtyard before you ever set foot here."
      />

      <Reveal className="sec">
        <div className="wrap">
          <div className="about-g">
            <div className="about-imgs">
              <div className="cl-hero-img">
                <Image
                  quality={90}
                  src={images.campus.exterior}
                  alt="Main building of the NAOWA Institute of Management and Technology, Abuja"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 560px"
                  className="img-slot-photo"
                />
              </div>
              <div className="about-cred">
                <b>Asokoro, Abuja</b>
                <span>Mambilla Barracks Road. A NAOWA institution.</span>
              </div>
            </div>
            <div>
              <div className="kicker">The Campus Experience</div>
              <h2 className="h-major">
                A campus built for doing the work.
              </h2>
              <p className="lede" style={{ margin: '22px 0 18px' }}>
                NIMTA is not a lecture theatre. It is a set of working spaces:
                computer laboratories, a fully equipped fashion studio, training
                rooms and a bakery, all arranged around a quiet central courtyard.
                You will spend your days at a workstation, a sewing machine or a
                counter, not at the back of a hall.
              </p>
              <div className="cl-jump">
                {campusSpaces.map((space, index) => (
                  <a key={space.title} href={`#space-${index + 1}`}>
                    {space.title}
                  </a>
                ))}
                <a href="#videos">Campus Videos</a>
                <a href="#photos">Photo Gallery</a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="sec sec-alt">
        <div className="wrap">
          <div className="sec-head">
            <div className="kicker">Where You Will Train</div>
            <h2 className="h-major">Labs, studios and the spaces in between.</h2>
          </div>
          <div className="cl-spaces">
            {campusSpaces.map((space, index) => (
              <Reveal
                key={space.title}
                as="article"
                className={`cl-space${index % 2 === 1 ? ' cl-space--reverse' : ''}`}
              >
                <div className="cl-mosaic" id={`space-${index + 1}`}>
                  {space.images.map((src, imageIndex) => (
                    <div key={src} className="cl-mosaic-cell">
                      <Image
                        quality={90}
                        src={src}
                        alt={space.alts[imageIndex]}
                        fill
                        sizes={
                          imageIndex === 0
                            ? '(max-width: 900px) 100vw, 580px'
                            : '(max-width: 900px) 50vw, 290px'
                        }
                        className="img-slot-photo"
                      />
                    </div>
                  ))}
                </div>
                <div className="cl-space-body">
                  <div className="about-prog-dept">{space.kicker}</div>
                  <h3 className="about-prog-title">{space.title}</h3>
                  <p>{space.description}</p>
                  <ul className="cl-points">
                    {space.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-ink" id="videos">
        <div className="wrap">
          <div className="sec-head">
            <div className="kicker">Campus in Motion</div>
            <h2 className="h-major">Watch before you visit.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              Short films recorded on campus. Start with the full walk-through,
              then pick any clip from the list.
            </p>
          </div>
          <VideoShowcase />
        </div>
      </section>

      <section className="sec" id="photos">
        <div className="wrap">
          <div className="sec-head">
            <div className="kicker">Photo Gallery</div>
            <h2 className="h-major">Every photo here was taken on our campus.</h2>
            <p className="lede" style={{ marginTop: 20 }}>
              Filter by space, or tap any photo to view it full screen.
            </p>
          </div>
          <CampusGallery />
        </div>
      </section>

      {graduateVideos.length > 0 ? (
        <Reveal className="sec sec-alt">
          <div className="wrap">
            <div className="sec-head">
              <div className="kicker">Graduate Voices</div>
              <h2 className="h-major">Hear it from our graduates.</h2>
            </div>
            <GraduateVoices />
          </div>
        </Reveal>
      ) : null}

      <CtaBand
        title={
          <>
            Seen enough?
            <br />
            Come and see it in person.
          </>
        }
        description="Apply today, or visit us on Mambilla Barracks Road, Asokoro, Abuja."
        primaryHref="/apply/standard"
        primaryLabel="Start Your Application"
        secondaryHref="/programmes"
        secondaryLabel="Explore Programmes"
        imageSrc={images.campus.studentsCohort}
        imageAlt="NIMTA fashion students in red uniforms with their facilitator"
      />
    </>
  );
}
