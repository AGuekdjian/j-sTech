import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import PricingKits from "./components/PricingKits";
import WhyChooseUs from "./components/WhyChooseUs";
import Promotion from "./components/Promotion";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen bg-[#F9FAF9]">
      <Header />
      <Hero />
      <section id="servicios">
        <Services />
      </section>
      <section id="kits">
        <PricingKits />
      </section>
      <section id="nosotros">
        <WhyChooseUs />
      </section>
      <Promotion />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
