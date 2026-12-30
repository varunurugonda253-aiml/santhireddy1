import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  CONTACT_AVAILABILITY,
  CONTACT_ORG_TYPES,
  CONTACT_TOPICS,
  OWNER_PROFILE,
} from '../data/portfolioData';

interface HireMeModalProps {
  open: boolean;
  onClose: () => void;
}

export function HireMeModal({ open, onClose }: HireMeModalProps) {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState('');
  const [timeline, setTimeline] = useState('');
  const [orgType, setOrgType] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const legendRef = useRef<HTMLLegendElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [open, onClose]);

  const resetAndClose = () => {
    setStep(1);
    setError('');
    setSubmitted(false);
    onClose();
  };

  const validateAndAdvance = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (step === 1) {
      if (!topic) {
        setError('Please choose how you would like to connect.');
        return;
      }
      setStep(2);
      requestAnimationFrame(() => legendRef.current?.focus());
      return;
    }

    if (step === 2) {
      if (!timeline) {
        setError('Choose a preferred timeframe.');
        return;
      }
      setStep(3);
      requestAnimationFrame(() => legendRef.current?.focus());
      return;
    }

    if (step === 3) {
      if (!orgType) {
        setError('Choose who is reaching out.');
        return;
      }
      setStep(4);
      requestAnimationFrame(() => nameRef.current?.focus());
      return;
    }

    if (!name.trim()) {
      setError('Please enter your name.');
      nameRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim() && !/^[\d\s\-+()]{7,20}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (message.trim().length < 20) {
      setError(
        `Please include a short note (at least 20 characters — currently ${message.trim().length}).`
      );
      return;
    }

    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${topic} — ${name.trim()}`);
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'N/A'}`,
      `Organization: ${organization || 'N/A'}`,
      `Topic: ${topic}`,
      `Timeline: ${timeline}`,
      `From: ${orgType}`,
      '',
      'Message:',
      message,
    ].join('\n')
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal"
          id="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mTitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
        >
          <motion.div
            className="modal__panel"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              id="mClose"
              className="x-btn"
              onClick={resetAndClose}
              aria-label="Close contact dialog"
            >
              <X size={16} />
            </button>

            {!submitted ? (
              <div id="mForm">
                <div className="mhead">
                  <p>Connect with {OWNER_PROFILE.shortName}</p>
                  <h2 id="mTitle">Let&apos;s connect &amp; collaborate.</h2>
                  <small className="qz__min">
                    {OWNER_PROFILE.fullName} · {OWNER_PROFILE.location}
                  </small>
                </div>

                <form className="mform" id="reqForm" onSubmit={validateAndAdvance} noValidate>
                  <div className="qz__top" aria-hidden="true">
                    <span id="qzStep">{step} of 4</span>
                    <span className="qz__bar">
                      <i id="qzBar" style={{ width: `${step * 25}%` }} />
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.fieldset
                        key="step-1"
                        className="qz"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                      >
                        <legend ref={legendRef} tabIndex={-1}>
                          What would you like to discuss?
                        </legend>
                        {CONTACT_TOPICS.map((opt) => (
                          <label key={opt.value} className="qc">
                            <input
                              type="radio"
                              name="topic"
                              value={opt.value}
                              checked={topic === opt.value}
                              onChange={() => {
                                setTopic(opt.value);
                                setError('');
                              }}
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </motion.fieldset>
                    )}

                    {step === 2 && (
                      <motion.fieldset
                        key="step-2"
                        className="qz"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                      >
                        <legend ref={legendRef} tabIndex={-1}>
                          Preferred timeline?
                        </legend>
                        {CONTACT_AVAILABILITY.map((opt) => (
                          <label key={opt.value} className="qc">
                            <input
                              type="radio"
                              name="timeline"
                              value={opt.value}
                              checked={timeline === opt.value}
                              onChange={() => {
                                setTimeline(opt.value);
                                setError('');
                              }}
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </motion.fieldset>
                    )}

                    {step === 3 && (
                      <motion.fieldset
                        key="step-3"
                        className="qz"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                      >
                        <legend ref={legendRef} tabIndex={-1}>
                          Who are you reaching out on behalf of?
                        </legend>
                        {CONTACT_ORG_TYPES.map((opt) => (
                          <label key={opt.value} className="qc">
                            <input
                              type="radio"
                              name="org_type"
                              value={opt.value}
                              checked={orgType === opt.value}
                              onChange={() => {
                                setOrgType(opt.value);
                                setError('');
                              }}
                            />
                            <span>{opt.label}</span>
                          </label>
                        ))}
                      </motion.fieldset>
                    )}

                    {step === 4 && (
                      <motion.fieldset
                        key="step-4"
                        className="qz"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                      >
                        <legend ref={legendRef} tabIndex={-1}>
                          Last step: how can I reach you?
                        </legend>
                        <label htmlFor="f-name">
                          <span>Name *</span>
                          <input
                            ref={nameRef}
                            id="f-name"
                            name="name"
                            type="text"
                            required
                            maxLength={80}
                            placeholder="Your name"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (error) setError('');
                            }}
                          />
                        </label>
                        <label htmlFor="f-email">
                          <span>Email *</span>
                          <input
                            id="f-email"
                            name="email"
                            type="email"
                            required
                            maxLength={120}
                            placeholder="you@example.com"
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (error) setError('');
                            }}
                          />
                        </label>
                        <label htmlFor="f-phone">
                          <span>
                            Phone <em>(optional)</em>
                          </span>
                          <input
                            id="f-phone"
                            name="phone"
                            type="tel"
                            maxLength={20}
                            placeholder="+91 98765 43210"
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              if (error) setError('');
                            }}
                          />
                        </label>
                        <label htmlFor="f-site">
                          <span>
                            Organization or university <em>(optional)</em>
                          </span>
                          <input
                            id="f-site"
                            name="organization"
                            type="text"
                            maxLength={160}
                            placeholder="Company, team or college"
                            autoComplete="organization"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                          />
                        </label>
                        <label htmlFor="f-project">
                          <span>Message *</span>
                          <textarea
                            id="f-project"
                            name="project"
                            rows={4}
                            required
                            minLength={20}
                            maxLength={1500}
                            placeholder="Share details about the internship, hackathon or project collaboration."
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              if (error) setError('');
                            }}
                          />
                        </label>
                      </motion.fieldset>
                    )}
                  </AnimatePresence>

                  <p className="qz__err" id="qzErr" role="alert">
                    {error}
                  </p>

                  <div className="mform__bot">
                    {step > 1 ? (
                      <button
                        type="button"
                        className="qz__back"
                        id="mBack"
                        onClick={() => {
                          setError('');
                          setStep((s) => Math.max(1, s - 1));
                        }}
                      >
                        Back
                      </button>
                    ) : (
                      <small id="mReply">
                        Direct: {OWNER_PROFILE.phone} · {OWNER_PROFILE.email}
                      </small>
                    )}

                    <button type="submit" className="pill pill--dark pill--arrow" id="mSend">
                      <span className="pill__in">
                        <span id="mSendLbl">{step === 4 ? 'Send message' : 'Next'}</span>
                        <span className="pill__badge" aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="msuccess">
                <div className="msuccess__badge" aria-hidden="true">
                  <Check size={24} />
                </div>
                <h2 id="mOkT">Ready to send</h2>
                <p>
                  Thanks, <strong>{name}</strong>! Your note for{' '}
                  <strong>{OWNER_PROFILE.fullName}</strong> ({topic} · {timeline}) is ready.
                </p>

                <a
                  href={`mailto:${OWNER_PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="pill pill--dark"
                >
                  <span className="pill__in">Open in Email Client →</span>
                </a>

                <p className="msuccess__alt pt-1">
                  Email: <a href={`mailto:${OWNER_PROFILE.email}`}>{OWNER_PROFILE.email}</a>
                  <br />
                  Phone: <a href={OWNER_PROFILE.phoneHref}>{OWNER_PROFILE.phone}</a>
                </p>

                <button
                  type="button"
                  id="mDone"
                  className="qz__back mt-2"
                  onClick={resetAndClose}
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
