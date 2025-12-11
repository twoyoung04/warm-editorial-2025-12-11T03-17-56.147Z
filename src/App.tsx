import { ReactLenis } from 'lenis/react';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Feed } from './sections/Feed';
import { Products } from './sections/Products';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  return (
    <ReactLenis root>
      <div className="min-h-screen w-full overflow-x-hidden bg-bg-primary text-text-primary">
        <Navbar />
        <Hero />
        <About />
        <Feed />
        <Products />
        <Contact />
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
