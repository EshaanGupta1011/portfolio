import ContactForm from "../components/ContactForm";
import { TwoMinds } from "../components/scenes";
import { More, useTitle } from "../components/ui";

const Contact = () => {
  useTitle("Contact");
  return (
    <section className="sec contact full dark">
      <div className="wrap">
        <div>
          <h1>Let’s talk.</h1>
          <p className="lead">Great ideas are shared when two minds communicate.</p>
          <TwoMinds />
          <div className="contact-links">
            <More to="https://www.linkedin.com/in/eshaan-gupta-0a97a6247/">LinkedIn</More>
            <More to="https://github.com/EshaanGupta1011">GitHub</More>
            <More to="https://medium.com/@eshaan.gupta.33">Medium</More>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
