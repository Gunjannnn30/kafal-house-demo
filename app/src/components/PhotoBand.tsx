import bakePhoto from '../assets/photos/bake.jpg';
import beansPhoto from '../assets/photos/beans.jpg';
import pourPhoto from '../assets/photos/pour.jpg';
import { Reveal } from './Reveal';

const shots = [
  { src: pourPhoto, alt: 'Coffee being poured from a kettle into a cup', caption: 'Poured to order' },
  { src: beansPhoto, alt: 'Freshly roasted coffee beans', caption: 'Tuesday’s roast' },
  { src: bakePhoto, alt: 'Croissants cooling on a tray', caption: 'Out of the oven at seven' },
];

export function PhotoBand() {
  return (
    <section className="section" aria-label="Photographs of the café">
      <div className="shell">
        <Reveal>
          <div className="band">
            {shots.map((shot) => (
              <figure key={shot.caption}>
                <div className="band__photo">
                  <img src={shot.src} alt={shot.alt} loading="lazy" />
                </div>
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
