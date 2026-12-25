import { Board } from './components/Board';
import { Day } from './components/Day';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { MobileBar } from './components/MobileBar';
import { Nav } from './components/Nav';
import { PhotoBand } from './components/PhotoBand';
import { Reserve } from './components/Reserve';
import { Reviews } from './components/Reviews';
import { Story } from './components/Story';
import { Ticker } from './components/Ticker';
import { Visit } from './components/Visit';
import { Why } from './components/Why';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Board />
        <PhotoBand />
        <MenuSection />
        <Story />
        <Why />
        <Day />
        <Reviews />
        <Visit />
        <Reserve />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
