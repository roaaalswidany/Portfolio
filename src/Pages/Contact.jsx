import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import content from "../data/content.js";
import "./Contact.css";

const EMAILJS_SERVICE_ID = "service_rvuh36h";
const EMAILJS_TEMPLATE_ID = "template_q2ldr2a";
const EMAILJS_PUBLIC_KEY = "Zk5wxb3_YgbU9hKEc";

export default function Contact({ language = "en" }) {
  const t = content[language] || content.en;
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <p className="section-number">04 / {language === "ar" ? "التواصل" : "Contact"}</p>
        <h2 className="contact-title">{t.contactH}</h2>
        <p className="contact-subtitle">{t.contactP}</p>

        <div className="contact-grid">
          <div className="contact-info">
            <a href="mailto:roaaswidany@gmail.com" className="contact-info-item">
              <span className="contact-info-icon"><FiMail size={18} /></span>
              <span className="contact-info-body">
                <span className="contact-info-label">Email</span>
                <span className="contact-info-value">roaaswidany@gmail.com</span>
              </span>
            </a>

            <a href="tel:+963983398579" className="contact-info-item">
              <span className="contact-info-icon"><FiPhone size={18} /></span>
              <span className="contact-info-body">
                <span className="contact-info-label">Phone</span>
                <span className="contact-info-value">+963 983 398 579</span>
              </span>
            </a>

            <div className="contact-info-item">
              <span className="contact-info-icon"><FiMapPin size={18} /></span>
              <span className="contact-info-body">
                <span className="contact-info-label">Location</span>
                <span className="contact-info-value">Daraa, Syria</span>
              </span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
                autoComplete="name"
              />
            </div>

            <div className="contact-row">
              <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">Phone (optional)</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+963 ..."
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project or idea..."
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            {status === "success" && (
              <p className="contact-status contact-status-success" role="status">
                Message sent. I will get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="contact-status contact-status-error" role="alert">
                Could not send. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}