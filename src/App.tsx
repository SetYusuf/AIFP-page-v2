import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import Mission from './components/Mission';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-milk text-sprout font-body min-h-screen antialiased">
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <UseCases />
      <Mission />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
