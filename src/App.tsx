import About from './components/About';
import BackToTop from './components/BackToTop';
import Commitments from './components/Commitments';
import Footer from './components/Footer';
import Government from './components/Government';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Navbar from './components/Navbar';
import Presidency from './components/Presidency';
import Program from './components/Program';
import Roadmap from './components/Roadmap';
import Rules from './components/Rules';
import { NAV_ITEMS } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';

const OBSERVED_IDS = ['inicio', ...NAV_ITEMS.map((item) => item.id)];

export default function App() {
  const activeId = useActiveSection(OBSERVED_IDS);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
      >
        Saltar al contenido
      </a>
      <Navbar activeId={activeId} />
      <main id="contenido">
        <Hero />
        <About />
        <Government />
        <Presidency />
        <Program />
        <Commitments />
        <Rules />
        <Roadmap />
        <Manifesto />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
