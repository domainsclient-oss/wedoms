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
    const service = String(data.get("service"));
    const body = [
      String(data.get("message")).trim(),
      service && `Service: ${service}`,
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
      <label htmlFor="name">
        Name <span>Required</span>
      </label>
      <input
        id="name"
        name="name"
        type="text"
        autoComplete="name"
        maxLength={100}
        required
      />
      <label htmlFor="service">
        Service <span>Optional</span>
      </label>
      <select id="service" name="service" defaultValue="">
        <option value="">Not sure yet</option>
        {services.map((service) => (
          <option key={service}>{service}</option>
        ))}
      </select>
      <label htmlFor="message">
        Message <span>Required</span>
      </label>
      <textarea
        id="message"
        name="message"
        rows={3}
        maxLength={1200}
        required
        placeholder="What do you need, and by when?"
      />
      <button type="submit" className="btn btn-gold">
        Write the email
      </button>
      <p role="status">
        {opened
          ? `Your email app should now be open with the message ready to send. If it isn't, write to ${site.email}.`
          : "Opens your email app with the message filled in. You press send."}
      </p>
    </form>
  );
}
