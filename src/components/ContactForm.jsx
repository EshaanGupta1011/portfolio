import { useState } from "react";

const address = "eshaan.gupta.33@gmail.com";
// Phones hand email links straight to the mail app. Many computers have no mail app set up, so Gmail leads there.
const onPhone = window.matchMedia("(pointer: coarse)").matches;

const notes = {
  gmail: "Your message is open in Gmail. Press send there and it comes straight to me.",
  blocked: "Your browser blocked the Gmail tab. Allow pop-ups, or copy my address below.",
  app: "Your message should now be open in your email app. If nothing opened, copy my address below.",
};

const ContactForm = () => {
  const [note, setNote] = useState(null);
  const [copied, setCopied] = useState(null);

  const write = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name").trim();
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${data.get("message").trim()}\n\n${name}`.replace(/\r?\n/g, "\r\n"));
    if (e.nativeEvent.submitter?.value === "gmail") {
      const tab = window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${address}&su=${subject}&body=${body}`, "_blank");
      if (tab) tab.opener = null;
      setNote(tab ? "gmail" : "blocked");
    } else {
      window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
      setNote("app");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied("Copied");
    } catch {
      setCopied("Select the address to copy it");
    }
    setTimeout(() => setCopied(null), 2500);
  };

  const gmail = <button key="gmail" type="submit" value="gmail" className={onPhone ? "pill line" : "pill"}>Send with Gmail</button>;
  const app = <button key="app" type="submit" value="app" className={onPhone ? "pill" : "pill line"}>Use my email app</button>;

  return (
    <form className="form" onSubmit={write}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" type="text" autoComplete="name" maxLength="80" pattern=".*\S.*" title="Please enter your name" required />
      <label htmlFor="message">Your message</label>
      <textarea id="message" name="message" rows="6" maxLength="1500" required />
      <div className="form-send">{onPhone ? [app, gmail] : [gmail, app]}</div>
      <p className="form-note" role="status">{note && notes[note]}</p>
      <div className="form-address">
        <span>Or write to me at</span>
        <a href={`mailto:${address}`}>{address}</a>
        <button type="button" onClick={copy} aria-live="polite">{copied || "Copy"}</button>
      </div>
    </form>
  );
};

export default ContactForm;
