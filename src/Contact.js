import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { FiMail, FiPhone, FiSend, FiCheckCircle, FiGithub } from 'react-icons/fi';
import { data } from './data';

function Toast({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="ct-toast"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <FiCheckCircle size={20} />
          Message sent! I'll get back to you soon.
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setForm({ name: '', email: '', message: '' });
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  const contactInfo = [
    { icon: <FiMail size={18} />, label: 'Email', value: data.email, href: `mailto:${data.email}` },
    { icon: <FiPhone size={18} />, label: 'Phone', value: data.phone, href: `tel:${data.phone}` },
    { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/Dharaneesh2612', href: data.github },
  ];

  return (
    <section className="ct-section" id="contact" ref={ref}>
      {/* Ambient glows */}
      <div className="ct-glow ct-glow-1" />
      <div className="ct-glow ct-glow-2" />

      <motion.div
        className="ct-container"
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* LEFT */}
        <div className="ct-left">
          <div className="ct-left-glow-1" />
          <div className="ct-left-glow-2" />

          <motion.div
            className="ct-left-content"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="ct-eyebrow">Get In Touch</p>
            <h2 className="ct-heading">
              Let's build something{' '}
              <span className="ct-highlight">amazing</span>{' '}
              together.
            </h2>
            <p className="ct-subtext">
              I'm always open to discussing new projects, creative ideas, and opportunities.
            </p>

            <div className="ct-info-list">
              {contactInfo.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="ct-info-item"
                  target={item.label === 'GitHub' ? '_blank' : undefined}
                  rel="noreferrer"
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <span className="ct-icon-wrap">{item.icon}</span>
                  <div>
                    <div className="ct-info-label">{item.label}</div>
                    <div className="ct-info-value">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          className="ct-right"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h3 className="ct-form-title">Send a Message</h3>
          <p className="ct-form-sub">I'll respond within 24 hours.</p>

          <form className="ct-form" onSubmit={handleSubmit} noValidate>
            <div className="ct-field">
              <label htmlFor="ct-name" className="ct-label">Full Name</label>
              <input
                id="ct-name"
                name="name"
                type="text"
                className={`ct-input${errors.name ? ' ct-input-error' : ''}`}
                placeholder="Dharaneesh J"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
              {errors.name && <span className="ct-error">{errors.name}</span>}
            </div>

            <div className="ct-field">
              <label htmlFor="ct-email" className="ct-label">Email Address</label>
              <input
                id="ct-email"
                name="email"
                type="email"
                className={`ct-input${errors.email ? ' ct-input-error' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
              {errors.email && <span className="ct-error">{errors.email}</span>}
            </div>

            <div className="ct-field">
              <label htmlFor="ct-message" className="ct-label">Message</label>
              <textarea
                id="ct-message"
                name="message"
                rows={5}
                className={`ct-input ct-textarea${errors.message ? ' ct-input-error' : ''}`}
                placeholder="Tell me about your project or idea..."
                value={form.message}
                onChange={handleChange}
              />
              {errors.message && <span className="ct-error">{errors.message}</span>}
            </div>

            <motion.button
              type="submit"
              className="ct-btn"
              disabled={loading}
              whileHover={!loading ? { scale: 1.03, boxShadow: '0 12px 35px rgba(108,99,255,0.5)' } : {}}
              whileTap={!loading ? { scale: 0.97 } : {}}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              {loading ? (
                <span className="ct-spinner" />
              ) : (
                <><FiSend size={16} /> Send Message</>
              )}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>

      <Toast show={toast} />
    </section>
  );
}
