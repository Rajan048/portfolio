import { useState, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './ui/Icons.jsx';

const Contact = () => {
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    // Map form field names to state property names
    const stateMapping = {
      'name': 'name',
      'email': 'email',
      'message': 'message'
    };

    setFormData({
      ...formData,
      [stateMapping[fieldName] || fieldName]: fieldValue
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: null });

    // Format the current date and time in UTC as YYYY-MM-DD HH:MM:SS
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 19);

    // EmailJS configuration (set these in .env.local / deployment env)
    const serviceId = import.meta.env.VITE_SERVICE_ID;
    const templateId = import.meta.env.VITE_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS config missing', {
        hasServiceId: Boolean(serviceId),
        hasTemplateId: Boolean(templateId),
        hasPublicKey: Boolean(publicKey),
      });
      setStatus({
        submitting: false,
        submitted: false,
        error:
          'Contact form is not configured yet. Please email me directly at rajansaini0002@gmail.com.',
      });
      return;
    }

    // Prepare form data for EmailJS
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      reply_to: formData.email,
      message: formData.message,
      to_email: 'rajansaini0002@gmail.com',
      date_time: formattedDate,
      user_login: 'rajansaini',
    };

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
      });
      console.log('Email sent successfully:', response);
      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setStatus((prev) => ({ ...prev, submitted: false }));
      }, 5000);
    } catch (error) {
      console.error('Failed to send email:', error);
      const message =
        (typeof error?.text === 'string' && error.text) ||
        (typeof error?.message === 'string' && error.message) ||
        'Failed to send message. Please try again.';
      setStatus({ submitting: false, submitted: false, error: message });
    }
  };

  const inputClasses =
    'w-full rounded-lg border border-light/15 bg-secondary/80 px-4 py-3 text-sm text-accent placeholder:text-muted/60 transition-colors duration-200 hover:border-light/25 focus:border-brand/70 focus:outline-none focus:ring-2 focus:ring-brand/20';

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-padding bg-primary">
      <div className="container-custom" ref={ref}>
        <SectionHeading
          id="contact-heading"
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Have a project in mind or an opportunity to discuss? Send a message and I'll get back to you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact details */}
          <Reveal className="lg:col-span-5">
            <div className="surface-card p-6 sm:p-8 h-full flex flex-col">
              <h3 className="text-xl font-semibold tracking-tight text-accent">
                Let's start a conversation
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                Have a project in mind? Want to discuss collaboration opportunities?
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-light/15 bg-secondary text-brand">
                    <MailIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">Email</h4>
                    <a
                      href="mailto:rajansaini0002@gmail.com"
                      className="mt-1 inline-block break-all text-sm font-medium text-accent hover:text-brand transition-colors"
                    >
                      rajansaini0002@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-light/15 bg-secondary text-brand">
                    <PhoneIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">Phone</h4>
                    <a
                      href="tel:+919912491246"
                      className="mt-1 inline-block text-sm font-medium text-accent hover:text-brand transition-colors"
                    >
                      +91 9027561762
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-light/15 bg-secondary text-brand">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-muted">Connect</h4>
                    <div className="mt-2 flex items-center gap-3">
                      <a
                        href="https://github.com/Rajan048"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-light/15 text-muted hover:text-accent hover:border-brand/40 transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/rajansaini01"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-light/15 text-muted hover:text-accent hover:border-brand/40 transition-colors"
                      >
                        <LinkedinIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <motion.form
              ref={formRef}
              onSubmit={handleSubmit}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
              className="surface-card p-6 sm:p-8 h-full"
            >
              <h3 className="text-xl font-semibold tracking-tight text-accent">Send a Message</h3>
              <p className="mt-1.5 text-sm text-muted">Fill out the form below and I'll get back to you.</p>

              <div className="mt-7 space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClasses}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClasses}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium uppercase tracking-[0.12em] text-muted mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    rows="5"
                    className={`${inputClasses} resize-y`}
                    required
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className={`btn btn-primary w-full mt-7 ${status.submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={status.submitting}
              >
                {status.submitting ? 'Sending...' : 'Send Message'}
              </button>

              {status.submitted && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-[rgb(var(--color-success)/0.4)] bg-[rgb(var(--color-success)/0.12)] px-4 py-3 text-center text-sm font-medium text-[rgb(var(--color-success))]"
                >
                  Message sent successfully!
                </div>
              )}

              {status.error && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-[rgb(var(--color-error)/0.4)] bg-[rgb(var(--color-error)/0.12)] px-4 py-3 text-center text-sm font-medium text-[rgb(var(--color-error))]"
                >
                  {status.error}
                </div>
              )}
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
