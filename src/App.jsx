import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Services from './components/Services';
import Barbers from './components/Barbers';
import Shop from './components/Shop';
import Space from './components/Space';
import Booking from './components/Booking';
import Membership from './components/Membership';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gentry-stone">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Services />
        <Barbers />
        <Shop />
        <Space />
        <Booking />
        <Membership />
        <Testimonials />
        <Location />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
