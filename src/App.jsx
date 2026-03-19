import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import FeaturedProperties from "./components/FeaturedProperties";
import ServicesRow from "./components/ServicesRow";
import PropertyHighlight from "./components/PropertyHighlight";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import AboutSection from "./components/AboutSection";
import PropertyModal from "./components/PropertyModal";

function App() {
  const [filters, setFilters] = useState({
    type: "",
    location: "",
    price: "",
  });

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("");

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <SearchBar filters={filters} setFilters={setFilters} />
        <FeaturedProperties
          filters={filters}
          setSelectedProperty={setSelectedProperty}
        />
        <AboutSection />
        <ServicesRow />
        <PropertyHighlight
          onOpenContactModal={() => {
            setContactSubject("Villa Panorama");
            setIsContactModalOpen(true);
          }}
        />
        <CTASection
          isContactModalOpen={isContactModalOpen}
          setIsContactModalOpen={setIsContactModalOpen}
          contactSubject={contactSubject}
          onOpenGeneralContact={() => {
            setContactSubject("");
            setIsContactModalOpen(true);
          }}
        />
      </main>

      <Footer />

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
}

export default App;