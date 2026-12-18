import PageHero from "../components/layout/PageHero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";
import LocationMap from "../components/contact/LocationMap";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact Us"
        title="Get in touch with our team."
        subtitle="Request a quote, schedule maintenance, or speak with our engineering support desk."
        image="/media/images/control.jpeg"
      />

      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <LocationMap />
    </main>
  );
}