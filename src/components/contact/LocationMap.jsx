export default function LocationMap() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-24">
      <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm h-[420px]">
        <iframe
          title="Tunken Elevators Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0442439524454!2d3.358890875076729!3d6.641428221781533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b939280acfa19%3A0xbaa8718dc733a3ab!2s28%20Oladipupo%20Oduwole%20St%2C%20Ojodu%20101233%2C%20Ojodu%2C%20Lagos!5e0!3m2!1sen!2sng!4v1695764620941!5m2!1sen!2sng"
          className="w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}