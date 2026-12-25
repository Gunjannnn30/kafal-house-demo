import { useState } from 'react';
import { About } from './components/About';
import { Collections } from './components/Collections';
import { DishGrid } from './components/DishGrid';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MobileBar } from './components/MobileBar';
import { Nav } from './components/Nav';
import { Offer } from './components/Offer';
import { Reserve } from './components/Reserve';

export default function App() {
  const [query, setQuery] = useState('');

  return (
    <>
      <Nav query={query} onQuery={setQuery} />
      <main>
        <Hero query={query} onQuery={setQuery} />
        <Collections />
        <DishGrid query={query} />
        <Offer />
        <About />
        <Reserve />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
