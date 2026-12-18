import PageHero from "../components/layout/PageHero";
import ServicesOverview from "../components/services/ServicesOverview";
import AuthorizedDealers from "../components/services/AuthorizedDealers";
import ElevatorCatalog from "../components/services/ElevatorCatalog";

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Services"
        title="Sales, installation, maintenance & modernization."
        subtitle="Official dealers of Movilift (Italy) and BSB Asansor (Turkey) delivering end-to-end vertical transport solutions."
        image="/media/images/job.jpeg"
      />
      <ServicesOverview />
      <AuthorizedDealers />
      <ElevatorCatalog />
    </main>
  );
}