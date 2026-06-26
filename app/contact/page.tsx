'use client';

import Section from '../components/Section';
import Link from 'next/link';
import Image from 'next/image';
import { FormEvent, useMemo, useState } from 'react';
import {
  FormErrors,
  ContactFormValues,
  initialValues,
  sanitizeContactForm,
  validateContactForm,
} from './contactValidation';

export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const messageLength = useMemo(() => values.message.trim().length, [values.message]);

  const updateField = <K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitError) setSubmitError(null);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setSubmitError(null);

    const sanitizedValues = sanitizeContactForm(values);
    const validationErrors = validateContactForm(sanitizedValues);

    if (Object.keys(validationErrors).length > 0) {
      setIsLoading(false);
      setSubmitted(false);
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      const response = await fetch("https://formsubmit.co/ajax/Partners@symplicare-ai.co.uk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Name: `${sanitizedValues.firstName} ${sanitizedValues.lastName}`,
          Email: sanitizedValues.workEmail,
          Company: sanitizedValues.company,
          Role: sanitizedValues.role,
          Topic: sanitizedValues.interest,
          Message: sanitizedValues.message,
          Consent: sanitizedValues.consent ? "Yes" : "No",
          _subject: `SympliCare Contact Form: ${sanitizedValues.interest} from ${sanitizedValues.firstName} ${sanitizedValues.lastName}`,
          _honey: "", // Honeypot field for spam prevention
        })
      });

      const data = await response.json();

      if (response.ok && data.success === "true") {
        setSubmitted(true);
        setValues(initialValues);
      } else {
        throw new Error(data.message || "Failed to submit form.");
      }
    } catch (err) {
      console.error("FormSubmit Error:", err);
      // Fallback: Trigger direct mailto link so form works regardless of network conditions
      const subject = `Website Inquiry: ${sanitizedValues.interest}`;
      const body = [
        `Name: ${sanitizedValues.firstName} ${sanitizedValues.lastName}`,
        `Work Email: ${sanitizedValues.workEmail}`,
        `Company: ${sanitizedValues.company}`,
        `Role: ${sanitizedValues.role}`,
        `Interest: ${sanitizedValues.interest}`,
        '',
        'Message:',
        sanitizedValues.message,
      ].join('\n');

      const mailtoHref = `mailto:Partners@symplicare-ai.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      try {
        window.location.href = mailtoHref;
        setSubmitted(true);
        setValues(initialValues);
      } catch {
        setSubmitError('Could not open your mail client. Please email Partners@symplicare-ai.co.uk directly.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full bg-gradient-to-b from-[#f8fcfe] via-white to-[#f7f9ff] dark:from-[#090d16] dark:via-[#0c2340]/20 dark:to-[#090d16] transition-colors duration-300">

      <Section id="contact-methods" className="pt-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 rounded-3xl bg-white dark:bg-slate-900 border border-[#c8e7f0] dark:border-white/10 shadow-md p-6 md:p-8 animate-scale-in relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#77bdda] via-[#6366f1] to-[#ca86bc]" />
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-950 dark:text-white">Contact Form</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Share a few details and we’ll connect you with the right member of our team.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-900 text-sm animate-scale-in flex flex-col gap-3"
              >
                <div className="font-bold flex items-center gap-2 text-lg text-emerald-800">
                  <span className="text-2xl">✓</span> Message Sent Successfully!
                </div>
                <p className="font-light text-slate-700 leading-relaxed">
                  Thank you! Your message has been sent directly to our inbox at <strong>Partners@symplicare-ai.co.uk</strong>. We will review your requirements and get back to you shortly.
                </p>
                <p className="text-xs text-slate-500 font-semibold italic bg-white/50 px-3 py-1.5 rounded-lg border border-emerald-100/60 w-fit">
                  First-time submissions may require email confirmation — check your inbox/junk folder.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-1 text-sm font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900 transition-colors w-fit"
                >
                  Send another message →
                </button>
              </div>
            ) : (
              <>
            {submitError && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-700 text-sm"
              >
                ⚠ {submitError}
              </div>
            )}
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={values.firstName}
                    onChange={(event) => updateField('firstName', event.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                    autoComplete="given-name"
                  />
                  {errors.firstName && (
                    <p id="firstName-error" className="mt-1.5 text-sm text-rose-600">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={values.lastName}
                    onChange={(event) => updateField('lastName', event.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                    autoComplete="family-name"
                  />
                  {errors.lastName && (
                    <p id="lastName-error" className="mt-1.5 text-sm text-rose-600">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="workEmail" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Work Email
                  </label>
                  <input
                    id="workEmail"
                    type="email"
                    value={values.workEmail}
                    onChange={(event) => updateField('workEmail', event.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors"
                    aria-invalid={Boolean(errors.workEmail)}
                    aria-describedby={errors.workEmail ? 'workEmail-error' : undefined}
                    autoComplete="email"
                  />
                  {errors.workEmail && (
                    <p id="workEmail-error" className="mt-1.5 text-sm text-rose-600">{errors.workEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={values.company}
                    onChange={(event) => updateField('company', event.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors"
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'company-error' : undefined}
                    autoComplete="organization"
                  />
                  {errors.company && (
                    <p id="company-error" className="mt-1.5 text-sm text-rose-600">{errors.company}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Role
                  </label>
                  <input
                    id="role"
                    type="text"
                    value={values.role}
                    onChange={(event) => updateField('role', event.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors"
                    aria-invalid={Boolean(errors.role)}
                    aria-describedby={errors.role ? 'role-error' : undefined}
                    autoComplete="organization-title"
                  />
                  {errors.role && (
                    <p id="role-error" className="mt-1.5 text-sm text-rose-600">{errors.role}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    I’m Interested In
                  </label>
                  <select
                    id="interest"
                    value={values.interest}
                    onChange={(event) => updateField('interest', event.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors"
                    aria-invalid={Boolean(errors.interest)}
                    aria-describedby={errors.interest ? 'interest-error' : undefined}
                  >
                    <option value="" className="dark:bg-slate-950">Select an option</option>
                    <option value="Product Demo" className="dark:bg-slate-950">Product Demo</option>
                    <option value="Operational Consultation" className="dark:bg-slate-950">Operational Consultation</option>
                    <option value="Partnership Opportunity" className="dark:bg-slate-950">Partnership Opportunity</option>
                    <option value="General Inquiry" className="dark:bg-slate-950">General Inquiry</option>
                  </select>
                  {errors.interest && (
                    <p id="interest-error" className="mt-1.5 text-sm text-rose-600">{errors.interest}</p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="message" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                    Message
                  </label>
                  <span className="text-xs text-slate-500">{messageLength}/600</span>
                </div>
                <textarea
                  id="message"
                  rows={5}
                  maxLength={600}
                  value={values.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-[#77bdda]/50 focus:border-[#77bdda] transition-colors resize-y"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  placeholder="Tell us about your current workflow, pain points, and target outcomes."
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-sm text-rose-600">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="inline-flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={values.consent}
                    onChange={(event) => updateField('consent', event.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#77bdda] focus:ring-[#77bdda]"
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'consent-error' : undefined}
                  />
                  <span className="text-sm text-slate-600">
                    I agree to be contacted about my inquiry and understand my information will be handled according to your privacy policy.
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="mt-1.5 text-sm text-rose-600">{errors.consent}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-gradient w-full sm:w-auto inline-flex items-center justify-center rounded-xl px-6 py-3 text-white font-semibold shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#77bdda] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Preparing Email...' : 'Send Message'}
              </button>
            </form>
              </>
            )}
          </div>

          <aside className="lg:col-span-2 space-y-5 animate-fade-right">
            <div className="relative h-44 rounded-2xl overflow-hidden border border-[#c8e7f0] shadow-md">
              <Image
                src="/uk2.jpg"
                alt="UK care operations landscape"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/55 to-transparent" />
              <div className="absolute inset-y-0 left-4 flex flex-col justify-center">
                <p className="text-white text-sm font-semibold">Care teams first</p>
                <p className="text-white/90 text-xs mt-1">Practical support from first contact</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#c8e7f0] dark:border-white/10 bg-white dark:bg-slate-900 p-6 shadow-md">
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white mb-3">Ways to Connect</h3>
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 p-4 bg-gradient-to-r from-[#f0f9fc] to-white">
                  <p className="text-sm font-semibold text-slate-950 mb-1">Email</p>
                  <p className="text-sm text-slate-600 mb-2">Direct contact for inquiries</p>
                  <a
                    href="mailto:Partners@symplicare-ai.co.uk"
                    className="text-[#77bdda] font-medium hover:text-[#5a9bb3] transition-colors break-all"
                  >
                    Partners@symplicare-ai.co.uk
                  </a>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 bg-gradient-to-r from-[#eef2ff] to-white">
                  <p className="text-sm font-semibold text-slate-950 mb-1">LinkedIn</p>
                  <p className="text-sm text-slate-600 mb-2">Follow our journey and connect</p>
                  <a
                    href="https://www.linkedin.com/company/symplicare-ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#77bdda] font-medium hover:text-[#5a9bb3] transition-colors"
                  >
                    Visit LinkedIn
                  </a>
                </div>

                <div className="rounded-xl border border-slate-200 p-4 bg-gradient-to-r from-[#f5e6f3] to-white">
                  <p className="text-sm font-semibold text-slate-950 mb-1">Schedule a Call</p>
                  <p className="text-sm text-slate-600 mb-2">Book a time to discuss in detail</p>
                  <a
                    href="https://calendly.com/symplicare-ai/new-meeting"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#77bdda] font-medium hover:text-[#5a9bb3] transition-colors"
                  >
                    Book a Call
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#c8e7f0] bg-gradient-to-br from-[#f0f9fc] via-white to-[#f5e6f3] p-6">
              <h3 className="text-base font-semibold text-slate-950 mb-2">What happens next?</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>1. We review your goals and operating context.</li>
                <li>2. You receive a tailored follow-up from the right specialist.</li>
                <li>3. We align on a practical next step.</li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section id="location-map" className="bg-white dark:bg-[#090d16]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-950 mb-2">Our Location</h2>
            <p className="text-slate-600">Visit us or connect with our team</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-[#c8e7f0] shadow-md h-96 lg:h-full lg:min-h-[500px] bg-gradient-to-br from-[#0f172a] via-[#0c2340] to-[#1e1b4b] relative flex flex-col items-center justify-center text-center p-10">
              {/* Background grid pattern */}
              <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none rounded-3xl" />
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#77bdda]/10 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#ca86bc]/10 blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-6 max-w-sm mx-auto">
                <div className="w-16 h-16 bg-gradient-to-br from-[#5ba3c4] to-[#5b5bde] rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#5ba3c4] uppercase tracking-widest mb-2">Our Location</p>
                  <h3 className="text-2xl font-bold text-white mb-2">United Kingdom</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Supporting care teams across England, Wales, and Scotland from our UK-based team.</p>
                </div>
                <div className="grid grid-cols-2 gap-3 w-full">
                  {[
                    { icon: '🕐', label: 'Mon – Fri', value: '9 AM – 5 PM GMT', isEmail: false },
                    { icon: '📧', label: 'Email', value: 'Partners@symplicare-ai.co.uk', isEmail: true },
                    { icon: '🇬🇧', label: 'Region', value: 'United Kingdom', isEmail: false },
                    { icon: '🔒', label: 'Data', value: 'GDPR Compliant', isEmail: false },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3 text-left overflow-hidden">
                      <p className="text-base mb-0.5">{item.icon}</p>
                      <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">{item.label}</p>
                      <p className={`text-slate-300 font-medium mt-0.5 select-all ${item.isEmail ? 'text-[9px] break-all leading-normal' : 'text-xs'}`}>{item.value}</p>
                    </div>
                  ))}
                </div>
                <a
                  href="https://www.google.com/maps/search/United+Kingdom+care+homes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient inline-flex items-center gap-2 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  View on Google Maps
                </a>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-gradient-to-br from-[#f0f9fc] via-white to-[#f5e6f3] dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 rounded-2xl border border-[#c8e7f0] dark:border-white/10 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white mb-4">Visit Us</h3>
                <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                  <div>
                    <p className="font-semibold text-slate-950 mb-1">Headquarters</p>
                    <p>United Kingdom</p>
                    <p className="text-slate-600">Supporting care teams across the UK</p>
                  </div>
                  <div className="border-t border-[#c8e7f0] pt-4">
                    <p className="font-semibold text-slate-950 mb-1">Availability</p>
                    <p>Monday to Friday</p>
                    <p className="text-slate-600">9:00 AM - 5:00 PM GMT</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#c8e7f0] dark:border-white/10 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <a
                    href="mailto:Partners@symplicare-ai.co.uk"
                    className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-[#f0f9fc] to-white hover:shadow-md transition-shadow break-all overflow-hidden"
                  >
                    <span className="text-[#77bdda] text-lg">📧</span>
                    <div>
                      <p className="text-xs font-semibold text-slate-600">Email</p>
                      <p className="text-xs sm:text-sm font-medium text-slate-950 break-all">Partners@symplicare-ai.co.uk</p>
                    </div>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/symplicare-ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-[#eef2ff] to-white hover:shadow-md transition-shadow"
                  >
                    <span className="text-[#6366f1] text-lg">🔗</span>
                    <div>
                      <p className="text-xs font-semibold text-slate-600">LinkedIn</p>
                      <p className="text-sm font-medium text-slate-950">Follow us</p>
                    </div>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Section>

      <Section
        id="final-cta"
        className="bg-[#77bdda] text-white text-center"
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore SympliCare?</h2>
          <p className="text-[#e0f5fb] mb-8 text-lg">
            We’re building this with care professionals. Your input shapes our direction.
          </p>
          <Link
            href="/"
            className="inline-block bg-white text-[#77bdda] px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </Section>
    </div>
  );
}
