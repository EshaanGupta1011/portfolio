import { useState } from "react";

const ContactForm = () => {
  const [state, setState] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <div className="sent" role="status">
        <h3>Thank you for reaching out.</h3>
        <p>I’ll reply shortly.</p>
        <button type="button" className="pill" onClick={() => setState("idle")}>Write another</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={send}>
      <input type="hidden" name="contact_number" value="697483" />
      <label htmlFor="user_name">Your name</label>
      <input id="user_name" name="user_name" type="text" autoComplete="name" required />
      <label htmlFor="user_email">Your email</label>
      <input id="user_email" name="user_email" type="email" autoComplete="email" required />
      <label htmlFor="message">Your message</label>
      <textarea id="message" name="message" rows="5" required />
      {state === "failed" && (
        <p className="error" role="alert">Your message wasn’t sent. Please try again, or message me on LinkedIn.</p>
      )}
      <button type="submit" className="pill" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Send message"}
      </button>
    </form>
  );
};

export default ContactForm;
