import PageHero from "../components/layout/PageHero";
import CompanyOverview from "../components/about/CompanyOverview";
import LeadershipSection from "../components/about/LeadershipSection";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Us"
        title="Engineering safer vertical mobility across Nigeria."
        subtitle="Discover the story, expertise, and leadership behind Tunken Global Resources Nigeria Limited."
        image="/media/images/elevator1.jpeg"
      />
      <CompanyOverview />
      <LeadershipSection />
    </main>
  );
}