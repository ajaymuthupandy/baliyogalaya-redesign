"use client";
import { FormEvent } from "react";

export function NavToggle() {
  return (
    <button
      type="button"
      className="burger"
      aria-label="Toggle navigation"
      onClick={() => document.body.classList.toggle("nav-open")}
    >
      <span /><span />
    </button>
  );
}

export function ContactForm() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg = `Hello Bali Yogalaya,%0A%0AName: ${d.get("name")}%0AEmail: ${d.get("email")}%0ACourse: ${d.get("course")}%0A%0A${d.get("message")}`;
    window.open(`https://wa.me/628132881810?text=${encodeURI(String(msg))}`, "_blank", "noopener");
  };
  return (
    <form className="form" onSubmit={submit} data-reveal>
      <div className="form-row">
        <label><span>Name</span><input name="name" required autoComplete="name" /></label>
        <label><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>
        <span>Course</span>
        <select name="course" defaultValue="200 Hour Yoga TTC">
          <option>100 Hour Yoga TTC</option>
          <option>200 Hour Yoga TTC</option>
          <option>300 Hour Yoga TTC</option>
          <option>500 Hour Yoga TTC</option>
          <option>Yoga Retreat</option>
          <option>Ayurveda Retreat</option>
        </select>
      </label>
      <label><span>Message</span><textarea name="message" rows={3} /></label>
      <button className="btn btn-dark" type="submit">Send Enquiry <Arrow /></button>
    </form>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
