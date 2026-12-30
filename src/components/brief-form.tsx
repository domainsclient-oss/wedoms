"use client";

import { useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";

/** Composes an email in the visitor's own mail app. Nothing is sent to or stored by this site. */
export function BriefForm() {
  const [opened, setOpened] = useState(false);

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const picked = data.getAll("service").join(", ");
    const body = [
      String(data.get("dream")).trim(),
      picked && `Services: ${picked}`,
      name,
    ]
      .filter(Boolean)
      .join("\r\n\r\n");
    const subject = `Project enquiry from ${name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="brief" onSubmit={compose}>
      <label htmlFor="dream">What do you want to exist?</label>
      <textarea
        id="dream"
        name="dream"
        rows={4}
        maxLength={1200}
        required
        placeholder="A booking app for our three clinics"
      />
      <fieldset>
        <legend>What might it need?</legend>
        <div className="chips">
          {services.map((service) => (
            <label key={service} className="chip">
              <input type="checkbox" name="service" value={service} />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="name">Your name</label>
      <input
        id="name"
        name="name"
        type="text"
        autoComplete="name"
        maxLength={100}
        required
      />
      <button type="submit" className="btn btn-big">
        Write the email
      </button>
      <p className="brief-note" role="status">
        {opened
          ? `Your email app should now be open with the message ready to send. If it isn't, write to ${site.email}.`
          : "This opens your email app with the message filled in. You press send."}
      </p>
    </form>
  );
}
