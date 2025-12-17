import Hero from "../components/Contact/Hero";
import Form from "../components/Contact/Form";

const Contact = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#0B2E33]">
        <Hero />
      </section>

      {/* Contact Form */}
      <Form />
    </>
  );
};

export default Contact;
